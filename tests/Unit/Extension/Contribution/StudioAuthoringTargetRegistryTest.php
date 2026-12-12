<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Extension\Contribution;

use InvalidArgumentException;
use Kumwe\App\BusinessSurface\Presentation\Field\SdkFieldConfigurationAdmission;
use Kumwe\App\Extension\Application\Trust\TrustStoreRepository;
use Kumwe\App\Extension\Contribution\ActiveStudioAuthoringTarget;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\Extension\Contribution\StudioAuthoringTargetRegistry;
use Kumwe\App\Extension\Runtime\ExtensionRuntimeLoader;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringDocuments;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringTarget;
use Kumwe\App\Tests\Support\DeterministicCanonicalEncoder;
use Kumwe\App\Tests\Support\StudioAuthoringTargetFixtures;
use Kumwe\Contribution\ContributionOwner;
use Kumwe\Extension\Manifest\ExtensionManifest;
use Kumwe\Producer\Canonical\CanonicalJson;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use RuntimeException;

/**
 * Exercise declarative targets through the installed schema-seven fixture, runtime loader and live trust.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioAuthoringTargetRegistry::class)]
#[CoversClass(ActiveStudioAuthoringTarget::class)]
#[CoversClass(ExtensionRuntimeLoader::class)]
final class StudioAuthoringTargetRegistryTest extends TestCase
{
    use StudioAuthoringTargetFixtures;

    /**
     * The signed fixture target, separate from its executable Grid preview renderer.
     *
     * @var    string
     * @since  2.0.0
     */
    private const string TARGET = 'kumwe.contract-manifest-seven/product-content';

    /**
     * Loading and withdrawing the extension sweeps the same owner from metadata and executable surfaces.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testOwnerLifecycleAndImmutableGeneration(): void
    {
        [$release, $entry] = self::targetPublication();
        $trust = self::probeTrustStore(self::probeRepository(
            self::createStub(TrustStoreRepository::class),
            [$release['identifier']],
            $release,
        ));
        [$registries, $runtime] = self::loadTarget($entry, $trust);
        $targets = $registries->studioAuthoringTargets();
        $target = $targets->find(self::TARGET);
        self::assertInstanceOf(ActiveStudioAuthoringTarget::class, $target);
        self::assertSame($release['identifier'], $target->owner->identifier());
        self::assertSame('1.0.0', $target->version);
        self::assertMatchesRegularExpression('/^[a-f0-9]{64}$/D', $target->generation);
        self::assertEquals([$target], $targets->active());
        self::assertNull($targets->find(ContentStudioAuthoringTarget::TARGET_ID));
        $document = $target->definition->document();
        $document->resourceTypes = [ContentStudioAuthoringDocuments::RESOURCE_TYPE];
        self::assertSame(
            ['kumwe.contract-manifest-seven/product'],
            $targets->find(self::TARGET)?->definition->document()->resourceTypes,
        );
        $inventory = $registries->inventory($target->owner);
        self::assertSame([$target->definition->toArray()], $inventory['composition']['authoring_targets']);
        self::assertSame([], $targets->ownedBy(ContributionOwner::core()));
        self::assertCount(1, $registries->studioPreviewRenderers()->executableEntries());

        $runtime->withdraw($target->owner->identifier());
        self::assertSame([], $targets->active());
        self::assertNull($targets->find(self::TARGET));
        self::assertSame([], $registries->inventory($target->owner)['composition']['authoring_targets']);
        self::assertSame([], $registries->studioPreviewRenderers()->executableEntries());

        [$reenabled] = self::loadTarget($entry, $trust);
        self::assertSame($target->generation, $reenabled->studioAuthoringTargets()->find(self::TARGET)?->generation);
        $entry['deployed_tree_sha256'] = $release['deployed_tree_sha256'] = str_repeat('c', 64);
        $upgradedTrust = self::probeTrustStore(self::probeRepository(
            self::createStub(TrustStoreRepository::class),
            [$release['identifier']],
            $release,
        ));
        [$upgraded] = self::loadTarget($entry, $upgradedTrust);
        $successor = $upgraded->studioAuthoringTargets()->find(self::TARGET);
        self::assertInstanceOf(ActiveStudioAuthoringTarget::class, $successor);
        self::assertNotSame($target->generation, $successor->generation);
    }

    /**
     * A stale generation is refused on the next read and also when it changes during the trust read.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testGenerationIsRecheckedForEachDecision(): void
    {
        $targets = self::targetRegistries(self::scriptedGate(true, true, true, false))->studioAuthoringTargets();
        self::assertNotNull($targets->find(self::TARGET));
        self::assertSame([], $targets->active());
        self::assertNull($targets->find(self::TARGET));
    }

    /**
     * Disable and an authority outage have different outcomes. Neither can return stale metadata.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testLiveDisableAndTrustStoreFailureInvalidatePreviousLookups(): void
    {
        [$release, $entry] = self::targetPublication();
        $enabled = true;
        $repository = self::createStub(TrustStoreRepository::class);
        $repository->method('activeExtensions')->willReturnCallback(
            static function () use (&$enabled, $release): array {
                if ($enabled === null) {
                    throw new RuntimeException('Authority unavailable.');
                }

                return $enabled ? [$release['identifier']] : [];
            },
        );
        $repository->method('installedRelease')->willReturn($release);
        $repository->method('usable')->willReturn([
            'public_key_base64' => base64_encode(str_repeat('k', SODIUM_CRYPTO_SIGN_PUBLICKEYBYTES)),
        ]);
        [$registries] = self::loadTarget($entry, self::probeTrustStore($repository));
        $targets = $registries->studioAuthoringTargets();
        self::assertNotNull($targets->find(self::TARGET));
        $enabled = false;
        self::assertNull($targets->find(self::TARGET));
        self::assertSame([], $targets->active());
        $enabled = null;
        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('trust authority could not be read');
        $targets->find(self::TARGET);
    }

    /**
     * A locally altered target in an otherwise valid runtime publication cannot shadow the signed release.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testDifferentDeclarationInTheCompiledPublicationIsRefused(): void
    {
        [$release, $entry] = self::targetPublication();
        $trust = self::probeTrustStore(self::probeRepository(
            self::createStub(TrustStoreRepository::class),
            [$release['identifier']],
            $release,
        ));
        $canonical = &$entry['contributions']['composition']['authoring_targets'][0]['canonical'];
        $target = CanonicalJson::decode($canonical);
        $target->label->defaultMessage = 'Unexpected declaration';
        $canonical = CanonicalJson::stringify($target);
        unset($canonical);

        [$registries] = self::loadTarget($entry, $trust);
        self::assertNull($registries->studioAuthoringTargets()->find(self::TARGET));
    }

    /**
     * Reject target graphs without publication authority or whose resource claim leaves the owner namespace.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testUnsignedInventoryCannotResolveAndCoreResourceClaimIsRefused(): void
    {
        [$release] = self::targetPublication();
        $encoder = new DeterministicCanonicalEncoder();
        $manifest = ExtensionManifest::fromJson($encoder, $release['manifest']);
        $registries = new ExtensionContributionRegistrySet($encoder, new SdkFieldConfigurationAdmission());
        $registries->activateManifest($manifest->contributions());
        self::assertCount(1, $registries->studioAuthoringTargets()->ownedBy($manifest->contributions()->owner));
        self::assertNull($registries->studioAuthoringTargets()->find(self::TARGET));

        $forged = $manifest->contributions()->studioAuthoringTarget(self::TARGET)->document();
        $forged->resourceTypes = [ContentStudioAuthoringDocuments::RESOURCE_TYPE];
        $changed = json_decode($release['manifest'], false, 64, JSON_THROW_ON_ERROR);
        $changed->contributions->composition->authoring_targets[0]->canonical = CanonicalJson::stringify($forged);
        $this->expectException(InvalidArgumentException::class);
        ExtensionManifest::fromJson($encoder, json_encode($changed, JSON_THROW_ON_ERROR));
    }
}
