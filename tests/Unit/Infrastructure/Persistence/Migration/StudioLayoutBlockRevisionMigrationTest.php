<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Infrastructure\Persistence\Migration;

use Doctrine\DBAL\DriverManager;
use Kumwe\App\Infrastructure\Persistence\Migration\RepeatableMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioArtifactRecoveryMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioItemCompositionMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioLayoutBlockRevisionMigration;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Application\Host\StudioArtifactAdmission;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\Producer\Canonical\CanonicalJson;
use Kumwe\Producer\Schema\StudioContractResources;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Proves the first App hosted layout upgrade moves only exact, known locks in heads and history.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioLayoutBlockRevisionMigration::class)]
final class StudioLayoutBlockRevisionMigrationTest extends TestCase
{
    /**
     * Old App definition digests, before the hosted coordinate and keyboard message key changed.
     *
     * @var    array<string, string>
     * @since  2.0.0
     */
    private const array PREVIOUS = [
        'section' => 'sha256-1QtPg427+KmW0Vzdi8iomIxy6v1akI1tdc/JTFafkSY=',
        'stack' => 'sha256-IFqlR21UPuEWBMw+/7TIqLhLBBB1u4v7exAGjL9FOaA=',
        'grid' => 'sha256-wPO77svEmymKAx1VNjuOUHOSyRjdmW01K1rXZqSZuyQ=',
        'columns' => 'sha256-+XepvSqXyd92Q6ahWsfTdCkdk6FP0hOWTODVOhZIi6M=',
    ];

    /**
     * Both stored columns match fresh host admission at the package-generated coordinates after replay.
     *
     * @param   string  $scenario  Kind of historical references in the Blueprint.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    #[DataProvider('scenarios')]
    public function testExactLayoutUpgradeIsRepeatable(string $scenario): void
    {
        $database = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $tables = new TableNames($database, 'layout_');
        (new StudioArtifactRecoveryMigration($tables))->up($database);
        $migration = new StudioLayoutBlockRevisionMigration($tables);
        self::assertInstanceOf(RepeatableMigration::class, $migration);
        self::assertGreaterThan(StudioItemCompositionMigration::ID, $migration->id());
        self::assertMatchesRegularExpression('/^[a-f0-9]{64}$/D', $migration->checksum());

        $admission = new StudioArtifactAdmission(StudioDocumentSchemaRegistry::fromVendoredCorpus());
        $before = $admission->admit('default', self::blueprint($scenario, false));
        $expected = $admission->admit('default', self::blueprint($scenario, true));
        $row = [
            'site_identifier' => $before->siteIdentifier,
            'artifact_id' => $before->id,
            'artifact_version' => $before->version,
            'artifact_kind' => $before->kind,
            'revision' => $before->revision,
            'status' => $before->status,
            'canonical_document' => $before->canonicalDocument,
            'canonical_dependencies' => $before->canonicalDependencies,
            'recorded_at' => '2026-12-12 12:00:00',
        ];
        $names = ['studio_artifact_revisions', 'studio_artifact_heads'];
        foreach ($names as $name) {
            $database->insert($tables->raw($name), $row);
        }
        $row['canonical_document'] = $expected->canonicalDocument;
        $row['canonical_dependencies'] = $expected->canonicalDependencies;

        for ($pass = 1; $pass <= 2; $pass++) {
            $migration->up($database);
            foreach ($names as $name) {
                $stored = $database->fetchAssociative('SELECT * FROM ' . $tables->quoted($name));
                self::assertSame($row, $stored, $name . ' on pass ' . $pass);
            }
        }
    }

    /**
     * Cover the plain and integrity-bearing locks and identities that must remain unchanged.
     *
     * @return  iterable<string, array{string}>  Historical lock scenarios.
     *
     * @since   2.0.0
     */
    public static function scenarios(): iterable
    {
        foreach (['plain', 'verified', 'unknown integrity', 'different version', 'different revision'] as $scenario) {
            yield $scenario => [$scenario];
        }
    }

    /**
     * Preserve user data, including strings and third-party locks that happen to carry a former revision.
     *
     * @param   string  $scenario  Kind of historical reference.
     * @param   bool    $migrated  Whether to expect the package's hosted coordinates.
     *
     * @return  stdClass  Draft or published Blueprint, independently admitted by the host in the test.
     *
     * @since   2.0.0
     */
    private static function blueprint(string $scenario, bool $migrated): stdClass
    {
        $document = CanonicalJson::decode(
            StudioContractResources::testkitBytes('fixtures/blueprint.product.example.json'),
        );
        self::assertInstanceOf(stdClass::class, $document);
        $document->status = $scenario === 'plain' ? 'draft' : 'published';
        $document->label->defaultMessage = 'layout-section-r1';
        $document->dependencyLock->blocks = [(object) [
            'type' => 'org.example.catalog/price',
            'version' => '1.0.0',
            'revision' => 'layout-grid-r1',
        ]];
        $definitions = StudioCoreCatalog::bundled()->layoutDefinitions;
        foreach (self::PREVIOUS as $local => $digest) {
            $type = 'studio.core/' . $local;
            $definition = $definitions[$type];
            $upgrade = $migrated && in_array($scenario, ['plain', 'verified'], true);
            $block = (object) [
                'type' => $type,
                'version' => $scenario === 'different version' ? '2.0.0' : '1.0.0',
                'revision' => $upgrade ? $definition->revision : 'layout-' . $local . '-r1',
            ];
            if ($scenario === 'verified') {
                $block->integrity = $upgrade ? CanonicalJson::digest($definition) : $digest;
            } elseif ($scenario === 'unknown integrity') {
                $block->integrity = CanonicalJson::digest('unknown');
            } elseif ($scenario === 'different revision') {
                $block->revision = 'layout-section-r1' === $block->revision ? 'layout-grid-r1' : 'layout-section-r1';
            }
            $document->dependencyLock->blocks[] = $block;
        }

        return $document;
    }
}
