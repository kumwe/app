<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Preview;

use InvalidArgumentException;
use Kumwe\Access\AuthorizationDenied;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringService;
use Kumwe\App\Studio\Application\Host\StudioHostSessionSnapshot;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Application\Website\StudioWebsiteProfile;
use Kumwe\App\Studio\Domain\Host\StudioResourceKind;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderedDocument;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderRequest;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use stdClass;

/**
 * Stage the detached item and optional Website draft for one authenticated render only.
 *
 * @since  2.0.0
 */
final readonly class ContentStudioCanvas
{
    public function __construct(
        private ContentStudioAuthoringService $authoring,
        private StudioCanvasRenderer $renderer,
        private StudioWebsite $website,
        private StudioDocumentSchemaRegistry $schemas,
        private StudioCoreCatalog $catalog,
    ) {
    }

    /**
     * Check both independent edit authorities before projecting the page. A digest identifies
     * the Blueprint only. Entry values and site settings always belong to this request alone.
     *
     * @throws  StudioPreviewRefused  When the draft is invalid or does not belong to this session.
     *
     * @since   2.0.0
     */
    public function render(
        ExecutionContext $context,
        StudioHostSessionSnapshot $snapshot,
        StudioPreviewRenderRequest $request,
        mixed $canvas,
    ): StudioPreviewRenderedDocument {
        if ($snapshot->session->resourceKind !== StudioResourceKind::ContentAuthoring) {
            throw new StudioPreviewRefused('forbidden', 'studio.preview/resource-refused');
        }
        $documents = $canvas instanceof stdClass ? $canvas->state ?? null : null;
        if (
            !$canvas instanceof stdClass || !$documents instanceof stdClass
            || array_diff(array_keys(get_object_vars($canvas)), ['state', 'website']) !== []
            || !in_array($request->viewport, ['compact', 'medium', 'expanded'], true)
        ) {
            throw new StudioPreviewRefused('invalid-request', 'studio.preview/invalid-draft');
        }
        $state = $this->authoring->previewDraft($context, $snapshot, $documents);
        $draft = $state->draft;
        if (
            !hash_equals($request->artifactId, $draft->artifactId())
            || !hash_equals($request->draftRevision, $draft->revision())
            || !hash_equals($request->draftDigest, $draft->digest())
        ) {
            throw new StudioPreviewRefused('conflict', 'studio.preview/draft-identity-mismatch');
        }
        $style = null;
        if (property_exists($canvas, 'website')) {
            try {
                $this->website->authorize($context);
                $style = StudioWebsiteProfile::checked(1, $canvas->website, $this->schemas, $this->catalog)->style;
            } catch (AuthorizationDenied) {
                throw new StudioPreviewRefused('forbidden', 'studio.preview/resource-refused');
            } catch (InvalidArgumentException) {
                throw new StudioPreviewRefused('invalid-request', 'studio.preview/invalid-website');
            }
        }

        return $this->renderer->renderCanvas(
            $snapshot,
            $draft,
            $request->viewport,
            $state->values,
            $state->record,
            $style,
        );
    }
}
