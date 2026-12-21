<?php

declare(strict_types=1);

namespace Kumwe\App\Administrator\Http\Handler;

use InvalidArgumentException;
use JsonException;
use Kumwe\Access\AuthorizationDenied;
use Kumwe\App\Administrator\Http\AdministratorRequest;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\Producer\Canonical\CanonicalJson;
use Laminas\Diactoros\Response\EmptyResponse;
use Laminas\Diactoros\Response\JsonResponse;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;
use stdClass;

/**
 * Administrator session endpoints for Studio's Website panel. The POST route also requires the
 * administrator's CSRF header and the settings capability. The service checks the target site.
 *
 * @since  2.0.0
 */
final readonly class AdministratorStudioWebsiteHandler implements RequestHandlerInterface
{
    /**
     * Bind the routes to the installation's public design.
     *
     * @param  StudioWebsite  $website  Site-scoped design and editable page links.
     *
     * @since  2.0.0
     */
    public function __construct(private StudioWebsite $website)
    {
    }

    /**
     * Open the design or save the exact version the editor started from.
     *
     * @param   ServerRequestInterface  $request  Session-authenticated Studio request.
     *
     * @return  ResponseInterface  Private JSON on success, empty error responses without user data.
     *
     * @since   2.0.0
     */
    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        $context = AdministratorRequest::context($request);
        $headers = ['Cache-Control' => 'private, no-store'];
        if ($request->getMethod() === 'GET') {
            return new JsonResponse($this->website->workspace($context), 200, $headers);
        }
        if ($request->getMethod() !== 'POST') {
            return new EmptyResponse(405, $headers);
        }
        $mediaType = trim(explode(';', $request->getHeaderLine('Content-Type'), 2)[0]);
        if (strtolower($mediaType) !== 'application/json') {
            return new EmptyResponse(415, $headers);
        }

        // Allow JSON escaping overhead above the 512 KiB canonical siteStyle limit.
        $body = (string) $request->getBody();
        if (strlen($body) > 1048576) {
            return new EmptyResponse(413, $headers);
        }
        try {
            $document = CanonicalJson::decode($body);
        } catch (JsonException) {
            return new EmptyResponse(400, $headers);
        }
        if (
            !$document instanceof stdClass
            || count(get_object_vars($document)) !== 2
            || !is_int($document->revision ?? null)
            || !($document->style ?? null) instanceof stdClass
        ) {
            return new EmptyResponse(422, $headers);
        }

        try {
            $saved = $this->website->save($context, $document->revision, $document->style);
        } catch (AuthorizationDenied) {
            return new EmptyResponse(403, $headers);
        } catch (InvalidArgumentException) {
            return new EmptyResponse(422, $headers);
        }

        return $saved === null ? new EmptyResponse(409, $headers) : new JsonResponse($saved, 200, $headers);
    }
}
