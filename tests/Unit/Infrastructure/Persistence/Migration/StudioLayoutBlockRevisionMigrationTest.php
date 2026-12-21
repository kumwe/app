<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Infrastructure\Persistence\Migration;

use Doctrine\DBAL\DriverManager;
use Kumwe\App\Infrastructure\Persistence\Migration\RepeatableMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioArtifactRecoveryMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioItemCompositionMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioLayoutBlockRevisionMigration;
use Kumwe\App\Infrastructure\Persistence\Migration\StudioMixedLayoutMigration;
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
 * Proves each App hosted layout upgrade moves only exact, known locks in heads and history.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioLayoutBlockRevisionMigration::class)]
#[CoversClass(StudioMixedLayoutMigration::class)]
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
     * Exact digests at the boundary between the two migrations.
     *
     * @var    array<string, string>
     * @since  2.0.0
     */
    private const array FIELD_ONLY = [
        'section' => 'sha256-FtPVw0mC9U0x4bFtUQAKZMKktqc/jX2/E0Z3y2fOf/8=',
        'stack' => 'sha256-amUu5kv2fFhkYsBY9kAJU1jPf2m96f4xhBem/M5kOac=',
        'grid' => 'sha256-0bBwiTqN4FrubeL57Xj2mcOF/JG3lBTkEaty3dCa1Is=',
        'columns' => 'sha256-bMbWWnBHQohphN0/nEmXTt3WaLKiBCj7PwENAT4ZcAY=',
    ];

    /**
     * Both stored columns match fresh host admission at the package-generated coordinates after replay.
     *
     * @param   string  $scenario  Kind of historical references in the Blueprint.
     * @param   bool    $mixed     Test the mixed layout migration on already upgraded installations.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    #[DataProvider('scenarios')]
    public function testExactLayoutUpgradeIsRepeatable(string $scenario, bool $mixed): void
    {
        $database = DriverManager::getConnection(['driver' => 'pdo_sqlite', 'memory' => true]);
        $tables = new TableNames($database, 'layout_');
        (new StudioArtifactRecoveryMigration($tables))->up($database);
        $migration = $mixed ? new StudioMixedLayoutMigration($tables) : new StudioLayoutBlockRevisionMigration($tables);
        self::assertInstanceOf(RepeatableMigration::class, $migration);
        self::assertGreaterThan(
            $mixed ? StudioLayoutBlockRevisionMigration::ID : StudioItemCompositionMigration::ID,
            $migration->id(),
        );
        self::assertMatchesRegularExpression('/^[a-f0-9]{64}$/D', $migration->checksum());

        $admission = new StudioArtifactAdmission(StudioDocumentSchemaRegistry::fromVendoredCorpus());
        $before = $admission->admit('default', self::blueprint($scenario, $mixed, false));
        $expected = $admission->admit('default', self::blueprint($scenario, $mixed, true));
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
     * @return  iterable<string, array{string, bool}>  Historical lock scenarios.
     *
     * @since   2.0.0
     */
    public static function scenarios(): iterable
    {
        foreach (['plain', 'verified', 'unknown integrity', 'different version', 'different revision'] as $scenario) {
            yield 'first hosted layout ' . $scenario => [$scenario, false];
            yield 'mixed layout ' . $scenario => [$scenario, true];
        }
        yield 'native website locks remain native' => ['native website', true];
    }

    /**
     * Preserve user data, including strings and third-party locks that happen to carry a former revision.
     *
     * @param   string  $scenario  Kind of historical reference.
     * @param   bool    $mixed     Start from the first hosted family.
     * @param   bool    $migrated  Whether to expect the package's hosted coordinates.
     *
     * @return  stdClass  Draft or published Blueprint, independently admitted by the host in the test.
     *
     * @since   2.0.0
     */
    private static function blueprint(string $scenario, bool $mixed, bool $migrated): stdClass
    {
        $document = CanonicalJson::decode(
            StudioContractResources::testkitBytes('fixtures/blueprint.product.example.json'),
        );
        self::assertInstanceOf(stdClass::class, $document);
        $document->status = $scenario === 'plain' ? 'draft' : 'published';
        $previous = $mixed ? 'h3214719410e0f7ed' : 'r1';
        $document->label->defaultMessage = 'layout-section-' . $previous;
        $document->dependencyLock->blocks = [(object) [
            'type' => 'org.example.catalog/price',
            'version' => '1.0.0',
            'revision' => 'layout-grid-' . $previous,
        ]];
        $definitions = StudioCoreCatalog::bundled()->layoutDefinitions;
        foreach ($mixed ? self::FIELD_ONLY : self::PREVIOUS as $local => $digest) {
            $type = 'studio.core/' . $local;
            $definition = $definitions[$type];
            $upgrade = $migrated && in_array($scenario, ['plain', 'verified'], true);
            $prefix = 'layout-' . $local . '-';
            $next = $mixed ? $definition->revision : $prefix . 'h3214719410e0f7ed';
            $block = (object) [
                'type' => $type,
                'version' => $scenario === 'different version' ? '2.0.0' : '1.0.0',
                'revision' => $upgrade ? $next : $prefix . $previous,
            ];
            if ($scenario === 'verified') {
                $integrity = $mixed ? CanonicalJson::digest($definition) : self::FIELD_ONLY[$local];
                $block->integrity = $upgrade ? $integrity : $digest;
            } elseif ($scenario === 'unknown integrity') {
                $block->integrity = CanonicalJson::digest('unknown');
            } elseif ($scenario === 'different revision') {
                $block->revision = ($local === 'section' ? 'layout-grid-' : 'layout-section-') . $previous;
            } elseif ($scenario === 'native website') {
                $block->revision = $prefix . 'r1';
            }
            $document->dependencyLock->blocks[] = $block;
        }

        return $document;
    }
}
