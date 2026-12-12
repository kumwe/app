<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Delivery\Http\Api\Idempotency;

use Kumwe\Access\AuthorizationDenied;
use Kumwe\Access\AuthorizationGateway;
use Kumwe\Access\AuthorizationResource;
use Kumwe\Access\Capability;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Delivery\Http\Api\Idempotency\HttpMutationPreauthorizer;
use Kumwe\App\Identity\Application\Administration\TokenDelegationPreauthorizer;
use Kumwe\App\Identity\Application\Administration\TokenRotationPreauthorizer;
use Kumwe\App\Identity\Application\Administration\AccessControlRepository;
use Kumwe\App\Tests\Support\AuthorizationContext;
use Kumwe\Context\Value\ExecutionContext;
use Laminas\Diactoros\ServerRequestFactory;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use ReflectionClass;

/**
 * Pins the exact capability and resource each browser-parity mutation is pre-authorized against.
 *
 * The idempotency ledger consults this map before it reads or reserves a key, so a caller who may not perform
 * the write can neither probe for nor replay another caller's result. Each route added for machine parity must
 * name the capability and resource the application service itself will authorize, never a broader one.
 *
 * @since  2.0.0
 */
#[CoversClass(HttpMutationPreauthorizer::class)]
final class HttpMutationPreauthorizerTest extends TestCase
{
    /**
     * Every parity route is pre-authorized against the capability and resource its service enforces.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testParityMutationsArePreauthorizedAgainstTheirExactResource(): void
    {
        $approval = '018f22e2-7c8b-7ab0-8f3a-88e8026bb604';
        $cases = [
            ['POST', '/api/v1/media', 'content.update', 'media', '*'],
            ['DELETE', '/api/v1/media/asset-1', 'content.delete', 'media', '*'],
            ['PUT', '/api/v1/wording/overrides', 'localization.overrides.manage', 'message_override', '*'],
            ['POST', '/api/v1/wording/overrides/withdraw', 'localization.overrides.manage', 'message_override', '*'],
            [
                'POST',
                '/api/v1/business/approvals/' . $approval . '/cancel',
                'business.approval.request',
                'approval_request',
                $approval,
            ],
            ['POST', '/api/v1/extensions', 'extensions.manage', 'extension', '*'],
            ['PUT', '/api/v1/business-definitions/acme.lead/draft', 'content.update', 'business_definition', '*'],
            ['POST', '/api/v1/business-definitions/acme.lead/validate', 'content.update', 'business_definition', '*'],
            ['POST', '/api/v1/business-definitions/acme.lead/publish', 'content.update', 'business_definition', '*'],
            ['POST', '/api/v1/business-definitions/acme.lead/reject', 'content.update', 'business_definition', '*'],
            ['POST', '/api/v1/business-periods/close', 'business.period.manage', 'business_posting_period', '*'],
            ['POST', '/api/v1/business-periods/reopen', 'business.period.manage', 'business_posting_period', '*'],
            ['POST', '/api/v1/business-schema-plans', 'business.schema.plan', 'business_schema', '*'],
            ['POST', '/api/v1/business-schema-plans/purge', 'business.schema.destructive', 'business_schema', '*'],
            ['POST', '/api/v1/business-schema-plans/plan-1/approve', 'business.schema.approve', 'business_schema', '*'],
            ['POST', '/api/v1/business-schema-plans/plan-1/execute', 'business.schema.execute', 'business_schema', '*'],
            ['POST', '/api/v1/business-schema-plans/plan-1/recover', 'business.schema.recover', 'business_schema', '*'],
            [
                'POST',
                '/api/v1/business-schema-plans/plan-1/recovery-evidence',
                'business.schema.recover',
                'business_schema',
                '*',
            ],
        ];
        foreach ($cases as [$method, $path, $capability, $type, $identifier]) {
            $calls = [];
            $authorization = $this->createStub(AuthorizationGateway::class);
            $authorization->method('assertAllowed')->willReturnCallback(
                static function (
                    ExecutionContext $context,
                    Capability $action,
                    AuthorizationResource $resource,
                ) use (&$calls): void {
                    $calls[] = [$action->value(), $resource->type(), $resource->identifier()];
                },
            );

            $this->preauthorizer($authorization)->authorize(
                (new ServerRequestFactory())->createServerRequest($method, $path),
                AuthorizationContext::human([$capability]),
            );

            self::assertSame([[$capability, $type, $identifier]], $calls, $method . ' ' . $path);
        }
    }

    public function testIdentityWritesRequireDelegationBeforeReadingOrReservingAReplay(): void
    {
        $preauthorizer = $this->preauthorizer(AuthorizationContext::gateway());
        $ordinary = AuthorizationContext::human(['users.manage']);
        $id = '018f22e2-7c8b-7ab0-8f3a-88e8026bb604';
        $requests = [
            ['POST', '/api/v1/users'],
            ['PATCH', '/api/v1/users/' . $id],
            ['POST', '/api/v1/roles'],
            ['PUT', '/api/v1/users/' . $id . '/roles/' . $id],
            ['DELETE', '/api/v1/users/' . $id . '/roles/' . $id],
            ['POST', '/api/v1/roles/' . $id . '/grants'],
            ['DELETE', '/api/v1/grants/' . $id],
            ['POST', '/api/v1/tokens'],
            ['POST', '/api/v1/tokens/' . $id . '/rotate'],
            ['DELETE', '/api/v1/tokens/' . $id],
            ['DELETE', '/api/v1/users/' . $id . '/tokens'],
            ['DELETE', '/api/v1/users/' . $id . '/tokens/emergency'],
        ];
        foreach ($requests as [$method, $path]) {
            try {
                $preauthorizer->authorize((new ServerRequestFactory())->createServerRequest($method, $path), $ordinary);
                self::fail($method . ' ' . $path . ' must be refused before replay.');
            } catch (AuthorizationDenied $denied) {
                self::assertSame('identity_write_delegation_required', $denied->reason);
            }
        }
    }

    /**
     * A route shape no branch claims, including a schema stage under the wrong verb, is refused by default.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testUnclaimedRoutesAreRefusedByDefault(): void
    {
        foreach (
            [
                ['GET', '/api/v1/business-schema-plans/purge'],
                ['POST', '/api/v1/business-schema-plans/plan-1/retire'],
                ['DELETE', '/api/v1/business-definitions/acme.lead/publish'],
            ] as [$method, $path]
        ) {
            try {
                $this->preauthorizer($this->createStub(AuthorizationGateway::class))->authorize(
                    (new ServerRequestFactory())->createServerRequest($method, $path),
                    AuthorizationContext::human(['content.update']),
                );
                self::fail($method . ' ' . $path . ' must be refused.');
            } catch (\InvalidArgumentException $refused) {
                self::assertSame('The idempotent endpoint has no exact authorization policy.', $refused->getMessage());
            }
        }
    }

    /**
     * Build the pre-authorizer over a gateway double and inert identity collaborators.
     *
     * @param   AuthorizationGateway  $authorization  Gateway double recording each decision.
     *
     * @return  HttpMutationPreauthorizer  Pre-authorizer under test.
     *
     * @since   2.0.0
     */
    private function preauthorizer(AuthorizationGateway $authorization): HttpMutationPreauthorizer
    {
        $repository = $this->createStub(AccessControlRepository::class);
        $delegation = new TokenDelegationPreauthorizer($repository, $authorization);

        return new HttpMutationPreauthorizer(
            new \Kumwe\App\Tests\Support\MovableAuditClock(new \DateTimeImmutable('2026-08-05T10:00:00Z')),
            $authorization,
            (new ReflectionClass(ContentService::class))->newInstanceWithoutConstructor(),
            $repository,
            $delegation,
            new TokenRotationPreauthorizer($repository, $authorization, $delegation),
        );
    }
}
