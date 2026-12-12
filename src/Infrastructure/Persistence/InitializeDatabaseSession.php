<?php

declare(strict_types=1);

namespace Kumwe\App\Infrastructure\Persistence;

use Doctrine\DBAL\Connection\StaticServerVersionProvider;
use Doctrine\DBAL\Driver;
use Doctrine\DBAL\Driver\Connection;
use Doctrine\DBAL\Driver\Middleware;
use Doctrine\DBAL\Driver\Middleware\AbstractDriverMiddleware;
use Doctrine\DBAL\Platforms\MariaDBPlatform;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use SensitiveParameter;

/**
 * Set the session policy on every physical connection, including reconnects. Recovery endpoints
 * can then resolve repositories without opening a socket or depending on database availability.
 *
 * @since  2.0.0
 */
final class InitializeDatabaseSession implements Middleware
{
    public function wrap(Driver $driver): Driver
    {
        return new class ($driver) extends AbstractDriverMiddleware {
            public function connect(#[SensitiveParameter] array $params): Connection
            {
                $connection = parent::connect($params);
                $platform = $this->getDatabasePlatform(
                    isset($params['serverVersion'])
                        ? new StaticServerVersionProvider($params['serverVersion'])
                        : $connection,
                );
                $connection->exec(
                    $platform instanceof PostgreSQLPlatform
                        ? "SET TIME ZONE 'UTC'"
                        : "SET time_zone = '+00:00'",
                );
                if ($platform instanceof MariaDBPlatform) {
                    $connection->exec('SET SESSION innodb_snapshot_isolation = OFF');
                }

                return $connection;
            }
        };
    }
}
