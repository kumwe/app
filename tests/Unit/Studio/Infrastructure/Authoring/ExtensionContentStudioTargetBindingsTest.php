<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Infrastructure\Authoring;

use Kumwe\App\Extension\Application\Trust\TrustStoreRepository;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextRefused;
use Kumwe\App\Studio\Infrastructure\Authoring\ExtensionContentStudioTargetBindings;
use Kumwe\App\Tests\Support\ManifestSevenExtensionFixture;
use Kumwe\App\Tests\Support\StudioAuthoringTargetFixtures;
use Kumwe\Producer\Canonical\CanonicalJson;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/** Exercise host selection separately from the signed registry's own contribution checks. */
#[CoversClass(ExtensionContentStudioTargetBindings::class)]
final class ExtensionContentStudioTargetBindingsTest extends TestCase
{
    use StudioAuthoringTargetFixtures;

    private const string TYPE = '2d4dad82-d352-48db-b32c-3fac0bbb89ee';
    private const string TARGET = 'kumwe.contract-manifest-seven/product-content';
    private const array MAPPING = ['default' => [self::TYPE => self::TARGET]];

    public function testOnlyTheMappedSiteAndTypeSelectTheLiveDeclaration(): void
    {
        $registries = self::targetRegistries();
        $bindings = new ExtensionContentStudioTargetBindings($registries, self::MAPPING, 1);
        self::assertNull($bindings->forModel('other', self::TYPE));
        self::assertNull($bindings->forModel('default', 'd475d618-76db-40c8-b497-90cc97e05b33'));
        self::assertNull($bindings->forModel('default', self::TARGET));

        $active = $registries->studioAuthoringTargets()->find(self::TARGET);
        self::assertNotNull($active);
        $bound = $bindings->forModel('default', self::TYPE);
        self::assertNotNull($bound);
        self::assertSame(self::TARGET, $bound->id);
        self::assertSame('kumwe.contract-manifest-seven/product-editor', $bound->surface);
        self::assertSame('kumwe.contract-manifest-seven/product', $bound->resourceType);
        $republished = new ExtensionContentStudioTargetBindings($registries, self::MAPPING, 3);
        $restored = $republished->forModel('default', self::TYPE);
        self::assertNotNull($restored);
        self::assertNotSame($bound->generation, $restored->generation);
        self::assertEquals($bound, $bindings->forModel('default', strtoupper(self::TYPE)));
        self::assertSame($active->definition->canonical, $bound->canonical);
    }

    public function testWithdrawnTargetCannotReopenUnderCoreAuthority(): void
    {
        $registries = self::targetRegistries(self::scriptedGate(true, true, true, false));
        $bindings = new ExtensionContentStudioTargetBindings($registries, self::MAPPING, 1);
        self::assertNotNull($bindings->forModel('default', self::TYPE));

        $this->expectException(ContentStudioAuthoringContextRefused::class);
        $bindings->forModel('default', self::TYPE);
    }

    public function testAnUnknownMappingCannotSelectAnotherTarget(): void
    {
        $bindings = new ExtensionContentStudioTargetBindings(
            self::targetRegistries(),
            ['default' => [self::TYPE => 'kumwe.contract-manifest-seven/missing']],
            1,
        );

        $this->expectException(ContentStudioAuthoringContextRefused::class);
        $bindings->forModel('default', self::TYPE);
    }

    /** @return iterable<string, array{string, mixed}> */
    public static function incompatibleAdapters(): iterable
    {
        yield 'unavailable' => ['id', 'kumwe.contract-manifest-seven/missing'];
        yield 'foreign control' => ['control', 'other.catalog/editor'];
        yield 'unsupported capability' => ['requiredCapability', 'kumwe.app/rich-text'];
        yield 'unsupported field' => ['fieldKinds', ['studio.field/integer']];
        yield 'different owner' => ['owner', (object) ['id' => 'other.catalog/fields', 'version' => '1.0.0']];
    }

    #[DataProvider('incompatibleAdapters')]
    public function testAnExplicitAdapterMustResolveToTheSupportedOwnerAndControl(string $member, mixed $value): void
    {
        [$release, $entry] = self::targetPublication();
        $namespace = 'kumwe.contract-manifest-seven';
        $manifest = CanonicalJson::decode(ManifestSevenExtensionFixture::withSummaryAdapter(
            $release['manifest'],
            $namespace,
        ));
        $composition = $manifest->contributions->composition;
        $declaration = $composition->documents[array_key_last($composition->documents)];
        $adapter = CanonicalJson::decode($declaration->canonical);
        $adapter->{$member} = $value;
        $declaration->canonical = CanonicalJson::stringify($adapter);
        $composition->host_bindings[array_key_last($composition->host_bindings)]->id = $adapter->id;
        $release['manifest'] = CanonicalJson::stringify($manifest);
        $entry['contributions'] = json_decode($release['manifest'], true, 64, JSON_THROW_ON_ERROR)['contributions'];
        $trust = self::probeTrustStore(self::probeRepository(
            self::createStub(TrustStoreRepository::class),
            [$release['identifier']],
            $release,
        ));
        [$registries] = self::loadTarget($entry, $trust);
        self::assertNotNull($registries->studioAuthoringTargets()->find(self::TARGET));
        $bindings = new ExtensionContentStudioTargetBindings($registries, ['default' => [self::TYPE => [
            'targetId' => self::TARGET,
            'fieldAdapters' => ['summary' => $namespace . '/summary-adapter'],
        ]]], 1);

        $this->expectException(ContentStudioAuthoringContextRefused::class);
        $bindings->forModel('default', self::TYPE);
    }

    /**
     * Each change still makes a valid signed SDK declaration, but exceeds the Content host's contract.
     *
     * @return  iterable<string, array{string, mixed}>  Changed declaration member and replacement.
     */
    public static function incompatibleTargets(): iterable
    {
        yield 'multiple resources' => ['resourceTypes', [
            'kumwe.contract-manifest-seven/product',
            'kumwe.contract-manifest-seven/order',
        ]];
        yield 'cannot edit' => ['eligibility', ['create']];
        yield 'limited modes' => ['modes', ['content']];
        yield 'blank creation' => ['startKinds', ['blank', 'existing']];
        yield 'inline only' => ['presentationStates', ['inline']];
        yield 'type publication' => ['saveOutcomes', ['save-item', 'save-as-new-type']];
        yield 'capability' => ['requiredCapabilities', [(object) ['id' => 'core/edit', 'versions' => '^1.0.0']]];
        yield 'custom dependencies' => ['contributionDependencies', [(object) [
            'kind' => 'block-definition',
            'id' => 'kumwe.contract-manifest-seven/grid',
            'required' => true,
            'versions' => '^1.0.0',
        ]]];
        yield 'custom layout' => ['coreLayout', (object) ['acceptedChildTypes' => ['studio.core/section']]];
    }

    #[DataProvider('incompatibleTargets')]
    public function testAValidExtensionCannotExpandTheContentProfile(string $member, mixed $value): void
    {
        [$release, $entry] = self::targetPublication();
        $manifest = CanonicalJson::decode($release['manifest']);
        $declaration = $manifest->contributions->composition->authoring_targets[0];
        $target = CanonicalJson::decode($declaration->canonical);
        $target->{$member} = $value;
        $declaration->canonical = CanonicalJson::stringify($target);
        $release['manifest'] = CanonicalJson::stringify($manifest);
        $entry['contributions']['composition']['authoring_targets'][0]['canonical'] = $declaration->canonical;
        $trust = self::probeTrustStore(self::probeRepository(
            self::createStub(TrustStoreRepository::class),
            [$release['identifier']],
            $release,
        ));
        [$registries] = self::loadTarget($entry, $trust);
        self::assertNotNull($registries->studioAuthoringTargets()->find(self::TARGET));
        $bindings = new ExtensionContentStudioTargetBindings($registries, self::MAPPING, 1);

        $this->expectException(ContentStudioAuthoringContextRefused::class);
        $bindings->forModel('default', self::TYPE);
    }
}
