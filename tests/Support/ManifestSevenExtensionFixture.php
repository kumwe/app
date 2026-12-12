<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Support;

use Kumwe\App\Shared\Infrastructure\Configuration\Environment;
use RuntimeException;
use Throwable;
use ZipArchive;

/**
 * Package the SDK target, pattern and preview provider under a unique integration-test identity.
 *
 * @since  2.0.0
 */
final class ManifestSevenExtensionFixture
{
    /**
     * Re-own the fixture before signing so repeated database journeys never reuse an installed release.
     *
     * @param   string  $identifier  Unique package name in the integration vendor namespace.
     *
     * @return  string  Temporary ZIP archive for the production extension manager.
     *
     * @throws  RuntimeException  When the installed fixture cannot be packaged.
     *
     * @since   2.0.0
     */
    public static function package(string $identifier): string
    {
        $root = dirname(__DIR__, 2) . '/vendor/kumwe/extension-sdk/resources/fixtures/generations/manifest-7';
        $namespace = 'IntegrationStudioTarget\\R' . substr(hash('sha256', $identifier), 0, 12);
        $replace = [
            'kumwe/contract-manifest-seven' => $identifier,
            'kumwe.contract-manifest-seven' => str_replace('/', '.', $identifier),
            'KumweContract\\\\ManifestSeven' => str_replace('\\', '\\\\', $namespace),
            'KumweContract\\ManifestSeven' => $namespace,
        ];
        $archive = tempnam(sys_get_temp_dir(), 'kumwe-studio-target-');
        if ($archive === false) {
            throw new RuntimeException('Cannot allocate the Studio target fixture archive.');
        }
        try {
            $zip = new ZipArchive();
            if ($zip->open($archive, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
                throw new RuntimeException('Cannot open the Studio target fixture archive.');
            }
            foreach (['kumwe.json', 'src/Provider.php', 'src/GridPreviewRenderer.php'] as $file) {
                $bytes = file_get_contents($root . '/' . $file);
                if ($bytes === false || !$zip->addFromString($file, strtr($bytes, $replace))) {
                    throw new RuntimeException('Cannot package the Studio target fixture.');
                }
            }
            if (!$zip->close()) {
                throw new RuntimeException('Cannot finish the Studio target fixture archive.');
            }
        } catch (Throwable $error) {
            unset($zip);
            if (is_file($archive)) {
                unlink($archive);
            }
            throw $error;
        }

        return $archive;
    }

    /**
     * Read a single deployment mapping through the real environment allow-list without leaking process state.
     *
     * @param   string  $typeId    Exact site Content type UUID.
     * @param   string  $targetId  Signed target identifier.
     *
     * @return  Environment  Deployment with the selected type bound to this target.
     *
     * @since   2.0.0
     */
    public static function mappedEnvironment(string $typeId, string $targetId): Environment
    {
        $name = 'KUMWE_STUDIO_CONTENT_TARGETS';
        $previous = getenv($name);
        try {
            putenv($name . '=' . json_encode([[
                'site' => 'default',
                'contentTypeId' => $typeId,
                'targetId' => $targetId,
            ]], JSON_THROW_ON_ERROR));

            return Environment::fromGlobals();
        } finally {
            putenv($previous === false ? $name : $name . '=' . $previous);
        }
    }
}
