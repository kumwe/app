<?php

declare(strict_types=1);

use Kumwe\App\Extension\Application\ExtensionManager;
use Kumwe\App\Extension\Application\Trust\TrustStore;
use Kumwe\App\Identity\Application\Administration\AdministratorIdentityGateway;
use Kumwe\App\Kernel\Container;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Host\StudioArtifactRepository;
use Kumwe\App\Studio\Application\Projection\ContentProjectionBindingRepository;
use Kumwe\App\Tests\Support\BrowserStudioFixture;
use Kumwe\App\Tests\Support\ManifestSevenExtensionFixture;
use Kumwe\App\Tests\Support\ManifestSixExtensionFixture;
use Kumwe\Context\Value\AuthenticationStrength;
use Kumwe\Context\Value\SiteContext;

// This external driver runs only after the blank ZIP journey has passed. Bootstrap the installed
// application and its production dependencies. No checkout classes are added to its autoloader.
$root = getenv('KUMWE_BROWSER_APP_ROOT');
if (
    getenv('APP_ENV') !== 'testing'
    || !is_string($root) || $root === '' || !chdir($root)
    || is_dir('tests') || is_dir('node_modules')
) {
    throw new RuntimeException('A clean installed ZIP and an isolated browser test environment are required.');
}
require './vendor/autoload.php';
require __DIR__ . '/ManifestSixExtensionFixture.php';
require __DIR__ . '/ManifestSevenExtensionFixture.php';
require __DIR__ . '/BrowserStudioFixture.php';

$container = require './bootstrap/container.php';
if (!$container instanceof Container) {
    throw new RuntimeException('The installed application could not be bootstrapped.');
}
$identities = $container->get(AdministratorIdentityGateway::class);
$email = getenv('KUMWE_BROWSER_ADMIN_EMAIL');
$password = getenv('KUMWE_BROWSER_ADMIN_PASSWORD');
if (
    !$identities instanceof AdministratorIdentityGateway
    || !is_string($email) || $email === ''
    || !is_string($password) || $password === ''
) {
    throw new RuntimeException('The installed browser fixture administrator is unavailable.');
}
$principal = $identities->authenticate($email, $password, 'packaged-studio-fixture');
if ($principal === null) {
    throw new RuntimeException('The installed browser fixture administrator could not authenticate.');
}
$context = $principal->context(
    SiteContext::default(),
    AuthenticationStrength::Password,
    'packaged-studio-' . bin2hex(random_bytes(16)),
);

$action = $argv[1] ?? 'install';
if ($action === 'install') {
    echo BrowserStudioFixture::install($container, $context);
    exit;
}

if ($action === 'layout') {
    $bindings = $container->get(ContentProjectionBindingRepository::class);
    $artifacts = $container->get(StudioArtifactRepository::class);
    if (!$bindings instanceof ContentProjectionBindingRepository || !$artifacts instanceof StudioArtifactRepository) {
        throw new RuntimeException('Missing Studio persistence services.');
    }
    $entry = $argv[2] ?? '';
    $pointer = $bindings->overrides($context->site(), $entry);
    $revision = $argv[3] ?? $pointer?->itemBlueprintRevision;
    if ($revision === null) {
        throw new RuntimeException('The signed item has lost its layout.');
    }
    $stored = $artifacts->revision(
        $context->site()->identifier(),
        StudioContentCompositionService::itemBlueprintId($entry),
        StudioContentCompositionService::ITEM_BLUEPRINT_VERSION,
        $revision,
    );
    echo $stored->canonicalDocument ?? throw new RuntimeException('Missing immutable item revision.');
    exit;
}

$manager = $container->get(ExtensionManager::class);
$trust = $container->get(TrustStore::class);
if (!$manager instanceof ExtensionManager || !$trust instanceof TrustStore) {
    throw new RuntimeException('The signed extension services are unavailable.');
}

$id = 'kumwe/contract-manifest-seven';
if ($action === 'withdraw') {
    $manager->disable($id, $context);
} elseif ($action === 'recover') {
    $release = $manager->activate($id, $context);
    if (($release['installed_version'] ?? null) !== '1.0.0') {
        throw new RuntimeException('The failed upgrade displaced the last working package.');
    }
} elseif (in_array($action, ['reject', 'preflight', 'upgrade'], true)) {
    // No signing material persists between PHP processes.
    $pair = sodium_crypto_sign_keypair();
    $key = 'browser.contract-manifest-seven.' . $action;
    $trust->add(
        $context,
        $key,
        base64_encode(sodium_crypto_sign_publickey($pair)),
        'kumwe',
        'contract-manifest-seven',
        new DateTimeImmutable('+1 year'),
    );
    $archive = ManifestSevenExtensionFixture::package($id, true, $action === 'reject');
    try {
        $release = $manager->install(
            $archive,
            $context,
            $key,
            ManifestSixExtensionFixture::signature($archive, sodium_crypto_sign_secretkey($pair)),
        );
        if ($action !== 'upgrade' || ($release['installed_version'] ?? null) !== '1.1.0') {
            throw new RuntimeException('The installer accepted an unexpected extension version.');
        }
        if (($release['status'] ?? null) !== 'active') {
            $manager->activate($id, $context);
        }
    } catch (InvalidArgumentException $error) {
        $incompatible = str_contains($error->getMessage(), 'incompatible with this Kumwe or PHP version');
        if ($action === 'preflight') {
            if (!str_contains($error->getMessage(), 'Upgrade blocked: 1 published Studio layout')) {
                throw $error;
            }
            $old = array_find($manager->installed($context), static fn (array $row): bool =>
                ($row['identifier'] ?? null) === $id);
            if (($old['status'] ?? null) !== 'active' || ($old['installed_version'] ?? null) !== '1.0.0') {
                throw new RuntimeException('The preflight displaced the live Studio release.');
            }
        } elseif ($action !== 'reject' || !$incompatible) {
            throw $error;
        }
    } finally {
        unlink($archive);
    }
} else {
    throw new RuntimeException('Unknown packaged Studio action.');
}
$trust->synchronizeRuntimeMaterialization();
