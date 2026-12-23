<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Architecture;

use PHPUnit\Framework\Attributes\CoversNothing;
use PHPUnit\Framework\TestCase;

/**
 * Keeps AP-7 composition owner-bound, POST-provisioned and on the published Studio seams.
 *
 * @since  2.0.0
 */
#[CoversNothing]
final class StudioCompositionAuthoringBoundaryTest extends TestCase
{
    /**
     * The read projection remains immutable while provisioning uses its separate write contract.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testBlueprintBindingWriteDoesNotWidenTheAP2ReadPort(): void
    {
        $reader = $this->contents('src/Studio/Application/Projection/ContentProjectionBindingRepository.php');
        $writer = $this->contents('src/Studio/Application/Composition/ContentBlueprintBindingStore.php');
        $service = $this->contents('src/Studio/Application/Composition/StudioContentCompositionService.php');

        self::assertStringNotContainsString('function add(', $reader);
        self::assertStringContainsString('function add(ContentBlueprintBinding $binding)', $writer);
        self::assertStringContainsString('$this->transactions->transactional(', $service);
        self::assertStringContainsString('$this->artifacts->store($artifact, null)', $service);
        self::assertStringContainsString('$this->bindingStore->add($binding)', $service);
        self::assertLessThan(
            strpos($service, '$this->bindingStore->add($binding)'),
            strpos($service, '$this->artifacts->store($artifact, null)'),
        );
    }

    /**
     * The Blueprint primitive stays protected but is no longer the normal Content-authoring entry.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testCompositionRoutePreservesReadOnlyGetAndProtectedPost(): void
    {
        $container = $this->contents('src/Kernel/ContainerFactory.php');
        $handler = $this->contents('src/Administrator/Http/Handler/AdministratorStudioCompositionHandler.php');
        $catalogue = $this->contents('templates/administrator/content-models.twig');
        $editor = $this->contents('templates/administrator/content-form.twig');
        $editorHandler = $this->contents(
            'src/Administrator/Http/Handler/AdministratorContentEditorHandler.php',
        );
        $authority = $this->contents('docs/studio-composition-authoring.md');
        $normalizedAuthority = preg_replace('/\s+/', ' ', $authority);
        self::assertIsString($normalizedAuthority);

        self::assertSame(2, substr_count(
            $container,
            "'/administrator/content-models/{id}/versions/{version}/composition'",
        ));
        self::assertStringContainsString(
            '[AdministratorCsrfMiddleware::class, AdministratorStudioCompositionHandler::class]',
            $container,
        );
        // The two browser routes and the two machine routes over the same service demand the same pair.
        self::assertSame(4, substr_count($container, "'content.read', 'studio.mode.blueprint'"));
        self::assertSame(2, substr_count(
            $container,
            "'/api/v1/content-types/{id}/versions/{version}/composition'",
        ));
        self::assertStringContainsString("strtoupper(\$request->getMethod()) === 'POST'", $handler);
        self::assertStringContainsString('$this->compositions->provision(', $handler);
        self::assertStringContainsString('new RedirectResponse($path, 303)', $handler);
        self::assertStringContainsString('$this->compositions->find(', $handler);
        self::assertStringContainsString("StudioReleaseRecord::class", $container);
        self::assertStringContainsString("'release' => \$this->studioRelease->release", $handler);
        self::assertLessThan(
            strpos($handler, '$this->compositions->find('),
            strpos($handler, "strtoupper(\$request->getMethod()) === 'POST'"),
        );
        self::assertStringNotContainsString(
            '/versions/{{ type.version }}/composition',
            $catalogue,
        );
        self::assertStringContainsString('data-studio-authoring-fallback', $editor);
        self::assertStringContainsString('data-studio-authoring-fallback-form', $editor);
        self::assertStringContainsString("'studio_authoring' => \$studioAuthoring", $editorHandler);
        self::assertStringNotContainsString('<kumwe-studio-contextual', $editor);
        self::assertStringContainsString('Configuration-first deployment boundary', $authority);
        self::assertStringContainsString(
            'browser code receives the resolved URLs and never constructs them',
            $authority,
        );
        self::assertStringContainsString(
            'must never be converted into standalone/offline success',
            $normalizedAuthority,
        );
    }

    /**
     * The browser uses the exact save/preview lifecycle and wires the authorized resource port.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testBrowserSurfaceUsesPublishedLifecycleSeams(): void
    {
        $main = $this->contents('assets/administrator/main.ts');
        $surface = $this->contents('assets/administrator/components/studio-composition.ts');
        $canvas = $this->contents('assets/administrator/components/studio-canvas.ts');
        $frame = $this->contents('assets/administrator/components/studio-preview-frame.ts');
        $adapter = $this->contents('assets/administrator/components/studio-host-adapter.ts');
        $contributions = $this->contents('assets/administrator/components/studio-contributions.ts');
        $template = $this->contents('templates/administrator/studio-composition.twig');
        $vite = $this->contents('vite.config.ts');
        $localization = $this->contents('tools/sync-studio-localization.mjs');

        self::assertStringContainsString("querySelector('[data-studio-composition]')", $main);
        self::assertStringContainsString("import('./components/studio-composition')", $main);
        self::assertStringContainsString('__KUMWE_STUDIO_RELEASE__', $surface);
        self::assertStringContainsString('resources/studio-contract/studio-release.json', $vite);
        self::assertStringContainsString('resources/studio-contract/studio-release.json', $localization);
        self::assertStringContainsString('shell.markSaved(accepted.revision, acceptedStateVersion)', $surface);
        self::assertStringContainsString('await shell.updateComplete', $surface);
        self::assertStringContainsString('if (handle.session.dirty)', $surface);
        foreach ([$surface, $canvas] as $editor) {
            self::assertStringContainsString("from './studio-preview-frame'", $editor);
            self::assertStringContainsString('await loadPreviewFrame(', $editor);
            self::assertStringContainsString('measurePreviewFrame(', $editor);
        }
        self::assertStringContainsString('location.pathname !== url.pathname', $frame);
        self::assertStringContainsString('shell.refreshPreviewGeometry()', $surface);
        self::assertStringContainsString('element.getClientRects()', $frame);
        self::assertStringContainsString('const sequence = documentSequence;', $surface);
        self::assertStringContainsString('createStagingPreviewFrame(activeFrame)', $surface);
        self::assertStringContainsString('const attempts = new Set<PreviewRenderAttempt>()', $surface);
        self::assertStringContainsString("sessionState: boot.status === 'draft' ? 'editable' : 'read-only'", $surface);
        self::assertStringContainsString('adapter.artifact.publish(reference, context)', $surface);
        self::assertStringContainsString('adapter.artifact.unpublish(reference, context)', $surface);
        self::assertStringContainsString("operation === 'cancel'", $adapter);
        self::assertStringContainsString("window.addEventListener('beforeunload', markUnloading", $adapter);
        self::assertStringContainsString("window.addEventListener('pagehide', markUnloading", $adapter);
        self::assertStringContainsString("window.addEventListener('pageshow', () => { unloading = false; })", $adapter);
        self::assertStringContainsString(
            "keepalive: port === 'preview' && operation === 'cancel' && unloading",
            $adapter,
        );
        self::assertStringContainsString('runtime.activate(contributionOwner, contributionSet', $contributions);
        self::assertStringNotContainsString("trustedOwner === 'core'", $contributions);
        self::assertStringNotContainsString("type.startsWith('studio.core/')", $contributions);
        self::assertStringContainsString("slot=\"preview\"", $template);
        self::assertStringContainsString('sandbox="allow-same-origin"', $template);
        self::assertStringContainsString('data-studio-publish', $template);
        self::assertStringContainsString('data-studio-unpublish', $template);
        self::assertStringContainsString('adapter.resource = {', $adapter);
        self::assertStringContainsString("call('resource', 'search'", $adapter);
    }

    /**
     * Read one required repository-relative source file.
     *
     * @param   string  $path  Repository-relative source path.
     *
     * @return  string  Required source bytes.
     *
     * @since   2.0.0
     */
    private function contents(string $path): string
    {
        $contents = file_get_contents(dirname(__DIR__, 2) . '/' . $path);
        self::assertIsString($contents, sprintf('Could not read %s.', $path));

        return $contents;
    }
}
