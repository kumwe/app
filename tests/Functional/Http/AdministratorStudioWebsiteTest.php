<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Functional\Http;

use Kumwe\Access\AuthorizationDenied;
use Kumwe\App\Administrator\Http\Handler\AdministratorStudioWebsiteHandler;
use Kumwe\App\Administrator\Http\Middleware\AdministratorSessionMiddleware;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Identity\Application\Administration\AdministratorIdentityGateway;
use Kumwe\App\Identity\Application\Administration\AdministratorSessionStore;
use Kumwe\App\Identity\Application\Authentication\AuthenticatedPrincipal;
use Kumwe\App\Site\Infrastructure\Persistence\DoctrineSiteSettings;
use Kumwe\App\Studio\Application\Website\StudioWebsite;
use Kumwe\App\Studio\Infrastructure\Persistence\DoctrineStudioWebsite;
use Kumwe\App\Tests\Support\SecurityHttpHarness;
use Kumwe\App\Tests\Support\TestKernelFactory;
use Kumwe\Content\Domain\ContentStatus;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\SiteContext;
use Laminas\Diactoros\StreamFactory;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\ServerRequestInterface;
use stdClass;

#[CoversClass(AdministratorStudioWebsiteHandler::class)]
#[CoversClass(DoctrineStudioWebsite::class)]
final class AdministratorStudioWebsiteTest extends TestCase
{
    private const string PATH = '/administrator/studio/website';

    public function testThePublicDesignIsVersionedIndependentlyOfContentAndOrdinarySettings(): void
    {
        $http = SecurityHttpHarness::boot();
        $context = TestKernelFactory::administratorContext($http->container);
        $website = $http->container->get(StudioWebsite::class);
        $settings = $http->container->get(DoctrineSiteSettings::class);
        $content = $http->container->get(ContentService::class);
        self::assertInstanceOf(StudioWebsite::class, $website);
        self::assertInstanceOf(DoctrineSiteSettings::class, $settings);
        self::assertInstanceOf(ContentService::class, $content);
        $slug = 'website-' . bin2hex(random_bytes(5));
        $page = $content->create($context, 'Studio page', $slug, ['body' => 'Body']);
        foreach ([ContentStatus::Review, ContentStatus::Published] as $status) {
            $page = $content->transition($context, $page->entry->id(), $page->entry->version(), $status);
        }
        $previous = $website->current();
        $ordinary = $settings->current();

        $open = $http->request('GET', self::PATH);
        self::assertSame(303, $http->handle($open)->getStatusCode());
        $cookie = $http->administratorCookie();
        $get = $open->withCookieParams($cookie);
        $response = $http->handle($get);
        self::assertSame(200, $response->getStatusCode());
        self::assertSame('private, no-store', $response->getHeaderLine('Cache-Control'));
        $workspace = json_decode((string) $response->getBody(), true, 128, JSON_THROW_ON_ERROR);
        self::assertIsArray($workspace);
        self::assertTrue($workspace['canEdit']);
        self::assertSame($previous->revision, $workspace['revision']);
        self::assertIsArray($workspace['pages']);
        self::assertContains(['id' => $page->entry->id(), 'label' => 'Studio page'], $workspace['pages']);

        $post = $http->request('POST', self::PATH)
            ->withCookieParams($cookie)
            ->withHeader('Content-Type', 'application/json');
        $style = (object) [
            'background' => '#fefadd',
            'typography' => (object) ['body' => (object) ['style' => 'normal']],
            'menu' => [(object) ['label' => 'Visit our page', 'url' => '/' . $slug]],
            'menuPosition' => 'both',
            'headerBlocks' => [(object) [
                'id' => 'shared-heading',
                'type' => 'studio.core/heading',
                'version' => '1.0.0',
                'authoring' => (object) ['mode' => 'content'],
                'properties' => (object) ['level' => 2],
                'slots' => new stdClass(),
                'bindings' => (object) ['text' => (object) [
                    'onError' => 'error',
                    'onNull' => 'empty',
                    'source' => (object) ['kind' => 'static-value', 'value' => 'Welcome to our site'],
                    'transforms' => [],
                ]],
            ]],
            'footerBlocks' => [(object) [
                'id' => 'shared-divider',
                'type' => 'studio.core/divider',
                'version' => '1.0.0',
                'authoring' => (object) ['mode' => 'content'],
                'properties' => (object) ['style' => 'dotted'],
                'slots' => new stdClass(),
                'bindings' => new stdClass(),
            ], (object) [
                'id' => 'shared-content',
                'type' => 'studio.core/content-collection',
                'version' => '1.0.0',
                'authoring' => (object) ['mode' => 'content'],
                'properties' => (object) ['limit' => 12, 'presentation' => 'cards'],
                'slots' => new stdClass(),
                'bindings' => (object) ['items' => (object) [
                    'onError' => 'error',
                    'onNull' => 'empty',
                    'source' => (object) [
                        'kind' => 'query-reference',
                        'query' => 'studio.query/content',
                        'version' => '1.0.0',
                        'parameters' => new stdClass(),
                    ],
                    'transforms' => [],
                ]],
            ]],
        ];
        $body = self::withDesign($post, $previous->revision, $style);
        self::assertSame(403, $http->handle($body)->getStatusCode());
        $post = $post->withHeader('X-CSRF-Token', $http->administratorCsrf($cookie));
        $invalid = self::withDesign($post, $previous->revision, (object) ['header' => '<script>']);
        self::assertSame(422, $http->handle($invalid)->getStatusCode());
        self::assertEquals($previous, $website->current());

        try {
            $save = self::withDesign($post, $previous->revision, $style);
            $result = $http->handle($save);
            self::assertSame(200, $result->getStatusCode(), (string) $result->getBody());
            $version = $previous->revision + 1;
            $expected = (object) ['revision' => $version, 'style' => $style];
            self::assertEquals($expected, json_decode((string) $result->getBody(), false, 128, JSON_THROW_ON_ERROR));
            self::assertEquals($style, $website->current()->style);
            self::assertEquals($ordinary, $settings->current());
            $public = $http->handle($http->request('GET', '/' . $slug));
            self::assertSame(200, $public->getStatusCode());
            $html = (string) $public->getBody();
            self::assertStringContainsString('Welcome to our site', $html);
            self::assertStringContainsString('href="/' . $slug . '"', $html);
            self::assertGreaterThanOrEqual(2, substr_count($html, 'Visit our page'));
            self::assertStringContainsString('data-studio-collection="cards"', $html);
            self::assertStringContainsString('href="/pages/' . $slug . '"', $html);
            self::assertSame(409, $http->handle($save)->getStatusCode());

            $principal = $context->principal();
            self::assertInstanceOf(AuthenticatedPrincipal::class, $principal);
            $other = $principal->context(
                SiteContext::fromString('other-business'),
                AuthenticationStrength::Password,
                'studio-website-other',
            );
            $foreign = $website->workspace($other);
            self::assertFalse($foreign['canEdit']);
            self::assertEquals(new stdClass(), $foreign['style']);
            self::assertNotContains($page->entry->id(), array_column($foreign['pages'], 'id'));
            try {
                $website->save($other, $version, new stdClass());
                self::fail('An administrator working on another site replaced the public design.');
            } catch (AuthorizationDenied) {
                self::assertSame($version, $website->current()->revision);
            }

            $edit = self::withDesign($post, $version, (object) ['footer' => 'Updated']);
            self::assertSame(200, $http->handle($edit)->getStatusCode());
            self::assertSame(409, $http->handle($edit)->getStatusCode());
            self::assertSame($version + 1, $website->current()->revision);
            self::assertEquals((object) ['footer' => 'Updated'], $website->current()->style);
        } finally {
            $current = $website->current();
            if ($current->revision !== $previous->revision) {
                $website->save($context, $current->revision, $previous->style);
            }
        }
    }

    public function testContentEditorsSeeTheDesignButCannotPublishItAndReadersSeeNoEditLinks(): void
    {
        $http = SecurityHttpHarness::boot();
        $context = TestKernelFactory::administratorContext($http->container);
        $identities = $http->container->get(AdministratorIdentityGateway::class);
        $sessions = $http->container->get(AdministratorSessionStore::class);
        $website = $http->container->get(StudioWebsite::class);
        self::assertInstanceOf(AdministratorIdentityGateway::class, $identities);
        self::assertInstanceOf(AdministratorSessionStore::class, $sessions);
        self::assertInstanceOf(StudioWebsite::class, $website);
        $original = $website->current();
        foreach ([['content.update'], []] as $permissions) {
            $actor = $http->machineActor(['administrator.access', 'content.read', ...$permissions]);
            $principal = $identities->authenticate($actor['email'], 'correct horse battery', 'studio-website-test');
            self::assertNotNull($principal);
            $session = $sessions->create(
                $principal->context($context->site(), AuthenticationStrength::Password, 'studio-website'),
                SecurityHttpHarness::USER_AGENT,
            );
            $cookie = [AdministratorSessionMiddleware::COOKIE_NAME => $session->token];
            $response = $http->handle($http->request('GET', self::PATH)->withCookieParams($cookie));
            self::assertSame(200, $response->getStatusCode());
            $workspace = json_decode((string) $response->getBody(), false, 128, JSON_THROW_ON_ERROR);
            self::assertInstanceOf(stdClass::class, $workspace);
            self::assertFalse($workspace->canEdit);
            self::assertEquals($original->style, $workspace->style);
            if ($permissions === []) {
                self::assertSame([], $workspace->pages);
            }

            $post = $http->request('POST', self::PATH)
                ->withCookieParams($cookie)
                ->withHeader('Content-Type', 'application/json')
                ->withHeader('X-CSRF-Token', $session->session->csrfToken);
            $save = self::withDesign($post, $original->revision, (object) ['header' => 'Forbidden']);
            self::assertSame(403, $http->handle($save)->getStatusCode());
            self::assertEquals($original, $website->current());
        }
    }

    private static function withDesign(
        ServerRequestInterface $request,
        int $revision,
        stdClass $style,
    ): ServerRequestInterface {
        $json = json_encode(['revision' => $revision, 'style' => $style], JSON_THROW_ON_ERROR);
        return $request->withBody((new StreamFactory())->createStream($json));
    }
}
