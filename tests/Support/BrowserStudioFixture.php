<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Support;

use DateTimeImmutable;
use Kumwe\App\Content\Application\ContentModelService;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Extension\Application\ExtensionManager;
use Kumwe\App\Extension\Application\Trust\TrustStore;
use Kumwe\App\Kernel\Container;
use Kumwe\Context\Value\ExecutionContext;
use RuntimeException;

/**
 * Seed the same signed Studio contributions in a source checkout or an installed distribution.
 *
 * @since  2.0.0
 */
final class BrowserStudioFixture
{
    /**
     * Install each package under a fresh key limited to that package, then bind the new Content type.
     *
     * @param   Container         $container  Application under test.
     * @param   ExecutionContext  $context    Its authenticated browser administrator.
     *
     * @return  string  KUMWE_STUDIO_CONTENT_TARGETS JSON for this database only.
     *
     * @since   2.0.0
     */
    public static function install(Container $container, ExecutionContext $context): string
    {
        $manager = $container->get(ExtensionManager::class);
        $trust = $container->get(TrustStore::class);
        if (!$manager instanceof ExtensionManager || !$trust instanceof TrustStore) {
            throw new RuntimeException('The browser Studio extension services are unavailable.');
        }

        foreach (['contract-manifest-six', 'contract-manifest-seven'] as $packageName) {
            $identifier = 'kumwe/' . $packageName;
            $fixtureArchive = $packageName === 'contract-manifest-six'
                ? ManifestSixExtensionFixture::package($identifier, '1.0.0')
                : ManifestSevenExtensionFixture::package($identifier);
            try {
                $fixtureKey = sodium_crypto_sign_keypair();
                $fixtureKeyId = 'browser.' . $packageName . '.v1';
                $trust->add(
                    $context,
                    $fixtureKeyId,
                    base64_encode(sodium_crypto_sign_publickey($fixtureKey)),
                    'kumwe',
                    $packageName,
                    new DateTimeImmutable('+1 year'),
                );
                $manager->install(
                    $fixtureArchive,
                    $context,
                    $fixtureKeyId,
                    ManifestSixExtensionFixture::signature($fixtureArchive, sodium_crypto_sign_secretkey($fixtureKey)),
                );
                $manager->activate($identifier, $context);
                $trust->synchronizeRuntimeMaterialization();
            } finally {
                unlink($fixtureArchive);
            }
        }

        $models = $container->get(ContentModelService::class);
        if (!$models instanceof ContentModelService) {
            throw new RuntimeException('The browser content model service is unavailable.');
        }
        $product = $models->createContentType(
            $context,
            'studio-product',
            'Studio product',
            ContentService::CORE_WORKFLOW_ID,
            [
                'type' => 'object',
                'additionalProperties' => false,
                'properties' => ['summary' => ['type' => 'string']],
            ],
        );

        return json_encode([[
            'site' => $context->site()->identifier(),
            'contentTypeId' => $product->id,
            'targetId' => 'kumwe.contract-manifest-seven/product-content',
            'fieldAdapters' => ['summary' => 'kumwe.contract-manifest-seven/summary-adapter'],
        ]], JSON_THROW_ON_ERROR);
    }
}
