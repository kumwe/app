<?php

declare(strict_types=1);

namespace Kumwe\App\Identity\Application\Authentication;

use DateTimeImmutable;
use Kumwe\Access\AuthorizationDenied;
use Kumwe\Access\AuthorizationResource;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\ExecutionContext;

/**
 * A short, human-issued delegation for identity writes. Ordinary token grants still control each resource.
 *
 * The marker is part of the credential covered by the stored SHA-256 digest. Only a verified credential
 * with this marker and a short original lifetime can carry a delegation. A long-lived credential cannot
 * acquire one by approaching expiry. Bearers cannot issue a new delegation, even through rotation.
 */
final readonly class IdentityWriteDelegation
{
    private const string PREFIX = 'identity_write_v1_';
    private const int MAX_SECONDS = 900;

    private function __construct(public int $issuedAt, public int $expiresAt)
    {
    }

    /**
     * Called only after authorizing the issuer, target, capability ceiling and lifetime.
     *
     * @param list<string> $capabilities
     */
    public static function markCredential(
        #[\SensitiveParameter] string $credential,
        ExecutionContext $issuer,
        array $capabilities,
        DateTimeImmutable $issuedAt,
        DateTimeImmutable $expiresAt,
    ): string {
        if (!in_array('users.manage', $capabilities, true) || !self::bounded($issuedAt, $expiresAt)) {
            return $credential;
        }

        if (!in_array($issuer->authenticationStrength(), [
            AuthenticationStrength::Password,
            AuthenticationStrength::MultiFactor,
        ], true)) {
            throw self::denial(
                $issuer,
                AuthorizationResource::collection('api_token'),
                'human_identity_delegation_required',
            );
        }

        return self::PREFIX . $credential;
    }

    /** The caller must verify the digest of the entire submitted credential before calling this method. */
    public static function fromVerifiedCredential(
        #[\SensitiveParameter] string $credential,
        DateTimeImmutable $issuedAt,
        DateTimeImmutable $expiresAt,
    ): ?self {
        if (
            strlen($credential) !== strlen(self::PREFIX) + 64
            || !str_starts_with($credential, self::PREFIX)
            || !self::bounded($issuedAt, $expiresAt)
        ) {
            return null;
        }

        return new self($issuedAt->getTimestamp(), $expiresAt->getTimestamp());
    }

    /** Check the clock again for calls made through an already authenticated execution context. */
    public static function assertAllowed(
        ExecutionContext $context,
        AuthorizationResource $resource,
        DateTimeImmutable $now,
    ): void {
        if ($context->authenticationStrength() !== AuthenticationStrength::BearerToken) {
            return;
        }

        $delegation = AuthenticatedPrincipal::of($context)?->identityWriteDelegation();
        $at = $now->getTimestamp();
        if ($delegation === null || $at < $delegation->issuedAt || $at >= $delegation->expiresAt) {
            throw self::denial($context, $resource, 'identity_write_delegation_required');
        }
    }

    private static function bounded(DateTimeImmutable $issuedAt, DateTimeImmutable $expiresAt): bool
    {
        $seconds = $expiresAt->getTimestamp() - $issuedAt->getTimestamp();

        return $seconds > 0 && $seconds <= self::MAX_SECONDS;
    }

    private static function denial(
        ExecutionContext $context,
        AuthorizationResource $resource,
        string $reason,
    ): AuthorizationDenied {
        return new AuthorizationDenied(
            $context->actorId(),
            'users.manage',
            $resource->type(),
            $resource->identifier(),
            $context->site()->identifier(),
            'identity-write-delegation-v1',
            $reason,
        );
    }
}
