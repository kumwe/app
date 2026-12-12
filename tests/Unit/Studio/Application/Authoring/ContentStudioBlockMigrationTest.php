<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Authoring;

use Kumwe\App\Studio\Application\Authoring\ContentStudioBlockMigration;
use Kumwe\App\Studio\Application\Authoring\ContentStudioTargetBinding;
use Kumwe\App\Studio\Application\Composition\StudioCompositionContributionProjection;
use Kumwe\App\Studio\Domain\Projection\EntryCompositionOverrides;
use Kumwe\Producer\Canonical\CanonicalJson;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Prove the item upgrade profile cannot rewrite author data or grant itself a renderer or owner.
 *
 * @since  2.0.0
 */
#[CoversClass(ContentStudioBlockMigration::class)]
final class ContentStudioBlockMigrationTest extends TestCase
{
    /**
     * A nested layout keeps properties, bindings and identity while every matching node advances.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testOnlyExactCoordinatesChangeAndTheOriginalIsUntouched(): void
    {
        [$source, $target, $catalog] = self::example();
        $before = CanonicalJson::stringify($source);
        $draft = ContentStudioBlockMigration::propose($source, $target, $catalog);

        self::assertNotNull($draft);
        self::assertSame($before, CanonicalJson::stringify($source));
        self::assertSame(
            str_replace(['"1.0.0"', '"grid-r1"'], ['"1.1.0"', '"grid-r2"'], $before),
            CanonicalJson::stringify($draft),
        );
        self::assertNull(ContentStudioBlockMigration::propose($draft, $target, $catalog));
    }

    /**
     * Vary one admission condition at a time.
     *
     * @return  iterable<string, array{string}>  Named refusal scenarios.
     *
     * @since   2.0.0
     */
    public static function refusals(): iterable
    {
        $conditions = [
            'shared layout', 'foreign block', 'foreign declaration', 'missing renderer', 'wrong target',
            'wrong predecessor', 'wrong successor', 'ambiguous', 'lossy', 'integrity', 'mixed nodes',
            'downgrade', 'range', 'missing declaration',
        ];
        foreach ($conditions as $condition) {
            yield $condition => [$condition];
        }
    }

    /**
     * A rejected proposal leaves the stored Blueprint available to the previous release.
     *
     * @param   string  $condition  Broken admission condition.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    #[DataProvider('refusals')]
    public function testUnapprovedTransitionHasNoEffect(string $condition): void
    {
        [$source, $target, $catalog] = self::example($condition);
        $before = CanonicalJson::stringify($source);
        self::assertNull(ContentStudioBlockMigration::propose($source, $target, $catalog));
        self::assertSame($before, CanonicalJson::stringify($source));
    }

    /**
     * Compose an owner-bound projection and a two-level item layout with real field coordinates.
     *
     * @param   string  $condition  Optional variation.
     *
     * @return  array{stdClass, ContentStudioTargetBinding, StudioCompositionContributionProjection}  Inputs.
     *
     * @since   2.0.0
     */
    private static function example(string $condition = ''): array
    {
        $type = 'example.catalog/grid';
        $owner = 'example/catalog';
        $target = new ContentStudioTargetBinding(
            'example.catalog/product',
            'example.catalog/editor',
            'example.catalog/item',
            'generation',
            '{}',
            package: $owner,
        );
        $lock = (object) ['type' => $type, 'version' => '1.0.0', 'revision' => 'grid-r1'];
        if ($condition === 'integrity') {
            $lock->integrity = 'pinned';
        }
        $node = (object) [
            'id' => 'outer',
            'type' => $type,
            'version' => '1.0.0',
            'properties' => (object) ['columns' => 2, 'label' => 'Original title'],
            'bindings' => (object) ['title' => (object) ['path' => 'summary']],
            'slots' => (object) ['items' => []],
        ];
        $child = clone $node;
        $child->id = 'inner';
        $child->version = $condition === 'mixed nodes' ? '0.9.0' : '1.0.0';
        $node->slots = (object) ['items' => [$child]];
        $source = (object) [
            'id' => $condition === 'shared layout' ? 'shared' : EntryCompositionOverrides::ITEM_BLUEPRINT_PREFIX . 'id',
            'revision' => 'previous',
            'dependencyLock' => (object) ['blocks' => [$lock]],
            'roots' => [$node],
        ];
        $version = $condition === 'downgrade' ? '0.9.0' : '1.1.0';
        $live = (object) ['type' => $type, 'version' => $version, 'revision' => 'grid-r2'];
        $migration = (object) [
            'kind' => 'migration',
            'id' => 'example.catalog/grid-update',
            'artifactKinds' => ['block-definition'],
            'sourceVersions' => $condition === 'range' ? '^1.0.0' : '1.0.0',
            'targetVersion' => $version,
            'lossClassification' => $condition === 'lossy' ? 'lossy' : 'lossless',
            'extensions' => (object) ['kumwe.app/content-block' => (object) [
                'type' => $type,
                'targetId' => $condition === 'wrong target' ? 'example.catalog/other' : $target->id,
                'fromRevision' => $condition === 'wrong predecessor' ? 'stale' : 'grid-r1',
                'toRevision' => $condition === 'wrong successor' ? 'unknown' : 'grid-r2',
            ]],
        ];
        $documents = $condition === 'missing declaration' ? [] : [$migration];
        $owners = [
            'block-definition ' . $type => $condition === 'foreign block' ? 'other/catalog' : $owner,
            'migration ' . $migration->id => $condition === 'foreign declaration' ? 'other/catalog' : $owner,
        ];
        if ($condition === 'ambiguous') {
            $second = clone $migration;
            $second->id .= '-second';
            $documents[] = $second;
            $owners['migration ' . $second->id] = $owner;
        }
        $catalog = new StudioCompositionContributionProjection(
            $documents,
            $owners,
            [$live],
            $condition === 'missing renderer' ? [] : [$type => 'example.catalog/grid-preview'],
            [$type => $live],
        );

        return [$source, $target, $catalog];
    }
}
