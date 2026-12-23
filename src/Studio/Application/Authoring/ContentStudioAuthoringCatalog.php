<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\App\Studio\Application\Composition\StudioCompositionContributionCatalog;
use Kumwe\App\Studio\Application\Composition\StudioCompositionThemeMismatch;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Composition\StudioPublishedBlueprintMismatch;
use Kumwe\App\Studio\Application\Composition\StudioPublishedCompositionGuard;
use Kumwe\App\Studio\Application\Composition\StudioPublishedModelMismatch;
use Kumwe\App\Studio\Application\Preview\StudioPublishedBlockRendererUnavailable;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\App\Studio\Application\Rendering\StudioContentFieldBlockRenderer;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Localization\Application\Translator;
use Kumwe\Producer\Canonical\CanonicalJson;
use LogicException;
use stdClass;

/**
 * The one block catalog a contextual Content authoring session, its deployment and its saves share.
 *
 * Studio's hosted runtime admits a block only when the resolved session locks it and the lock is
 * either compiled into the pinned browser module or admitted by the resolved authoring target from
 * the deployment's contribution bundle. The App therefore locks the union of the first-party
 * catalog the pinned release compiles in and its own Content-field blocks, ships those field blocks
 * (and its patterns) as the bundle, and declares them as the target's contribution dependencies.
 * Every member is derived deterministically from the same inputs, so the deployment document, the
 * `authoring/start` snapshot and each accepted save agree on the catalog and on its generation. One
 * operation reads several members, and each read projects the live contributions again, so the
 * operation runs inside `consistently()`: the renderer registry is decided once for it, and every member
 * it emits comes from that one projection even if trust authority changes while it runs.
 *
 * @since  2.0.0
 */
final readonly class ContentStudioAuthoringCatalog
{
    /**
     * Compose the pinned first-party catalog with the App's live contribution projection.
     *
     * @param  StudioCompositionContributionCatalog  $contributions  Live App contribution projection.
     * @param  StudioCoreCatalog                     $core           Exact first-party coordinates.
     * @param  StudioBlockRendererRuntime            $runtime        The renderer registry authority the
     *         contribution projection reads; the same shared instance, so one decision pins both.
     * @param  Translator                            $translator     Interface-locale text for the App's own
     *         palette labels.
     * @param  ?StudioPublishedCompositionGuard  $guard  Required for canvas drafts and item migrations.
     *
     * @since  2.0.0
     */
    public function __construct(
        private StudioCompositionContributionCatalog $contributions,
        private StudioCoreCatalog $core,
        private StudioBlockRendererRuntime $runtime,
        private Translator $translator,
        private ?StudioPublishedCompositionGuard $guard = null,
    ) {
    }

    /**
     * Run one authoring operation against a single contribution projection.
     *
     * The deployment document, a target resolution, a started session and a save each read the locks,
     * payloads, dependencies and generation more than once; inside this call they all derive from one
     * renderer registry decision, so a document can never pair payloads from one projection with the
     * generation of another.
     *
     * @template T
     *
     * @param   callable(): T  $operation  The authoring operation to run.
     *
     * @return  T  Whatever the operation returned, passed back unchanged.
     *
     * @since   2.0.0
     */
    public function consistently(callable $operation): mixed
    {
        return $this->runtime->consistently($operation);
    }

    /**
     * Require live renderer and field compatibility for every block sent to the canvas.
     *
     * @param   SiteContext  $site       Authorized site.
     * @param   stdClass     $blueprint  Layout with only its composed locks.
     * @param   stdClass     $model      Authorized working model.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function assertPreview(SiteContext $site, stdClass $blueprint, stdClass $model): void
    {
        if ($this->guard === null) {
            throw new StudioPublishedBlueprintMismatch();
        }
        $this->guard->assertPreview($site, $blueprint, $model);
    }

    /**
     * Every exact block lock a contextual session offers, in type order.
     *
     * @param   bool  $sitePage  Use Studio's production sections and their native child blocks.
     *
     * @return  list<stdClass>  `{type, version, revision}` locks.
     *
     * @throws  LogicException  When an App block reuses a first-party type at another coordinate.
     *
     * @since   2.0.0
     */
    public function blockLocks(bool $sitePage = false): array
    {
        $locks = $this->sessionLocks($this->projection()->blockLocks);
        if ($sitePage) {
            // Native pages keep their original layout locks. Hosted layouts also accept App field blocks.
            foreach ($this->core->productionDefinitions as $type => $block) {
                $locks[$type] = (object) [
                    'type' => $type, 'version' => $block->version, 'revision' => $block->revision,
                ];
            }
        }

        return array_values($locks);
    }

    /**
     * Build the exact lookup used both for the hosted session and the saved lock comparison.
     *
     * @param   list<stdClass>  $renderable  Renderable locks in this projection.
     *
     * @return  array<string, stdClass>  Session locks by block type.
     *
     * @throws  LogicException  When an App block reuses a first-party type at another coordinate.
     *
     * @since   2.0.0
     */
    private function sessionLocks(array $renderable): array
    {
        $locks = [];
        foreach ($this->core->blockCoordinates() as $coordinate) {
            $locks[$coordinate->type] = (object) [
                'type' => $coordinate->type,
                'version' => $coordinate->version,
                'revision' => $coordinate->revision,
            ];
        }
        foreach ($renderable as $lock) {
            $type = $lock->type;
            if (!is_string($type)) {
                continue;
            }
            $existing = $locks[$type] ?? null;
            if ($existing === null) {
                $locks[$type] = $lock;
                continue;
            }
            if ($existing->version !== $lock->version || $existing->revision !== $lock->revision) {
                throw new LogicException(sprintf(
                    'The App block %s is declared at a coordinate the pinned Studio release does not compile in.',
                    $type,
                ));
            }
        }
        ksort($locks, SORT_STRING);

        return $locks;
    }

    /**
     * The block locks this deployment can render in preview and on the public site.
     *
     * The session locks the whole compiled first-party catalog so every block can be authored, but a
     * reusable type's stored Blueprint may only compose blocks the App's trusted renderer runtime renders:
     * a published composition is refused rather than silently degraded when a block has no renderer.
     *
     * @param   bool  $sitePage  Check the locks for a native website layout.
     *
     * @return  list<stdClass>  Exact `{type, version, revision}` locks with a live renderer.
     *
     * @since   2.0.0
     */
    public function renderableBlockLocks(bool $sitePage = false): array
    {
        $registry = $this->runtime->registry();

        return array_values(array_filter(
            $this->blockLocks($sitePage),
            static fn (stdClass $lock): bool => is_string($lock->type)
                && is_string($lock->version)
                && is_string($lock->revision)
                && $registry->supports(
                    new \Kumwe\Producer\Render\BlockCoordinate($lock->type, $lock->version, $lock->revision),
                ),
        ));
    }

    /**
     * Offer a signed block upgrade only to an authorized item editor, after full publication checks.
     *
     * @param   SiteContext                    $site       Authorized site.
     * @param   ContentStudioAuthoringSession  $session    Authorized target and current permissions.
     * @param   stdClass                       $blueprint  Exact persisted layout.
     *
     * @return  ?stdClass  Validated draft or null to keep the stored layout and its existing diagnostics.
     *
     * @since   2.0.0
     */
    public function migrationDraft(
        SiteContext $site,
        ContentStudioAuthoringSession $session,
        stdClass $blueprint,
    ): ?stdClass {
        if (
            $session->binding === null || $this->guard === null
            || !in_array(ContentStudioAuthoringService::EDIT_BLUEPRINT, $session->permissions, true)
        ) {
            return null;
        }
        $draft = ContentStudioBlockMigration::propose($blueprint, $session->binding, $this->projection());
        if ($draft === null) {
            return null;
        }
        try {
            $this->guard->assertCompatible($site, $draft);
        } catch (
            StudioPublishedBlueprintMismatch | StudioPublishedModelMismatch
            | StudioCompositionThemeMismatch | StudioPublishedBlockRendererUnavailable
        ) {
            return null;
        }

        return $draft;
    }

    /**
     * Studio checks newly inserted nodes against the open Blueprint. Give that editing copy the
     * full authorized palette, including after a save, while retaining narrow persisted locks.
     * Never obscure a missing, mismatched or withdrawn coordinate with a live replacement.
     *
     * @param   stdClass      $blueprint    Layout handed to the session.
     * @param   list<string>  $permissions  Current session permissions.
     *
     * @return  stdClass  Session copy or the original when the layout cannot be edited.
     *
     * @since   2.0.0
     */
    public function editingBlueprint(stdClass $blueprint, array $permissions): stdClass
    {
        $lock = $blueprint->dependencyLock ?? null;
        if (
            !$lock instanceof stdClass
            || !in_array(ContentStudioAuthoringService::EDIT_BLUEPRINT, $permissions, true)
            || $this->blockIssues($blueprint) !== []
        ) {
            return $blueprint;
        }
        $copy = clone $blueprint;
        $copy->dependencyLock = clone $lock;
        $copy->dependencyLock->blocks = $this->blockLocks(StudioContentCompositionService::sitePage($blueprint));

        return $copy;
    }

    /**
     * Explain saved locks the live deployment cannot reproduce, without offering a replacement.
     *
     * Check the whole dependency lock, including unused members that Studio also requires at start.
     * Only coordinates already present in the selected Blueprint reach the editor. An empty report
     * confers no admission: every operation still verifies its own dependencies and authority.
     *
     * @param   stdClass  $blueprint  Exact saved type or item layout for this authorized session.
     *
     * @return  list<array{type: string, version: string, revision: string, reason: string}>  Saved lock issues.
     *
     * @throws  LogicException  When the saved lock structure is corrupt.
     *
     * @since   2.0.0
     */
    public function blockIssues(stdClass $blueprint): array
    {
        $dependencyLock = $blueprint->dependencyLock ?? null;
        $blocks = $dependencyLock instanceof stdClass ? $dependencyLock->blocks ?? null : null;
        if (!is_array($blocks) || !array_is_list($blocks)) {
            throw new LogicException('The saved Blueprint block locks are unavailable.');
        }
        $projection = $this->projection();
        $sitePage = StudioContentCompositionService::sitePage($blueprint);
        $session = array_column($this->blockLocks($sitePage), null, 'type');
        $renderable = array_column($this->renderableBlockLocks($sitePage), null, 'type');
        $issues = [];
        foreach ($blocks as $lock) {
            if (
                !$lock instanceof stdClass
                || !is_string($lock->type ?? null)
                || !is_string($lock->version ?? null)
                || !is_string($lock->revision ?? null)
                || (property_exists($lock, 'integrity') && !is_string($lock->integrity))
            ) {
                throw new LogicException('The saved Blueprint contains an invalid block lock.');
            }
            $type = $lock->type;
            $version = $lock->version;
            $revision = $lock->revision;
            $known = $session[$type] ?? $projection->blockDefinitions[$type] ?? null;
            $reason = match (true) {
                $known === null => 'unavailable',
                $version !== $known->version => 'version',
                $revision !== $known->revision => 'revision',
                !isset($renderable[$type]) => 'renderer',
                ($lock->integrity ?? null) !== ($session[$type]->integrity ?? null) => 'integrity',
                default => null,
            };
            if ($reason !== null) {
                $issues[] = [
                    'type' => $type,
                    'version' => $version,
                    'revision' => $revision,
                    'reason' => $reason,
                ];
            }
        }

        return $issues;
    }

    /**
     * Canonical documents the browser must admit for this target.
     *
     * Documents whose coordinates the pinned module already compiles in are never shipped twice, and
     * field adapters require an explicit site and type binding to the active owner. Studio renders a
     * contribution's labels by their default text, so the App's own field blocks and pattern are shipped with
     * that text in the interface locale; extension documents keep the text their owner declared.
     *
     * @param   ?ContentStudioTargetBinding  $binding   Admitted field adapters for this target.
     * @param   bool                         $sitePage  Omit patterns that require hosted section locks.
     *
     * @return  list<stdClass>  Canonical block definitions, patterns and admitted adapters in identity order.
     *
     * @since   2.0.0
     */
    public function contributionPayloads(?ContentStudioTargetBinding $binding = null, bool $sitePage = false): array
    {
        $payloads = [];
        if ($binding === null) {
            // Creation resolves the concrete type after deployment. Studio admits the exact pattern
            // dependencies here and the Content workspace offers it on the matching model only.
            $payloads['pattern' . "\0" . 'core/pattern-invoice'] = StudioInvoicePattern::create(
                $this->core,
                $sitePage,
                $this->translator->translate('core.administrator.content_form.studio_pattern_invoice'),
            );
        }
        foreach ($binding->fieldAdapters ?? [] as $adapter) {
            $payloads['field-adapter' . "\0" . $adapter->identity()] = $adapter->document();
        }
        foreach ($this->projection()->documents as $document) {
            $kind = $document->kind ?? null;
            if ($kind === 'block-definition') {
                $type = $document->type ?? null;
                if (is_string($type) && !$this->core->hasBlock($type)) {
                    $payloads['block-definition' . "\0" . $type] = $this->localized($document);
                }
                continue;
            }
            if ($kind === 'pattern' && !$sitePage) {
                $id = $document->id ?? null;
                if (is_string($id) && !$this->core->hasPattern($id)) {
                    $payloads['pattern' . "\0" . $id] = $this->localized($document);
                }
            }
        }
        ksort($payloads, SORT_STRING);

        return array_values($payloads);
    }

    /**
     * The exact contribution dependencies the Content authoring target declares.
     *
     * @param   ?ContentStudioTargetBinding  $binding   Admitted extension owner or null for core.
     * @param   bool                         $sitePage  Require only the payloads used by native pages.
     *
     * @return  list<stdClass>  Schema-valid contribution dependencies, all required.
     *
     * @throws  LogicException  When a child type named by the layout options cannot be resolved.
     *
     * @since   2.0.0
     */
    public function contributionDependencies(?ContentStudioTargetBinding $binding = null, bool $sitePage = false): array
    {
        $dependencies = [];
        $blockTypes = [];
        foreach ($this->contributionPayloads($binding, $sitePage) as $payload) {
            $kind = $payload->kind;
            $id = $kind === 'block-definition' ? $payload->type : $payload->id;
            $version = $payload->version ?? null;
            if (!is_string($kind) || !is_string($id) || !is_string($version)) {
                continue;
            }
            if ($kind === 'block-definition') {
                $blockTypes[] = $id;
            }
            $dependencies[] = (object) [
                'kind' => $kind,
                'id' => $id,
                'versions' => $version,
                'required' => true,
            ];
        }
        // Studio builds the starter trees from the pinned browser module.
        // Admit their exact versions without duplicating them in deployment JSON.
        foreach ($this->patterns($sitePage) as $pattern) {
            $dependencies[] = (object) [
                'kind' => 'pattern',
                'id' => $pattern->id,
                'versions' => $pattern->version,
                'required' => true,
            ];
        }

        if (array_diff(StudioContentFieldBlockRenderer::BLOCK_TYPES, $blockTypes) !== []) {
            throw new LogicException('A Studio layout child is unavailable as a required block definition.');
        }

        return $dependencies;
    }

    /**
     * Match each production pattern to the selected layout family.
     *
     * @param   bool  $sitePage  Use the original native layout coordinates.
     *
     * @return  list<stdClass>  Exact pattern coordinates.
     *
     * @since   2.0.0
     */
    private function patterns(bool $sitePage): array
    {
        $patterns = [];
        foreach ($this->core->patterns as $native) {
            $id = $native->id;
            $pattern = !$sitePage && is_string($id) ? $this->core->hostedPatterns[$id] ?? $native : $native;
            $patterns[] = (object) ['id' => $id, 'version' => $pattern->version, 'revision' => $pattern->revision];
        }

        return $patterns;
    }

    /**
     * The immutable generation label binding the bundle and locks the session was opened with.
     *
     * @param   ?ContentStudioTargetBinding  $binding   Owner whose adapters enter the generation.
     * @param   bool                         $sitePage  Bind the generation to the native page catalogue.
     *
     * @return  string  Stable label that changes whenever a lock or payload changes.
     *
     * @since   2.0.0
     */
    public function contributionGeneration(?ContentStudioTargetBinding $binding = null, bool $sitePage = false): string
    {
        return 'contributions-' . substr(hash('sha256', CanonicalJson::stringify((object) [
            'blocks' => $this->blockLocks($sitePage),
            'coreLayout' => $sitePage ? null : $this->core->coreLayout,
            'patterns' => $this->patterns($sitePage),
            'payloads' => $this->contributionPayloads($binding, $sitePage),
            'release' => $this->core->release,
        ])), 0, 24);
    }

    /**
     * The Content authoring target declaration bound to this catalog.
     *
     * @param   ?ContentStudioTargetBinding  $binding   Admitted owner or null for core.
     * @param   bool                         $sitePage  Limit this page's layout and values to item saves.
     *
     * @return  stdClass  Schema-valid `authoring-target` declaration.
     *
     * @since   2.0.0
     */
    public function declaration(?ContentStudioTargetBinding $binding = null, bool $sitePage = false): stdClass
    {
        $target = $binding?->declaration() ?? ContentStudioAuthoringDocuments::declaration();
        $target->contributionDependencies = $this->contributionDependencies($binding, $sitePage);
        if ($sitePage) {
            // The row-specific fields describe this entry only. Never publish them as a shared Content type.
            $target->modes = ['blueprint', 'content'];
            $target->saveOutcomes = ['save-item'];
        } else {
            $target->coreLayout = $this->core->coreLayout;
        }

        return $target;
    }

    /**
     * Copy one canonical document with the App's own message references in the interface locale.
     *
     * @param   stdClass  $document  Canonical contribution document, or one object inside it.
     *
     * @return  stdClass  Deep copy whose App-owned labels carry interface-locale default text.
     *
     * @since   2.0.0
     */
    private function localized(stdClass $document): stdClass
    {
        $copy = new stdClass();
        foreach (get_object_vars($document) as $name => $value) {
            $copy->{$name} = $this->localizedValue($value);
        }
        $key = $copy->key ?? null;
        $text = $copy->defaultMessage ?? null;
        if (is_string($key) && is_string($text)) {
            $copy->defaultMessage = $this->paletteText($key) ?? $text;
        }

        return $copy;
    }

    /**
     * Copy one member of a canonical document, localizing the App-owned message references inside it.
     *
     * @param   mixed  $value  Member value.
     *
     * @return  mixed  Deep copy.
     *
     * @since   2.0.0
     */
    private function localizedValue(mixed $value): mixed
    {
        if ($value instanceof stdClass) {
            return $this->localized($value);
        }

        return is_array($value) ? array_map(fn (mixed $item): mixed => $this->localizedValue($item), $value) : $value;
    }

    /**
     * The interface-locale text of one App-owned contextual palette message, or null for any other key.
     *
     * @param   string  $key  Canonical message key.
     *
     * @return  string|null  Translated default text.
     *
     * @since   2.0.0
     */
    private function paletteText(string $key): ?string
    {
        return match ($key) {
            'core.composition/field-text' => $this->translator->translate(
                'core.administrator.content_form.studio_block_text',
            ),
            'core.composition/field-rich-text' => $this->translator->translate(
                'core.administrator.content_form.studio_block_rich_text',
            ),
            'core.composition/field-integer' => $this->translator->translate(
                'core.administrator.content_form.studio_block_integer',
            ),
            'core.composition/field-decimal' => $this->translator->translate(
                'core.administrator.content_form.studio_block_decimal',
            ),
            'core.composition/field-boolean' => $this->translator->translate(
                'core.administrator.content_form.studio_block_yes_or_no',
            ),
            'core.composition/field-date' => $this->translator->translate(
                'core.administrator.content_form.studio_block_date',
            ),
            'core.composition/field-date-time' => $this->translator->translate(
                'core.administrator.content_form.studio_block_date_and_time',
            ),
            'core.composition/field-media' => $this->translator->translate(
                'core.administrator.content_form.studio_block_media',
            ),
            'core.composition/field-resource' => $this->translator->translate(
                'core.administrator.content_form.studio_block_resource',
            ),
            'core.composition/value' => $this->translator->translate(
                'core.administrator.content_form.studio_block_value',
            ),
            'core.composition/keyboard' => $this->translator->translate(
                'core.administrator.content_form.studio_block_keyboard',
            ),
            'core.composition/pattern' => $this->translator->translate(
                'core.administrator.content_form.studio_pattern_empty_section',
            ),
            default => null,
        };
    }

    /**
     * Project the App's live contributions for the contextual renderers without an actor filter.
     *
     * @return  \Kumwe\App\Studio\Application\Composition\StudioCompositionContributionProjection  Snapshot.
     *
     * @since   2.0.0
     */
    private function projection(): \Kumwe\App\Studio\Application\Composition\StudioCompositionContributionProjection
    {
        return $this->contributions->project([], ContentStudioAuthoringService::RENDERERS);
    }
}
