<?php

declare(strict_types=1);

namespace Kumwe\App\Administrator\Http\Handler;

use Kumwe\Access\AuthorizationDenied;
use Kumwe\App\Administrator\Http\AdministratorRequest;
use Kumwe\App\Content\Application\ContentModelService;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Content\Presentation\TranslationGroupPresenter;
use Kumwe\App\Site\Application\PublicPageLocator;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringTargetResolver;
use Kumwe\Content\Application\ContentModelNotFound;
use Kumwe\Content\Application\ContentNotFound;
use Kumwe\Localization\Application\Translator;
use Laminas\Diactoros\Response\EmptyResponse;
use Laminas\Diactoros\Response\JsonResponse;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;

/**
 * Resolve the current public page to an authorized editor link without personalizing cached site HTML.
 *
 * The administrator cookie stays scoped to /administrator. This read opens no Studio session and
 * returns no content, CSRF token or authoring configuration. The editor rechecks access on navigation.
 *
 * @since  2.0.0
 */
final readonly class AdministratorPageEditLinkHandler implements RequestHandlerInterface
{
    /**
     * Use the same publication and authorization decisions as the public page and its editor.
     *
     * @param  PublicPageLocator                      $pages       Canonical published paths.
     * @param  TranslationGroupPresenter              $languages   Homepage language selection.
     * @param  ContentService                         $content     Authorized item reader.
     * @param  ContentModelService                    $models      Pinned type definition reader.
     * @param  ContentStudioAuthoringTargetResolver   $targets     Exact item update check and editor path.
     * @param  Translator                             $translator  Label in the page's current locale.
     *
     * @since  2.0.0
     */
    public function __construct(
        private PublicPageLocator $pages,
        private TranslationGroupPresenter $languages,
        private ContentService $content,
        private ContentModelService $models,
        private ContentStudioAuthoringTargetResolver $targets,
        private Translator $translator,
    ) {
    }

    /**
     * Resolve the published path, including its negotiated translation on the homepage.
     *
     * @param   ServerRequestInterface  $request  Authorized administrator request for a public path.
     *
     * @return  ResponseInterface  A private link and label, or no content for an unavailable action.
     *
     * @since   2.0.0
     */
    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        $headers = ['Cache-Control' => 'private, no-store'];
        $path = $request->getQueryParams()['page'] ?? null;
        if (!is_string($path) || !str_starts_with($path, '/') || strlen($path) > 2048) {
            return new EmptyResponse(204, $headers);
        }

        $context = AdministratorRequest::context($request);
        $record = $this->pages->byPath($path);
        if ($record === null || $record->siteIdentifier !== $context->site()->identifier()) {
            return new EmptyResponse(204, $headers);
        }
        if ($path === '/') {
            $record = $this->languages->negotiate($record);
        } elseif ($path !== $this->pages->pathFor($record)) {
            return new EmptyResponse(204, $headers);
        }

        try {
            $item = $this->content->get($context, $record->entry->id());
            $type = $this->models->contentType($context, $item->contentTypeId, $item->contentTypeVersion);
            $target = $this->targets->edit($context, $item, $type);
        } catch (AuthorizationDenied | ContentNotFound | ContentModelNotFound) {
            return new EmptyResponse(204, $headers);
        }

        return new JsonResponse([
            'href' => $target->returnPath . '?surface=studio',
            'label' => $this->translator->translate('core.site.layout.edit_page'),
        ], 200, $headers);
    }
}
