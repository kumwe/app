<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Infrastructure\Persistence;

use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Application\Host\StudioPersistenceRace;

/**
 * Serialize Studio publication with the extension compiler's exclusive generation lock.
 *
 * A save can finish before an upgrade (the final preflight then sees it) or re-open on the new
 * generation. A previously validated page must never commit an old lock after that last preflight.
 *
 * @since  2.0.0
 */
final readonly class StudioPublicationFence
{
    /** @since  2.0.0 */
    public function __construct(
        private Connection $database,
        private TableNames $tables,
        private ?int $generation,
    ) {
    }

    /**
     * Hold a shared lock until the publishing transaction ends.
     *
     * @return  void
     *
     * @throws  StudioPersistenceRace  When this writer no longer has the current extension registry.
     *
     * @since   2.0.0
     */
    public function acquire(): void
    {
        if (!$this->database->isTransactionActive()) {
            throw new \LogicException('Studio publication requires an active transaction.');
        }
        // A core-only registry cannot publish a lock against an installed block.
        if ($this->generation === null) {
            return;
        }
        $platform = $this->database->getDatabasePlatform();
        $suffix = match (true) {
            $platform instanceof AbstractMySQLPlatform => ' LOCK IN SHARE MODE',
            $platform instanceof PostgreSQLPlatform => ' FOR SHARE',
            default => '',
        };
        $actual = $this->database->fetchOne(sprintf(
            'SELECT generation FROM %s WHERE singleton_key = 1%s',
            $this->tables->quoted('extension_runtime_generation'),
            $suffix,
        ));
        if ($actual !== $this->generation && $actual !== (string) $this->generation) {
            throw new StudioPersistenceRace('The Studio extension generation changed. Reopen the editor.');
        }
    }
}
