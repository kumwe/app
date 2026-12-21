<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Authoring;

use Kumwe\App\Extension\Application\ExtensionExecutionGate;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\BusinessSurface\Presentation\Field\SdkFieldConfigurationAdmission;
use Kumwe\App\Extension\Contribution\StudioPreviewRendererContribution;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringCatalog;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringService;
use Kumwe\App\Studio\Application\Composition\StudioCompositionContributionCatalog;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\App\Studio\Application\Rendering\StudioContentFieldBlockRenderer;
use Kumwe\App\Tests\Support\InterfaceTranslation;
use Kumwe\App\Tests\Support\TrustFencedStudioPreviewRenderers;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionDocument;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionKind;
use Kumwe\Extension\Spi\Contribution\CompositionHostBinding;
use Kumwe\Contribution\ContributionOwner;
use Kumwe\Extension\Spi\Studio\Application\Preview\StudioPreviewBindingResult;
use Kumwe\Extension\Spi\Studio\Application\Preview\StudioPreviewBlock;
use Kumwe\Extension\Spi\Studio\Application\Preview\StudioPreviewBlockFragment;
use Kumwe\Extension\Spi\Studio\Application\Preview\StudioPreviewBlockRenderer;
use Kumwe\Producer\Canonical\CanonicalJson;
use Kumwe\Producer\Schema\StudioContractResources;
use LogicException;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;

/**
 * Proves the authoring catalogue's block locks are the pinned core coordinates plus the App's active
 * contributions, and that a contribution declaring a core block at another coordinate is refused rather
 * than silently shadowing what the pinned Studio release compiles in.
 *
 * @since  2.0.0
 */
#[CoversClass(ContentStudioAuthoringCatalog::class)]
final class ContentStudioAuthoringCatalogTest extends TestCase
{
    use TrustFencedStudioPreviewRenderers;

    /**
     * The core coordinates come first and an active extension block joins them exactly once, while the core
     * blocks never become contribution payloads because the pinned release compiles them in already.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testCoreCoordinatesAndActiveContributionsFormTheLocks(): void
    {
        $registries = new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        );
        self::contributeBlock($registries, 'acme.shop/grid', '1.0.0');
        $catalog = self::catalog($registries);

        $locks = $catalog->blockLocks();
        $types = array_map(static fn (stdClass $lock): string => $lock->type, $locks);
        self::assertSame($types, array_values(array_unique($types)));
        self::assertContains('studio.core/accordion', $types);
        self::assertContains('acme.shop/grid', $types, json_encode($types, JSON_THROW_ON_ERROR));
        $payloadTypes = array_map(
            static fn (stdClass $payload): string => $payload->type ?? '',
            array_values(array_filter(
                $catalog->contributionPayloads(),
                static fn (stdClass $payload): bool => ($payload->kind ?? null) === 'block-definition',
            )),
        );
        self::assertNotContains('studio.core/accordion', $payloadTypes);
        self::assertNotContains('studio.core/section', $payloadTypes);

        $target = $catalog->declaration();
        $core = StudioCoreCatalog::bundled();
        self::assertEquals($core->coreLayout, $target->coreLayout);
        self::assertNotContains('acme.shop/grid', $target->coreLayout->acceptedChildTypes);
        $required = [];
        foreach ($target->contributionDependencies as $dependency) {
            if ($dependency->kind === 'block-definition' && $dependency->required) {
                $required[] = $dependency->id;
            }
        }
        self::assertSame([], array_diff($target->coreLayout->acceptedChildTypes, $required));
        self::assertSame([], array_diff($target->coreLayout->acceptedChildTypes, $payloadTypes));
        foreach ($catalog->contributionPayloads() as $payload) {
            if (($payload->id ?? null) === 'core/pattern-empty-section') {
                self::assertSame(
                    $core->layoutDefinitions['studio.core/section']->revision,
                    $payload->blockDependencies[0]->revision,
                );
                self::assertSame('pattern-r2', $payload->revision);
            }
        }
    }

    /**
     * Both targets resolve all production patterns without shipping a duplicate native version.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testEveryProductionPatternUsesTheTargetLayoutFamily(): void
    {
        $catalog = self::catalog(new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        ));
        $core = StudioCoreCatalog::bundled();
        foreach ([false, true] as $sitePage) {
            $locks = array_column($catalog->blockLocks($sitePage), null, 'type');
            $payloads = array_column($catalog->contributionPayloads(sitePage: $sitePage), null, 'id');
            $dependencies = [];
            foreach ($catalog->declaration(sitePage: $sitePage)->contributionDependencies as $dependency) {
                if ($dependency->kind === 'pattern' && $core->hasPattern($dependency->id)) {
                    self::assertTrue($dependency->required);
                    self::assertArrayNotHasKey($dependency->id, $dependencies);
                    $dependencies[$dependency->id] = $dependency->versions;
                }
            }
            self::assertCount(10, $dependencies);
            foreach ($core->patterns as $native) {
                $id = $native->id;
                if ($sitePage || !isset($core->hostedPatterns[$id])) {
                    self::assertSame($native->version, $dependencies[$id]);
                    self::assertArrayNotHasKey($id, $payloads);
                    continue;
                }
                self::assertArrayNotHasKey($id, $payloads);
                self::assertSame($core->hostedPatterns[$id]->version, $dependencies[$id]);
                self::assertNotSame($native->version, $dependencies[$id]);
                foreach ($core->hostedPatterns[$id]->blockDependencies as $required) {
                    self::assertEquals($locks[$required->type], $required);
                }
            }
        }
    }

    /**
     * Only unavailable saved coordinates reach the page, in lock order, without altering the document.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testSavedBlockIssuesFollowTheHostedLockAndRendererDecisions(): void
    {
        $registries = new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        );
        $catalog = self::catalog($registries);
        $locks = array_column($catalog->blockLocks(), null, 'type');
        $unknown = (object) ['type' => 'acme.shop/grid', 'version' => '1.0.0', 'revision' => 'grid-r1'];
        $old = clone $locks['core/field-text'];
        $old->version = '0.9.0';
        $stale = clone $locks['core/field-integer'];
        $stale->revision = 'field-r0';
        $integrity = clone $locks['core/field-boolean'];
        $integrity->integrity = 'sha256-' . base64_encode(hash('sha256', 'old', true));
        $unsupported = $locks['studio.core/accordion'];
        $saved = (object) ['dependencyLock' => (object) ['blocks' => [
            $unknown,
            $old,
            $stale,
            $locks['core/field-date'],
            $integrity,
            $unsupported,
        ]]];
        $before = CanonicalJson::stringify($saved);
        self::assertSame([
            [...(array) $unknown, 'reason' => 'unavailable'],
            [...(array) $old, 'reason' => 'version'],
            [...(array) $stale, 'reason' => 'revision'],
            [...(array) $locks['core/field-boolean'], 'reason' => 'integrity'],
            [...(array) $unsupported, 'reason' => 'renderer'],
        ], $catalog->blockIssues($saved));
        $permissions = [ContentStudioAuthoringService::EDIT_BLUEPRINT];
        self::assertSame($saved, $catalog->editingBlueprint($saved, $permissions));
        self::assertSame($before, CanonicalJson::stringify($saved));

        $sparse = (object) ['dependencyLock' => (object) ['blocks' => [$locks['core/field-date']]]];
        self::assertSame($sparse, $catalog->editingBlueprint($sparse, []));
        $editing = $catalog->editingBlueprint($sparse, $permissions);
        self::assertEquals(array_values($locks), $editing->dependencyLock->blocks);
        self::assertSame([$locks['core/field-date']], $sparse->dependencyLock->blocks);
    }

    /**
     * A malformed persisted coordinate cannot be treated as a successful preflight.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMalformedStoredLockRefusesTheMount(): void
    {
        $catalog = self::catalog(new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        ));
        $lock = clone $catalog->blockLocks()[0];
        $lock->integrity = null;

        $this->expectException(LogicException::class);
        $catalog->blockIssues((object) ['dependencyLock' => (object) ['blocks' => [$lock]]]);
    }

    /**
     * A session cannot declare a slot child without a live required block definition.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMissingHostFieldsRefuseTheTarget(): void
    {
        $catalog = self::catalog(new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
            withCore: false,
        ));

        $this->expectException(LogicException::class);
        $this->expectExceptionMessage('required block definition');
        $catalog->declaration();
    }

    /**
     * One authoring operation derives every catalogue member from a single projection, even when the
     * owner's generation is withdrawn while it runs; outside an operation each member re-projects.
     *
     * This is the property the deployment document and `authoring/start` rely on: payloads, locks,
     * dependencies and generation must never mix a projection that saw the renderer with one that did not.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testOneOperationDerivesEveryMemberFromASingleProjection(): void
    {
        $current = true;
        $execution = $this->createStub(ExtensionExecutionGate::class);
        $execution->method('isCurrent')->willReturnCallback(static function () use (&$current): bool {
            return $current;
        });
        $registries = new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        );
        self::contributeBlock($registries, 'acme.shop/grid', '1.0.0', $execution);
        $catalog = self::catalog($registries);
        $trusted = $catalog->contributionGeneration();
        $trustedLocks = self::types($catalog->renderableBlockLocks());
        self::assertContains('acme.shop/grid', $trustedLocks);
        $grid = array_column($catalog->blockLocks(), null, 'type')['acme.shop/grid'];
        $saved = (object) ['dependencyLock' => (object) ['blocks' => [$grid]]];
        self::assertSame([], $catalog->blockIssues($saved));

        [$generation, $locks] = $catalog->consistently(
            static function () use ($catalog, &$current): array {
                $catalog->contributionPayloads();
                $current = false;

                return [$catalog->contributionGeneration(), self::types($catalog->renderableBlockLocks())];
            },
        );

        self::assertSame($trusted, $generation, 'A withdrawal inside the operation must not split its projection.');
        self::assertSame($trustedLocks, $locks);
        self::assertNotSame($trusted, $catalog->contributionGeneration(), 'The next operation must see it.');
        self::assertNotContains('acme.shop/grid', self::types($catalog->renderableBlockLocks()));
        self::assertSame([[
            ...(array) $grid,
            'reason' => 'renderer',
        ]], $catalog->blockIssues($saved));
    }

    /**
     * The App's own field blocks and pattern reach the palette in the interface locale, while any other owner's
     * labels, every lock and every coordinate stay exactly as declared.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testTheAppsOwnPaletteLabelsFollowTheInterfaceLocale(): void
    {
        $registries = new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        );
        self::contributeBlock($registries, 'acme.shop/grid', '1.0.0');
        $source = self::catalog($registries);
        $hebrew = self::catalog($registries, null, 'he');
        $labels = static function (ContentStudioAuthoringCatalog $catalog): array {
            $found = [];
            foreach ($catalog->contributionPayloads() as $payload) {
                $found[(string) ($payload->type ?? $payload->id ?? '')] = $payload;
            }

            return $found;
        };
        $english = $labels($source);
        $translated = $labels($hebrew);

        self::assertSame('Yes or no', $english['core/field-boolean']->label->defaultMessage);
        self::assertSame('כן או לא', $translated['core/field-boolean']->label->defaultMessage);
        self::assertSame('ערך', $translated['core/field-boolean']->ports[0]->label->defaultMessage);
        self::assertSame('core.composition/field-boolean', $translated['core/field-boolean']->label->key);
        self::assertSame('מקטע ריק', $translated['core/pattern-empty-section']->label->defaultMessage);
        // Localization keeps the inspector control a value port names, and adds none where it names none.
        foreach ([$english, $translated] as $payloads) {
            self::assertSame('core-block-r2', $payloads['core/field-text']->revision);
            self::assertSame(
                'studio.control/multi-line-text',
                $payloads['core/field-text']->ports[0]->authoring->control,
            );
            self::assertSame('studio.control/integer', $payloads['core/field-integer']->ports[0]->authoring->control);
            self::assertSame('studio.control/switch', $payloads['core/field-boolean']->ports[0]->authoring->control);
            self::assertObjectNotHasProperty('authoring', $payloads['core/field-decimal']->ports[0]);
            self::assertObjectNotHasProperty('authoring', $payloads['core/field-rich-text']->ports[0]);
        }
        foreach ($english as $identity => $payload) {
            if (!str_starts_with($identity, 'core/')) {
                self::assertEquals($payload, $translated[$identity], $identity . ' keeps its owner\'s labels.');
            }
        }
        self::assertSame(array_keys($english), array_keys($translated));
        self::assertEquals($source->blockLocks(), $hebrew->blockLocks());
        self::assertEquals($source->contributionDependencies(), $hebrew->contributionDependencies());
        self::assertNotSame($source->contributionGeneration(), $hebrew->contributionGeneration());
    }

    /**
     * The App's own core contribution declaring a core block at a coordinate the pinned release does not
     * compile in contradicts the immutable lock and is refused before any lock is handed out: the two
     * App-owned records must agree, and drift between them is a build failure, not a silent shadow.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testACoreBlockDeclaredAtAnotherCoordinateThanThePinnedReleaseIsRefused(): void
    {
        $path = dirname(__DIR__, 5) . '/resources/studio-contract/core-catalog.json';
        $record = json_decode((string) file_get_contents($path), true, 32, JSON_THROW_ON_ERROR);
        self::assertIsArray($record);
        $drifted = false;
        foreach ($record['blocks'] as $index => $block) {
            if (($block['type'] ?? null) === 'studio.core/section') {
                $record['blocks'][$index]['version'] = '9.9.9';
                foreach (['layoutDefinitions', 'productionDefinitions'] as $family) {
                    foreach ($record[$family] as $position => $definition) {
                        if ($definition['type'] === 'studio.core/section') {
                            $record[$family][$position]['version'] = '9.9.9';
                        }
                    }
                }
                foreach ($record['hostedPatterns'] as $pattern => $document) {
                    foreach ($document['blockDependencies'] as $position => $lock) {
                        if ($lock['type'] === 'studio.core/section') {
                            $record['hostedPatterns'][$pattern]['blockDependencies'][$position]['version'] = '9.9.9';
                        }
                    }
                }
                $drifted = true;
            }
        }
        self::assertTrue($drifted, 'The pinned core catalogue must list the section block.');
        $file = tempnam(sys_get_temp_dir(), 'kumwe-core-catalog-');
        self::assertIsString($file);
        self::assertNotFalse(file_put_contents($file, json_encode($record, JSON_THROW_ON_ERROR)));

        try {
            $catalog = self::catalog(
                new ExtensionContributionRegistrySet(
                    new DeterministicCanonicalEncoder(),
                    new SdkFieldConfigurationAdmission(),
                ),
                $file,
            );
            $this->expectException(LogicException::class);
            $this->expectExceptionMessage('studio.core/section is declared at a coordinate');
            $catalog->blockLocks();
        } finally {
            unlink($file);
        }
    }

    /**
     * Compose the authoring catalogue over the given registries and a core catalogue record.
     *
     * @param   ExtensionContributionRegistrySet  $registries  Live contribution registries.
     * @param   ?string                           $record      Core catalogue path; the pinned record by default.
     * @param   ?string                           $locale      Interface locale; the source locale by default.
     *
     * @return  ContentStudioAuthoringCatalog  Catalogue under test.
     *
     * @since   2.0.0
     */
    private static function catalog(
        ExtensionContributionRegistrySet $registries,
        ?string $record = null,
        ?string $locale = null,
    ): ContentStudioAuthoringCatalog {
        $runtime = new StudioBlockRendererRuntime($registries, new StudioContentFieldBlockRenderer());

        return new ContentStudioAuthoringCatalog(
            new StudioCompositionContributionCatalog($registries, $runtime),
            StudioCoreCatalog::fromFile(
                $record ?? dirname(__DIR__, 5) . '/resources/studio-contract/core-catalog.json',
                StudioContractResources::releaseRecord()->release(),
            ),
            $runtime,
            InterfaceTranslation::translator($locale),
        );
    }

    /**
     * Register one extension block definition with a preview renderer so it is an active contribution.
     *
     * @param   ExtensionContributionRegistrySet  $registries  Registries to contribute into.
     * @param   string                            $type        Block type the contribution declares.
     * @param   string                            $version     Block version the contribution declares.
     * @param   ?ExtensionExecutionGate           $execution   Generation gate the owner's renderer is
     *          fenced by; null for one that stays current.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    private static function contributeBlock(
        ExtensionContributionRegistrySet $registries,
        string $type,
        string $version,
        ?ExtensionExecutionGate $execution = null,
    ): void {
        $owner = ContributionOwner::extension('acme/shop');
        $document = json_decode(
            StudioContractResources::testkitBytes('fixtures/block.grid.example.json'),
            false,
            32,
            JSON_THROW_ON_ERROR,
        );
        self::assertInstanceOf(stdClass::class, $document);
        $document->type = $type;
        $document->version = $version;
        $document->owner = (object) ['id' => 'acme.shop/blocks', 'version' => '1.0.0'];
        $document->rendererRequirements = [
            (object) ['surface' => 'web', 'capability' => 'acme.shop/web-grid', 'versions' => '^1.0.0'],
            (object) ['surface' => 'preview', 'capability' => 'acme.shop/preview-grid', 'versions' => '^1.0.0'],
        ];
        $canonical = new CanonicalCompositionDocument(
            CanonicalCompositionKind::BlockDefinition,
            CanonicalJson::stringify($document),
        );
        $binding = new CompositionHostBinding(
            CanonicalCompositionKind::BlockDefinition,
            $type,
            'acme.shop/grid-preview',
            'acme.shop.catalog.edit',
        );
        $registries->canonicalCompositionDocuments()->register($owner, $canonical);
        $registries->compositionHostBindings()->register($owner, $binding);
        $preview = new class implements StudioPreviewBlockRenderer {
            /**
             * Emit a fixed placeholder fragment regardless of block, binding or viewport.
             *
             * @param   StudioPreviewBlock          $block     Immutable copied contributed input.
             * @param   StudioPreviewBindingResult  $binding   Authorized binding projection.
             * @param   string                      $viewport  Active semantic viewport.
             *
             * @return  StudioPreviewBlockFragment  Constant placeholder fragment.
             *
             * @since   2.0.0
             */
            public function render(
                StudioPreviewBlock $block,
                StudioPreviewBindingResult $binding,
                string $viewport,
            ): StudioPreviewBlockFragment {
                unset($block, $binding, $viewport);

                return new StudioPreviewBlockFragment('div', 'acme-shop-grid', '');
            }
        };
        $registries->studioPreviewRenderers()->register(
            $owner,
            new StudioPreviewRendererContribution($owner, '1.0.0', $canonical, $binding),
            self::trustFencedPreviewRenderer($preview, 'acme/shop', $execution),
        );
    }

    /**
     * Project block locks to their type names, in catalogue order.
     *
     * @param   list<stdClass>  $locks  `{type, version, revision}` locks.
     *
     * @return  list<mixed>  The type of each lock.
     *
     * @since   2.0.0
     */
    private static function types(array $locks): array
    {
        return array_map(static fn (stdClass $lock): mixed => $lock->type ?? null, $locks);
    }
}
