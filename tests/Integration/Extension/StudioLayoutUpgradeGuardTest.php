<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Integration\Extension;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\DriverManager;
use InvalidArgumentException;
use Kumwe\App\Extension\Infrastructure\StudioLayoutUpgradeGuard;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Host\StudioPersistenceRace;
use Kumwe\App\Studio\Infrastructure\Persistence\StudioPublicationFence;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;
use Kumwe\App\Tests\Support\ManifestSevenExtensionFixture;
use Kumwe\App\Tests\Support\ManifestSixExtensionFixture;
use Kumwe\Extension\Manifest\ExtensionManifest;
use Kumwe\Extension\Toolchain\PackageInspector;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(StudioLayoutUpgradeGuard::class)]
#[CoversClass(StudioPublicationFence::class)]
final class StudioLayoutUpgradeGuardTest extends TestCase
{
    private const string OWNER = 'kumwe/contract-manifest-seven';
    private const string GRID = 'kumwe.contract-manifest-seven/grid';
    private const string ENTRY = '01945396-0440-72f3-8e59-a62e17ef4e10';
    private Connection $database;
    private TableNames $tables;

    protected function setUp(): void
    {
        $this->database = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $this->tables = new TableNames($this->database, 'guard_');
        $artifact = 'site_identifier TEXT, artifact_id TEXT, artifact_version TEXT, revision TEXT, '
            . 'artifact_kind TEXT, status TEXT, canonical_document TEXT';
        $schema = [
            'studio_artifact_heads' => $artifact,
            'studio_artifact_revisions' => $artifact,
            'studio_content_blueprint_bindings' => 'site_identifier TEXT, content_type_id TEXT, '
                . 'content_type_version INTEGER, blueprint_id TEXT, blueprint_version TEXT, blueprint_revision TEXT',
            'studio_entry_composition_overrides' => 'site_identifier TEXT, content_entry_id TEXT, '
                . 'item_blueprint_revision TEXT',
            'content_types' => 'site_identifier TEXT, id TEXT, version INTEGER',
            'content_entries' => 'site_identifier TEXT, id TEXT, content_type_id TEXT, content_type_version INTEGER, '
                . 'deleted_at TEXT',
            'extension_runtime_generation' => 'singleton_key INTEGER, generation INTEGER',
        ];
        foreach ($schema as $name => $columns) {
            $this->database->executeStatement("CREATE TABLE guard_$name ($columns)");
        }
    }

    public function testItemAndBothKindsOfSharedLayoutBlockUntilTheirLivePointersAreReplaced(): void
    {
        $installed = self::manifest(ManifestSevenExtensionFixture::package(self::OWNER));
        $candidate = self::manifest(ManifestSevenExtensionFixture::package(self::OWNER, true));
        $guard = new StudioLayoutUpgradeGuard($this->database, $this->tables);
        $item = StudioContentCompositionService::itemBlueprintId(self::ENTRY);
        $this->entry();
        $this->artifact('other', $item, 'live');
        $this->artifact('other', $item, 'archived');
        $this->artifact('other', $item, 'replacement', 'core/text');
        $this->artifact('default', $item, 'replacement');
        $this->artifact('default', 'article', 'shared');
        $this->artifact('default', 'article', 'draft', status: 'draft');
        $this->artifact('other', 'product', 'older');
        $this->artifact('other', 'product', 'head', head: true);
        // One current type follows its head. Older type versions matter while entries still use them.
        $this->database->executeStatement("INSERT INTO guard_content_types VALUES ('other','product',2)");
        $this->database->executeStatement(
            "INSERT INTO guard_studio_content_blueprint_bindings VALUES
                ('other','product',2,'product','1.0.0',NULL),
                ('other','product',1,'product','1.0.0','older'),
                ('default','article',1,'article','1.0.0','shared')",
        );
        $this->database->executeStatement("INSERT INTO guard_content_types VALUES ('default','article',1)");
        try {
            $this->database->transactional(static fn () => $guard->assertCompatible($installed, $candidate));
            self::fail('The signed upgrade accepted live dependencies.');
        } catch (InvalidArgumentException $blocked) {
            self::assertStringContainsString('4 published Studio layout', $blocked->getMessage());
            self::assertStringContainsString(self::GRID, $blocked->getMessage());
            self::assertStringNotContainsString(self::ENTRY, $blocked->getMessage());
        }
        $this->database->executeStatement(
            "UPDATE guard_studio_entry_composition_overrides SET item_blueprint_revision = 'replacement'",
        );
        $this->database->executeStatement("UPDATE guard_content_types SET version = 3");
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('1 published Studio layout');
        $guard->assertCompatible($installed, $candidate);
    }

    public function testPreparedItemAndUnreferencedHistoryAllowTheUpgrade(): void
    {
        $this->entry();
        $item = StudioContentCompositionService::itemBlueprintId(self::ENTRY);
        $this->artifact('other', $item, 'archived');
        $this->artifact('other', $item, 'live', 'core/text');
        $this->artifact('default', $item, 'live');
        $this->artifact('other', 'product', 'draft', status: 'draft');
        $this->database->executeStatement(
            "INSERT INTO guard_studio_content_blueprint_bindings VALUES "
            . "('other','product',1,'product','1.0.0','draft')",
        );
        $guard = new StudioLayoutUpgradeGuard($this->database, $this->tables);
        $guard->assertCompatible(
            self::manifest(ManifestSevenExtensionFixture::package(self::OWNER)),
            self::manifest(ManifestSevenExtensionFixture::package(self::OWNER, true)),
        );
        self::assertSame(4, $this->database->fetchOne('SELECT COUNT(*) FROM guard_studio_artifact_revisions'));
    }

    public function testCompatibleActiveReleasePreservesExactBlockCoordinates(): void
    {
        $this->entry();
        $this->artifact('other', StudioContentCompositionService::itemBlueprintId(self::ENTRY), 'live');
        $guard = new StudioLayoutUpgradeGuard($this->database, $this->tables);
        $guard->assertCompatible(
            self::manifest(ManifestSixExtensionFixture::package(self::OWNER, '1.0.0')),
            self::manifest(ManifestSixExtensionFixture::package(self::OWNER, '1.1.0')),
        );
        self::assertSame(1, $this->database->fetchOne('SELECT COUNT(*) FROM guard_studio_artifact_revisions'));
    }

    public function testPublisherWithOldRegistryCannotCommitAfterUpgrade(): void
    {
        $this->database->executeStatement('INSERT INTO guard_extension_runtime_generation VALUES (1, 6)');
        $fence = new StudioPublicationFence($this->database, $this->tables, 6);
        $this->database->transactional($fence->acquire(...));
        $this->database->executeStatement('UPDATE guard_extension_runtime_generation SET generation = 7');
        $this->expectException(StudioPersistenceRace::class);
        $this->database->transactional($fence->acquire(...));
    }

    private function entry(): void
    {
        $this->database->executeStatement(
            "INSERT INTO guard_content_entries VALUES ('other',?,'product',1,NULL)",
            [self::ENTRY],
        );
        $this->database->executeStatement(
            "INSERT INTO guard_studio_entry_composition_overrides VALUES ('other',?,'live')",
            [self::ENTRY],
        );
    }

    private function artifact(
        string $site,
        string $id,
        string $revision,
        string $type = self::GRID,
        bool $head = false,
        string $status = 'published',
    ): void {
        $this->database->insert($head ? 'guard_studio_artifact_heads' : 'guard_studio_artifact_revisions', [
            'site_identifier' => $site,
            'artifact_id' => $id,
            'artifact_version' => '1.0.0',
            'revision' => $revision,
            'artifact_kind' => 'blueprint',
            'status' => $status,
            'canonical_document' => json_encode(['dependencyLock' => ['blocks' => [[
                'type' => $type, 'version' => '1.0.0', 'revision' => 'grid-block-r1',
            ]]]], JSON_THROW_ON_ERROR),
        ]);
    }

    private static function manifest(string $archive): ExtensionManifest
    {
        try {
            return (new PackageInspector(new DeterministicCanonicalEncoder()))->inspect($archive)->package->manifest;
        } finally {
            unlink($archive);
        }
    }
}
