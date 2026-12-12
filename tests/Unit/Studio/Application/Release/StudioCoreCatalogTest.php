<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Release;

use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioContentFieldBlockRenderer;
use Kumwe\App\Studio\Application\Rendering\StudioLayoutBlockRenderer;
use Kumwe\Producer\Render\BlockCoordinate;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use RuntimeException;

/**
 * Proves the materialized first-party catalog is read exactly and refused when it drifts.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioCoreCatalog::class)]
final class StudioCoreCatalogTest extends TestCase
{
    /**
     * The committed record decodes for the pinned release and exposes exact Producer coordinates.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testTheCommittedRecordDescribesThePinnedRelease(): void
    {
        $root = dirname(__DIR__, 5);
        $record = (string) file_get_contents($root . '/resources/studio-contract/studio-release.json');
        $release = json_decode($record, true);
        self::assertIsArray($release);
        self::assertIsString($release['release']);

        $catalog = StudioCoreCatalog::fromFile(
            $root . '/resources/studio-contract/core-catalog.json',
            $release['release'],
        );

        self::assertSame($release['release'], $catalog->release);
        self::assertGreaterThanOrEqual(40, count($catalog->blocks));
        self::assertTrue($catalog->hasBlock('studio.core/heading'));
        self::assertTrue($catalog->hasBlock('studio.core/section'));
        self::assertFalse($catalog->hasBlock('core/field-text'));
        self::assertTrue($catalog->hasPattern('studio.pattern/faq'));
        self::assertFalse($catalog->hasPattern('studio.pattern/hero'));
        self::assertFalse($catalog->hasPattern('core/pattern-empty-section'));
        $coordinates = $catalog->blockCoordinates();
        self::assertCount(count($catalog->blocks), $coordinates);
        self::assertContainsOnlyInstancesOf(BlockCoordinate::class, $coordinates);
        $section = array_values(array_filter(
            $coordinates,
            static fn (BlockCoordinate $coordinate): bool => $coordinate->type === 'studio.core/section',
        ));
        self::assertCount(1, $section);
        self::assertSame('1.0.0', $section[0]->version);
        self::assertMatchesRegularExpression('/^layout-section-h[0-9a-f]{16}$/D', $section[0]->revision);
        self::assertSame($catalog->layoutDefinitions['studio.core/section']->revision, $section[0]->revision);
        self::assertEqualsCanonicalizing(
            StudioContentFieldBlockRenderer::BLOCK_TYPES,
            $catalog->coreLayout->acceptedChildTypes,
        );
        self::assertEqualsCanonicalizing(
            StudioLayoutBlockRenderer::BLOCK_TYPES,
            array_keys($catalog->layoutDefinitions),
        );
        foreach ($catalog->layoutDefinitions as $definition) {
            self::assertEqualsCanonicalizing(
                array_merge(StudioLayoutBlockRenderer::BLOCK_TYPES, StudioContentFieldBlockRenderer::BLOCK_TYPES),
                $definition->slots[0]->accepts->types,
            );
            self::assertEquals($catalog->coreLayout->rendererRequirements, $definition->rendererRequirements);
        }
    }

    /**
     * A stale coordinate, widened slot, missing layout or unbound host type must refuse the whole family.
     *
     * @param   string  $drift  Single change to an otherwise valid record.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    #[DataProvider('layoutDrift')]
    public function testMixedLayoutFamiliesAreRefused(string $drift): void
    {
        $path = dirname(__DIR__, 5) . '/resources/studio-contract/core-catalog.json';
        $record = json_decode((string) file_get_contents($path), false, 32, JSON_THROW_ON_ERROR);
        $definition = $record->layoutDefinitions[0];
        match ($drift) {
            'stale lock' => $definition->revision = 'layout-section-r1',
            'missing layout' => array_pop($record->layoutDefinitions),
            'extra host type' => $record->coreLayout->acceptedChildTypes[] = 'vendor/card',
            'widened slot' => $definition->slots[0]->accepts->types[] = 'studio.core/heading',
            'wrong slot' => $definition->slots[0]->id = 'other',
            'different renderer' => $definition->rendererRequirements[0]->capability = 'vendor/layout',
        };

        $this->expectException(RuntimeException::class);
        StudioCoreCatalog::fromJson(json_encode($record, JSON_THROW_ON_ERROR), $record->release);
    }

    /**
     * Enumerate drifts between the host and Studio package families.
     *
     * @return  iterable<string, array{string}>  Named changes.
     *
     * @since   2.0.0
     */
    public static function layoutDrift(): iterable
    {
        $drifts = [
            'stale lock', 'missing layout', 'extra host type', 'widened slot', 'wrong slot', 'different renderer',
        ];
        foreach ($drifts as $drift) {
            yield $drift => [$drift];
        }
    }

    /**
     * A record that is malformed, unordered, repeated or for another release is refused.
     *
     * @param   string  $json  Candidate record bytes.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    #[DataProvider('refusedRecords')]
    public function testDriftedRecordsAreRefused(string $json): void
    {
        $this->expectException(RuntimeException::class);

        StudioCoreCatalog::fromJson($json, '0.1.0-beta.3');
    }

    /**
     * Supply one refused record per closed rule.
     *
     * @return  iterable<string, array{string}>  Named refusals.
     *
     * @since   2.0.0
     */
    public static function refusedRecords(): iterable
    {
        $block = static fn (string $type, string $revision = 'production-x-r1'): string => json_encode([
            'type' => $type,
            'version' => '1.0.0',
            'revision' => $revision,
        ], JSON_THROW_ON_ERROR);
        $path = dirname(__DIR__, 5) . '/resources/studio-contract/core-catalog.json';
        $base = json_decode((string) file_get_contents($path), false, 32, JSON_THROW_ON_ERROR);
        $record = static fn (
            string $blocks,
            string $release = '0.1.0-beta.3',
            string $kind = 'studio-core-catalog',
        ): string => sprintf(
            '{"kind":"%s","release":"%s","blocks":[%s],"patterns":[],"coreLayout":%s,"layoutDefinitions":%s}',
            $kind,
            $release,
            $blocks,
            json_encode($base->coreLayout, JSON_THROW_ON_ERROR),
            json_encode($base->layoutDefinitions, JSON_THROW_ON_ERROR),
        );

        yield 'not JSON' => ['{"kind":'];
        yield 'another kind' => [$record($block('studio.core/a'), kind: 'studio-release')];
        yield 'another release' => [$record($block('studio.core/a'), release: '0.1.0-beta.4')];
        yield 'no blocks' => [$record('')];
        yield 'unordered blocks' => [$record($block('studio.core/b') . ',' . $block('studio.core/a'))];
        yield 'repeated block' => [$record($block('studio.core/a') . ',' . $block('studio.core/a'))];
        yield 'unqualified type' => [$record($block('heading'))];
        yield 'empty revision' => [$record($block('studio.core/a', ''))];
        yield 'extra member' => [$record('{"type":"studio.core/a","version":"1.0.0","revision":"r1","owner":"x"}')];
        yield 'range version' => [$record('{"type":"studio.core/a","version":"^1.0.0","revision":"r1"}')];
    }

    /**
     * An absent record file is refused rather than treated as an empty catalog.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAMissingRecordIsRefused(): void
    {
        $this->expectException(RuntimeException::class);

        $missing = sys_get_temp_dir() . '/kumwe-missing-' . bin2hex(random_bytes(6)) . '.json';
        StudioCoreCatalog::fromFile($missing, '0.1.0-beta.3');
    }
}
