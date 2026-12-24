<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Presentation\Preview;

use InvalidArgumentException;
use Kumwe\App\Content\Presentation\TranslationGroupPresenter;
use Kumwe\App\Presentation\ContentPageRenderService;
use Kumwe\App\Site\Application\PublicPageLocator;
use Kumwe\App\Studio\Application\Composition\StudioCompositionThemeMismatch;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Composition\StudioPublishedTheme;
use Kumwe\App\Studio\Application\Host\StudioHostSessionSnapshot;
use Kumwe\App\Studio\Application\Preview\StudioCanvasRenderer;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\App\Studio\Application\Preview\StudioPreviewRenderer;
use Kumwe\App\Studio\Application\Preview\StudioPreviewStylesheet;
use Kumwe\App\Studio\Application\Projection\ContentStudioProjector;
use Kumwe\App\Studio\Application\Projection\StudioPageLinks;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\App\Studio\Application\Rendering\StudioLayoutBlockRenderer;
use Kumwe\App\Studio\Application\Rendering\StudioPageView;
use Kumwe\App\Studio\Application\Rendering\StudioRenderResultAdmission;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewDraft;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewIdentity;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderedDocument;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderRequest;
use Kumwe\Content\Application\ContentRecord;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Localization\Application\ActiveLocale;
use Kumwe\Localization\Application\TranslationScope;
use Kumwe\Producer\Render\CompositionRenderer;
use stdClass;

/**
 * Preview renderer that uses the canonical public content template and validated site theme path.
 *
 * @since  2.0.0
 */
final readonly class CanonicalStudioPreviewRenderer implements StudioPreviewRenderer, StudioCanvasRenderer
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
     * @param  ?PublicPageLocator            $locator         Public menu, route and colour overrides.
     * @param  ?TranslationGroupPresenter    $languages       Published translations of the edited item.
     * @param  ?ActiveLocale                 $active          Scoped language for the public template.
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
        private ?PublicPageLocator $locator = null,
        private ?TranslationGroupPresenter $languages = null,
        private ?ActiveLocale $active = null,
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
        $viewport = in_array($request->viewport, StudioLayoutBlockRenderer::PUBLIC_VIEWPORTS, true)
            ? $request->viewport
            : 'expanded';

        return $this->renderDocument($snapshot, $draft, $values, $viewport);
    }

    /**
     * Render against the public page's locale without changing the surrounding administrator session.
     *
     * @inheritDoc
     *
     * @since  2.0.0
     */
    public function renderCanvas(
        StudioHostSessionSnapshot $snapshot,
        StudioPreviewDraft $draft,
        string $viewport,
        StudioPreviewBindingValues $values,
        ?ContentRecord $record,
        ?stdClass $siteStyle = null,
    ): StudioPreviewRenderedDocument {
        if (
            !in_array($viewport, StudioLayoutBlockRenderer::PUBLIC_VIEWPORTS, true)
            || ($record !== null && $record->siteIdentifier !== $this->siteIdentifier)
        ) {
            throw new InvalidArgumentException('The Studio canvas target is invalid.');
        }
        $locale = $this->active?->locale();
        $scope = $this->active?->scope();
        try {
            $this->active?->adoptScope(new TranslationScope($this->siteIdentifier));
            $recordLocale = $record?->entry->locale();
            if ($recordLocale !== null) {
                $this->active?->adoptLocale($recordLocale);
            }

            // The iframe has a real viewport. Preserve every responsive variant, as publication does.
            return $this->renderDocument($snapshot, $draft, $values, null, $record, $siteStyle);
        } finally {
            if ($locale !== null && $scope !== null) {
                $this->active?->adoptLocale($locale);
                $this->active?->adoptScope($scope);
            }
        }
    }

    /**
     * Keep the same exact theme, lock, bindings and marker checks for both preview surfaces.
     *
     * @param   StudioHostSessionSnapshot   $snapshot   Current authorized session.
     * @param   StudioPreviewDraft          $draft      Canonical Blueprint to draw.
     * @param   StudioPreviewBindingValues  $values     Admitted values for this rendering.
     * @param   ?string                     $viewport   A saved preview width, or null for a responsive canvas.
     * @param   ?ContentRecord              $record     Server-resolved Content item.
     * @param   ?stdClass                   $siteStyle  Validated Website draft.
     *
     * @return  StudioPreviewRenderedDocument  Complete page and the exact marker inventory.
     *
     * @since   2.0.0
     */
    private function renderDocument(
        StudioHostSessionSnapshot $snapshot,
        StudioPreviewDraft $draft,
        StudioPreviewBindingValues $values,
        ?string $viewport,
        ?ContentRecord $record = null,
        ?stdClass $siteStyle = null,
    ): StudioPreviewRenderedDocument {
        if ($this->siteIdentifier !== $snapshot->session->siteId || $this->siteIdentifier !== $draft->siteIdentifier) {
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
        $entry = $values->entry();
        if (StudioContentCompositionService::sitePage($document)) {
            StudioPageLinks::present($document, $entry);
        }
        $canvas = $viewport === null;
        $title = is_string($entry->title ?? null) ? $entry->title : '';
        if (!$canvas && $title === '') {
            $labelReference = $document->label ?? null;
            $label = $labelReference instanceof stdClass ? $labelReference->defaultMessage ?? null : null;
            $title = is_string($label) && $label !== '' ? $label : $draft->artifactId();
        }
        $siteStyle ??= $this->website?->current()->style;
        $result = (new CompositionRenderer($this->blocks->registry($viewport)))->renderDocument(
            $document,
            $this->bindings->renderContext(
                $site,
                $values,
                $identity['markerMap'],
                $siteStyle,
            ),
        );
        $result = StudioRenderResultAdmission::forPage($result);
        $path = '/administrator/studio/preview';
        $scheme = null;
        $alternates = [];
        if ($record !== null && $this->locator !== null) {
            $path = $this->locator->pathFor($record);
            $scheme = $this->locator->presentationBindingFor($record)['color_scheme'];
            $alternates = $this->languages?->alternates($record, $path) ?? [];
        }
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
            $scheme,
            match (true) {
                !$canvas => 'core.administrator.content-editor',
                $path === '/' => 'core.public.home',
                default => 'core.public.page',
            },
            StudioPreviewStylesheet::HREF_PLACEHOLDER,
            $canvas ? ($this->locator?->navigation() ?? []) : [],
            $alternates,
            $siteStyle,
        );

        // The parent controls scroll effects and measures transformed markers.
        // Only dormant entrance effects need a fallback in the sandbox.
        $css = $page['themeStylesheet'] . "\n" . $result->css;
        if ($canvas) {
            $css .= "\n[data-studio-motion]:not([data-studio-play],[data-studio-parallax]){opacity:1!important;"
                . 'transform:none!important;animation:none!important}';
        }

        return new StudioPreviewRenderedDocument(
            $page['html'],
            $identity['markers'],
            $identity['markerMap'],
            [],
            $css,
        );
    }
}
