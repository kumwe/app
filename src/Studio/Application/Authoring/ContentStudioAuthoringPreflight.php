<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\Access\AuthorizationDenied;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Composition\StudioContentDefaultComposition;
use Kumwe\App\Studio\Application\Composition\StudioItemCompositionPolicy;
use Kumwe\App\Studio\Application\Projection\ContentProjectionBindingRepository;
use Kumwe\App\Studio\Application\Projection\ContentStudioProjector;
use Kumwe\Context\Value\ExecutionContext;
use RuntimeException;
use stdClass;

/**
 * Read the saved Blueprint a freshly authorized editor will use, without provisioning a composition.
 *
 * @since  2.0.0
 */
final readonly class ContentStudioAuthoringPreflight
{
    /**
     * Use the same model, theme and item-layout decisions as contextual authoring.
     *
     * @param  StudioContentCompositionService     $compositions  Authorized exact composition reads.
     * @param  ContentProjectionBindingRepository  $bindings      Site-scoped item override pointers.
     * @param  StudioItemCompositionPolicy         $policy        Live item layout policy.
     *
     * @since  2.0.0
     */
    public function __construct(
        private StudioContentCompositionService $compositions,
        private ContentProjectionBindingRepository $bindings,
        private StudioItemCompositionPolicy $policy,
    ) {
    }

    /**
     * Select the attached item revision or the exact type Blueprint, including a pinned type revision.
     *
     * Blank starts and unprovisioned types have no saved locks. A detached layout falls back to the
     * type just as it does at start. An unreadable pointer must never substitute another revision.
     *
     * @param   ExecutionContext               $context          Authenticated administrator and site.
     * @param   ContentStudioAuthoringSession  $session          Freshly opened and revalidated Content target.
     * @param   list<stdClass>                 $renderableLocks  Same renderable locks the session will use.
     *
     * @return  ?stdClass  Saved document or null when the session starts without one.
     *
     * @throws  ContentStudioAuthoringContextRefused  When the authorized selection cannot be read.
     *
     * @since   2.0.0
     */
    public function savedBlueprint(
        ExecutionContext $context,
        ContentStudioAuthoringSession $session,
        array $renderableLocks,
    ): ?stdClass {
        $target = $session->target;
        if ($target->modelId === null || $target->modelVersion === null) {
            return null;
        }
        $id = ContentStudioProjector::contentTypeId($target->modelId);
        $version = ContentStudioProjector::contentTypeVersion($target->modelVersion);
        if ($id === null || $version === null) {
            throw new ContentStudioAuthoringContextRefused();
        }
        $entryId = $target->entryId === null ? null : ContentStudioProjector::contentEntryId($target->entryId);
        if ($target->entryId !== null && $entryId === null) {
            throw new ContentStudioAuthoringContextRefused();
        }
        try {
            $type = $this->compositions->find($context, $id, $version);
            if ($type === null) {
                return null;
            }
            $overrides = $entryId !== null && $this->policy->allowsItemLayouts()
                ? $this->bindings->overrides($context->site(), $entryId)
                : null;
            $layout = $overrides === null
                ? null
                : $this->compositions->itemLayout($context, $id, $version, $overrides);

            return $layout?->document() ?? StudioContentDefaultComposition::presented(
                $type->blueprint->document(),
                $type->model,
                $renderableLocks,
                $entryId === null,
            );
        } catch (AuthorizationDenied | RuntimeException $error) {
            throw new ContentStudioAuthoringContextRefused('Saved composition is unavailable.', 0, $error);
        }
    }
}
