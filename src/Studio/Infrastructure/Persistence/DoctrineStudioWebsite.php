<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Infrastructure\Persistence;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Doctrine\DBAL\Types\Types;
use InvalidArgumentException;
use Kumwe\Access\AuthorizationGateway;
use Kumwe\Access\AuthorizationResource;
use Kumwe\Access\Capability;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Application\Website\StudioWebsiteProfile;
use Kumwe\App\Studio\Application\Website\StudioWebsiteRenderer;
use Kumwe\Audit\Application\AuditRecorder;
use Kumwe\Audit\Domain\AuditEvent;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Canonical\CanonicalJson;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use Kumwe\Transaction\Contract\TransactionManager;
use Psr\Clock\ClockInterface;
use Ramsey\Uuid\Uuid;
use RuntimeException;
use stdClass;

/**
 * Store the design as one versioned site setting. It has an independent write path so the ordinary
 * settings form cannot overwrite it and a content editor cannot publish site-wide changes.
 *
 * @since  2.0.0
 */
final readonly class DoctrineStudioWebsite implements StudioWebsite
{
    /**
     * Site identifiers can occupy the full key width, so use a bounded, namespaced site key.
     *
     * @var    string
     * @since  2.0.0
     */
    private string $key;

    /**
     * Use the site's settings authority, the current content access policy and Studio's pinned release.
     *
     * @param  Connection                    $database       Storage connection.
     * @param  TableNames                    $tables         Configured table prefix.
     * @param  TransactionManager            $transactions   Commit the design and its audit event together.
     * @param  AuditRecorder                 $audit          Site settings audit trail.
     * @param  ClockInterface                $clock          Authoritative write time.
     * @param  AuthorizationGateway          $authorization  Enforce actor and site permissions.
     * @param  SiteContext                   $site           Configured public site.
     * @param  ContentService                $content        Authorized content listing.
     * @param  StudioDocumentSchemaRegistry  $schemas        Producer's pinned Studio schemas.
     * @param  StudioCoreCatalog             $catalog        Native site block definitions.
     * @param  StudioWebsiteRenderer         $renderer       Prove both regions render before publishing.
     *
     * @since  2.0.0
     */
    public function __construct(
        private Connection $database,
        private TableNames $tables,
        private TransactionManager $transactions,
        private AuditRecorder $audit,
        private ClockInterface $clock,
        private AuthorizationGateway $authorization,
        private SiteContext $site,
        private ContentService $content,
        private StudioDocumentSchemaRegistry $schemas,
        private StudioCoreCatalog $catalog,
        private StudioWebsiteRenderer $renderer,
    ) {
        $this->key = 'studio.website.' . hash('sha256', $this->site->identifier());
    }

    /**
     * Read the public profile directly so a successful save is visible on the next request.
     *
     * @return  StudioWebsiteProfile  Checked profile, or defaults before the first save.
     *
     * @throws  RuntimeException  If a stored design cannot be decoded.
     * @throws  InvalidArgumentException  If a stored profile no longer satisfies its contract.
     *
     * @since   2.0.0
     */
    public function current(): StudioWebsiteProfile
    {
        $row = $this->database->fetchAssociative(sprintf(
            'SELECT setting_value, version FROM %s WHERE setting_key = ?',
            $this->tables->quoted('site_settings'),
        ), [$this->key]);
        if ($row === false) {
            return new StudioWebsiteProfile();
        }
        $version = filter_var($row['version'] ?? null, FILTER_VALIDATE_INT);
        if (!is_string($row['setting_value'] ?? null) || !is_int($version)) {
            throw new RuntimeException('Invalid Studio website setting.');
        }

        return StudioWebsiteProfile::checked(
            $version,
            CanonicalJson::decode($row['setting_value']),
            $this->schemas,
            $this->catalog,
        );
    }

    /**
     * The editor can follow links only to active content it can both read and update on its site.
     *
     * @param   ExecutionContext  $context  Current administrator, grants and site.
     *
     * @return  array{revision: int, style: stdClass, pages: list<array{id: string, label: string}>, canEdit: bool}
     *
     * @since   2.0.0
     */
    public function workspace(ExecutionContext $context): array
    {
        $pages = [];
        $update = Capability::fromString('content.update');
        foreach ($this->content->list($context, 500) as $record) {
            $id = $record->entry->id();
            if (
                $record->siteIdentifier === $context->site()->identifier()
                && $this->authorization->decide($context, $update, AuthorizationResource::item('content', $id))->allowed
            ) {
                $pages[] = ['id' => $id, 'label' => $record->entry->title()];
            }
        }

        $public = $context->site()->equals($this->site);
        $profile = $public ? $this->current() : new StudioWebsiteProfile();
        return [
            'revision' => $profile->revision,
            'style' => $profile->style,
            'pages' => $pages,
            'canEdit' => $public && $this->authorization->decide(
                $context,
                Capability::fromString('settings.manage'),
                AuthorizationResource::item('site', $this->site->identifier()),
            )->allowed,
        ];
    }

    /**
     * Check the target public site before accessing the machine profile or replaying an update.
     *
     * @param   ExecutionContext  $context  Current actor and site.
     *
     * @return  void
     *
     * @throws  \Kumwe\Access\AuthorizationDenied  For an ungranted or cross-site request.
     *
     * @since   2.0.0
     */
    public function authorize(ExecutionContext $context): void
    {
        $this->authorization->assertAllowed(
            $context,
            Capability::fromString('settings.manage'),
            AuthorizationResource::item('site', $this->site->identifier()),
        );
    }

    /**
     * Authorize the public site's manager, then compare and swap the complete design.
     *
     * @param   ExecutionContext  $context   Authenticated administrator and current site.
     * @param   int               $revision  Version loaded by this Studio workspace.
     * @param   stdClass          $style     Candidate design supplied by Studio.
     *
     * @return  StudioWebsiteProfile|null  New version, or null if the editor is stale.
     *
     * @throws  \Kumwe\Access\AuthorizationDenied  If the actor cannot manage this site.
     * @throws  InvalidArgumentException  If the design cannot be safely published.
     *
     * @since   2.0.0
     */
    public function save(ExecutionContext $context, int $revision, stdClass $style): ?StudioWebsiteProfile
    {
        $this->authorize($context);
        if ($revision < 0 || $revision >= 2147483647) {
            throw new InvalidArgumentException('Invalid website revision.');
        }
        $profile = StudioWebsiteProfile::checked($revision + 1, $style, $this->schemas, $this->catalog);
        $this->renderer->render($profile->style);

        return $this->transactions->transactional(function () use ($context, $revision, $profile) {
            $table = $this->tables->raw('site_settings');
            $values = [
                'version' => $profile->revision,
                'setting_value' => $profile->style,
                'updated_by' => $context->principal()?->subject(),
                'updated_at' => $this->clock->now(),
            ];
            $types = [
                'setting_value' => Types::JSON,
                'updated_by' => Types::GUID,
                'updated_at' => Types::DATETIME_IMMUTABLE,
            ];
            if ($revision === 0) {
                // A failed first insert must not poison the surrounding REST or MCP replay ledger.
                $this->database->createSavepoint('studio_website_insert');
                try {
                    $this->database->insert($table, ['setting_key' => $this->key] + $values, $types);
                } catch (UniqueConstraintViolationException) {
                    $this->database->rollbackSavepoint('studio_website_insert');
                    return null;
                } finally {
                    $this->database->releaseSavepoint('studio_website_insert');
                }
            } else {
                $criteria = ['setting_key' => $this->key, 'version' => $revision];
                if ($this->database->update($table, $values, $criteria, $types) !== 1) {
                    return null;
                }
            }

            $this->audit->record(new AuditEvent(
                Uuid::uuid7()->toString(),
                $this->clock->now(),
                $context->actorId(),
                'site.settings.update',
                'site',
                $this->site->identifier(),
                'success',
                ['changed_keys' => ['studio.website'], 'revision' => $profile->revision],
            ));

            return $profile;
        });
    }
}
