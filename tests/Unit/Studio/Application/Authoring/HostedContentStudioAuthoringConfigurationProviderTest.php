<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Authoring;

use DateTimeImmutable;
use Kumwe\Context\Value\AuthenticatedSurface;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Audit\Application\AuditRecorder;
use Kumwe\App\Content\Application\ContentModelService;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\Content\Application\ContentModelRepository;
use Kumwe\Content\Application\ContentRepository;
use Kumwe\Content\Domain\ContentTypeDefinition;
use Kumwe\Content\Domain\JsonSchemaValidator;
use Kumwe\Content\Domain\SchemaCompatibilityChecker;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\BusinessSurface\Presentation\Field\SdkFieldConfigurationAdmission;
use Kumwe\App\Extension\Runtime\ActiveExtensionSet;
use Kumwe\Localization\Application\ActiveLocale;
use Kumwe\Localization\Application\SupportedLocales;
use Kumwe\App\Presentation\Application\SitePresentation;
use Kumwe\App\Site\Application\SiteSettings;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringCatalog;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextAuthority;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextBinding;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextRepository;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringDocuments;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringTarget;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringTargetResolver;
use Kumwe\App\Studio\Application\Authoring\ContentStudioTargetBindings;
use Kumwe\App\Studio\Application\Authoring\HostedContentStudioAuthoringConfigurationProvider;
use Kumwe\App\Studio\Application\Authoring\StudioHostedDeploymentConfiguration;
use Kumwe\App\Studio\Application\Composition\StudioBuiltInThemeRelease;
use Kumwe\App\Studio\Application\Composition\StudioCompositionContributionCatalog;
use Kumwe\App\Studio\Application\Composition\StudioPublishedTheme;
use Kumwe\App\Studio\Application\Host\StudioHostSessionAuthority;
use Kumwe\App\Studio\Application\Host\StudioHostSessionRepository;
use Kumwe\App\Studio\Application\Host\StudioResourceContextKeyFactory;
use Kumwe\App\Studio\Application\Preview\StudioPreviewSequenceRepository;
use Kumwe\App\Studio\Application\Preview\StudioPreviewSequenceWaiter;
use Kumwe\App\Studio\Application\Preview\StudioPreviewTransportGuard;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\App\Studio\Application\Rendering\StudioContentFieldBlockRenderer;
use Kumwe\App\Studio\Domain\Authoring\StudioAuthoringIntent;
use Kumwe\App\Studio\Domain\Host\StudioHostSession;
use Kumwe\App\Studio\Domain\Host\StudioResourceKind;
use Kumwe\App\Studio\Infrastructure\Authoring\ExtensionContentStudioTargetBindings;
use Kumwe\App\Tests\Support\AuthorizationContext;
use Kumwe\App\Tests\Support\InterfaceTranslation;
use Kumwe\App\Tests\Support\StudioAuthoringTargetFixtures;
use Kumwe\Transaction\Testing\ImmediateTransactionManager;
use Kumwe\Content\Workflow\Domain\Workflow;
use Kumwe\Producer\Deployment\StudioBrowserAssetLocator;
use Kumwe\Producer\Deployment\StudioDeploymentEmitter;
use Kumwe\Producer\Schema\StudioContractResources;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Psr\Clock\ClockInterface;
use Psr\Log\NullLogger;
use stdClass;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;

/**
 * Proves one Content editor mount opens its PHP bindings and emits a Producer-proven deployment.
 *
 * @since  2.0.0
 */
#[CoversClass(HostedContentStudioAuthoringConfigurationProvider::class)]
#[CoversClass(ContentStudioAuthoringCatalog::class)]
final class HostedContentStudioAuthoringConfigurationProviderTest extends TestCase
{
    use StudioAuthoringTargetFixtures;

    /**
     * A blank create mount yields a deployment the pinned schema admits and both authorities can resolve.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testABlankCreateMountEmitsAProvenDeploymentBoundToItsOpenedSessions(): void
    {
        $registry = StudioDocumentSchemaRegistry::fromVendoredCorpus();
        [$provider, $contexts, $sessions, $catalog] = $this->provider();
        $context = self::context(['content.create', 'content.read', 'studio.mode.hybrid']);
        $target = (new ContentStudioAuthoringTargetResolver(AuthorizationContext::gateway()))->create($context);

        $configuration = $provider->forMount($context, $target, 'csrf-token-value');

        self::assertInstanceOf(StudioHostedDeploymentConfiguration::class, $configuration);
        self::assertSame(HostedContentStudioAuthoringConfigurationProvider::MOUNT_ID, $configuration->mountId);
        self::assertSame('https://cdn.jsdelivr.net', $configuration->scriptOrigin);
        self::assertStringStartsWith(
            'https://cdn.jsdelivr.net/npm/@kumwe/studio@' . StudioContractResources::releaseRecord()->release()
                . '/dist/browser/assets/studio-browser-',
            $configuration->moduleUrl,
        );
        self::assertSame(
            StudioContractResources::browserAsset('browser-module')->integrity(),
            $configuration->moduleIntegrity,
        );
        self::assertSame('/administrator/content/new', $configuration->returnPath);
        self::assertStringNotContainsString('<', $configuration->configurationJson);

        $document = json_decode($configuration->configurationJson, false, 32, JSON_THROW_ON_ERROR);
        self::assertInstanceOf(stdClass::class, $document);
        self::assertTrue($registry->validate('studio-deployment', $document)->valid());
        self::assertSame('#' . HostedContentStudioAuthoringConfigurationProvider::MOUNT_ID, $document->mount);
        self::assertSame(StudioContractResources::releaseRecord()->release(), $document->release->version);
        self::assertSame('create', $document->launch->intent);
        self::assertSame('blank', $document->launch->start->kind);
        self::assertSame(ContentStudioAuthoringTarget::TARGET_ID, $document->launch->targetId);
        self::assertSame(ContentStudioAuthoringTarget::SURFACE, $document->launch->resourceContext->surface);
        self::assertSame(
            ContentStudioAuthoringDocuments::RESOURCE_TYPE,
            $document->launch->resourceContext->resource->type,
        );
        // A create mount opens Studio maximized (App ADR 0024); the integration journey pins the edit intent.
        self::assertSame('maximized', $document->launch->initialPresentation);
        self::assertEquals($document->launch->resourceContext, $document->session->resourceContext);

        $session = $document->session;
        $key = $session->resourceContext->key;
        self::assertIsString($key);
        $host = $sessions->find($key);
        self::assertInstanceOf(StudioHostSession::class, $host);
        self::assertSame(StudioResourceKind::ContentAuthoring, $host->resourceKind);
        self::assertSame($host->sessionGeneration, $session->sessionGeneration);
        self::assertSame(ContentStudioAuthoringDocuments::sessionId($key), $session->sessionId);
        self::assertInstanceOf(ContentStudioAuthoringContextBinding::class, $contexts->find($host->resourceId));
        self::assertSame($target->toArray(), $contexts->find($host->resourceId)?->target->toArray());
        self::assertSame(ContentStudioAuthoringDocuments::draftEntryId($key), $session->resourceContext->resource->id);
        self::assertSame('blueprint', $session->mode);
        self::assertSame('hybrid', $session->composite);
        self::assertFalse($session->preview->enabled);
        self::assertContains('studio.permission/save', $session->permissions);
        // The host-owned preview surface addresses the origin-pinned channel through the session's own
        // qualified extension; the in-shell preview stays disabled for the pinned hosted runtime.
        $guard = new StudioPreviewTransportGuard(
            'https://kumwe.test',
            $this->createStub(StudioPreviewSequenceRepository::class),
            $this->createStub(StudioPreviewSequenceWaiter::class),
        );
        $preview = $session->extensions->{HostedContentStudioAuthoringConfigurationProvider::PREVIEW_EXTENSION};
        self::assertSame($guard->channelId($host), $preview->channelId);
        self::assertSame($guard->sourceId($host), $preview->sourceId);
        self::assertSame('https://kumwe.test', $preview->origin);
        self::assertSame('/administrator/studio/preview', $preview->documentPath);
        $ports = array_map(static fn (stdClass $port): string => $port->id, $session->hostCapabilities->ports);
        self::assertSame(
            [
                'studio.port/authoring',
                'studio.port/localization',
                'studio.port/media',
                'studio.port/preview',
                'studio.port/resource',
            ],
            $ports,
        );
        self::assertSame(
            '/administrator/studio/ports/preview/render',
            $document->transport->routing->endpoints->{'preview/render'},
        );
        self::assertSame(
            '/administrator/studio/ports/localization/messages',
            $document->transport->routing->endpoints->{'localization/messages'},
        );

        $locks = array_map(static fn (stdClass $lock): string => $lock->type, $session->blocks);
        self::assertContains('studio.core/heading', $locks);
        self::assertContains('studio.core/section', $locks);
        self::assertContains('core/field-text', $locks);
        self::assertSame($locks, array_values(array_unique($locks)));
        self::assertEquals($catalog->blockLocks(), $session->blocks);

        $advertised = [];
        foreach ($session->hostCapabilities->ports as $port) {
            foreach ($port->operations as $operation) {
                $advertised[] = substr(str_replace('.', '/', substr($operation, strlen('studio.operation/'))), 0);
            }
        }
        sort($advertised);
        $routes = array_keys(get_object_vars($document->transport->routing->endpoints));
        sort($routes);
        self::assertSame($advertised, $routes);
        self::assertSame(
            '/administrator/studio/ports/authoring/start',
            $document->transport->routing->endpoints->{'authoring/start'},
        );
        self::assertSame('X-CSRF-Token', $document->transport->authentication->csrf->headerName);
        self::assertSame('csrf-token-value', $document->transport->authentication->csrf->token);

        self::assertSame($catalog->contributionGeneration(), $document->contributions->generation);
        self::assertEquals($catalog->contributionPayloads(), $document->contributions->payloads);
        self::assertContains('core/pattern-invoice', array_column($document->contributions->payloads, 'id'));
        // All ten first-party patterns ship with the pinned browser and need only target dependencies.
        self::assertCount(count($document->contributions->payloads) + 10, $catalog->contributionDependencies());
        self::assertEquals($catalog->declaration(), ContentStudioAuthoringDocuments::declaration(
            $catalog->contributionDependencies(),
            StudioCoreCatalog::bundled()->coreLayout,
        ));
        self::assertTrue($registry->validateDefinition('authoring-target', 'declaration', $catalog->declaration())
            ->valid());
        foreach ($document->contributions->payloads as $payload) {
            self::assertNotSame('studio.core/section', $payload->type ?? null);
        }
    }

    /**
     * An explicitly mapped type launches its extension surface while PHP retains the exact Content coordinates.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnExtensionTargetLaunchesOnlyForItsExactContentType(): void
    {
        $time = new DateTimeImmutable('2026-09-09T00:00:00+00:00');
        $definition = new ContentTypeDefinition(
            '018f22e2-7c8b-7ab0-8f3a-88e8026be810',
            SiteContext::default(),
            'product',
            'Product',
            ContentService::CORE_WORKFLOW_ID,
            1,
            ['type' => 'object', 'properties' => []],
            3,
            $time,
            $time,
        );
        $registries = self::targetRegistries();
        $bindings = new ExtensionContentStudioTargetBindings(
            $registries,
            [SiteContext::DEFAULT => [$definition->id => 'kumwe.contract-manifest-seven/product-content']],
            1,
        );
        [$provider, $contexts, $sessions, $catalog] = $this->provider($definition, $bindings, $registries);
        $context = self::context(['content.create', 'content.read', 'studio.mode.hybrid']);
        $target = (new ContentStudioAuthoringTargetResolver(AuthorizationContext::gateway()))->create(
            $context,
            $definition,
        );
        $configuration = $provider->forMount($context, $target, 'csrf-token-value');
        self::assertInstanceOf(StudioHostedDeploymentConfiguration::class, $configuration);
        self::assertSame($target->returnPath, $configuration->returnPath);
        $document = json_decode($configuration->configurationJson, false, 32, JSON_THROW_ON_ERROR);
        self::assertInstanceOf(stdClass::class, $document);
        $registry = StudioDocumentSchemaRegistry::fromVendoredCorpus();
        self::assertTrue($registry->validate('studio-deployment', $document)->valid());

        $launch = $document->launch;
        self::assertSame('kumwe.contract-manifest-seven/product-content', $launch->targetId);
        self::assertSame('kumwe.contract-manifest-seven/product-editor', $launch->resourceContext->surface);
        self::assertSame('kumwe.contract-manifest-seven/product', $launch->resourceContext->resource->type);
        self::assertSame('from-type', $launch->start->kind);
        self::assertEquals(ContentStudioAuthoringDocuments::typeReference($definition), $launch->start->type);
        self::assertEquals($launch->resourceContext, $document->session->resourceContext);
        $host = $sessions->find($launch->resourceContext->key);
        self::assertInstanceOf(StudioHostSession::class, $host);
        self::assertSame($target->toArray(), $contexts->find($host->resourceId)?->target->toArray());

        $binding = $bindings->forModel(SiteContext::DEFAULT, $definition->id);
        self::assertNotNull($binding);
        $declaration = $catalog->declaration($binding);
        self::assertTrue($registry->validateDefinition('authoring-target', 'declaration', $declaration)->valid());
        self::assertSame($launch->targetId, $declaration->id);
        self::assertSame(['save-item'], $declaration->saveOutcomes);
        self::assertEquals($catalog->contributionDependencies($binding), $declaration->contributionDependencies);
        self::assertNotContains('core/pattern-invoice', array_column($declaration->contributionDependencies, 'id'));
        self::assertEquals(StudioCoreCatalog::bundled()->coreLayout, $declaration->coreLayout);
    }

    /**
     * An actor the context authority refuses gets no deployment and no host session is minted.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testARefusedContextYieldsNoDeployment(): void
    {
        [$provider, , $sessions] = $this->provider();
        $target = new ContentStudioAuthoringTarget(
            StudioAuthoringIntent::Create,
            null,
            null,
            null,
            null,
            null,
            '/administrator/content/new',
        );

        $configuration = $provider->forMount(self::context(['content.read']), $target, 'csrf-token-value');

        self::assertNull($configuration);
        self::assertNull($sessions->find('contexts/test-1'));
    }

    /**
     * An empty CSRF token never reaches the authorities.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnEmptyCsrfTokenYieldsNoDeployment(): void
    {
        [$provider, $contexts] = $this->provider();
        $context = self::context(['content.create', 'content.read', 'studio.mode.hybrid']);
        $target = (new ContentStudioAuthoringTargetResolver(AuthorizationContext::gateway()))->create($context);

        self::assertNull($provider->forMount($context, $target, ''));
        self::assertNull($contexts->find('contexts/' . hash('sha256', 'content-authoring-1')));
    }

    /**
     * Compose one provider over in-memory context and host-session stores.
     *
     * @param   ContentTypeDefinition|null             $definition  Exact selected reusable Content type, if any.
     * @param   ContentStudioTargetBindings|null       $bindings    Active extension target mappings.
     * @param   ExtensionContributionRegistrySet|null  $registries  Shared active contributions.
     *
     * @return  array{
     *              HostedContentStudioAuthoringConfigurationProvider,
     *              ContentStudioAuthoringContextRepository,
     *              StudioHostSessionRepository,
     *              ContentStudioAuthoringCatalog
     *          }  Provider, both stores, and the catalog it locks.
     *
     * @since   2.0.0
     */
    private function provider(
        ?ContentTypeDefinition $definition = null,
        ?ContentStudioTargetBindings $bindings = null,
        ?ExtensionContributionRegistrySet $registries = null,
    ): array {
        $contexts = new class implements ContentStudioAuthoringContextRepository {
            /**
             * In-memory bindings by key.
             *
             * @var    array<string, ContentStudioAuthoringContextBinding>
             * @since  2.0.0
             */
            private array $bindings = [];

            /**
             * Retain one binding.
             *
             * @param   ContentStudioAuthoringContextBinding  $binding  Binding to retain.
             *
             * @return  void
             *
             * @since   2.0.0
             */
            public function add(ContentStudioAuthoringContextBinding $binding): void
            {
                $this->bindings[$binding->contextKey] = $binding;
            }

            /**
             * Find one binding.
             *
             * @param   string  $contextKey  Opaque key.
             *
             * @return  ContentStudioAuthoringContextBinding|null  Binding or null.
             *
             * @since   2.0.0
             */
            public function find(string $contextKey): ?ContentStudioAuthoringContextBinding
            {
                return $this->bindings[$contextKey] ?? null;
            }

            /**
             * Replace one binding.
             *
             * @param   ContentStudioAuthoringContextBinding  $binding  Successor binding.
             *
             * @return  void
             *
             * @since   2.0.0
             */
            public function advance(ContentStudioAuthoringContextBinding $binding): void
            {
                $this->bindings[$binding->contextKey] = $binding;
            }

            /**
             * Recorded start sources by key.
             *
             * @var    array<string, array{source: string, presentation: string}>
             * @since  2.0.0
             */
            private array $starts = [];

            /**
             * Record one start source once.
             *
             * @param   string  $contextKey    Opaque key.
             * @param   string  $startSource   Canonical start source.
             * @param   string  $presentation  Initial Studio presentation.
             *
             * @return  array{source: string, presentation: string}|null  Recorded start, or null.
             *
             * @since   2.0.0
             */
            public function recordStart(string $contextKey, string $startSource, string $presentation): ?array
            {
                if (!isset($this->bindings[$contextKey])) {
                    return null;
                }
                $this->starts[$contextKey] ??= ['source' => $startSource, 'presentation' => $presentation];

                return $this->starts[$contextKey];
            }

            /**
             * Read one recorded start source.
             *
             * @param   string  $contextKey  Opaque key.
             *
             * @return  array{source: string, presentation: string}|null  Recorded start source, or null.
             *
             * @since   2.0.0
             */
            public function start(string $contextKey): ?array
            {
                return $this->starts[$contextKey] ?? null;
            }

            /**
             * Recorded handed-type digests by key.
             *
             * @var    array<string, string>
             * @since  2.0.0
             */
            private array $handed = [];

            /**
             * Replace the handed-type digest of one existing binding.
             *
             * @param   string  $contextKey  Opaque key.
             * @param   string  $digest      Handed type digest.
             *
             * @return  void
             *
             * @since   2.0.0
             */
            public function recordHandedType(string $contextKey, string $digest): void
            {
                if (isset($this->bindings[$contextKey])) {
                    $this->handed[$contextKey] = $digest;
                }
            }

            /**
             * Read the handed-type digest of one binding.
             *
             * @param   string  $contextKey  Opaque key.
             *
             * @return  ?string  Recorded digest, or null.
             *
             * @since   2.0.0
             */
            public function handedType(string $contextKey): ?string
            {
                return $this->handed[$contextKey] ?? null;
            }
        };
        $sessions = new class implements StudioHostSessionRepository {
            /**
             * In-memory sessions by key.
             *
             * @var    array<string, StudioHostSession>
             * @since  2.0.0
             */
            private array $sessions = [];

            /**
             * Retain one session.
             *
             * @param   StudioHostSession  $session  Session to retain.
             *
             * @return  void
             *
             * @since   2.0.0
             */
            public function add(StudioHostSession $session): void
            {
                $this->sessions[$session->resourceContextKey] = $session;
            }

            /**
             * Find one session.
             *
             * @param   string  $resourceContextKey  Opaque key.
             *
             * @return  StudioHostSession|null  Session or null.
             *
             * @since   2.0.0
             */
            public function find(string $resourceContextKey): ?StudioHostSession
            {
                return $this->sessions[$resourceContextKey] ?? null;
            }
        };
        $keys = new class implements StudioResourceContextKeyFactory {
            /**
             * Next key suffix.
             *
             * @var    int
             * @since  2.0.0
             */
            private int $next = 1;

            /**
             * Allocate one deterministic 64-hex key.
             *
             * @return  string  Next key.
             *
             * @since   2.0.0
             */
            public function create(): string
            {
                return 'contexts/' . hash('sha256', 'content-authoring-' . $this->next++);
            }
        };
        $gateway = AuthorizationContext::gateway();
        $clock = $this->createStub(ClockInterface::class);
        $clock->method('now')->willReturn(new DateTimeImmutable('2026-09-09T00:00:00+00:00'));
        $transactions = new ImmediateTransactionManager();
        $audit = $this->createStub(AuditRecorder::class);
        $models = $this->createStub(ContentModelRepository::class);
        $models->method('contentType')->willReturn($definition);
        $contextAuthority = new ContentStudioAuthoringContextAuthority(
            $contexts,
            $keys,
            new ContentStudioAuthoringTargetResolver($gateway),
            new ContentModelService(
                $models,
                new JsonSchemaValidator(),
                new SchemaCompatibilityChecker(),
                $gateway,
                AuthorizationContext::ownershipWriter(),
                $audit,
                $transactions,
                $clock,
            ),
            new ContentService(
                $this->createStub(ContentRepository::class),
                $audit,
                $transactions,
                $clock,
                new Workflow(),
                $gateway,
                AuthorizationContext::ownershipWriter(),
            ),
            $clock,
            28_800,
            $bindings,
        );
        $settings = $this->createStub(SiteSettings::class);
        $settings->method('current')->willReturn([
            'site_name' => 'Kumwe',
            'timezone' => 'Africa/Windhoek',
            'presentation' => SitePresentation::defaults(),
        ]);
        $registries ??= new ExtensionContributionRegistrySet(
            new DeterministicCanonicalEncoder(),
            new SdkFieldConfigurationAdmission(),
        );
        $theme = new StudioPublishedTheme(
            $settings,
            new ActiveExtensionSet($registries),
            new StudioBuiltInThemeRelease(str_repeat('a', 64)),
        );
        $root = dirname(__DIR__, 5);
        $runtime = new StudioBlockRendererRuntime($registries, new StudioContentFieldBlockRenderer());
        $catalog = new ContentStudioAuthoringCatalog(
            new StudioCompositionContributionCatalog($registries, $runtime),
            StudioCoreCatalog::fromFile(
                $root . '/resources/studio-contract/core-catalog.json',
                StudioContractResources::releaseRecord()->release(),
            ),
            $runtime,
            InterfaceTranslation::translator(),
        );
        $provider = new HostedContentStudioAuthoringConfigurationProvider(
            $contextAuthority,
            new StudioHostSessionAuthority($gateway, $sessions, $keys, $theme),
            $catalog,
            $theme,
            new ActiveLocale(new SupportedLocales()),
            $settings,
            new StudioDeploymentEmitter(
                StudioDocumentSchemaRegistry::fromVendoredCorpus(),
                StudioContractResources::releaseRecord(),
            ),
            StudioBrowserAssetLocator::npmPackages('https://cdn.jsdelivr.net/npm'),
            new StudioPreviewTransportGuard(
                'https://kumwe.test',
                $this->createStub(StudioPreviewSequenceRepository::class),
                $this->createStub(StudioPreviewSequenceWaiter::class),
            ),
            new NullLogger(),
        );

        return [$provider, $contexts, $sessions, $catalog];
    }

    /**
     * Build one administrator execution context for the default site.
     *
     * @param   list<string>  $capabilities  Granted capabilities.
     *
     * @return  ExecutionContext  Administrator context.
     *
     * @since   2.0.0
     */
    private static function context(array $capabilities): ExecutionContext
    {
        return AuthorizationContext::principal($capabilities)->context(
            SiteContext::default(),
            AuthenticationStrength::Password,
            'hosted-provider-test',
            surface: AuthenticatedSurface::Administrator,
            sessionId: 'administrator-hosted-provider',
        );
    }
}
