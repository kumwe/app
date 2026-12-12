<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Support;

use Kumwe\App\BusinessSurface\Presentation\Field\SdkFieldConfigurationAdmission;
use Kumwe\App\Extension\Application\ExtensionExecutionGate;
use Kumwe\App\Extension\Application\Trust\TrustStore;
use Kumwe\App\Extension\Application\Trust\TrustStoreRepository;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\Extension\Runtime\ActiveExtensionSet;
use Kumwe\App\Extension\Runtime\ExtensionRuntimeLoader;
use Kumwe\App\Extension\Runtime\RuntimeCanonicalJson;
use Kumwe\App\Extension\Runtime\RuntimePublicationKeyRing;
use Kumwe\App\Extension\Runtime\VerifiedRuntimePublication;
use Kumwe\Extension\Manifest\ExtensionManifest;

/**
 * Load the SDK's schema-seven provider through the App's runtime publication and resident trust fences.
 *
 * @since  2.0.0
 */
trait StudioAuthoringTargetFixtures
{
    use ResidentTrustFixtures;

    /**
     * Return the core registries with the verified package and its target enabled.
     *
     * @param   ?ExtensionExecutionGate  $execution  Gate to drive generation withdrawal manually.
     *
     * @return  ExtensionContributionRegistrySet  Registries populated by the runtime loader.
     *
     * @since   2.0.0
     */
    protected static function targetRegistries(
        ?ExtensionExecutionGate $execution = null,
    ): ExtensionContributionRegistrySet {
        [$release, $entry] = self::targetPublication();
        $repository = self::probeRepository(
            self::createStub(TrustStoreRepository::class),
            [$release['identifier']],
            $release,
        );
        [$registries] = self::loadTarget($entry, self::probeTrustStore($repository), $execution);

        return $registries;
    }

    /**
     * Describe the installed SDK fixture and its matching compiled entry.
     *
     * @return  array{array<string, mixed>, array<string, mixed>}  Installed release and runtime entry.
     *
     * @since   2.0.0
     */
    protected static function targetPublication(): array
    {
        $root = 'fixtures/generations/manifest-7';
        $path = dirname(__DIR__, 2) . '/vendor/kumwe/extension-sdk/resources/' . $root . '/kumwe.json';
        $bytes = (string) file_get_contents($path);
        $manifest = ExtensionManifest::fromJson(new DeterministicCanonicalEncoder(), $bytes);
        $release = array_replace(self::probeRelease(), [
            'identifier' => $manifest->identifier()->value(),
            'installed_version' => (string) $manifest->version(),
            'service_provider' => $manifest->serviceProvider(),
            'extension_type' => $manifest->type()->value,
            'runtime_path' => $root,
            'manifest' => $bytes,
            'signing_key_id' => 'kumwe.fixture.signing',
        ]);
        $entry = array_replace(self::probeRuntimeEntry(), [
            'identifier' => $release['identifier'],
            'version' => $release['installed_version'],
            'provider' => $release['service_provider'],
            'type' => $release['extension_type'],
            'root' => $root,
            'autoload' => $manifest->autoload(),
            'signing_key_id' => $release['signing_key_id'],
            'manifest_schema' => $manifest->schemaVersion(),
            'contributions' => $manifest->contributions()->declarations(),
        ]);

        return [$release, $entry];
    }

    /**
     * Activate one signed local runtime publication and return the live withdrawal handle.
     *
     * @param   array<string, mixed>     $entry      SDK extension runtime entry to publish.
     * @param   TrustStore               $trust      Trust boundary over the installed fixture.
     * @param   ?ExtensionExecutionGate  $execution  Generation gate, current by default.
     *
     * @return  array{ExtensionContributionRegistrySet, ActiveExtensionSet}  Registries and owner lifecycle.
     *
     * @since   2.0.0
     */
    protected static function loadTarget(
        array $entry,
        TrustStore $trust,
        ?ExtensionExecutionGate $execution = null,
    ): array {
        $encoder = new DeterministicCanonicalEncoder();
        $registries = new ExtensionContributionRegistrySet($encoder, new SdkFieldConfigurationAdmission());
        $keys = new RuntimePublicationKeyRing('fixture-key', str_repeat('k', 40));
        $base = [
            'format' => 'kumwe-extension-map-v3',
            'generation' => 1,
            'state_sha256' => hash('sha256', RuntimeCanonicalJson::encode([$entry])),
            'action' => 'publish',
            'signing_key_id' => 'fixture-key',
            'extensions' => [$entry],
        ];
        $checksum = hash('sha256', RuntimeCanonicalJson::encode($base));
        $loader = new ExtensionRuntimeLoader(
            $encoder,
            new VerifiedRuntimePublication($base + [
                'publication_sha256' => $checksum,
                'trust_hmac' => $keys->sign('1:' . $checksum),
            ]),
            dirname(__DIR__, 2) . '/vendor/kumwe/extension-sdk/resources',
            $keys,
            $trust,
            $execution ?? self::scriptedGate(),
        );
        $before = spl_autoload_functions();
        try {
            $active = $loader->load([], $registries);
        } finally {
            foreach (spl_autoload_functions() as $callback) {
                if (!in_array($callback, $before, true)) {
                    spl_autoload_unregister($callback);
                }
            }
        }

        return [$registries, $active];
    }
}
