<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Presentation\Preview;

use InvalidArgumentException;
use Kumwe\Context\Value\SiteContext;
use Kumwe\App\Presentation\ContentPageRenderService;
use Kumwe\App\Studio\Application\Composition\StudioCompositionThemeMismatch;
use Kumwe\App\Studio\Application\Composition\StudioPublishedTheme;
use Kumwe\App\Studio\Application\Host\StudioHostSessionSnapshot;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\App\Studio\Application\Preview\StudioPreviewRenderer;
use Kumwe\App\Studio\Application\Preview\StudioPreviewStylesheet;
use Kumwe\App\Studio\Application\Projection\ContentStudioProjector;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\App\Studio\Application\Rendering\StudioPageView;
use Kumwe\App\Studio\Application\Rendering\StudioRenderResultAdmission;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewDraft;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewIdentity;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderedDocument;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderRequest;
use Kumwe\Producer\Render\CompositionRenderer;
use stdClass;

/**
 * Preview renderer that uses the canonical public content template and validated site theme path.
 *
 * @since  2.0.0
 */
final readonly class CanonicalStudioPreviewRenderer implements StudioPreviewRenderer
{
    /**
     * Bind preview projection to the same page renderer publication uses.
     *
     * @param  ContentPageRenderService      $pages           Canonical content template/theme service.
     * @param  StudioBlockRendererRuntime    $blocks          Fresh live Producer renderer composition.
     * @param  StudioPreviewBindingResolver  $bindings        Host-owned Content binding evaluator.
     * @param  StudioPublishedTheme          $theme           Live trusted public-theme projection.
     * @param  string                        $siteIdentifier  Site whose canonical theme is configured.
     * @param  ?StudioWebsite                $website         Shared website defaults for native blocks.
     *
     * @since  2.0.0
     */
    public function __construct(
        private ContentPageRenderService $pages,
        private StudioBlockRendererRuntime $blocks,
        private StudioPreviewBindingResolver $bindings,
        private StudioPublishedTheme $theme,
        private string $siteIdentifier,
        private ?StudioWebsite $website = null,
    ) {
    }

    /**
     * Render the Blueprint into the canonical `page` layout with exact marker attributes.
     *
     * @param   StudioHostSessionSnapshot   $snapshot  Live trusted Studio authority.
     * @param   StudioPreviewDraft          $draft     Exact canonical unpublished Blueprint.
     * @param   StudioPreviewRenderRequest  $request   Exact render attempt and viewport.
     * @param   StudioPreviewBindingValues  $values    Authorized values for binding resolution.
     *
     * @return  StudioPreviewRenderedDocument  Complete canonical page and marker inventory.
     *
     * @throws  InvalidArgumentException  When the configured site does not own this session.
     * @throws  StudioCompositionThemeMismatch  When the draft's immutable theme lock is no longer live.
     *
     * @since   2.0.0
     */
    public function render(
        StudioHostSessionSnapshot $snapshot,
        StudioPreviewDraft $draft,
        StudioPreviewRenderRequest $request,
        StudioPreviewBindingValues $values,
    ): StudioPreviewRenderedDocument {
        if (!hash_equals($this->siteIdentifier, $snapshot->session->siteId)) {
            throw new InvalidArgumentException('The Studio preview site does not own this renderer.');
        }
        $document = $draft->document();
        $dependencyLock = $document->dependencyLock ?? null;
        $lockedTheme = $dependencyLock instanceof stdClass ? $dependencyLock->theme ?? null : null;
        $site = SiteContext::fromString($snapshot->session->siteId);
        $currentTheme = $this->theme->reference($site);
        if (!$currentTheme->matches($lockedTheme)) {
            throw new StudioCompositionThemeMismatch();
        }
        $identity = StudioPreviewIdentity::forDraft($document);
        if (\Kumwe\App\Studio\Application\Composition\StudioContentCompositionService::sitePage($document)) {
            \Kumwe\App\Studio\Application\Projection\StudioPageLinks::present($document, $values->entry());
        }
        $labelReference = $document->label ?? null;
        $label = $labelReference instanceof \stdClass ? $labelReference->defaultMessage ?? null : null;
        $entryTitle = $values->entry()->title ?? null;
        $title = is_string($entryTitle) && $entryTitle !== ''
            ? $entryTitle
            : (is_string($label) && $label !== '' ? $label : $draft->artifactId());
        $viewport = in_array($request->viewport, ['compact', 'medium', 'expanded'], true)
            ? $request->viewport
            : 'expanded';
        $result = (new CompositionRenderer($this->blocks->registry($viewport)))->renderDocument(
            $document,
            $this->bindings->renderContext(
                $site,
                $values,
                $identity['markerMap'],
                $this->website?->current()->style,
            ),
        );
        $result = StudioRenderResultAdmission::forPage($result);
        $path = '/administrator/studio/preview';
        $model = $document->model ?? null;
        $modelId = $model instanceof stdClass ? $model->id ?? null : null;
        $page = $this->pages->renderPreview(
            'page',
            StudioPageView::entry(
                $title,
                $result->html,
                is_string($modelId) ? ContentStudioProjector::contentTypeId($modelId) : null,
            ),
            $path,
            $path,
            null,
            'core.administrator.content-editor',
            StudioPreviewStylesheet::HREF_PLACEHOLDER,
        );

        return new StudioPreviewRenderedDocument(
            $page['html'],
            $identity['markers'],
            $identity['markerMap'],
            [],
            $result->css . "\n" . $page['themeStylesheet'],
        );
    }
}
