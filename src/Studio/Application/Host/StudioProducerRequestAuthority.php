<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Host;

use LogicException;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextAuthority;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextRefused;
use Kumwe\App\Studio\Domain\Host\StudioResourceKind;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewTransport;
use Kumwe\Producer\Error\HostError;
use Kumwe\Producer\Wire\Operation;
use Kumwe\Producer\Wire\Port\AuthorizationInterface;
use Kumwe\Producer\Wire\RequestEnvelope;

/**
 * Direct Producer authorization implementation backed by the App's trusted Studio session authority.
 *
 * @since  2.0.0
 */
final class StudioProducerRequestAuthority implements AuthorizationInterface
{
    /**
     * The live authority snapshot established for the current request.
     *
     * @var    ?StudioHostSessionSnapshot
     * @since  2.0.0
     */
    private ?StudioHostSessionSnapshot $snapshot = null;

    /**
     * Whether the mutation boundary answered this dispatch from a stored keyed outcome.
     *
     * @var    bool
     * @since  2.0.0
     */
    private bool $replayed = false;

    /**
     * Bind one Producer dispatch to trusted App request evidence.
     *
     * @param  ExecutionContext             $context           Fresh authenticated App execution context.
     * @param  StudioHostSessionAuthority   $sessions          Canonical Studio session and policy authority.
     * @param  StudioPreviewTransport|null  $previewTransport  HTTP-only evidence for preview operations.
     * @param  ?ContentStudioAuthoringContextAuthority  $contexts  Required for contextual authoring requests.
     *
     * @since  2.0.0
     */
    public function __construct(
        private readonly ExecutionContext $context,
        private readonly StudioHostSessionAuthority $sessions,
        private readonly ?StudioPreviewTransport $previewTransport = null,
        private readonly ?ContentStudioAuthoringContextAuthority $contexts = null,
    ) {
    }

    /**
     * Re-resolve live authority and permit only the exact operation addressed by this request.
     *
     * Authorization precedes keyed replay, so revoked authority can never recover an earlier result. The
     * accepted snapshot is retained only for the port and mutation boundary serving this same dispatch.
     *
     * @param   Operation        $operation  Closed Producer registry row.
     * @param   RequestEnvelope  $request    Fully validated canonical request.
     *
     * @return  HostError|null  Null when this exact call is allowed; canonical refusal otherwise.
     *
     * @since   2.0.0
     */
    public function authorize(Operation $operation, RequestEnvelope $request): ?HostError
    {
        $this->snapshot = null;
        $requestContext = $request->context();
        try {
            $snapshot = $this->sessions->resolve($this->context, $requestContext->resourceContextKey);
        } catch (StudioHostAccessRefused $refused) {
            return StudioProducerError::error($refused->category, $refused->diagnosticCode);
        }
        if (!hash_equals($operation->capability, $requestContext->operationId)) {
            return StudioProducerError::error(
                'invalid-request',
                'studio.host/operation-mismatch',
            );
        }
        if (
            !hash_equals($snapshot->session->sessionGeneration, $requestContext->sessionGeneration)
            || !hash_equals($snapshot->generation, $requestContext->sessionGeneration)
        ) {
            return StudioProducerError::error(
                'invalid-request',
                'studio.host/stale-session-generation',
            );
        }
        if (!$snapshot->modeAllowed || !$this->permitsOperation($operation, $snapshot)) {
            return StudioProducerError::error('forbidden', 'studio.host/session-refused');
        }
        // A keyed retry can return a stored result without entering the authoring port.
        if ($snapshot->session->resourceKind === StudioResourceKind::ContentAuthoring) {
            if ($this->contexts === null) {
                return StudioProducerError::error('forbidden', 'studio.authoring/context-refused');
            }
            try {
                $this->contexts->assertHeld($this->context, $snapshot->session->resourceId);
            } catch (ContentStudioAuthoringContextRefused) {
                return StudioProducerError::error('forbidden', 'studio.authoring/context-refused');
            }
        }

        $this->snapshot = $snapshot;

        return null;
    }

    /**
     * Return the trusted App execution context bound to this dispatch.
     *
     * @return  ExecutionContext  Fresh authenticated request context.
     *
     * @since   2.0.0
     */
    public function context(): ExecutionContext
    {
        return $this->context;
    }

    /**
     * Return the live snapshot proved by the successful authorization stage.
     *
     * @return  StudioHostSessionSnapshot  Snapshot for this same Producer dispatch.
     *
     * @throws  LogicException  When a port attempts work before authorization succeeds.
     *
     * @since   2.0.0
     */
    public function snapshot(): StudioHostSessionSnapshot
    {
        return $this->snapshot ?? throw new LogicException('Producer must authorize before invoking an App host port.');
    }

    /**
     * Record that the mutation boundary replayed a stored outcome instead of running the port.
     *
     * Producer's response carries no replay marker, so the boundary leaves this evidence on the
     * request-scoped authority and a machine adapter reads it to answer with its own replay signal.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function noteReplay(): void
    {
        $this->replayed = true;
    }

    /**
     * Report whether this dispatch was answered from a stored keyed outcome.
     *
     * @return  bool  True after the mutation boundary replayed rather than performed the mutation.
     *
     * @since   2.0.0
     */
    public function replayed(): bool
    {
        return $this->replayed;
    }

    /**
     * Return the HTTP-only preview evidence attached by the authenticated delivery handler.
     *
     * @return  StudioPreviewTransport|null  Preview transport evidence, or null outside preview delivery.
     *
     * @since   2.0.0
     */
    public function previewTransport(): ?StudioPreviewTransport
    {
        return $this->previewTransport;
    }

    /**
     * Explain one canonical Studio permission against this dispatch's live authorized snapshot.
     *
     * @param   string  $permission  Canonical Studio permission candidate.
     *
     * @return  bool  True only when the current App authority positively grants it.
     *
     * @since   2.0.0
     */
    public function permits(string $permission): bool
    {
        return $this->sessions->permits($this->snapshot(), $permission);
    }

    /**
     * Apply the App's exact operation-level permission policy to a live Studio snapshot.
     *
     * @param   Operation                  $operation  Closed Producer registry row.
     * @param   StudioHostSessionSnapshot  $snapshot   Fresh trusted App authority snapshot.
     *
     * @return  bool  True only when the exact operation is permitted now.
     *
     * @since   2.0.0
     */
    private function permitsOperation(Operation $operation, StudioHostSessionSnapshot $snapshot): bool
    {
        if ($operation->port === 'authoring') {
            return $snapshot->session->resourceKind === StudioResourceKind::ContentAuthoring
                && $this->sessions->permits(
                    $snapshot,
                    $operation->mutating ? 'studio.permission/save' : 'studio.permission/read',
                );
        }

        return match ($operation->capability) {
            'studio.operation/artifact.publish' => $snapshot->canPublish,
            'studio.operation/artifact.unpublish' => $snapshot->canUnpublish,
            'studio.operation/artifact.save',
            'studio.operation/recovery.discard',
            'studio.operation/recovery.store' => $this->sessions->permits($snapshot, 'studio.permission/save'),
            'studio.operation/media.abort-upload',
            'studio.operation/media.authorize-upload',
            'studio.operation/media.complete-upload',
            'studio.operation/media.import-external' => $this->sessions->permits(
                $snapshot,
                'studio.permission/upload-media',
            ),
            default => $this->sessions->permits($snapshot, 'studio.permission/read'),
        };
    }
}
