<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Website;

use InvalidArgumentException;
use Kumwe\App\Presentation\ContentPageRenderService;
use Kumwe\App\Presentation\SiteRenderer;
use Kumwe\App\Presentation\Twig\SiteTwigEnvironment;
use Kumwe\App\Site\Application\SiteSettings;
use Kumwe\App\Studio\Application\Composition\StudioPublishedEnhancementRuntime;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Application\Website\StudioWebsiteProfile;
use Kumwe\App\Studio\Application\Website\StudioWebsiteRenderer;
use Kumwe\App\Studio\Application\Website\StudioWebsiteStylesheet;
use Kumwe\App\Studio\Application\Website\StudioWebsiteView;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Deployment\StudioBrowserAssetLocator;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;
use Twig\Loader\FilesystemLoader;
use Twig\TwigFunction;

#[CoversClass(ContentPageRenderService::class)]
#[CoversClass(StudioWebsiteRenderer::class)]
#[CoversClass(StudioWebsiteStylesheet::class)]
#[CoversClass(StudioWebsiteView::class)]
final class StudioWebsiteRendererTest extends TestCase
{
    public function testPublicAndPreviewShareTheValidatedProfileAndProducerRegions(): void
    {
        $style = self::design();
        $profile = StudioWebsiteProfile::checked(
            1,
            $style,
            StudioDocumentSchemaRegistry::fromVendoredCorpus(),
            StudioCoreCatalog::bundled(),
        );
        $before = serialize($style);
        $service = $this->pages($profile);
        $entry = ['title' => 'Example', 'data' => [], 'body_html' => '<p>Page body</p>'];
        $published = $service->render('page', $entry, '/guide', '/guide', null, 'core.public.page');
        $preview = $service->renderPreview('page', $entry, '/guide', '/guide', null, 'preview', '/review.css');
        foreach ([$published, $preview['html']] as $html) {
            self::assertStringContainsString('Journal &amp; notes', $html);
            self::assertStringContainsString('Topics &amp; news', $html);
            self::assertStringContainsString('data-studio-site-button href="/contact"', $html);
            self::assertStringContainsString('href="/guide" aria-current="page"', $html);
            self::assertSame(2, substr_count($html, 'data-studio-menu="collapse"'));
            self::assertSame(2, substr_count($html, '<details>'));
            self::assertSame(2, substr_count($html, 'data-studio-part="heading">Region &amp; title'));
            self::assertSame(2, substr_count($html, 'data-studio-layout="section"'));
            self::assertStringNotContainsString(' style="', $html);
            self::assertStringNotContainsString('<style', $html);
            self::assertStringNotContainsString('data-studio-preview-marker', $html);
            preg_match_all('/data-studio-scope="([^"]+)"/', $html, $matches);
            self::assertCount(4, array_unique($matches[1]));
        }
        self::assertSame($before, serialize($style));
        self::assertStringNotContainsString('data-studio-enhancements', $published);
        self::assertStringNotContainsString('<script', $preview['html']);
        $css = $service->themeStylesheet(null);
        self::assertSame($css, $preview['themeStylesheet']);
        self::assertStringContainsString(ContentPageRenderService::themeStylesheetHref(null, $css), $published);
        $declarations = [
            'body{--site-width:960px}',
            'font-family:Inter,sans-serif',
            'font-size:32px',
            'font-size:24px',
            'font-size:18px',
            'color:#246864',
            'text-decoration:underline',
            'font-family:Georgia,serif',
            'box-shadow:0 4px 16px #0002',
            'border:2px dashed #123456',
            'justify-content:end',
            'gap:27px',
            'translateX(44px)',
            '640ms ease-in',
            'form input{background:#ffffcc}',
            'a[data-studio-site-button]{background:#003366}',
        ];
        foreach ($declarations as $declaration) {
            self::assertTrue(str_contains($css, $declaration), 'Missing Studio CSS ' . $declaration);
        }
    }

    /**
     * An editor can preview a Website change alongside the real public menu without publishing it.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testCanvasUsesThePublicMenuAndAnUnsavedWebsiteStyleWithoutChangingThePublicSite(): void
    {
        $service = $this->pages(new StudioWebsiteProfile());
        $style = StudioWebsiteProfile::checked(
            1,
            (object) ['footer' => 'Draft footer', 'background' => '#fef0ed'],
            StudioDocumentSchemaRegistry::fromVendoredCorpus(),
            StudioCoreCatalog::bundled(),
        )->style;
        $navigation = [['title' => 'Studio & Content', 'href' => '/content', 'children' => []]];
        $entry = ['title' => 'Guide', 'body_html' => '<p>Getting started</p>'];
        $preview = $service->renderPreview(
            'page',
            $entry,
            '/content',
            '/content',
            null,
            'core.public.page',
            '/review.css',
            $navigation,
            siteStyle: $style,
        );
        $public = $service->render('page', $entry, '/content', '/content', null, 'core.public.page', $navigation);
        foreach ([$public, $preview['html']] as $page) {
            self::assertStringContainsString('href="/content" aria-current="page">Studio &amp; Content', $page);
        }
        self::assertStringContainsString('data-site-navigation-enhanced', $preview['html']);
        self::assertStringNotContainsString('<script', $preview['html']);
        self::assertStringContainsString('Draft footer', $preview['html']);
        self::assertStringContainsString('background:#fef0ed', $preview['themeStylesheet']);
        self::assertStringNotContainsString('Draft footer', $public);
        self::assertStringNotContainsString('background:#fef0ed', $service->themeStylesheet(null));
    }

    public function testInteractiveRegionsShareOnePinnedRuntimeEvenOnAStandardPage(): void
    {
        $dialog = (object) [
            'id' => 'dialog',
            'authoring' => (object) ['mode' => 'structural'],
            'type' => 'studio.core/dialog',
            'version' => '1.0.0',
            'properties' => new stdClass(),
            'bindings' => new stdClass(),
            'slots' => (object) ['content' => []],
        ];
        $style = (object) ['headerBlocks' => [$dialog], 'footerBlocks' => [$dialog]];
        $service = $this->pages(new StudioWebsiteProfile(1, $style));
        $published = $service->render('page', ['title' => 'Example'], '/', '/', null, 'page');
        $preview = $service->renderPreview('page', ['title' => 'Example'], '/', '/', null, 'preview', '/review.css');

        self::assertSame(2, substr_count($published, '<details data-studio-dialog'));
        self::assertSame(1, substr_count($published, 'data-studio-enhancements'));
        self::assertStringContainsString(' integrity="sha', $published);
        self::assertStringNotContainsString('<script', $preview['html']);
    }

    public function testUnconfiguredSiteAndUntouchedRegionsKeepTheExistingTheme(): void
    {
        $empty = $this->pages(new StudioWebsiteProfile());
        $default = $empty->render('page', ['title' => 'Example'], '/', '/', null, 'page');
        self::assertStringContainsString('class="site-brand"', $default);
        self::assertStringNotContainsString('data-studio-bar', $default);
        self::assertStringNotContainsString('data-studio-enhancements', $default);
        $footerOnly = $this->pages(new StudioWebsiteProfile(1, (object) [
            'menuPosition' => 'footer',
            'menu' => [(object) ['url' => '/legal', 'label' => 'Policies']],
            'mobileMenu' => 'wrap',
        ]));
        $html = $footerOnly->render('page', ['title' => 'Example'], '/', '/', null, 'page');
        self::assertStringContainsString('class="site-brand"', $html);
        self::assertStringContainsString('<footer class="site-footer" data-studio-bar>', $html);
        self::assertSame(1, substr_count($html, 'href="/legal"'));
        self::assertStringNotContainsString('<details>', $html);
        self::assertNotSame($empty->themeStylesheet(null), $footerOnly->themeStylesheet(null));
    }

    public function testSharedRegionDoesNotFallbackToUnknownOrMismatchedImplementations(): void
    {
        $style = self::design();
        $style->headerBlocks[0]->slots->content[0]->version = '2.0.0';
        $this->expectException(InvalidArgumentException::class);
        self::renderer()->render($style);
    }

    public function testTheCssWriterRefusesExecutableValuesEvenIfTheSchemaWasBypassed(): void
    {
        $this->expectException(InvalidArgumentException::class);
        StudioWebsiteStylesheet::compile((object) ['background' => '#000000}body{background:url(/bad)']);
    }

    private static function design(): stdClass
    {
        $section = (object) [
            'id' => 'bar',
            'authoring' => (object) ['mode' => 'structural'],
            'type' => 'studio.core/section',
            'version' => '1.0.0',
            'properties' => new stdClass(),
            'bindings' => new stdClass(),
            'slots' => (object) ['content' => [(object) [
                'id' => 'title',
                'authoring' => (object) ['mode' => 'content'],
                'type' => 'studio.core/heading',
                'version' => '1.0.0',
                'properties' => (object) ['level' => 2, 'design' => (object) ['animation' => 'slide']],
                'bindings' => (object) ['text' => (object) [
                    'onError' => 'error',
                    'onNull' => 'empty',
                    'source' => (object) ['kind' => 'static-value', 'value' => 'Region & title'],
                    'transforms' => [],
                ]],
                'slots' => new stdClass(),
                'typography' => (object) ['heading' => (object) [
                    'color' => 'secondary',
                    'font' => 'secondary',
                    'decoration' => 'secondary',
                ]],
            ]]],
        ];

        return (object) [
            'contentWidth' => 960,
            'spacing' => 27,
            'header' => 'Journal & notes',
            'footer' => 'By the team',
            'menuPosition' => 'both',
            'menu' => [(object) ['label' => 'Guide', 'url' => '/guide']],
            'modules' => [
                (object) ['position' => 'both', 'kind' => 'text', 'label' => 'Topics & news'],
                (object) ['position' => 'header', 'kind' => 'button', 'url' => '/contact', 'label' => 'Contact'],
            ],
            'headerBlocks' => [$section],
            'footerBlocks' => [$section],
            'motion' => (object) ['direction' => 'left', 'distance' => 44, 'duration' => 640, 'easing' => 'ease-in'],
            'button' => (object) ['background' => '#003366'],
            'form' => (object) ['background' => '#ffffcc'],
            'headerStyle' => (object) ['align' => 'end', 'shadow' => 'soft'],
            'footerStyle' => (object) ['borderWidth' => 2, 'borderColor' => '#123456', 'borderStyle' => 'dashed'],
            'typography' => (object) ['h2' => (object) [
                'default' => (object) ['font' => 'inter', 'decoration' => 'line'],
                'secondary' => (object) ['font' => 'serif', 'color' => '#246864', 'decoration' => 'underline'],
                'size' => 32,
                'tabletSize' => 24,
                'mobileSize' => 18,
            ]],
        ];
    }

    private function pages(StudioWebsiteProfile $profile): ContentPageRenderService
    {
        $settings = self::createStub(SiteSettings::class);
        $settings->method('current')->willReturn(['site_name' => 'Example']);
        $website = self::createStub(StudioWebsite::class);
        $website->method('current')->willReturn($profile);
        $twig = new SiteTwigEnvironment(
            new FilesystemLoader(dirname(__DIR__, 5) . '/templates/site'),
            ['strict_variables' => true, 'autoescape' => 'html'],
        );
        $twig->addFunction(new TwigFunction('t', static fn (string $key): string => $key));
        $twig->addFunction(new TwigFunction('locale_tag', static fn (): string => 'en'));
        $twig->addFunction(new TwigFunction('text_direction', static fn (): string => 'ltr'));

        return new ContentPageRenderService($settings, new SiteRenderer($twig), $website, self::renderer());
    }

    private static function renderer(): StudioWebsiteRenderer
    {
        return new StudioWebsiteRenderer(
            SiteContext::default(),
            StudioCoreCatalog::bundled(),
            new StudioPreviewBindingResolver(),
            new StudioPublishedEnhancementRuntime(StudioBrowserAssetLocator::releaseDirectory('/studio')),
        );
    }
}
