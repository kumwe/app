<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Demo\Infrastructure;

use Kumwe\App\BusinessSurface\Presentation\Field\SdkFieldConfigurationAdmission;
use Kumwe\App\Demo\Infrastructure\DemoStudioPage;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\Media\Infrastructure\FilesystemMediaStorage;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\App\Studio\Application\Projection\StudioPageLinks;
use Kumwe\App\Studio\Application\Projection\StudioPageProjection;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\App\Studio\Application\Rendering\StudioContentFieldBlockRenderer;
use Kumwe\App\Studio\Application\Rendering\StudioRenderResultAdmission;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewIdentity;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Render\BlockCoordinate;
use Kumwe\Producer\Render\CompositionRenderer;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Render the bundled documentation profile through the exact Studio palette used at install time.
 *
 * @since  2.0.0
 */
#[CoversClass(DemoStudioPage::class)]
final class DemoStudioPageTest extends TestCase
{
    /**
     * Every website entry has the same visible content in preview and published output. The preview
     * carries a selection marker for every nested block and the public document carries none.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testEveryBundledPageRendersWithItsHeadingLinksMediaAndPreviewMarkers(): void
    {
        $root = dirname(__DIR__, 4);
        $json = file_get_contents($root . '/resources/demo/content/documentation.json');
        self::assertIsString($json);
        $pages = json_decode($json, true, 64, JSON_THROW_ON_ERROR)['content'];
        self::assertCount(28, $pages);
        $catalog = StudioCoreCatalog::bundled();
        $runtime = new StudioBlockRendererRuntime(
            new ExtensionContributionRegistrySet(
                new DeterministicCanonicalEncoder(),
                new SdkFieldConfigurationAdmission(),
            ),
            new StudioContentFieldBlockRenderer(),
            $catalog,
        );
        $registry = $runtime->registry();
        $locks = [];
        foreach ($catalog->productionDefinitions as $type => $definition) {
            $coordinate = new BlockCoordinate($type, $definition->version, $definition->revision);
            self::assertTrue($registry->supports($coordinate), $type);
            $locks[] = (object) get_object_vars($coordinate);
        }
        $public = new CompositionRenderer($registry);
        $preview = new CompositionRenderer($runtime->registry('expanded'));
        $resolver = new StudioPreviewBindingResolver(
            new FilesystemMediaStorage(__DIR__ . '/no-uploads', $root . '/resources/media'),
        );
        $site = SiteContext::default();
        foreach ($pages as $page) {
            $slug = $page['slug'];
            $data = $page['data'];
            $document = (object) [
                'dependencyLock' => (object) ['blocks' => $locks],
                'roots' => DemoStudioPage::layout($data),
            ];
            $fields = (object) ['title' => $page['title'], 'slug' => $slug];
            $objects = json_decode(json_encode($data, JSON_THROW_ON_ERROR), false, 64, JSON_THROW_ON_ERROR);
            foreach (get_object_vars($objects) as $key => $field) {
                $fields->{'data_' . $key} = $field;
            }
            $values = StudioPageProjection::values($fields);
            StudioPageLinks::present($document, $values);
            $bindings = new StudioPreviewBindingValues($values, new stdClass());
            $result = $public->renderDocument($document, $resolver->renderContext($site, $bindings));
            StudioRenderResultAdmission::assertSupported($result);
            self::assertSame(1, substr_count($result->html, '<h1 '), $slug);
            self::assertStringContainsString(
                $data['heading'] ?? $page['title'],
                html_entity_decode(strip_tags($result->html), ENT_QUOTES | ENT_HTML5, 'UTF-8'),
                $slug,
            );
            self::assertStringNotContainsString('data-studio-part="content"></div>', $result->html, $slug);
            self::assertStringNotContainsString('data-studio-preview-marker=', $result->html, $slug);
            self::assertStringNotContainsString('](', $result->html, $slug);
            self::assertDestinations($data, $result->html, $slug);
            if (isset($data['logo'])) {
                self::assertStringContainsString('src="' . $data['logo'] . '"', $result->html, $slug);
            }

            $markers = StudioPreviewIdentity::forDraft($document)['markerMap'];
            $marked = $preview->renderDocument($document, $resolver->renderContext($site, $bindings, $markers));
            self::assertSame(count($markers), substr_count($marked->html, 'data-studio-preview-marker='), $slug);
            self::assertSame(
                $result->html,
                preg_replace('/ data-studio-preview-marker="[^"]+"/', '', $marked->html),
                $slug,
            );
            self::assertSame($result->css, $marked->css, $slug);
        }
    }

    /**
     * Check all nested Content destinations against the emitted links and named section targets.
     *
     * @param   array<array-key, mixed>  $fields  One page or nested object.
     * @param   string                   $html    Published page markup.
     * @param   string                   $slug    Identity for assertion diagnostics.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    private static function assertDestinations(array $fields, string $html, string $slug): void
    {
        foreach ($fields as $key => $value) {
            if (is_array($value)) {
                self::assertDestinations($value, $html, $slug);
            } elseif (is_string($value)) {
                if ($key === 'anchor') {
                    self::assertStringContainsString('id="' . $value . '"', $html, $slug);
                }
                preg_match_all('/\[[^\[\]\n]+\]\(([^)\s]+)\)/', $value, $links);
                foreach ($key === 'url' ? [$value] : $links[1] as $href) {
                    self::assertStringContainsString(
                        'href="' . htmlspecialchars($href, ENT_QUOTES | ENT_HTML5, 'UTF-8') . '"',
                        $html,
                        $slug,
                    );
                }
            }
        }
    }
}
