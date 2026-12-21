<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Functional\Http;

use Kumwe\App\Delivery\Console\Command\StudioWebsiteCommand;
use Kumwe\App\Delivery\Http\Api\Site\StudioWebsiteApiHandler;
use Kumwe\App\Infrastructure\Mcp\KumweMcpHandlers;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Application\Website\StudioWebsiteMachine;
use Kumwe\App\Tests\Support\SecurityHttpHarness;
use Kumwe\App\Tests\Support\TestKernelFactory;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(StudioWebsiteMachine::class)]
#[CoversClass(StudioWebsiteApiHandler::class)]
#[CoversClass(StudioWebsiteCommand::class)]
#[CoversClass(KumweMcpHandlers::class)]
final class StudioWebsiteMachineTest extends TestCase
{
    private const string PATH = '/api/v1/settings/website';

    public function testAWebsitesRevisionAndEmptyObjectsSurviveAllAdaptersAndMutationRetries(): void
    {
        $http = SecurityHttpHarness::boot();
        $website = $http->container->get(StudioWebsite::class);
        self::assertInstanceOf(StudioWebsite::class, $website);
        $context = TestKernelFactory::administratorContext($http->container);
        $original = $website->current();
        $revision = $original->revision;
        $rest = $http->machineActor(['settings.manage'])['token'];
        $cli = $http->machineActor(['settings.manage'], 'kumwe-cli', 'management')['token'];
        $mcp = $http->machineActor(['settings.manage'], 'kumwe-mcp', 'mcp')['token'];
        $limited = $http->machineActor(['content.update'])['token'];
        $get = $http->handle($http->api('GET', self::PATH, $rest));
        self::assertSame(200, $get->getStatusCode());
        $body = json_decode((string) $get->getBody(), true, 8, JSON_THROW_ON_ERROR);
        self::assertIsArray($body);
        self::assertSame($revision, $body['revision']);
        self::assertSame(403, $http->handle($http->api('GET', self::PATH, $limited))->getStatusCode());

        $payload = ['revision' => $revision, 'styleJson' => '{"button":{},"menu":[]}'];
        $key = ['Idempotency-Key' => bin2hex(random_bytes(18))];
        $put = $http->api('PUT', self::PATH, $rest, $payload, $key);
        self::assertSame(403, $http->handle($http->api('PUT', self::PATH, $limited, $payload, $key))->getStatusCode());
        $invalid = $http->api(
            'PUT',
            self::PATH,
            $rest,
            ['revision' => $revision, 'styleJson' => '[]'],
            ['Idempotency-Key' => bin2hex(random_bytes(18))],
        );
        self::assertSame(422, $http->handle($invalid)->getStatusCode());
        self::assertSame($revision, $website->current()->revision);
        $file = $http->tokenFile($cli);
        $options = ['--site=default', '--token-file=' . $file];
        $next = ['revision' => $revision + 1, 'styleJson' => '{"footer":"Published by CLI"}'];
        $document = $http->tokenFile(json_encode($next, JSON_THROW_ON_ERROR));
        try {
            $result = $http->handle($put);
            self::assertSame(200, $result->getStatusCode(), (string) $result->getBody());
            $saved = ['revision' => $revision + 1, 'styleJson' => $payload['styleJson']];
            self::assertSame($saved, json_decode((string) $result->getBody(), true, 8, JSON_THROW_ON_ERROR));
            self::assertSame(200, $http->handle($put)->getStatusCode());
            self::assertSame($revision + 1, $website->current()->revision);
            $stale = $http->api('PUT', self::PATH, $rest, $payload, ['Idempotency-Key' => bin2hex(random_bytes(18))]);
            self::assertSame(412, $http->handle($stale)->getStatusCode());

            $read = $http->console(StudioWebsiteCommand::class, ['get', ...$options]);
            self::assertSame(0, $read['status'], $read['errors']);
            self::assertSame($saved, json_decode($read['output'], true, 8, JSON_THROW_ON_ERROR));
            $arguments = ['update', ...$options, '--argument-file=' . $document];
            $update = $http->console(StudioWebsiteCommand::class, $arguments);
            self::assertSame(0, $update['status'], $update['errors']);
            self::assertSame(1, $http->console(StudioWebsiteCommand::class, $arguments)['status']);
            self::assertSame($revision + 2, $website->current()->revision);

            $session = $http->mcpSession($mcp);
            $read = $http->mcpCall($mcp, $session, 'kumwe_website_get', []);
            self::assertArrayHasKey('result', $read);
            self::assertStringContainsString('Published by CLI', json_encode($read, JSON_THROW_ON_ERROR));
            $request = [
                'operationId' => 'website-' . bin2hex(random_bytes(16)),
                'revision' => $revision + 2,
                'styleJson' => '{"header":"Published by MCP"}',
            ];
            foreach ([1, 2] as $attempt) {
                $write = $http->mcpCall($mcp, $session, 'kumwe_website_update', $request);
                self::assertArrayHasKey('result', $write);
                self::assertStringContainsString('Published by MCP', json_encode($write, JSON_THROW_ON_ERROR));
                self::assertSame($revision + 3, $website->current()->revision, 'MCP attempt ' . $attempt);
            }
            $request['operationId'] = 'website-' . bin2hex(random_bytes(16));
            $stale = $http->mcpCall($mcp, $session, 'kumwe_website_update', $request);
            self::assertStringContainsString('conflict.version', json_encode($stale, JSON_THROW_ON_ERROR));
            self::assertEquals((object) ['header' => 'Published by MCP'], $website->current()->style);
        } finally {
            unlink($file);
            unlink($document);
            $current = $website->current();
            if ($current->revision !== $revision) {
                $website->save($context, $current->revision, $original->style);
            }
        }
    }
}
