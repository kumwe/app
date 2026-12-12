<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Identity\Infrastructure\Authentication;

use DateTimeImmutable;
use Doctrine\DBAL\Connection;
use Doctrine\DBAL\Platforms\MySQL84Platform;
use Doctrine\DBAL\Platforms\PostgreSQLPlatform;
use Kumwe\App\Identity\Application\Authentication\AuthenticatedPrincipal;
use Kumwe\App\Identity\Application\Authentication\IdentityWriteDelegation;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\SiteContext;
use Kumwe\App\Identity\Application\Authentication\PrincipalGrant;
use Kumwe\Access\Capability;
use Kumwe\Access\GrantScope;
use Kumwe\App\Identity\Infrastructure\Authentication\DoctrineAccessTokenVerifier;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\UsesClass;
use PHPUnit\Framework\TestCase;
use Psr\Clock\ClockInterface;
use Kumwe\App\Tests\Support\AuthorizationContext;

#[CoversClass(DoctrineAccessTokenVerifier::class)]
#[UsesClass(AuthenticatedPrincipal::class)]
#[UsesClass(PrincipalGrant::class)]
final class DoctrineAccessTokenVerifierTest extends TestCase
{
    private const string TOKEN = 'abcdefghijklmnopqrstuvwxyz0123456789ABCD';
    private const string SUBJECT = '018f22e2-7c8b-7ab0-8f3a-88e8026bb301';
    private const string MEMBERSHIP = '018f22e2-7c8b-7ab0-8f3a-88e8026bb302';

    public function testRemovedPermissionIsAbsentImmediatelyDespiteTokenSnapshot(): void
    {
        $database = $this->createMock(Connection::class);
        $database->method('getDatabasePlatform')->willReturn(new MySQL84Platform());
        $database->method('quoteSingleIdentifier')->willReturnCallback(static fn (string $name): string => $name);
        $database->expects(self::once())->method('fetchAssociative')->willReturn([
            'id' => '018f22e2-7c8b-7ab0-8f3a-88e8026bb399',
            'subject_id' => self::SUBJECT,
            'capabilities' => '["content.read","content.update","content.delete"]',
            'last_used_at' => null,
            'security_epoch' => 1,
            'site_identifier' => 'default',
        ]);
        $database->expects(self::once())->method('fetchAllAssociative')->willReturn([
            ['capability' => 'content.read', 'scope_type' => 'site', 'scope_identifier' => 'default'],
            ['capability' => 'content.update', 'scope_type' => 'content_type', 'scope_identifier' => 'news'],
        ]);
        $database->expects(self::once())->method('executeStatement');

        $principal = (new DoctrineAccessTokenVerifier(
            $database,
            new TableNames($database, 'kumwe_'),
            $this->clock(),
            AuthorizationContext::provenance(),
        ))
            ->verify(self::TOKEN);

        self::assertInstanceOf(AuthenticatedPrincipal::class, $principal);
        self::assertTrue($principal->hasCapability(Capability::fromString('content.read')));
        self::assertTrue($principal->hasCapability(Capability::fromString('content.update')));
        self::assertFalse($principal->hasCapability(Capability::fromString('content.delete')));
        self::assertTrue($principal->allows(
            Capability::fromString('content.read'),
            [GrantScope::named('site', 'default')],
        ));
        self::assertFalse($principal->allows(
            Capability::fromString('content.read'),
            [GrantScope::named('site', 'other-site')],
        ));
        self::assertTrue($principal->allows(
            Capability::fromString('content.update'),
            [GrantScope::named('content_type', 'news')],
        ));
        self::assertFalse($principal->allows(
            Capability::fromString('content.update'),
            [GrantScope::named('content_type', 'events')],
        ));
    }

    public function testManagementDelegationSurvivesProductionTimestampPrecision(): void
    {
        $issuer = AuthorizationContext::principal(['users.manage'])->context(
            SiteContext::default(),
            AuthenticationStrength::Password,
            'operator',
        );
        $issued = new DateTimeImmutable('2026-08-04T11:59:00.123400Z');
        [$token] = IdentityWriteDelegation::prepareCredential(
            str_repeat('a', 64),
            $issuer,
            ['users.manage'],
            $issued,
            $issued->modify('+15 minutes'),
        );

        foreach (
            [
                ['11:59:00.123400', '12:14:00.123400', true],
                ['11:59:00.1234', '12:14:00.1234', true],
                ['11:59:00', '12:14:00', true],
                ['11:59:00.1234', '12:14:00.123401', false],
                ['11:59:00', '12:14:00.0000001', false],
                ['11:59:00', '12:13:60', false],
            ] as [$created, $expires, $allowed]
        ) {
            $database = $this->createStub(Connection::class);
            $database->method('getDatabasePlatform')->willReturn(new MySQL84Platform());
            $database->method('quoteSingleIdentifier')->willReturnCallback(static fn (string $name): string => $name);
            $database->method('fetchAssociative')->willReturn([
                'id' => '018f22e2-7c8b-7ab0-8f3a-88e8026bb399',
                'subject_id' => self::SUBJECT,
                'capabilities' => '["users.manage"]',
                'created_at' => '2026-08-04 ' . $created,
                'expires_at' => '2026-08-04 ' . $expires,
                'last_used_at' => '2026-08-04 12:00:00',
                'security_epoch' => 1,
            ]);
            $database->method('fetchAllAssociative')->willReturn([
                ['capability' => 'users.manage', 'scope_type' => 'global', 'scope_identifier' => null],
            ]);
            $verifier = new DoctrineAccessTokenVerifier(
                $database,
                new TableNames($database, 'kumwe_'),
                $this->clock(),
                AuthorizationContext::provenance(),
            );
            $principal = $verifier->verify($token, 'kumwe-cli', 'management', 'default');
            self::assertNotNull($principal);
            self::assertSame($allowed, $principal->identityWriteDelegation() !== null, $expires);
        }
    }

    public function testRejectsMalformedTokenBeforeDatabaseLookup(): void
    {
        $database = $this->createMock(Connection::class);
        $database->expects(self::never())->method('fetchAssociative');

        self::assertNull((new DoctrineAccessTokenVerifier(
            $database,
            new TableNames($database, 'kumwe_'),
            $this->clock(),
            AuthorizationContext::provenance(),
        ))
            ->verify('short'));
    }

    public function testOrganizationTokenRebuildsAuthorityFromItsExactMembershipRoles(): void
    {
        $database = $this->createMock(Connection::class);
        $database->method('getDatabasePlatform')->willReturn(new PostgreSQLPlatform());
        $database->method('quoteSingleIdentifier')->willReturnCallback(static fn (string $name): string => $name);
        $database->expects(self::once())->method('fetchAssociative')->with(
            self::stringContains('CAST(m.id AS VARCHAR) = t.membership_id'),
            self::anything(),
            self::anything(),
        )->willReturn([
            'id' => '018f22e2-7c8b-7ab0-8f3a-88e8026bb399',
            'subject_id' => self::SUBJECT,
            'capabilities' => '["business.record.read"]',
            'last_used_at' => null,
            'security_epoch' => 1,
            'site_identifier' => 'default',
            'organization_identifier' => 'acme',
            'workspace_identifier' => 'finance',
            'membership_id' => self::MEMBERSHIP,
            'membership_version' => 4,
            'policy_generation' => 7,
            'family_id' => '018f22e2-7c8b-7ab0-8f3a-88e8026bb398',
        ]);
        $database->expects(self::once())->method('fetchAllAssociative')->with(
            self::stringContains('kumwe_membership_roles'),
            [self::SUBJECT, 'business.record.read', self::MEMBERSHIP, 'business.record.read'],
        )->willReturn([[
            'capability' => 'business.record.read',
            'scope_type' => 'organization',
            'scope_identifier' => 'acme',
        ]]);
        $database->expects(self::once())->method('executeStatement');

        $verified = (new DoctrineAccessTokenVerifier(
            $database,
            new TableNames($database, 'kumwe_'),
            $this->clock(),
            AuthorizationContext::provenance(),
        ))->verifyScoped(self::TOKEN);

        self::assertNotNull($verified);
        self::assertSame(self::MEMBERSHIP, $verified->membership?->membershipId());
        self::assertTrue($verified->principal->hasCapability(Capability::fromString('business.record.read')));
        self::assertTrue($verified->principal->allows(
            Capability::fromString('business.record.read'),
            [GrantScope::named('organization', 'acme')],
        ));
    }

    public function testRejectsUnknownAudiencePurposeBeforeDatabaseLookup(): void
    {
        $database = $this->createMock(Connection::class);
        $database->expects(self::never())->method('fetchAssociative');

        self::assertNull((new DoctrineAccessTokenVerifier(
            $database,
            new TableNames($database, 'kumwe_'),
            $this->clock(),
            AuthorizationContext::provenance(),
        ))->verify(self::TOKEN, 'kumwe-http', 'management', 'default'));
    }

    public function testBindsEveryLookupToAdapterAndSiteContext(): void
    {
        $database = $this->createMock(Connection::class);
        $database->method('getDatabasePlatform')->willReturn(new MySQL84Platform());
        $database->method('quoteSingleIdentifier')->willReturnCallback(static fn (string $name): string => $name);
        $database->expects(self::exactly(2))->method('fetchAssociative')->with(
            self::logicalAnd(
                self::stringContains('INNER JOIN kumwe_sites s'),
                self::stringContains('m.id = t.membership_id'),
            ),
            self::callback(static function (array $parameters): bool {
                return $parameters === [hash('sha256', self::TOKEN), 'kumwe-cli', 'management', 'default', true]
                    || $parameters === [hash('sha256', self::TOKEN), 'kumwe-http', 'api', 'other-site', true];
            }),
            self::anything(),
        )->willReturn(false);
        $verifier = new DoctrineAccessTokenVerifier(
            $database,
            new TableNames($database, 'kumwe_'),
            $this->clock(),
            AuthorizationContext::provenance(),
        );

        self::assertNull($verifier->verify(self::TOKEN, 'kumwe-cli', 'management', 'default'));
        self::assertNull($verifier->verify(self::TOKEN, 'kumwe-http', 'api', 'other-site'));
    }

    private function clock(): ClockInterface
    {
        $clock = $this->createStub(ClockInterface::class);
        $clock->method('now')->willReturn(new DateTimeImmutable('2026-08-04T12:00:00+00:00'));

        return $clock;
    }
}
