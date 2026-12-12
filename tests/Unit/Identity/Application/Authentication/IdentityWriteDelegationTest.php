<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Identity\Application\Authentication;

use DateTimeImmutable;
use InvalidArgumentException;
use Kumwe\Access\AuthorizationDenied;
use Kumwe\Access\AuthorizationResource;
use Kumwe\App\Identity\Application\Authentication\IdentityWriteDelegation;
use Kumwe\App\Tests\Support\AuthorizationContext;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\SiteContext;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(IdentityWriteDelegation::class)]
final class IdentityWriteDelegationTest extends TestCase
{
    public function testOnlyFreshlyIssuedManagementCredentialsCarryTheDelegation(): void
    {
        $issuer = AuthorizationContext::principal(['users.manage'])->context(
            SiteContext::default(),
            AuthenticationStrength::Password,
            'operator',
        );
        $secret = str_repeat('a', 64);
        $now = new DateTimeImmutable('2026-08-04T10:00:00Z');
        $expiry = $now->modify('+15 minutes');
        $long = $expiry->modify('+1 microsecond');
        [$token] = IdentityWriteDelegation::prepareCredential($secret, $issuer, ['users.manage'], $now, $expiry);

        self::assertNotNull(IdentityWriteDelegation::fromVerifiedCredential($token, $now, $expiry));
        self::assertNull(IdentityWriteDelegation::fromVerifiedCredential($token, $now, $long));
        self::assertNull(IdentityWriteDelegation::fromVerifiedCredential($token, $now, $now));
        self::assertNull(IdentityWriteDelegation::fromVerifiedCredential($secret, $now, $expiry));
        self::assertSame(
            [$secret, $long],
            IdentityWriteDelegation::prepareCredential($secret, $issuer, ['users.manage'], $now, $long),
        );
        self::assertSame(
            [$secret, $expiry],
            IdentityWriteDelegation::prepareCredential($secret, $issuer, ['content.read'], $now, $expiry),
        );
    }

    public function testWholeSecondExpiryCannotExtendOrConferADelegation(): void
    {
        $issuer = AuthorizationContext::principal(['users.manage'])->context(
            SiteContext::default(),
            AuthenticationStrength::Password,
            'operator',
        );
        $secret = str_repeat('a', 64);
        $issued = new DateTimeImmutable('2026-08-04T10:00:00.788383Z');
        $deadline = $issued->modify('+15 minutes');
        [$token, $stored] = IdentityWriteDelegation::prepareCredential(
            $secret,
            $issuer,
            ['users.manage'],
            $issued,
            $deadline,
            wholeSecondExpiry: true,
        );
        self::assertSame('10:15:00.000000', $stored->format('H:i:s.u'));
        self::assertNotNull(IdentityWriteDelegation::fromVerifiedCredential($token, $issued, $stored));
        $roundedUp = $stored->modify('+1 second');
        self::assertNull(IdentityWriteDelegation::fromVerifiedCredential($token, $issued, $roundedUp));

        $over = $deadline->modify('+1 microsecond');
        self::assertSame(
            [$secret, $over],
            IdentityWriteDelegation::prepareCredential($secret, $issuer, ['users.manage'], $issued, $over, true),
        );

        $this->expectException(InvalidArgumentException::class);
        IdentityWriteDelegation::prepareCredential(
            $secret,
            $issuer,
            ['users.manage'],
            $issued,
            $issued->modify('+100 milliseconds'),
            wholeSecondExpiry: true,
        );
    }

    public function testAReusedContextIsRefusedAtExpiryAndBeforeIssuance(): void
    {
        $now = new DateTimeImmutable('2026-08-04T10:00:00Z');
        $grants = [['capability' => 'users.manage', 'scope_type' => 'global', 'scope_identifier' => null]];
        $ordinary = AuthorizationContext::principalFromGrantRows($grants);
        $writer = AuthorizationContext::principalFromGrantRows(
            $grants,
            identityWriteDelegation: AuthorizationContext::identityWriteDelegation($now),
        );
        self::assertNotSame($ordinary->authorizationFingerprint(), $writer->authorizationFingerprint());
        $context = $writer->context(SiteContext::default(), AuthenticationStrength::BearerToken, 'short-token');
        $resource = AuthorizationResource::collection('user');
        IdentityWriteDelegation::assertAllowed($context, $resource, $now);
        $expiry = $now->modify('+15 minutes');
        IdentityWriteDelegation::assertAllowed($context, $resource, $expiry->modify('-1 microsecond'));
        foreach ([$now->modify('-1 microsecond'), $expiry] as $outside) {
            try {
                IdentityWriteDelegation::assertAllowed($context, $resource, $outside);
                self::fail('A delegation outside its validity window authorized an identity write.');
            } catch (AuthorizationDenied $denied) {
                self::assertSame('identity_write_delegation_required', $denied->reason);
            }
        }

        $this->expectException(AuthorizationDenied::class);
        IdentityWriteDelegation::prepareCredential(
            str_repeat('b', 64),
            $context,
            ['users.manage'],
            $now,
            $now->modify('+5 minutes'),
        );
    }
}
