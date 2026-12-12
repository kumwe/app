<?php

declare(strict_types=1);

use Kumwe\App\Identity\Application\Administration\AdministratorIdentityGateway;
use Kumwe\App\Kernel\Container;
use Kumwe\App\Tests\Support\BrowserStudioFixture;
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

// Only the second browser server receives these database-specific bindings.
echo BrowserStudioFixture::install($container, $context);
