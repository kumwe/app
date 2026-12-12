<?php

declare(strict_types=1);

namespace Kumwe\App\Identity\Application\Authentication;

use DateInterval;
use DateTimeImmutable;
use InvalidArgumentException;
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
    /** Policy identifier shared by authorization denials and the browser-to-machine inventory. */
    public const string POLICY = 'identity-write-delegation-v1';

    private const string PREFIX = 'identity_write_v1_';
    private const string MAX_LIFETIME = 'PT15M';

    private function __construct(private DateTimeImmutable $issuedAt, public DateTimeImmutable $expiresAt)
    {
    }

    /**
     * Called only after authorizing the issuer, target, capability ceiling and lifetime.
     *
     * Evaluate the requested lifetime at full precision before adjusting a delegated expiry for storage.
     * A longer request must never acquire write authority through truncation.
     *
     * @param  list<string>  $capabilities
     * @return array{string, DateTimeImmutable}  Opaque credential and expiry to persist together.
     */
    public static function prepareCredential(
        #[\SensitiveParameter] string $credential,
        ExecutionContext $issuer,
        array $capabilities,
        DateTimeImmutable $issuedAt,
        DateTimeImmutable $expiresAt,
        bool $wholeSecondExpiry = false,
    ): array {
        if (!in_array('users.manage', $capabilities, true) || !self::bounded($issuedAt, $expiresAt)) {
            return [$credential, $expiresAt];
        }

        $strength = $issuer->authenticationStrength();
        if ($strength !== AuthenticationStrength::Password && $strength !== AuthenticationStrength::MultiFactor) {
            throw self::denial(
                $issuer,
                AuthorizationResource::collection('api_token'),
                'human_identity_delegation_required',
            );
        }

        if ($wholeSecondExpiry) {
            $expiresAt = $expiresAt->setMicrosecond(0);
            if ($expiresAt <= $issuedAt) {
                throw new InvalidArgumentException('The delegation must have a future expiry at storage precision.');
            }
        }

        return [self::PREFIX . $credential, $expiresAt];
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

        return new self($issuedAt, $expiresAt);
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
        if ($delegation === null || $now < $delegation->issuedAt || $now >= $delegation->expiresAt) {
            throw self::denial($context, $resource, 'identity_write_delegation_required');
        }
    }

    private static function bounded(DateTimeImmutable $issuedAt, DateTimeImmutable $expiresAt): bool
    {
        return $expiresAt > $issuedAt && $expiresAt <= $issuedAt->add(new DateInterval(self::MAX_LIFETIME));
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
            self::POLICY,
            $reason,
        );
    }
}
