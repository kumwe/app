<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Preview;

use DateTimeImmutable;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\DriverManager;
use Kumwe\App\Content\Infrastructure\Persistence\DoctrineContentRepository;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Application\Preview\StudioContentCollection;
use Kumwe\App\Studio\Application\Preview\StudioContentCollectionReader;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\Context\Value\SiteContext;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Psr\Clock\ClockInterface;
use stdClass;

#[CoversClass(DoctrineContentRepository::class)]
#[CoversClass(StudioContentCollection::class)]
#[CoversClass(StudioContentCollectionReader::class)]
#[CoversClass(StudioPreviewBindingResolver::class)]
final class StudioContentCollectionTest extends TestCase
{
    public function testCollectionsOnlySeePublicReferencesInTheRequestedSiteAtReadTime(): void
    {
        $database = self::database();
        $rows = [
            'included' => [],
            'foreign' => ['site_identifier' => 'other'],
            'hidden' => ['workflow_state_key' => 'draft'],
            'old-pin' => ['workflow_version' => 1],
            'scheduled' => ['publish_at' => '2030-01-01 00:00:01'],
            'ended' => ['unpublish_at' => '2030-01-01 00:00:00'],
            'trashed' => ['deleted_at' => '2029-12-31 00:00:00'],
        ];
        foreach ($rows as $slug => $overrides) {
            $database->insert('kumwe_content_entries', $overrides + [
                'id' => 'record-' . $slug,
                'site_identifier' => 'default',
                'slug' => $slug,
                'title' => 'Title ' . $slug,
                'workflow_id' => 'editorial',
                'workflow_version' => 2,
                'workflow_state_key' => 'live',
                'publish_at' => '2030-01-01 00:00:00',
                'updated_at' => '2029-12-31 00:00:00',
            ]);
        }
        $clock = self::createStub(ClockInterface::class);
        $clock->method('now')->willReturn(new DateTimeImmutable('2030-01-01 00:00:00'));
        $repository = new DoctrineContentRepository($database, new TableNames($database, 'kumwe_'));
        $resolver = new StudioPreviewBindingResolver(content: new StudioContentCollection($repository, $clock));
        $values = new StudioPreviewBindingValues((object) ['title' => 'Private preview'], new stdClass());
        $node = self::node();
        $resolve = $resolver->renderContext(SiteContext::default(), $values)->resolveBinding;
        self::assertNotNull($resolve);
        $expected = [(object) ['id' => 'record-included', 'label' => 'Title included', 'url' => '/pages/included']];
        self::assertEquals($expected, $resolve($node, 'items')->value());
        $database->executeStatement("UPDATE kumwe_content_entries SET workflow_state_key = 'draft' WHERE id = ?", [
            'record-included',
        ]);
        self::assertEquals($expected, $resolve($node, 'items')->value(), 'One snapshot per render');
        $next = $resolver->renderContext(SiteContext::default(), $values)->resolveBinding;
        self::assertSame([], $next($node, 'items')->value(), 'No stale results in a later render');
        $other = $resolver->renderContext(SiteContext::fromString('other'), $values)->resolveBinding;
        self::assertSame('record-foreign', $other($node, 'items')->value()[0]->id);
    }

    public function testArbitraryQueryParametersPortsVersionsAndBlockKindsStayUnavailable(): void
    {
        $node = self::node();
        $source = $node->bindings->items->source;
        self::assertTrue(StudioContentCollection::supports($node, 'items', $source));
        self::assertFalse(StudioContentCollection::supports($node, 'value', $source));
        $overrides = [
            ['parameters' => (object) ['site' => 'other']],
            ['version' => '1.0.1'],
            ['extra' => true],
            ['query' => 'studio.query/administrator'],
        ];
        foreach ($overrides as $override) {
            $query = (object) ($override + (array) $source);
            self::assertFalse(StudioContentCollection::supports($node, 'items', $query));
        }
        $node->type = 'studio.core/rich-text';
        self::assertFalse(StudioContentCollection::supports($node, 'items', $source));
    }

    private static function database(): Connection
    {
        $database = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $database->executeStatement(
            'CREATE TABLE kumwe_content_entries (id TEXT, site_identifier TEXT, slug TEXT, title TEXT,'
            . ' workflow_id TEXT, workflow_version INTEGER, workflow_state_key TEXT, publish_at TEXT,'
            . ' unpublish_at TEXT, updated_at TEXT, deleted_at TEXT)',
        );
        $database->executeStatement(
            'CREATE TABLE kumwe_workflow_definition_versions (workflow_id TEXT, version INTEGER, public_states TEXT)',
        );
        foreach ([1 => '["archived"]', 2 => '["live"]'] as $version => $states) {
            $database->insert('kumwe_workflow_definition_versions', [
                'workflow_id' => 'editorial',
                'version' => $version,
                'public_states' => $states,
            ]);
        }

        return $database;
    }

    private static function node(): stdClass
    {
        return (object) [
            'type' => 'studio.core/content-collection',
            'version' => '1.0.0',
            'bindings' => (object) ['items' => (object) [
                'onError' => 'error',
                'onNull' => 'empty',
                'source' => (object) [
                    'kind' => 'query-reference',
                    'query' => 'studio.query/content',
                    'version' => '1.0.0',
                    'parameters' => new stdClass(),
                ],
                'transforms' => [],
            ]],
        ];
    }
}
