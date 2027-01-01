<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Composition;

use FilesystemIterator;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Extension\Spi\Application\ExtensionServiceProvider;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\BusinessSurface\Presentation\Field\SdkFieldConfigurationAdmission;
use Kumwe\App\Extension\Runtime\ActiveExtensionSet;
use Kumwe\Extension\Manifest\ExtensionIdentifier;
use Kumwe\Extension\Manifest\ManifestContributions;
use Kumwe\Extension\Spi\Runtime\ExtensionContainer;
use Kumwe\App\Extension\Runtime\RestrictedExtensionContainer;
use Kumwe\App\Extension\Runtime\RuntimeArtifactDigester;
use Kumwe\App\Presentation\Application\SitePresentation;
use Kumwe\App\Site\Application\SiteSettings;
use Kumwe\App\Studio\Application\Composition\StudioBuiltInThemeRelease;
use Kumwe\App\Studio\Application\Composition\StudioPublishedTheme;
use Kumwe\App\Studio\Application\Composition\StudioPublishedThemeReference;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use RecursiveDirectoryIterator;
use RecursiveIteratorIterator;
use RuntimeException;
use SplFileInfo;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;

/**
 * Verifies public-theme locks are exact to trusted runtime bytes and validated presentation.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioBuiltInThemeRelease::class)]
#[CoversClass(StudioPublishedTheme::class)]
#[CoversClass(StudioPublishedThemeReference::class)]
final class StudioPublishedThemeTest extends TestCase
{
    /**
     * Temporary deployment fixture root.
     *
     * @var    string
     * @since  2.0.0
     */
    private string $root = '';

    /**
     * Build a minimal deterministic public-theme deployment.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    protected function setUp(): void
    {
        parent::setUp();
        $this->root = sys_get_temp_dir() . '/kumwe-studio-theme-' . bin2hex(random_bytes(8));
        $directories = [
            'templates/site',
            'public/assets/build/.vite',
            'public/assets/build/css',
            'public/assets/build/js',
            'public/assets/build/media',
            'public/assets',
        ];
        foreach ($directories as $directory) {
            $path = $this->root . '/' . $directory;
            self::assertTrue(is_dir($path) || mkdir($path, 0o700, true));
        }
        $project = dirname(__DIR__, 5);
        $sources = [
            'src/Studio/Application/Composition/CanonicalStudioPublishedContentRenderer.php',
            'src/Studio/Application/Projection/ContentStudioProjector.php',
            'src/Studio/Application/Projection/StudioBlockValue.php',
            'src/Studio/Application/Projection/StudioPageLinks.php',
            'src/Studio/Application/Projection/StudioPageProjection.php',
            'src/Studio/Application/Projection/StudioPageValues.php',
            'src/Studio/Application/Website/StudioWebsiteRenderer.php',
            'src/Studio/Application/Website/StudioWebsiteStylesheet.php',
            'src/Studio/Application/Preview/StudioContentCollection.php',
            'src/Studio/Application/Preview/StudioContentCollectionReader.php',
            'src/Content/Application/ContentLayout.php',
            'src/Presentation/ContentPageRenderService.php',
            'src/Studio/Application/Website/StudioWebsiteView.php',
            'src/Studio/Application/Preview/StudioPreviewBindingResolver.php',
            'resources/studio-contract/studio-release.json',
        ];
        foreach (['src/Studio/Application/Rendering', 'src/Studio/Presentation/Preview'] as $tree) {
            $files = glob($project . '/' . $tree . '/*.php');
            self::assertIsArray($files);
            self::assertNotEmpty($files);
            foreach ($files as $source) {
                $sources[] = $tree . '/' . basename($source);
            }
        }
        foreach ($sources as $source) {
            $directory = dirname($this->root . '/' . $source);
            self::assertTrue(is_dir($directory) || mkdir($directory, 0o700, true));
            self::assertTrue(copy($project . '/' . $source, $this->root . '/' . $source));
        }
        file_put_contents($this->root . '/templates/site/page.twig', '<main>{{ body_html }}</main>');
        file_put_contents($this->root . '/public/assets/build/css/site.css', 'body{color:#123456}');
        file_put_contents($this->root . '/public/assets/build/js/site.js', 'export {};');
        file_put_contents($this->root . '/public/assets/build/js/shared.js', 'export const shared=true;');
        file_put_contents($this->root . '/public/assets/build/js/lazy.js', 'export const lazy=true;');
        file_put_contents($this->root . '/public/assets/build/js/admin.js', 'export const admin=true;');
        file_put_contents($this->root . '/public/assets/build/media/site.svg', '<svg></svg>');
        file_put_contents($this->root . '/public/assets/site.css', 'body{color:#654321}');
        file_put_contents($this->root . '/public/assets/build/.vite/manifest.json', json_encode([
            '_shared.js' => ['file' => 'js/shared.js'],
            'assets/site/lazy.ts' => ['file' => 'js/lazy.js', 'assets' => ['media/site.svg']],
            'assets/administrator/main.ts' => ['file' => 'js/admin.js'],
            'assets/site/main.ts' => [
                'file' => 'js/site.js',
                'css' => ['css/site.css'],
                'imports' => ['_shared.js'],
                'dynamicImports' => ['assets/site/lazy.ts'],
            ],
        ], JSON_THROW_ON_ERROR));
    }

    /**
     * Remove the isolated deployment fixture.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    protected function tearDown(): void
    {
        $iterator = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($this->root, FilesystemIterator::SKIP_DOTS),
            RecursiveIteratorIterator::CHILD_FIRST,
        );
        foreach ($iterator as $entry) {
            if (!$entry instanceof SplFileInfo) {
                continue;
            }
            $entry->isDir() ? rmdir($entry->getPathname()) : unlink($entry->getPathname());
        }
        rmdir($this->root);
        parent::tearDown();
    }

    /**
     * Reachable public assets and templates affect the coordinate; unrelated administrator assets do not.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testBuiltInCoordinateTracksOnlyExactPublicThemeRuntime(): void
    {
        $digester = new RuntimeArtifactDigester();
        $this->assertRuntimeFailure(
            static fn (): StudioBuiltInThemeRelease => new StudioBuiltInThemeRelease('not-a-digest'),
            'The built-in public theme revision is invalid.',
        );
        $first = StudioBuiltInThemeRelease::fromDeployment($this->root, '2.0.0', $digester);
        file_put_contents($this->root . '/public/assets/build/js/admin.js', 'export const admin=false;');
        $administratorChanged = StudioBuiltInThemeRelease::fromDeployment($this->root, '2.0.0', $digester);
        self::assertSame($first->revision, $administratorChanged->revision);

        file_put_contents($this->root . '/public/assets/build/js/lazy.js', 'export const lazy=false;');
        $dynamicChanged = StudioBuiltInThemeRelease::fromDeployment($this->root, '2.0.0', $digester);
        self::assertNotSame($first->revision, $dynamicChanged->revision);

        file_put_contents($this->root . '/public/assets/build/media/site.svg', '<svg><title>Changed</title></svg>');
        $assetChanged = StudioBuiltInThemeRelease::fromDeployment($this->root, '2.0.0', $digester);
        self::assertNotSame($dynamicChanged->revision, $assetChanged->revision);

        file_put_contents($this->root . '/public/assets/build/css/site.css', 'body{color:#abcdef}');
        $siteChanged = StudioBuiltInThemeRelease::fromDeployment($this->root, '2.0.0', $digester);
        self::assertNotSame($assetChanged->revision, $siteChanged->revision);

        file_put_contents($this->root . '/templates/site/page.twig', '<main class="changed">{{ body_html }}</main>');
        $templateChanged = StudioBuiltInThemeRelease::fromDeployment($this->root, '2.0.0', $digester);
        self::assertNotSame($siteChanged->revision, $templateChanged->revision);

        $manifestPath = $this->root . '/public/assets/build/.vite/manifest.json';
        $invalidManifests = [
            [[['file' => 'js/site.js']], 'The Vite manifest is invalid.'],
            [['_shared.js' => ['file' => 'js/shared.js']], 'The Vite site entry is unavailable.'],
            [[
                'assets/site/main.ts' => ['file' => false],
            ], 'A Vite site asset coordinate is invalid.'],
            [[
                'assets/site/main.ts' => [
                    'file' => 'js/site.js',
                    'css' => (object) ['site' => 'css/site.css'],
                ],
            ], 'A Vite site asset list is invalid.'],
            [[
                'assets/site/main.ts' => ['file' => 'js/site.js', 'css' => [false]],
            ], 'A Vite site asset coordinate is invalid.'],
            [[
                'assets/site/main.ts' => [
                    'file' => 'js/site.js',
                    'imports' => (object) ['shared' => '_shared.js'],
                ],
            ], 'A Vite site import list is invalid.'],
            [[
                'assets/site/main.ts' => ['file' => 'js/site.js', 'imports' => [false]],
            ], 'A Vite site import coordinate is invalid.'],
            [[
                'assets/site/main.ts' => ['file' => '../site.js'],
            ], 'A Vite site asset path is unsafe.'],
            [[
                'assets/site/main.ts' => ['file' => 'js/missing.js'],
            ], 'A built-in public theme asset is missing or unsafe.'],
        ];
        foreach ($invalidManifests as [$manifest, $message]) {
            file_put_contents($manifestPath, json_encode($manifest, JSON_THROW_ON_ERROR));
            $this->assertRuntimeFailure(
                fn (): StudioBuiltInThemeRelease => StudioBuiltInThemeRelease::fromDeployment(
                    $this->root,
                    '2.0.0',
                    $digester,
                ),
                $message,
            );
        }
    }

    /**
     * Preserve a custom build across binary-only upgrades without inferring obsolete v1 locks.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testCustomPublicThemeLocksSurviveOnlyAnUnchangedRendererAndPresentation(): void
    {
        $settings = self::createStub(SiteSettings::class);
        $presentation = SitePresentation::defaults();
        $settings->method('current')->willReturnCallback(static function () use (&$presentation): array {
            return ['presentation' => $presentation];
        });
        $extensions = new ActiveExtensionSet(new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
            withCore: false,
        ));
        $theme = static fn (StudioBuiltInThemeRelease $release): StudioPublishedTheme =>
            new StudioPublishedTheme($settings, $extensions, $release);
        $site = SiteContext::default();
        $deploy = fn (string $version): StudioPublishedTheme => $theme(
            StudioBuiltInThemeRelease::fromDeployment($this->root, $version, new RuntimeArtifactDigester()),
        );
        // The old v1 hashes cover the fixture's templates and assets but omit its changed renderer.
        $prior = [
            '9b0217a7fef7bf2257743a3d76d15848c0ab1950897d5da853c1b85281327e29',
            'b766b53177a5c6382325c7b03f583a02721a85caf6d583b4e1c45b0cb915b344',
            'ba54a71a1656c607294466e7f74413d108a13429743467c618c646a4591640b4',
        ];
        $obsolete = array_map(
            static fn (string $hash): \stdClass => $theme(new StudioBuiltInThemeRelease($hash))
                ->reference($site)->document(),
            $prior,
        );
        $candidate = $deploy('2.0.0-rc.3');
        $live = $candidate->reference($site);
        foreach ($obsolete as $lock) {
            self::assertFalse($live->matches($lock));
        }
        foreach (['2.0.0-rc.4', '2.0.0'] as $version) {
            $next = $deploy($version);
            self::assertTrue($next->reference($site)->matches($live->document()));
            self::assertNotSame($candidate->sessionRevision($site), $next->sessionRevision($site));
        }

        $presentation['active_scheme'] = 'ocean';
        self::assertFalse($candidate->reference($site)->matches($live->document()));
        $presentation = SitePresentation::defaults();
        $renderers = [
            'Rendering/StudioLayoutBlockRenderer.php',
            'Rendering/StudioPageBlockRenderer.php',
            'Projection/StudioBlockValue.php',
            'Projection/StudioPageLinks.php',
            'Projection/StudioPageProjection.php',
            'Projection/StudioPageValues.php',
            'Website/StudioWebsiteRenderer.php',
            'Website/StudioWebsiteView.php',
        ];
        foreach ($renderers as $file) {
            file_put_contents($this->root . '/src/Studio/Application/' . $file, 'changed');
            $changed = $deploy('2.0.0-rc.3')->reference($site);
            self::assertFalse($changed->matches($live->document()), $file);
            foreach ($obsolete as $lock) {
                self::assertFalse($changed->matches($lock));
            }
            $live = $changed;
        }
    }

    /**
     * Reopen released Blueprints only on the reviewed site build with the original presentation.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testReviewedSiteRebuildRetainsPublishedReleaseCandidateLocks(): void
    {
        $settings = self::createStub(SiteSettings::class);
        $presentation = SitePresentation::defaults();
        $settings->method('current')->willReturnCallback(static function () use (&$presentation): array {
            return ['presentation' => $presentation];
        });
        $extensions = new ActiveExtensionSet(new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
            withCore: false,
        ));
        $deploy = static fn (string $root): StudioPublishedTheme => new StudioPublishedTheme(
            $settings,
            $extensions,
            StudioBuiltInThemeRelease::fromDeployment($root, '2.0.0', new RuntimeArtifactDigester()),
        );
        $site = SiteContext::default();
        $candidate = $deploy(dirname(__DIR__, 5));
        $live = $candidate->reference($site);
        $otherBuild = $deploy($this->root)->reference($site);
        $presentation['active_scheme'] = 'ocean';
        $otherPalette = $candidate->reference($site);

        // Default-site locks from earlier candidates, including RC12 before the Vite 8.4.6 rebuild.
        $revisions = [
            'published-1b642d5ac2dba2bb23fcffb88b61952afc9802ba5da90c4848d3b3d57c0450f6',
            'published-fbaddf99e46367c82183313775ebfb0784102cf1d2012dbce5f5740f7f3d5ac2',
            'published-e3f32105c6e75b7647c4bdb9d8b0045d7ae06bb3bcfff94afbd1b89fcd4992c3',
            'published-c99177467f5eea99c0703fa2264bafcfcf582168034b9051463640b46921e32b',
            'published-8b4b09574173487b89bb3b2d67d5d34be650e03d0989ea903b27b2c37ba7433c',
            'published-eb5e757d892d4e91348f3e4f6df38da1b049811ecea3686ef493a2a719653eb6',
            'published-f6d2469368aeb117676ea7c14f02b3a5d09f12612233d2995f13d751b89a85a3',
            'published-666d338360bb29b7338c1b5a52fd66f62289b95df2fba13d4880f9b9a5a3a289',
        ];
        foreach ($revisions as $revision) {
            $lock = (object) ['id' => 'core.theme/site', 'version' => '1.0.0', 'revision' => $revision];
            self::assertTrue($live->matches($lock));
            self::assertNotSame($revision, $live->document()->revision);
            self::assertFalse($otherBuild->matches($lock));
            self::assertFalse($otherPalette->matches($lock));
        }
    }

    /**
     * Signed extension release identity and validated public presentation both participate in the lock.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testExtensionThemeAndPresentationProduceOneExactReference(): void
    {
        $settingsDocument = ['presentation' => SitePresentation::defaults()];
        $settings = self::createStub(SiteSettings::class);
        $settings->method('current')->willReturnCallback(
            static function () use (&$settingsDocument): array {
                return $settingsDocument;
            },
        );
        $registries = new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
            withCore: false,
        );
        $extensions = new ActiveExtensionSet($registries);
        $extensions->add(
            'acme/public-theme',
            new StudioThemeProviderProbe(),
            new RestrictedExtensionContainer('acme/public-theme', []),
            ManifestContributions::fromSchemaOne(ExtensionIdentifier::fromString('acme/public-theme')),
            '3.2.1',
            str_repeat('b', 64),
        );
        $extensions->setSiteThemePath('default', '/runtime/acme/public-theme/templates/site', 'acme/public-theme');
        $projection = new StudioPublishedTheme(
            $settings,
            $extensions,
            new StudioBuiltInThemeRelease(str_repeat('a', 64)),
        );

        $first = $projection->reference(SiteContext::fromString('default'));
        self::assertSame('acme/public-theme', $first->id);
        self::assertSame('3.2.1', $first->version);
        self::assertTrue($first->matches($first->document()));

        $settingsDocument['presentation']['active_scheme'] = 'ocean';
        $changed = $projection->reference(SiteContext::fromString('default'));
        self::assertNotSame($first->revision, $changed->revision);
        self::assertFalse($changed->matches($first->document()));
    }

    /**
     * The Studio projection fails closed if a SiteSettings implementation violates its validated contract.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMissingValidatedPresentationIsRefused(): void
    {
        $settings = self::createStub(SiteSettings::class);
        $settings->method('current')->willReturn([]);
        $projection = new StudioPublishedTheme(
            $settings,
            new ActiveExtensionSet(new ExtensionContributionRegistrySet(
                new DeterministicCanonicalEncoder(),
                new SdkFieldConfigurationAdmission(),
                withCore: false,
            )),
            new StudioBuiltInThemeRelease(str_repeat('a', 64)),
        );

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessageIs('The validated public presentation projection is unavailable.');
        $projection->reference(SiteContext::fromString('default'));
    }

    /**
     * Require one malformed deployment coordinate to stop with its exact stable diagnostic.
     *
     * @param   callable(): mixed  $operation  Theme operation that must fail closed.
     * @param   string             $message    Exact expected deployment diagnostic.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    private function assertRuntimeFailure(callable $operation, string $message): void
    {
        try {
            $operation();
            self::fail('The malformed built-in public theme deployment was accepted.');
        } catch (RuntimeException $failure) {
            self::assertSame($message, $failure->getMessage());
        }
    }
}

/**
 * Empty provider retained only to attach a signed release to the active-set fixture.
 *
 * @since  2.0.0
 */
final readonly class StudioThemeProviderProbe implements ExtensionServiceProvider
{
    /**
     * Register no services.
     *
     * @param   ExtensionContainer  $container  Restricted container intentionally unchanged.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function register(ExtensionContainer $container): void
    {
    }
}
