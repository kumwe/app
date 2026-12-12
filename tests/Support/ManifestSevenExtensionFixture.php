<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Support;

use Composer\InstalledVersions;
use Kumwe\App\Shared\Infrastructure\Configuration\Environment;
use Kumwe\Producer\Canonical\CanonicalJson;
use RuntimeException;
use Throwable;
use ZipArchive;

/**
 * Package the SDK target, pattern and preview provider with an App-supported string control.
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
        $root = InstalledVersions::getInstallPath('kumwe/extension-sdk') . '/resources/fixtures/generations/manifest-7';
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
                if ($bytes === false) {
                    throw new RuntimeException('Cannot read the Studio target fixture.');
                }
                $bytes = strtr($bytes, $replace);
                if ($file === 'kumwe.json') {
                    $bytes = self::withSummaryAdapter($bytes, str_replace('/', '.', $identifier));
                }
                if (!$zip->addFromString($file, $bytes)) {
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
     * Add the declarative adapter before signing. All executable control code stays in the browser bundle.
     *
     * @param   string  $bytes      Re-owned SDK manifest.
     * @param   string  $namespace  Contribution namespace of the signed owner.
     *
     * @return  string  Complete fixture manifest.
     *
     * @since   2.0.0
     */
    public static function withSummaryAdapter(string $bytes, string $namespace): string
    {
        $manifest = json_decode($bytes, true, 64, JSON_THROW_ON_ERROR);
        if (
            !is_array($manifest)
            || !is_array($manifest['contributions'] ?? null)
            || !is_array($manifest['contributions']['composition'] ?? null)
            || !is_array($manifest['contributions']['composition']['documents'] ?? null)
            || !is_array($manifest['contributions']['composition']['host_bindings'] ?? null)
        ) {
            throw new RuntimeException('The Studio target fixture manifest is invalid.');
        }
        $id = $namespace . '/summary-adapter';
        $manifest['contributions']['composition']['documents'][] = [
            'kind' => 'field-adapter',
            'canonical' => CanonicalJson::stringify((object) [
                'contractVersion' => '0.1-draft',
                'kind' => 'field-adapter',
                'id' => $id,
                'version' => '1.0.0',
                'owner' => (object) ['id' => $namespace . '/catalog', 'version' => '1.0.0'],
                'label' => (object) ['key' => $id, 'defaultMessage' => 'Multiline summary'],
                'control' => $namespace . '/summary-control',
                'fieldKinds' => ['studio.field/string'],
                'requiredCapability' => 'kumwe.app/multiline',
            ]),
        ];
        $manifest['contributions']['composition']['host_bindings'][] = ['kind' => 'field-adapter', 'id' => $id];

        return json_encode($manifest, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    }

    /**
     * Read a single deployment mapping through the real environment allow-list without leaking process state.
     *
     * @param   string                 $typeId         Exact site Content type UUID.
     * @param   string                 $targetId       Signed target identifier.
     * @param   array<string, string>  $fieldAdapters  Adapter IDs by source field.
     *
     * @return  Environment  Deployment with the selected type bound to this target.
     *
     * @since   2.0.0
     */
    public static function mappedEnvironment(
        string $typeId,
        string $targetId,
        array $fieldAdapters = [],
    ): Environment {
        $name = 'KUMWE_STUDIO_CONTENT_TARGETS';
        $previous = getenv($name);
        try {
            $mapping = [
                'site' => 'default',
                'contentTypeId' => $typeId,
                'targetId' => $targetId,
            ];
            if ($fieldAdapters !== []) {
                $mapping['fieldAdapters'] = $fieldAdapters;
            }
            putenv($name . '=' . json_encode([$mapping], JSON_THROW_ON_ERROR));

            return Environment::fromGlobals();
        } finally {
            putenv($previous === false ? $name : $name . '=' . $previous);
        }
    }
}
