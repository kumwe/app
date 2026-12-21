<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\Access\AuthorizationGateway;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Composition\StudioItemCompositionPolicy;
use Kumwe\App\Studio\Application\Projection\ContentProjectionBindingRepository;
use Kumwe\Access\AuthorizationResource;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Content\Application\ContentRecord;
use Kumwe\Content\Domain\ContentTypeDefinition;
use Kumwe\Access\Capability;
use Kumwe\App\Studio\Application\Projection\ContentStudioProjector;
use Kumwe\App\Studio\Domain\Authoring\StudioAuthoringIntent;

/**
 * Resolves the core Content authoring target exclusively from PHP-authoritative facts.
 *
 * The Content editor has already loaded records and definitions through their application services;
 * this resolver adds the exact create/update authorization decision and maps those trusted objects to
 * the established read-projection coordinates. It never accepts a target, resource, actor, site,
 * capability, or revision from browser input.
 *
 * @since  2.0.0
 */
final readonly class ContentStudioAuthoringTargetResolver
{
    /**
     * Bind target resolution to the same authorization gateway as Content mutations.
     *
     * @param  AuthorizationGateway                 $authorization  Canonical Content permission checks.
     * @param  ?ContentProjectionBindingRepository  $bindings       Per-item layout references for this site.
     * @param  ?StudioContentCompositionService     $compositions   Reader of layouts pinned to the current type.
     * @param  StudioItemCompositionPolicy          $policy         Whether the session can use item layouts.
     *
     * @since  2.0.0
     */
    public function __construct(
        private AuthorizationGateway $authorization,
        private ?ContentProjectionBindingRepository $bindings = null,
        private ?StudioContentCompositionService $compositions = null,
        private StudioItemCompositionPolicy $policy = new StudioItemCompositionPolicy(),
    ) {
    }

    /**
     * Resolve a create target, optionally carrying an explicitly selected reusable type.
     *
     * The unqualified Content New route intentionally passes no definition even though its structured
     * fallback renders the core Page fields. That keeps Studio's normal create intent blank and makes
     * reuse an explicit choice instead of a prerequisite inherited from the legacy form.
     *
     * @param   ExecutionContext        $context     Authenticated actor and site.
     * @param   ?ContentTypeDefinition  $definition  Explicitly selected exact type, or null for blank.
     *
     * @return  ContentStudioAuthoringTarget  Trusted create target with no previous Entry values.
     *
     * @throws  \Kumwe\Access\AuthorizationDenied  When create is refused.
     * @throws  ContentStudioAuthoringTargetMismatch  When the selected definition belongs to another site.
     *
     * @since   2.0.0
     */
    public function create(
        ExecutionContext $context,
        ?ContentTypeDefinition $definition = null,
    ): ContentStudioAuthoringTarget {
        $this->authorization->assertAllowed(
            $context,
            Capability::fromString('content.create'),
            AuthorizationResource::collection('content'),
        );
        if ($definition !== null && $definition->site->identifier() !== $context->site()->identifier()) {
            throw new ContentStudioAuthoringTargetMismatch(
                'The selected Content type does not belong to the authoring site.',
            );
        }

        return new ContentStudioAuthoringTarget(
            StudioAuthoringIntent::Create,
            $definition === null ? null : ContentStudioProjector::modelId($definition->id),
            $definition === null ? null : ContentStudioProjector::modelVersion($definition->version),
            $definition === null ? null : ContentStudioProjector::modelRevision($definition->version),
            null,
            null,
            $definition === null
                ? '/administrator/content/new'
                : '/administrator/content/new?content_type=' . rawurlencode($definition->id),
        );
    }

    /**
     * Resolve one exact editable item and its pinned Content type.
     *
     * The route-derived record identity wins. The stored type version must match the authorized exact
     * definition supplied by ContentModelService; head is never substituted and a Blueprint is never
     * provisioned as a side effect of resolving the target.
     *
     * @param   ExecutionContext       $context     Authenticated actor and site.
     * @param   ContentRecord          $record      Exact record loaded through ContentService.
     * @param   ContentTypeDefinition  $definition  Exact definition version pinned by the record.
     *
     * @return  ContentStudioAuthoringTarget  Trusted edit target with exact Model and Entry revisions.
     *
     * @throws  \Kumwe\Access\AuthorizationDenied  When update is refused.
     * @throws  ContentStudioAuthoringTargetMismatch  When record and definition coordinates disagree.
     *
     * @since   2.0.0
     */
    public function edit(
        ExecutionContext $context,
        ContentRecord $record,
        ContentTypeDefinition $definition,
    ): ContentStudioAuthoringTarget {
        $entryId = $record->entry->id();
        $this->authorization->assertAllowed(
            $context,
            Capability::fromString('content.update'),
            AuthorizationResource::item('content', $entryId),
        );
        if (
            $record->siteIdentifier !== $context->site()->identifier()
            || $definition->site->identifier() !== $context->site()->identifier()
            || $record->contentTypeId !== $definition->id
            || $record->contentTypeVersion !== $definition->version
        ) {
            throw new ContentStudioAuthoringTargetMismatch(
                'The Content authoring target coordinates are inconsistent.',
            );
        }

        $overrides = $this->policy->allowsItemLayouts()
            ? $this->bindings?->overrides($context->site(), $entryId)
            : null;
        $layout = $overrides === null ? null : $this->compositions?->itemLayout(
            $context,
            $definition->id,
            $definition->version,
            $overrides,
        );

        return new ContentStudioAuthoringTarget(
            StudioAuthoringIntent::Edit,
            ContentStudioProjector::modelId($definition->id),
            ContentStudioProjector::modelVersion($definition->version),
            ContentStudioProjector::modelRevision($definition->version),
            ContentStudioProjector::entryId($entryId),
            ContentStudioProjector::entryRevision($record->entry->version()),
            '/administrator/content/' . rawurlencode($entryId) . '/edit',
            $layout !== null && StudioContentCompositionService::sitePage($layout->document()),
        );
    }
}
