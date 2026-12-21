<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Website;

use InvalidArgumentException;
use Kumwe\App\Studio\Application\Composition\StudioPublishedCompositionGuard;
use Kumwe\App\Studio\Application\Composition\StudioWebsiteRegionGuard;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Website\StudioWebsiteProfile;
use Kumwe\App\Studio\Domain\Artifact\StudioStoredDocumentPolicy;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use stdClass;

#[CoversClass(StudioWebsiteProfile::class)]
#[CoversClass(StudioPublishedCompositionGuard::class)]
#[CoversClass(StudioWebsiteRegionGuard::class)]
#[CoversClass(StudioStoredDocumentPolicy::class)]
final class StudioWebsiteProfileTest extends TestCase
{
    public function testTheNativePatternAndItsStaticPortsRoundTripInIndependentRegions(): void
    {
        $article = self::article();
        $style = (object) [
            'typography' => (object) ['h1' => (object) ['style' => 'italic']],
            'headerBlocks' => [$article],
            'footerBlocks' => [$article],
            'menu' => [(object) ['url' => '/about', 'label' => 'About']],
            'modules' => [(object) ['kind' => 'divider', 'position' => 'both']],
        ];
        $profile = StudioWebsiteProfile::checked(
            1,
            $style,
            StudioDocumentSchemaRegistry::fromVendoredCorpus(),
            StudioCoreCatalog::bundled(),
        );
        self::assertSame(1, $profile->revision);
        self::assertSame($style, $profile->style);
    }

    #[DataProvider('refusedProfiles')]
    public function testRejectsUnsupportedOrUnsafeDesigns(stdClass $style): void
    {
        $schemas = StudioDocumentSchemaRegistry::fromVendoredCorpus();
        $catalog = StudioCoreCatalog::bundled();
        $this->expectException(InvalidArgumentException::class);
        StudioWebsiteProfile::checked(1, $style, $schemas, $catalog);
    }

    /**
     * @return  iterable<string, array{stdClass}>
     */
    public static function refusedProfiles(): iterable
    {
        yield 'raw CSS' => [(object) ['css' => 'body{color:red}']];
        yield 'font source' => [(object) [
            'typography' => (object) ['h1' => (object) ['default' => (object) ['font' => 'url(https://example.org)']]],
        ]];
        yield 'executable URL' => [(object) ['menu' => [(object) ['label' => 'Link', 'url' => 'javascript:alert()']]]];
        yield 'network path' => [(object) ['menu' => [(object) ['label' => 'Link', 'url' => '//example.test']]]];
        yield 'unsafe address' => [(object) ['menu' => [(object) ['label' => 'Link', 'url' => 'https://localhost']]]];
        $button = (object) [
            'id' => 'site-button',
            'type' => 'studio.core/call-to-action',
            'version' => '1.0.0',
            'authoring' => (object) ['mode' => 'content'],
            'properties' => (object) ['appearance' => 'primary', 'href' => '/\\example.test'],
            'slots' => new stdClass(),
            'bindings' => new stdClass(),
        ];
        yield 'malformed relative URL in native button' => [(object) ['footerBlocks' => [$button]]];
        yield 'duplicate block identities' => [(object) ['headerBlocks' => [self::article(), self::article()]]];

        yield 'wrong release' => [(object) ['footerBlocks' => [self::article(version: '2.0.0')]]];
        yield 'unrecognized pattern' => [(object) ['headerBlocks' => [self::article(revision: 'unknown-revision')]]];
        yield 'invalid native property' => [(object) ['headerBlocks' => [self::article(level: 9)]]];
        yield 'unsafe style' => [(object) ['typography' => (object) ['h1' => (object) ['style' => 'color:red']]]];
        yield 'undeclared port' => [(object) ['headerBlocks' => [self::article(port: 'hidden')]]];
        $entry = (object) ['kind' => 'entry-field', 'fieldPath' => ['title']];
        yield 'entry-dependent region' => [(object) ['headerBlocks' => [self::article(source: $entry)]]];
        $large = (object) ['kind' => 'static-value', 'value' => str_repeat('a', 524288)];
        yield 'oversize design' => [(object) ['footerBlocks' => [self::article(source: $large)]]];
    }

    private static function article(
        string $version = '1.0.0',
        string $revision = 'production-pattern-article-r1',
        int $level = 2,
        string $port = 'text',
        ?stdClass $source = null,
    ): stdClass {
        return (object) [
            'authoring' => (object) ['mode' => 'structural'],
            'bindings' => new stdClass(),
            'id' => 'article',
            'type' => 'studio.core/stack',
            'version' => $version,
            'extensions' => (object) ['studio.pattern/source' => (object) [
                'id' => 'studio.pattern/article',
                'version' => '1.0.0',
                'revision' => $revision,
            ]],
            'properties' => (object) ['direction' => 'block'],
            'slots' => (object) ['items' => [(object) [
                'authoring' => (object) ['mode' => 'content'],
                'bindings' => (object) [$port => (object) [
                    'onError' => 'error',
                    'onNull' => 'empty',
                    'source' => $source ?? (object) ['kind' => 'static-value', 'value' => 'Shared heading'],
                    'transforms' => [],
                ]],
                'id' => 'article-title',
                'properties' => (object) ['level' => $level],
                'slots' => new stdClass(),
                'type' => 'studio.core/heading',
                'version' => '1.0.0',
            ]]],
        ];
    }
}
