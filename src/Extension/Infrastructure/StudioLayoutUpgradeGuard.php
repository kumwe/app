<?php

declare(strict_types=1);

namespace Kumwe\App\Extension\Infrastructure;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use InvalidArgumentException;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Domain\Projection\EntryCompositionOverrides;
use Kumwe\Extension\Manifest\ExtensionManifest;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionKind;
use Kumwe\Producer\Canonical\CanonicalJson;
use RuntimeException;
use stdClass;

/**
 * Protect published Studio layouts while an operator replaces a live extension.
 *
 * The installation is shared across sites. Count dependencies without exposing other sites' content.
 * Inspect only live pointers, never every historical revision of a previously edited page.
 *
 * @since  2.0.0
 */
final readonly class StudioLayoutUpgradeGuard
{
    /** @since  2.0.0 */
    public function __construct(private Connection $database, private TableNames $tables)
    {
    }

    /**
     * Reject a candidate that invalidates a published lock, including an optional integrity pin.
     *
     * The first check precedes extraction and DDL. Repeat under the publication lock immediately
     * before commit, using current reads even under MySQL's repeatable-read isolation.
     *
     * @param   ExtensionManifest  $installed  Currently active release.
     * @param   ExtensionManifest  $candidate  Signed successor for the same owner.
     *
     * @return  void
     *
     * @throws  InvalidArgumentException  When the candidate would strand one or more layouts.
     * @throws  RuntimeException  When persisted dependency locks cannot be inspected.
     *
     * @since   2.0.0
     */
    public function assertCompatible(ExtensionManifest $installed, ExtensionManifest $candidate): void
    {
        $previous = $installed->contributions();
        $next = $candidate->contributions();
        $changed = [];
        foreach ($previous->canonicalCompositionDocuments() as $block) {
            if ($block->kind !== CanonicalCompositionKind::BlockDefinition) {
                continue;
            }
            $key = $block->identifier();
            $binding = $previous->compositionHostBinding($key);
            if ($binding?->renderer === null) {
                continue;
            }
            $replacement = $next->canonicalCompositionDocument($key);
            $sameBinding = $next->compositionHostBinding($key)?->toArray() === $binding->toArray();
            if ($sameBinding && $replacement?->canonical === $block->canonical) {
                continue;
            }

            // Only the owning package version may move without a new block contract. An integrity
            // lock still binds the complete bytes, including this label.
            $before = $block->document();
            $after = $replacement?->document();
            if (($before->owner ?? null) instanceof stdClass) {
                unset($before->owner->version);
            }
            if (($after->owner ?? null) instanceof stdClass) {
                unset($after->owner->version);
            }
            $changed[$block->identity()] = $sameBinding && $replacement !== null
                && CanonicalJson::stringify($before) === CanonicalJson::stringify($after)
                ? 'sha256-' . base64_encode(hash('sha256', $replacement->canonical, true))
                : null;
        }
        if ($changed === []) {
            return;
        }

        $affected = 0;
        $types = [];
        foreach ($this->publishedLayouts() as $layout) {
            $dependencies = $layout->dependencyLock ?? null;
            $locks = $dependencies instanceof stdClass ? $dependencies->blocks ?? null : null;
            if (!is_array($locks) || !array_is_list($locks)) {
                throw new RuntimeException('A published Studio layout has invalid block locks.');
            }
            foreach ($locks as $lock) {
                if (!$lock instanceof stdClass || !is_string($lock->type ?? null)) {
                    throw new RuntimeException('A published Studio layout has an invalid block lock.');
                }
                if (
                    array_key_exists($lock->type, $changed)
                    && ($changed[$lock->type] === null
                        || (isset($lock->integrity) && $lock->integrity !== $changed[$lock->type]))
                ) {
                    $affected++;
                    $types[$lock->type] = true;
                    break;
                }
            }
        }
        if ($affected > 0) {
            throw new InvalidArgumentException(sprintf(
                'Upgrade blocked: %d published Studio layout(s) depend on changed blocks from %s (%s). '
                . 'Keep the current release active. Replace those blocks and publish the affected layouts '
                . 'before retrying, or install a release that preserves the existing block contracts.',
                $affected,
                $installed->identifier()->value(),
                implode(', ', array_keys($types)),
            ));
        }
    }

    /**
     * Follow item overrides, revision-pinned type layouts and type layouts following a publication head.
     *
     * @return  iterable<stdClass>  Exact published documents.
     *
     * @since   2.0.0
     */
    private function publishedLayouts(): iterable
    {
        $platform = $this->database->getDatabasePlatform();
        $bindings = $this->tables->quoted('studio_content_blueprint_bindings');
        $revisions = $this->tables->quoted('studio_artifact_revisions');
        $heads = $this->tables->quoted('studio_artifact_heads');
        $overrides = $this->tables->quoted('studio_entry_composition_overrides');
        $types = $this->tables->quoted('content_types');
        $entries = $this->tables->quoted('content_entries');
        $item = $platform->getConcatExpression(
            $platform->quoteStringLiteral(EntryCompositionOverrides::ITEM_BLUEPRINT_PREFIX),
            'o.content_entry_id',
        );
        $version = $platform->quoteStringLiteral(StudioContentCompositionService::ITEM_BLUEPRINT_VERSION);
        // A successor type does not retire an older binding while entries still pin that version.
        $type = " JOIN $bindings b ON b.site_identifier = a.site_identifier AND b.blueprint_id = a.artifact_id"
            . ' AND b.blueprint_version = a.artifact_version'
            . " AND (EXISTS (SELECT 1 FROM $types t WHERE t.site_identifier = b.site_identifier"
            . ' AND t.id = b.content_type_id AND t.version = b.content_type_version)'
            . " OR EXISTS (SELECT 1 FROM $entries e WHERE e.site_identifier = b.site_identifier"
            . ' AND e.content_type_id = b.content_type_id AND e.content_type_version = b.content_type_version'
            . ' AND e.deleted_at IS NULL))';
        $queries = [
            "$revisions a JOIN $overrides o ON o.site_identifier = a.site_identifier"
                . " AND a.artifact_id = $item AND a.artifact_version = $version"
                . ' AND a.revision = o.item_blueprint_revision'
                . " JOIN $entries e ON e.site_identifier = o.site_identifier AND e.id = o.content_entry_id"
                . ' AND e.deleted_at IS NULL',
            "$revisions a$type AND b.blueprint_revision = a.revision",
            "$heads a$type AND b.blueprint_revision IS NULL",
        ];
        $suffix = $this->database->isTransactionActive() && $platform instanceof AbstractMySQLPlatform
            ? ' LOCK IN SHARE MODE' : '';
        foreach ($queries as $query) {
            $rows = $this->database->iterateColumn(
                "SELECT a.canonical_document FROM $query"
                . " WHERE a.artifact_kind = 'blueprint' AND a.status = 'published'$suffix",
            );
            foreach ($rows as $bytes) {
                $layout = is_string($bytes) ? CanonicalJson::decode($bytes) : null;
                if (!$layout instanceof stdClass) {
                    throw new RuntimeException('A published Studio layout is invalid.');
                }
                yield $layout;
            }
        }
    }
}
