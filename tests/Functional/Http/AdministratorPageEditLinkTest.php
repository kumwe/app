<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Functional\Http;

use Kumwe\App\Administrator\Http\Handler\AdministratorPageEditLinkHandler;
use Kumwe\App\Administrator\Http\Middleware\AdministratorSessionMiddleware;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Identity\Application\Administration\AdministratorIdentityGateway;
use Kumwe\App\Identity\Application\Administration\AdministratorSessionStore;
use Kumwe\App\Site\Application\SiteSettings;
use Kumwe\App\Tests\Support\SecurityHttpHarness;
use Kumwe\App\Tests\Support\TestKernelFactory;
use Kumwe\Content\Domain\ContentStatus;
use Kumwe\Context\Value\AuthenticationStrength;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(AdministratorPageEditLinkHandler::class)]
final class AdministratorPageEditLinkTest extends TestCase
{
    public function testOnlyAnEditorCanDiscoverTheCurrentPublishedPageAndHomepage(): void
    {
        $http = SecurityHttpHarness::boot();
        $context = TestKernelFactory::administratorContext($http->container);
        $content = $http->container->get(ContentService::class);
        $settings = $http->container->get(SiteSettings::class);
        self::assertInstanceOf(ContentService::class, $content);
        self::assertInstanceOf(SiteSettings::class, $settings);
        $slug = 'edit-link-' . bin2hex(random_bytes(5));
        $page = $content->create($context, 'Editable page', $slug, ['body' => 'Editable text']);
        $id = $page->entry->id();
        $editor = $http->administratorCookie();
        $lookup = $http->request('GET', '/administrator/content/edit-link?page=/' . $slug . '&locale=en-GB');
        self::assertSame(204, $http->handle($lookup->withCookieParams($editor))->getStatusCode());

        foreach ([ContentStatus::Review, ContentStatus::Published] as $status) {
            $page = $content->transition($context, $id, $page->entry->version(), $status);
        }
        $public = $http->handle($http->request('GET', '/' . $slug)->withCookieParams($editor));
        self::assertSame(200, $public->getStatusCode());
        self::assertStringStartsWith('public,', $public->getHeaderLine('Cache-Control'));
        self::assertStringNotContainsString('/administrator/content/' . $id, (string) $public->getBody());

        $anonymous = $http->handle($lookup);
        self::assertSame(303, $anonymous->getStatusCode());
        self::assertSame('/administrator/login', $anonymous->getHeaderLine('Location'));

        $reader = $http->machineActor(['administrator.access', 'content.read']);
        $identities = $http->container->get(AdministratorIdentityGateway::class);
        $sessions = $http->container->get(AdministratorSessionStore::class);
        self::assertInstanceOf(AdministratorIdentityGateway::class, $identities);
        self::assertInstanceOf(AdministratorSessionStore::class, $sessions);
        $principal = $identities->authenticate($reader['email'], 'correct horse battery', 'edit-link-test');
        self::assertNotNull($principal);
        $session = $sessions->create(
            $principal->context($context->site(), AuthenticationStrength::Password, 'reader-edit-link'),
            SecurityHttpHarness::USER_AGENT,
        );
        $denied = $http->handle(
            $lookup->withCookieParams([AdministratorSessionMiddleware::COOKIE_NAME => $session->token]),
        );
        self::assertSame(403, $denied->getStatusCode());
        self::assertStringNotContainsString($id, (string) $denied->getBody());

        $action = $http->handle($lookup->withCookieParams($editor));
        self::assertSame(200, $action->getStatusCode());
        self::assertSame('private, no-store', $action->getHeaderLine('Cache-Control'));
        $href = '/administrator/content/' . $id . '/edit?surface=studio';
        self::assertSame(['href' => $href, 'label' => 'Edit Page'], json_decode((string) $action->getBody(), true));

        $previous = $settings->managed($context);
        try {
            $settings->updateAll($context, ['homepage_content_id' => $id, 'homepage_slug' => $slug]);
            $home = $http->request('GET', '/administrator/content/edit-link?page=%2F&locale=de');
            $link = $http->handle($home->withCookieParams($editor));
            self::assertSame(200, $link->getStatusCode());
            self::assertSame(
                ['href' => $href, 'label' => 'Seite bearbeiten'],
                json_decode((string) $link->getBody(), true),
            );
            self::assertSame(204, $http->handle($lookup->withCookieParams($editor))->getStatusCode());
        } finally {
            $settings->updateAll($context, $previous);
        }
    }
}
