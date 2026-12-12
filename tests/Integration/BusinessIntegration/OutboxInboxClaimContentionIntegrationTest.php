<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Integration\BusinessIntegration;

use DateTimeImmutable;
use DateTimeZone;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Platforms\AbstractMySQLPlatform;
use Doctrine\DBAL\Platforms\SQLitePlatform;
use Doctrine\DBAL\Exception as DbalException;
use Doctrine\DBAL\Types\Types;
use Kumwe\App\Application\Retention\RetentionBudget;
use Kumwe\App\Application\Retention\RetentionDrain;
use Kumwe\App\Application\Retention\RetentionStore;
use Kumwe\Access\AuthorizationGateway;
use Kumwe\App\Infrastructure\Automation\DoctrineQueueRuntimeOperations;
use Kumwe\App\Kernel\Container;
use Kumwe\Automation\QueueRuntimePolicy;
use Kumwe\Automation\QueueRuntimePolicyCatalog;
use Kumwe\Automation\FailureClassification;
use Kumwe\Integration\EventContractRegistry;
use Kumwe\Integration\InboxDisposition;
use Kumwe\Integration\ConsumerIdempotency;
use Kumwe\Integration\EventConsumerDefinition;
use Kumwe\Integration\EventSchemaDefinition;
use Kumwe\Integration\EventSensitivity;
use Kumwe\Integration\IntegrationEvent;
use Kumwe\Integration\RecordedIntegrationEvent;
use Kumwe\App\BusinessIntegration\Infrastructure\DoctrineInboxStore;
use Kumwe\App\BusinessIntegration\Infrastructure\DoctrineOutboxStore;
use Kumwe\App\BusinessReporting\Infrastructure\DoctrineProjectionEventSequencer;
use Kumwe\App\Infrastructure\Persistence\DoctrineTransactionManager;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Shared\Infrastructure\Configuration\Environment;
use Kumwe\App\Tests\Support\TestKernelFactory;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Psr\Clock\ClockInterface;
use Ramsey\Uuid\Uuid;
use RuntimeException;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;

/**
 * Proves outbox and inbox claim arbitration on the configured engine, across two real connections.
 *
 * The store-level suite runs on SQLite in memory, where `lockClause()` compiles to an empty string, so
 * every assertion it makes about `FOR UPDATE SKIP LOCKED` is vacuously true there. These tests take the
 * configured database instead and force the interleaving the clause exists for: one session holds a row
 * and the other must observably route around it — or, for the inbox, observably wait for it.
 *
 * @since  2.0.0
 */
#[CoversClass(DoctrineOutboxStore::class)]
#[CoversClass(DoctrineInboxStore::class)]
final class OutboxInboxClaimContentionIntegrationTest extends TestCase
{
    private const CONSUMER = 'acme.contention-index';

    private const EVENT_TYPE = 'business.record.changed';

    /**
     * Unordered consumer whose receipts the batch-claim contention case materializes and claims.
     *
     * @var    string
     * @since  2.0.0
     */
    private const FANOUT_CONSUMER = 'acme.contention-fanout';

    public function testACompactedReceiptRecoversOnlyFromItsOwnRetainedSource(): void
    {
        $container = TestKernelFactory::create(Environment::fromGlobals());
        $database = $this->connection($container);
        $tables = $this->tables($container);
        $clock = new MovableContentionClock(new DateTimeImmutable('-2 days', new DateTimeZone('UTC')));
        $outbox = $this->outbox($container, $clock);
        $inbox = $this->inbox($container, $clock);
        $encoder = new DeterministicCanonicalEncoder();
        $event = $this->event(1, 'replay-' . Uuid::uuid7()->toString());
        $consumerId = 'acme.replay-' . bin2hex(random_bytes(6));
        $original = new EventConsumerDefinition($consumerId, self::EVENT_TYPE, [1], '1.0.0', aggregateOrdered: false);
        $revised = new EventConsumerDefinition($consumerId, self::EVENT_TYPE, [1], '2.0.0', aggregateOrdered: false);
        $unavailable = new EventConsumerDefinition(
            $consumerId . '-late',
            self::EVENT_TYPE,
            [2],
            '1.0.0',
            $consumerId,
            aggregateOrdered: false,
        );
        $compatible = new EventConsumerDefinition(
            $unavailable->identifier(),
            self::EVENT_TYPE,
            [1, 2],
            '1.0.0',
            $consumerId,
            aggregateOrdered: false,
        );
        $drain = $container->get(RetentionDrain::class);
        self::assertInstanceOf(RetentionDrain::class, $drain);
        try {
            // This consumer's older source has expired. Its tombstone must never block a later receipt.
            $expired = $this->event(1, 'expired-' . Uuid::uuid7()->toString());
            $inbox->materialize([$original], $expired);
            $first = $inbox->claimBatch([$original], $encoder, 'expired', '7', 30);
            self::assertCount(1, $first);
            $inbox->fail($first[0], FailureClassification::PERMANENT, new RuntimeException('expired'), null);
            $clock->advance(1);
            $outbox->append($event);
            $inbox->materialize([$original, $unavailable], $event);
            $claims = $inbox->claimBatch([$original, $unavailable], $encoder, 'first', '7', 30, 2);
            self::assertCount(1, $claims);
            $inbox->fail($claims[0], FailureClassification::PERMANENT, new RuntimeException('poison'), null);
            $clock->advance(2 * 86_400);
            $authorization = $container->get(AuthorizationGateway::class);
            self::assertInstanceOf(AuthorizationGateway::class, $authorization);
            $policies = self::createStub(QueueRuntimePolicyCatalog::class);
            $policies->method('policy')->willReturn(new QueueRuntimePolicy($consumerId, 30, 3, 1, 1, 7));
            $queues = new DoctrineQueueRuntimeOperations(
                $database,
                $tables,
                $this->transactions($container),
                $clock,
                $authorization,
                $policies,
            );
            self::assertSame(1, $queues->purge(TestKernelFactory::administratorContext($container), $consumerId));
            self::assertNotNull($inbox->recent($unavailable->identifier())[0]['evidence_compacted_at']);
            $drain->drain(
                RetentionStore::InboxReceipts,
                new RetentionBudget(30, 100, 1_000, 250),
                TestKernelFactory::workerContext($container),
            );
            foreach ([$original, $unavailable] as $definition) {
                self::assertNotNull($inbox->recent($definition->identifier())[0]['evidence_compacted_at']);
            }

            self::assertSame([], $inbox->claimBatch([$original, $unavailable], $encoder, 'old', '7', 30, 2));
            self::assertNotNull($inbox->recent($unavailable->identifier())[0]['evidence_compacted_at']);
            $clock->advance(61);
            $inbox->materialize([$revised, $compatible], $event);
            $recovered = $inbox->claimBatch([$revised, $compatible], $encoder, 'replacement', '8', 30, 2);
            self::assertCount(2, $recovered);
            foreach ($recovered as $lease) {
                self::assertSame($event->eventId(), $lease->event->eventId());
                self::assertSame($event->payload(), $lease->event->payload());
                self::assertSame(1, $lease->attempts);
                $inbox->complete($lease);
            }
            $inbox->materialize([$revised, $compatible], $event);
            self::assertSame([], $inbox->claimBatch([$revised, $compatible], $encoder, 'replay', '8', 30, 2));
            $byId = array_column($inbox->recent($consumerId), null, 'event_id');
            self::assertSame('1.0.0', $byId[$expired->eventId()]['handler_version']);
            self::assertSame('poison', $byId[$expired->eventId()]['status']);
            self::assertSame('completed', $byId[$event->eventId()]['status']);
        } finally {
            foreach (['integration_inbox', 'integration_delivery_turns', 'integration_delivery_health'] as $table) {
                foreach ([$original, $unavailable] as $definition) {
                    $database->delete($tables->raw($table), ['consumer_id' => $definition->identifier()]);
                }
            }
            $database->delete($tables->raw('business_projection_event_staging'), ['event_id' => $event->eventId()]);
            $database->delete($tables->raw('integration_outbox'), ['event_id' => $event->eventId()]);
        }
    }

    public function testSettlementRestartsTheReplayWindowForSuccessFailureAndFinalLeaseExpiry(): void
    {
        $container = TestKernelFactory::create(Environment::fromGlobals());
        $clock = new MovableContentionClock(new DateTimeImmutable('2026-08-14T10:00:00+00:00'));
        $outbox = $this->outbox($container, $clock);
        $this->clearOutbox($this->connection($container));
        $event = $this->event(1);
        $outbox->append($event, 1);
        $clock->advance(10 * 86_400);
        $dispatch = $outbox->claim('first', '7', 30);
        self::assertNotNull($dispatch);
        $outbox->complete($dispatch);

        $clock->advance(90 * 86_400 - 1);
        self::assertSame(0, $outbox->purgeExpired($clock->now()));
        $outbox->replay($event->eventId(), 'operator');
        $failed = $outbox->claim('second', '7', 30);
        self::assertNotNull($failed);
        $outbox->fail($failed, FailureClassification::PERMANENT, new RuntimeException('dead'), null);
        $clock->advance(90 * 86_400 - 1);
        self::assertSame(0, $outbox->purgeExpired($clock->now()));

        $outbox->replay($event->eventId(), 'operator');
        self::assertNotNull($outbox->claim('third', '7', 30));
        $clock->advance(31);
        self::assertNull($outbox->claim('cleanup', '7', 30));
        $clock->advance(90 * 86_400 - 1);
        self::assertSame(0, $outbox->purgeExpired($clock->now()));
        $clock->advance(1);
        self::assertSame(1, $outbox->purgeExpired($clock->now()));
    }

    public function testASecondDispatcherSkipsTheEventTheFirstIsHoldingInsteadOfBlockingOnIt(): void
    {
        $environment = Environment::fromGlobals();
        $primary = TestKernelFactory::create($environment);
        $database = $this->connection($primary);
        $this->skipWithoutRowLocks($database, 'skip-locked claim arbitration');

        $secondary = TestKernelFactory::create($environment);
        $concurrent = $this->connection($secondary);
        $clock = new MovableContentionClock(new DateTimeImmutable('2026-08-14T10:00:00', new DateTimeZone('UTC')));
        $held = $this->outbox($primary, $clock);
        $rival = $this->outbox($secondary, $clock);
        $this->clearOutbox($database);
        $this->boundLockWait($concurrent);

        $first = $this->event(1);
        $second = $this->event(2);
        $this->transactions($primary)->transactional(static function () use ($held, $first, $second): void {
            $held->append($first);
            $held->append($second);
        });

        try {
            $database->beginTransaction();
            $locked = $database->fetchOne(sprintf(
                'SELECT event_id FROM %s WHERE event_id = ? FOR UPDATE',
                $this->tables($primary)->quoted('integration_outbox'),
            ), [$first->eventId()], [Types::GUID]);
            self::assertSame($first->eventId(), $locked);

            $lease = $rival->claim('contention-worker-b', '9', 60);
            self::assertNotNull($lease, 'A held event must not stall the whole dispatcher.');
            self::assertSame(
                $second->eventId(),
                $lease->event->eventId(),
                'The rival dispatcher skipped the locked event instead of waiting on it.',
            );
            self::assertSame('pending', $database->fetchOne(sprintf(
                'SELECT status FROM %s WHERE event_id = ?',
                $this->tables($primary)->quoted('integration_outbox'),
            ), [$first->eventId()], [Types::GUID]));
            $database->rollBack();

            $released = $rival->claim('contention-worker-b', '9', 60);
            self::assertNotNull($released);
            self::assertSame(
                $first->eventId(),
                $released->event->eventId(),
                'Once released, the skipped event is claimable by the same dispatcher.',
            );
        } finally {
            if ($database->isTransactionActive()) {
                $database->rollBack();
            }
            $concurrent->close();
        }
    }

    public function testAnExpiredOutboxLeaseIsReclaimedAndTheOldHolderIsRefusedItsSettlement(): void
    {
        $environment = Environment::fromGlobals();
        $primary = TestKernelFactory::create($environment);
        $secondary = TestKernelFactory::create($environment);
        $database = $this->connection($primary);
        $clock = new MovableContentionClock(new DateTimeImmutable('2026-08-14T10:00:00', new DateTimeZone('UTC')));
        $original = $this->outbox($primary, $clock);
        $successor = $this->outbox($secondary, $clock);
        $this->clearOutbox($database);

        $event = $this->event(3);
        $this->transactions($primary)->transactional(static function () use ($original, $event): void {
            $original->append($event);
        });

        $stale = $original->claim('contention-worker-a', '9', 30);
        self::assertNotNull($stale);
        self::assertSame($event->eventId(), $stale->event->eventId());

        $clock->advance(31);
        $reclaimed = $successor->claim('contention-worker-b', '9', 30);
        self::assertNotNull($reclaimed, 'An expired lease must be reclaimable by another connection.');
        self::assertSame($event->eventId(), $reclaimed->event->eventId());
        self::assertNotSame($stale->leaseToken, $reclaimed->leaseToken);
        self::assertSame(2, $reclaimed->attempts);

        try {
            $original->complete($stale);
            self::fail('A superseded holder cannot settle an event it no longer owns.');
        } catch (RuntimeException $exception) {
            self::assertStringContainsString('no longer owns', $exception->getMessage());
        }
        $successor->complete($reclaimed);
        self::assertSame('dispatched', $database->fetchOne(sprintf(
            'SELECT status FROM %s WHERE event_id = ?',
            $this->tables($primary)->quoted('integration_outbox'),
        ), [$event->eventId()], [Types::GUID]));
    }

    public function testASecondConsumerWaitsForTheReceiptRowTheFirstIsHoldingRatherThanClaimingBeside(): void
    {
        $environment = Environment::fromGlobals();
        $primary = TestKernelFactory::create($environment);
        $database = $this->connection($primary);
        $this->skipWithoutRowLocks($database, 'receipt-row serialization');

        $secondary = TestKernelFactory::create($environment);
        $concurrent = $this->connection($secondary);
        $clock = new MovableContentionClock(new DateTimeImmutable('2026-08-14T10:00:00', new DateTimeZone('UTC')));
        $inbox = $this->inbox($primary, $clock);
        $rival = $this->inbox($secondary, $clock);
        $this->boundLockWait($concurrent);

        $event = $this->event(1, 'inbox-' . Uuid::uuid7()->toString());
        $claim = $inbox->receive($this->consumer(), $event, 'contention-consumer-a', '9', 60);
        self::assertSame(InboxDisposition::CLAIMED, $claim->disposition);
        self::assertNotNull($claim->lease);
        $inbox->complete($claim->lease);

        try {
            $database->beginTransaction();
            self::assertSame($event->eventId(), $database->fetchOne(sprintf(
                'SELECT event_id FROM %s WHERE consumer_id = ? AND event_id = ? FOR UPDATE',
                $this->tables($primary)->quoted('integration_inbox'),
            ), [self::CONSUMER, $event->eventId()], [Types::STRING, Types::GUID]));

            try {
                $rival->receive($this->consumer(), $event, 'contention-consumer-b', '9', 60);
                self::fail('A second consumer cannot read past a receipt row another session is holding.');
            } catch (DbalException) {
                self::assertSame(
                    'completed',
                    $database->fetchOne(sprintf(
                        'SELECT status FROM %s WHERE consumer_id = ? AND event_id = ?',
                        $this->tables($primary)->quoted('integration_inbox'),
                    ), [self::CONSUMER, $event->eventId()], [Types::STRING, Types::GUID]),
                    'The blocked consumer wrote nothing; the receipt is still the completed one.',
                );
            }
            $database->rollBack();

            $duplicate = $rival->receive($this->consumer(), $event, 'contention-consumer-b', '9', 60);
            self::assertSame(
                InboxDisposition::DUPLICATE,
                $duplicate->disposition,
                'Once the row is released, the second consumer sees the completed receipt and stands down.',
            );
            self::assertNull($duplicate->lease);
        } finally {
            if ($database->isTransactionActive()) {
                $database->rollBack();
            }
            $concurrent->close();
        }
    }

    /**
     * Prove a batch claim on the configured engine routes around a tenant turn and a receipt another session holds.
     *
     * Two tenant scopes of one consumer are materialized, twice, so the engine's own duplicate-ignoring
     * insert is exercised. The primary session then locks the turn of one scope and the receipt row of the
     * other. The rival replica must skip both instead of waiting, claim nothing, and claim each receipt once
     * the locks are released.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testABatchClaimSkipsATurnAndAReceiptAnotherSessionHoldsAndClaimsThemOnceReleased(): void
    {
        $environment = Environment::fromGlobals();
        $primary = TestKernelFactory::create($environment);
        $database = $this->connection($primary);
        $this->skipWithoutRowLocks($database, 'skip-locked batch claim arbitration');

        $secondary = TestKernelFactory::create($environment);
        $concurrent = $this->connection($secondary);
        $clock = new MovableContentionClock(new DateTimeImmutable('2026-08-14T10:00:00', new DateTimeZone('UTC')));
        $inbox = $this->inbox($primary, $clock);
        $rival = $this->inbox($secondary, $clock);
        $tables = $this->tables($primary);
        $this->boundLockWait($concurrent);
        $consumer = new EventConsumerDefinition(
            self::FANOUT_CONSUMER,
            self::EVENT_TYPE,
            [1],
            '1.0.0',
            'integration.default',
            false,
        );
        foreach (['integration_inbox', 'integration_delivery_turns', 'integration_delivery_health'] as $table) {
            $database->delete($tables->raw($table), ['consumer_id' => self::FANOUT_CONSUMER]);
        }

        $held = $this->event(1, 'fanout-' . Uuid::uuid7()->toString(), 'organization-turn');
        $routed = $this->event(1, 'fanout-' . Uuid::uuid7()->toString(), 'organization-receipt');
        $inbox->materialize([$consumer], $held);
        $inbox->materialize([$consumer], $routed);
        $inbox->materialize([$consumer], $held);
        self::assertSame(2, (int) $database->fetchOne(sprintf(
            'SELECT COUNT(*) FROM %s WHERE consumer_id = ?',
            $tables->quoted('integration_inbox'),
        ), [self::FANOUT_CONSUMER]), 'A replayed materialization adds no receipt.');
        self::assertSame(2, (int) $database->fetchOne(sprintf(
            'SELECT COUNT(*) FROM %s WHERE consumer_id = ?',
            $tables->quoted('integration_delivery_turns'),
        ), [self::FANOUT_CONSUMER]), 'A replayed materialization adds no tenant turn.');

        try {
            // Lock by primary key only: a locking read on a non-key column would lock every scanned turn.
            $scope = $database->fetchOne(sprintf(
                'SELECT scope_checksum FROM %s WHERE consumer_id = ? AND organization_scope = ?',
                $tables->quoted('integration_delivery_turns'),
            ), [self::FANOUT_CONSUMER, 'organization-turn']);
            $database->beginTransaction();
            self::assertSame($scope, $database->fetchOne(sprintf(
                'SELECT scope_checksum FROM %s WHERE consumer_id = ? AND scope_checksum = ? FOR UPDATE',
                $tables->quoted('integration_delivery_turns'),
            ), [self::FANOUT_CONSUMER, $scope]));
            self::assertSame($routed->eventId(), $database->fetchOne(sprintf(
                'SELECT event_id FROM %s WHERE consumer_id = ? AND event_id = ? FOR UPDATE',
                $tables->quoted('integration_inbox'),
            ), [self::FANOUT_CONSUMER, $routed->eventId()], [Types::STRING, Types::GUID]));

            self::assertSame(
                [],
                $rival->claimBatch([$consumer], new DeterministicCanonicalEncoder(), 'fanout-worker-b', '9', 30, 10),
                'Both held rows were skipped rather than waited on or claimed beside.',
            );
            $database->rollBack();

            $claimed = [];
            for ($turn = 0; $turn < 2; $turn++) {
                $leases = $rival->claimBatch(
                    [$consumer],
                    new DeterministicCanonicalEncoder(),
                    'fanout-worker-b',
                    '9',
                    30,
                    10,
                );
                self::assertCount(1, $leases, 'One consumer holds one execution permit at a time.');
                $claimed[] = $leases[0]->event->eventId();
                $rival->complete($leases[0]);
            }
            sort($claimed);
            $expected = [$held->eventId(), $routed->eventId()];
            sort($expected);
            self::assertSame($expected, $claimed);
        } finally {
            if ($database->isTransactionActive()) {
                $database->rollBack();
            }
            $concurrent->close();
        }
    }

    /**
     * Refuse to run a lock-arbitration assertion on an engine whose lock clause compiles to nothing.
     */
    private function skipWithoutRowLocks(Connection $database, string $property): void
    {
        if ($database->getDatabasePlatform() instanceof SQLitePlatform) {
            self::markTestSkipped(sprintf(
                'SQLite compiles the store lock clause to an empty string, so %s cannot be observed there '
                . 'and asserting it would pass vacuously.',
                $property,
            ));
        }
    }

    /**
     * Make a blocked session fail quickly instead of waiting out the server default.
     */
    private function boundLockWait(Connection $connection): void
    {
        $connection->executeStatement(
            $connection->getDatabasePlatform() instanceof AbstractMySQLPlatform
                ? 'SET innodb_lock_wait_timeout = 1'
                : "SET lock_timeout = '500ms'",
        );
    }

    /**
     * Start each outbox scenario from an empty table so claim order is decided by this test alone.
     */
    private function clearOutbox(Connection $database): void
    {
        $database->executeStatement(sprintf(
            'DELETE FROM %s',
            (new TableNames($database, $this->prefix()))->quoted('integration_outbox'),
        ));
    }

    private function outbox(Container $container, ClockInterface $clock): DoctrineOutboxStore
    {
        return new DoctrineOutboxStore(
            $this->connection($container),
            $this->tables($container),
            $this->transactions($container),
            $clock,
            $this->contracts(),
            new DeterministicCanonicalEncoder(),
            new DoctrineProjectionEventSequencer(
                $this->connection($container),
                $this->tables($container),
                $this->transactions($container),
            ),
        );
    }

    private function inbox(Container $container, ClockInterface $clock): DoctrineInboxStore
    {
        return new DoctrineInboxStore(
            $this->connection($container),
            $this->tables($container),
            $this->transactions($container),
            $clock,
            $this->contracts(),
        );
    }

    private function contracts(): EventContractRegistry
    {
        return new EventContractRegistry(new DeterministicCanonicalEncoder(), [
            new EventSchemaDefinition(
                new DeterministicCanonicalEncoder(),
                self::EVENT_TYPE,
                1,
                EventSensitivity::INTERNAL,
                [
                    'type' => 'object',
                    'required' => ['record_id'],
                    'properties' => ['record_id' => ['type' => 'string']],
                    'additionalProperties' => false,
                ],
            ),
        ], [$this->consumer()]);
    }

    private function consumer(): EventConsumerDefinition
    {
        return new EventConsumerDefinition(
            self::CONSUMER,
            self::EVENT_TYPE,
            [1],
            '1.0.0',
            'integration.default',
            true,
            ConsumerIdempotency::AGGREGATE_VERSION,
        );
    }

    private function event(
        int $aggregateVersion,
        ?string $aggregateId = null,
        string $organization = 'organization-contention',
    ): IntegrationEvent {
        $aggregateId ??= 'record-contention-' . $aggregateVersion;

        return new RecordedIntegrationEvent(
            new DeterministicCanonicalEncoder(),
            self::EVENT_TYPE,
            1,
            Uuid::uuid7()->toString(),
            new DateTimeImmutable('2026-08-14T10:00:00', new DateTimeZone('UTC')),
            'contention-actor',
            null,
            'default',
            $organization,
            'business.record',
            $aggregateId,
            $aggregateVersion,
            'correlation-contention',
            'request-contention-' . $aggregateVersion,
            EventSensitivity::INTERNAL,
            ['record_id' => 'record-contention'],
        );
    }

    private function transactions(Container $container): DoctrineTransactionManager
    {
        return new DoctrineTransactionManager($this->connection($container));
    }

    private function tables(Container $container): TableNames
    {
        $tables = $container->get(TableNames::class);
        if (!$tables instanceof TableNames) {
            throw new RuntimeException('The integration table map is unavailable.');
        }

        return $tables;
    }

    private function connection(Container $container): Connection
    {
        $connection = $container->get(Connection::class);
        if (!$connection instanceof Connection) {
            throw new RuntimeException('The integration connection is unavailable.');
        }

        return $connection;
    }

    private function prefix(): string
    {
        return Environment::fromGlobals()->string('DB_TABLE_PREFIX', 'kumwe_');
    }
}

/**
 * A clock the test moves by hand so a lease expires exactly when the scenario says it does.
 *
 * @since  2.0.0
 */
final class MovableContentionClock implements ClockInterface
{
    /**
     * Hold the instant every reader of this clock currently sees.
     *
     * @param  DateTimeImmutable  $instant  Current instant.
     *
     * @since  2.0.0
     */
    public function __construct(private DateTimeImmutable $instant)
    {
    }

    /**
     * Report the instant this clock currently stands at.
     *
     * @return  DateTimeImmutable  Current instant.
     *
     * @since   2.0.0
     */
    public function now(): DateTimeImmutable
    {
        return $this->instant;
    }

    /**
     * Move the clock forward, which is how a lease is made to expire deterministically.
     *
     * @param   int  $seconds  Seconds to advance.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function advance(int $seconds): void
    {
        $this->instant = $this->instant->modify(sprintf('+%d seconds', $seconds));
    }
}
