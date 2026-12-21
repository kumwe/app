<?php

declare(strict_types=1);

namespace Kumwe\App\Delivery\Http\Api\Site;

use InvalidArgumentException;
use JsonException;
use Kumwe\App\Delivery\Http\Api\ApiExecutionContext;
use Kumwe\App\Delivery\Http\Api\ProblemDetailsResponseFactory;
use Kumwe\App\Studio\Application\Website\StudioWebsiteMachine;
use Kumwe\Content\Domain\VersionConflict;
use Laminas\Diactoros\Response\JsonResponse;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;

/**
 * Read or replace the Studio Website design through the authenticated settings API.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteApiHandler implements RequestHandlerInterface
{
    /**
     * Wire the machine design service and the shared problem response vocabulary.
     *
     * @param  StudioWebsiteMachine          $website   Site-scoped Website design operations.
     * @param  ProblemDetailsResponseFactory $problems  Problem details factory.
     *
     * @since  2.0.0
     */
    public function __construct(private StudioWebsiteMachine $website, private ProblemDetailsResponseFactory $problems)
    {
    }

    /**
     * Invoke the settings service with the bearer-authenticated site and actor.
     *
     * @param   ServerRequestInterface  $request  A GET or idempotent PUT.
     *
     * @return  ResponseInterface  The Website envelope, or a validation or version problem.
     *
     * @since   2.0.0
     */
    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        $context = ApiExecutionContext::fromRequest($request);
        try {
            $result = $request->getMethod() === 'GET'
                ? $this->website->read($context)
                : $this->website->update(
                    $context,
                    json_decode((string) $request->getBody(), false, 8, JSON_THROW_ON_ERROR),
                );

            return new JsonResponse($result, 200, ['Cache-Control' => 'no-store']);
        } catch (VersionConflict $exception) {
            return $this->problems->create(
                412,
                'Precondition Failed',
                $exception->getMessage(),
                'urn:kumwe:problem:precondition-failed',
                (string) $request->getUri(),
            );
        } catch (JsonException | InvalidArgumentException) {
            return $this->problems->create(
                422,
                'Unprocessable Website Design',
                'Expected a valid Studio website revision and styleJson.',
                'urn:kumwe:problem:validation-failed',
                (string) $request->getUri(),
            );
        }
    }
}
