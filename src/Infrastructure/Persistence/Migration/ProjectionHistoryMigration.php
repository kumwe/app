<?php

declare(strict_types=1);

namespace Kumwe\App\Infrastructure\Persistence\Migration;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Schema\PrimaryKeyConstraint;
use Doctrine\DBAL\Schema\Table;
use Doctrine\DBAL\Types\Types;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use RuntimeException;

/**
 * Keep one durable marker per pruned event contract, independent of the number of events removed.
 */
final readonly class ProjectionHistoryMigration implements RepeatableMigration
{
    public const string ID = '20261213000000_projection_history';

    public function __construct(private TableNames $tables)
    {
    }

    public function id(): string
    {
        return self::ID;
    }

    public function checksum(): string
    {
        $digest = hash_file('sha256', __FILE__);
        if ($digest === false) {
            throw new RuntimeException('The projection history migration checksum is unavailable.');
        }

        return hash('sha256', self::ID . ':' . $digest);
    }

    public function up(Connection $database): void
    {
        $name = $this->tables->raw('business_projection_pruned_sources');
        $manager = $database->createSchemaManager();
        if (!$manager->tablesExist([$name])) {
            $table = new Table($name);
            $table->addColumn('event_type', Types::STRING, ['length' => 191]);
            $table->addColumn('schema_version', Types::INTEGER);
            $table->addPrimaryKeyConstraint(
                PrimaryKeyConstraint::editor()->setUnquotedColumnNames('event_type', 'schema_version')->create(),
            );
            $manager->createTable($table);
        }

        // Repeat the check after interrupted DDL. Existing markers already account for past pruning.
        $seen = $database->fetchOne(sprintf(
            'SELECT 1 FROM %s LIMIT 1',
            $this->tables->quoted('business_projection_pruned_sources'),
        ));
        if ($seen !== false) {
            return;
        }

        // Published sequences are contiguous from one. Pre-upgrade deletions left no record of their
        // source types. Version zero is outside every valid event contract and marks that uncertainty.
        $missing = $database->fetchOne(sprintf(
            'SELECT h.last_sequence - (SELECT COUNT(*) FROM %s j WHERE j.source_sequence BETWEEN 1 '
            . 'AND h.last_sequence) FROM %s h WHERE h.singleton_id = 1',
            $this->tables->quoted('business_projection_source_events'),
            $this->tables->quoted('business_projection_event_head'),
        ));
        if (!is_numeric($missing)) {
            throw new RuntimeException('The projection journal head is unavailable during migration.');
        }
        if ((int) $missing !== 0) {
            $database->insert($name, ['event_type' => '*', 'schema_version' => 0]);
        }
    }
}
