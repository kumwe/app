<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Delivery\Http\Api\Idempotency;

use DateTimeImmutable;
use Doctrine\DBAL\Connection;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Transaction\Contract\TransactionManager;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Delivery\Http\Api\Idempotency\HttpMutationPreauthorizer;
use Kumwe\Idempotency\IdempotencyKey;
use Kumwe\App\Delivery\Http\Api\Idempotency\PersistentIdempotencyMiddleware;
use Kumwe\App\Delivery\Http\Api\Idempotency\RequireIdempotencyKeyMiddleware;
use Kumwe\App\Delivery\Http\Api\ProblemDetailsResponseFactory;
use Kumwe\App\Identity\Application\Authentication\AuthenticatedPrincipal;
use Kumwe\App\Identity\Application\Administration\AccessControlRepository;
use Kumwe\App\Identity\Application\Administration\TokenDelegationPreauthorizer;
use Kumwe\App\Identity\Application\Administration\TokenRotationPreauthorizer;
use Kumwe\App\Infrastructure\Persistence\DoctrineIdempotencyLedger;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Tests\Support\AuthorizationContext;
use Laminas\Diactoros\Response;
use Laminas\Diactoros\ServerRequestFactory;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Psr\Clock\ClockInterface;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;
use RuntimeException;
use Kumwe\App\Application\Authorization\ExecutionContextAttribute;

#[CoversClass(PersistentIdempotencyMiddleware::class)]
#[CoversClass(DoctrineIdempotencyLedger::class)]
final class PersistentIdempotencyMiddlewareTest extends TestCase
{
    private const SUBJECT = '018f22e2-7c8b-7ab0-8f3a-88e8026bb301';

    public function testHandlerExceptionImmediatelyReleasesOwnedRecord(): void
    {
        $database = $this->database();
        $database->expects(self::once())->method('insert');
        $database->expects(self::once())->method('executeStatement')->willReturnCallback(
            static function (string $sql, array $values): int {
                self::assertStringContainsString('DELETE FROM', $sql);
                self::assertSame(self::SUBJECT, $values[0]);
                self::assertSame('POST /api/v1/content', $values[1]);
                self::assertSame('request-1234', $values[2]);
                self::assertIsString($values[3]);
                return 1;
            },
        );
        $middleware = $this->middleware($database);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('handler failed');
        $middleware->process($this->request(), new class implements RequestHandlerInterface {
            /**
             * Fail the way this case needs.
             *
             * @param   ServerRequestInterface  $request  Request under test.
             *
             * @return  ResponseInterface  Never returned.
             *
             * @throws  RuntimeException  Always.
             *
             * @since   2.0.0
             */
            public function handle(ServerRequestInterface $request): ResponseInterface
            {
                throw new RuntimeException('handler failed');
            }
        });
    }

    public function testCompletionIsRejectedWhenOwnershipFenceWasLost(): void
    {
        $database = $this->database();
        $database->expects(self::once())->method('insert');
        $call = 0;
        $database->expects(self::exactly(2))->method('executeStatement')->willReturnCallback(
            static function (string $sql) use (&$call): int {
                ++$call;
                if ($call === 1) {
                    self::assertStringContainsString('owner_token = ? AND locked_until > ?', $sql);
                } else {
                    self::assertStringContainsString('DELETE FROM', $sql);
                }
                return 0;
            },
        );
        $middleware = $this->middleware($database);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('no longer owns');
        $middleware->process($this->request(), new class implements RequestHandlerInterface {
            /**
             * Answer the fixed response this case needs.
             *
             * @param   ServerRequestInterface  $request  Request under test.
             *
             * @return  ResponseInterface  Fixed response.
             *
             * @since   2.0.0
             */
            public function handle(ServerRequestInterface $request): ResponseInterface
            {
                return new Response(status: 201);
            }
        });
    }

    /**
     * Proves a lost reservation surfaces as ownership loss rather than being masked by the handler's failure.
     *
     * When the fenced release finds the reservation already taken, that is the more important fact: silently
     * swallowing it would let two processes believe they each own the key. The ownership loss is raised
     * even though a server failure was already in flight.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testServerFailureWithALostReservationRaisesTheOwnershipLoss(): void
    {
        $database = $this->database();
        $database->expects(self::once())->method('insert');
        $database->expects(self::once())->method('executeStatement')->willReturnCallback(
            static function (string $sql): int {
                self::assertStringContainsString('DELETE FROM', $sql);
                return 0;
            },
        );
        $middleware = $this->middleware($database);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('no longer owns');
        $middleware->process($this->request(), new class implements RequestHandlerInterface {
            /**
             * Answer the fixed response this case needs.
             *
             * @param   ServerRequestInterface  $request  Request under test.
             *
             * @return  ResponseInterface  Fixed response.
             *
             * @since   2.0.0
             */
            public function handle(ServerRequestInterface $request): ResponseInterface
            {
                return new Response(status: 503);
            }
        });
    }

    /**
     * Proves a refusal the handler mapped from a rolled-back nested unit is returned, not escalated to a fault.
     *
     * The transaction manager rethrows the nested failure when the outermost unit ends, after the handler has
     * already answered 404. The caller receives that answer, and the reservation is released rather than
     * stored, because nothing the attempt did was committed.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testARefusalFromARolledBackNestedUnitIsReturnedUnrecorded(): void
    {
        $database = $this->database();
        $database->expects(self::once())->method('insert');
        $statements = [];
        $database->expects(self::exactly(2))->method('executeStatement')->willReturnCallback(
            static function (string $sql) use (&$statements): int {
                $statements[] = $sql;

                return 1;
            },
        );
        $middleware = $this->middleware($database, new RuntimeException('nested unit refused'));

        $response = $middleware->process($this->request(), new class implements RequestHandlerInterface {
            /**
             * Answer the fixed response this case needs.
             *
             * @param   ServerRequestInterface  $request  Request under test.
             *
             * @return  ResponseInterface  Fixed response.
             *
             * @since   2.0.0
             */
            public function handle(ServerRequestInterface $request): ResponseInterface
            {
                return new Response(status: 404);
            }
        });

        self::assertSame(404, $response->getStatusCode());
        self::assertCount(2, $statements);
        self::assertStringContainsString('DELETE FROM', $statements[1]);
    }

    /**
     * Proves a success whose commit fails still surfaces the failure instead of claiming the effect landed.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testASuccessWhoseTransactionRollsBackStillRaises(): void
    {
        $database = $this->database();
        $database->expects(self::once())->method('insert');
        $database->method('executeStatement')->willReturn(1);
        $middleware = $this->middleware($database, new RuntimeException('commit refused'));

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('commit refused');
        $middleware->process($this->request(), new class implements RequestHandlerInterface {
            /**
             * Answer the fixed response this case needs.
             *
             * @param   ServerRequestInterface  $request  Request under test.
             *
             * @return  ResponseInterface  Fixed response.
             *
             * @since   2.0.0
             */
            public function handle(ServerRequestInterface $request): ResponseInterface
            {
                return new Response(status: 201);
            }
        });
    }

    private function middleware(
        Connection $database,
        ?RuntimeException $rollbackCause = null,
    ): PersistentIdempotencyMiddleware {
        $clock = new class implements ClockInterface {
            /**
             * Answer the fixed instant.
             *
             * @return  DateTimeImmutable  Fixed test instant.
             *
             * @since   2.0.0
             */
            public function now(): DateTimeImmutable
            {
                return new DateTimeImmutable('2026-08-05T10:00:00+00:00');
            }
        };
        return new PersistentIdempotencyMiddleware(
            new DoctrineIdempotencyLedger($database, new TableNames($database, 'kumwe_'), $clock),
            $clock,
            new ProblemDetailsResponseFactory(),
            new class ($rollbackCause) implements TransactionManager {
                /**
                 * Keep the failure the outermost unit rethrows once the operation returns, if any.
                 *
                 * @param  ?RuntimeException  $rollbackCause  Failure a caught nested unit left, or null.
                 *
                 * @since  2.0.0
                 */
                public function __construct(private ?RuntimeException $rollbackCause)
                {
                }

                /**
                 * Run the operation, then rethrow a nested failure as the outermost transaction manager does.
                 *
                 * @param   callable  $operation  Unit of work.
                 *
                 * @return  mixed  The operation's result.
                 *
                 * @throws  RuntimeException  The configured rollback cause.
                 *
                 * @since   2.0.0
                 */
                public function transactional(callable $operation): mixed
                {
                    $result = $operation();
                    if ($this->rollbackCause !== null) {
                        throw $this->rollbackCause;
                    }

                    return $result;
                }

                /**
                 * Run a commit hook immediately.
                 *
                 * @param   callable  $operation  Hook.
                 *
                 * @return  void
                 *
                 * @since   2.0.0
                 */
                public function afterCommit(callable $operation): void
                {
                    $operation();
                }

                /**
                 * Discard a rollback hook.
                 *
                 * @param   callable  $operation  Hook.
                 *
                 * @return  void
                 *
                 * @since   2.0.0
                 */
                public function afterRollback(callable $operation): void
                {
                }
            },
            new HttpMutationPreauthorizer(
                $clock,
                AuthorizationContext::gateway(),
                (new \ReflectionClass(ContentService::class))->newInstanceWithoutConstructor(),
                $repository = $this->createStub(AccessControlRepository::class),
                new TokenDelegationPreauthorizer(
                    $repository,
                    AuthorizationContext::gateway(),
                ),
                new TokenRotationPreauthorizer(
                    $repository,
                    AuthorizationContext::gateway(),
                    new TokenDelegationPreauthorizer($repository, AuthorizationContext::gateway()),
                ),
            ),
        );
    }

    private function database(): Connection
    {
        $database = $this->createMock(Connection::class);
        $database->method('quoteSingleIdentifier')->willReturnCallback(
            static fn (string $name): string => '"' . $name . '"',
        );
        return $database;
    }

    private function request(): ServerRequestInterface
    {
        $principal = AuthorizationContext::principal(['content.create'], self::SUBJECT);
        $context = $principal->context(
            SiteContext::default(),
            AuthenticationStrength::BearerToken,
            'idempotency-middleware-test',
        );

        return (new ServerRequestFactory())
            ->createServerRequest('POST', 'https://kumwe.test/api/v1/content')
            ->withAttribute(
                RequireIdempotencyKeyMiddleware::ATTRIBUTE,
                IdempotencyKey::fromHeader('request-1234'),
            )
            ->withAttribute(
                AuthenticatedPrincipal::REQUEST_ATTRIBUTE,
                $principal,
            )
            ->withAttribute(ExecutionContextAttribute::NAME, $context);
    }
}
