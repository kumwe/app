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
     * @param   string  $identifier    Unique package name in the integration vendor namespace.
     * @param   bool    $upgrade       Include the signed grid successor and its one supported migration.
     * @param   bool    $incompatible  Require an unavailable PHP version to simulate a failed upgrade.
     *
     * @return  string  Temporary ZIP archive for the production extension manager.
     *
     * @throws  RuntimeException  When the installed fixture cannot be packaged.
     *
     * @since   2.0.0
     */
    public static function package(string $identifier, bool $upgrade = false, bool $incompatible = false): string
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
                    $owner = str_replace('/', '.', $identifier);
                    $bytes = self::withSummaryAdapter($bytes, $owner);
                    if ($upgrade) {
                        $bytes = self::withGridUpgrade($bytes, $owner, $incompatible);
                    }
                } elseif ($upgrade && $file === 'src/GridPreviewRenderer.php') {
                    $bytes = str_replace('Contributed grid:', 'Updated grid:', $bytes);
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
     * Sign the new block and pattern together. The updated renderer still accepts every old property.
     *
     * @param   string  $bytes         Original fixture with the string adapter.
     * @param   string  $owner         Contribution namespace.
     * @param   bool    $incompatible  Refuse installation before switching the published generation.
     *
     * @return  string  Successor manifest bytes.
     *
     * @since   2.0.0
     */
    private static function withGridUpgrade(string $bytes, string $owner, bool $incompatible): string
    {
        $manifest = json_decode($bytes, true, 64, JSON_THROW_ON_ERROR);
        if (
            !is_array($manifest) || !is_array($manifest['requires'] ?? null)
            || !is_array($manifest['contributions'] ?? null)
            || !is_array($manifest['contributions']['composition'] ?? null)
        ) {
            throw new RuntimeException('Missing grid fixture manifest.');
        }
        $manifest['version'] = '1.1.0';
        if ($incompatible) {
            $manifest['requires']['php'] = '^9.0.0';
        }
        $composition = $manifest['contributions']['composition'];
        foreach (['authoring_targets', 'documents'] as $group) {
            if (!is_array($composition[$group] ?? null)) {
                throw new RuntimeException('Missing signed grid documents.');
            }
            foreach ($composition[$group] as $index => $entry) {
                if (!is_array($entry) || !is_string($entry['canonical'] ?? null)) {
                    throw new RuntimeException('The grid fixture has no canonical document.');
                }
                // Bump owner labels, the block and every expanded pattern reference together.
                $entry['canonical'] = strtr($entry['canonical'], [
                    '"version":"1.0.0"' => '"version":"1.1.0"',
                    '"grid-block-r1"' => '"grid-block-r2"',
                    '"two-columns-r1"' => '"two-columns-r2"',
                    '"maximum":12' => '"maximum":16',
                ]);
                $composition[$group][$index] = $entry;
            }
        }
        if (!is_array($composition['documents'] ?? null) || !is_array($composition['host_bindings'] ?? null)) {
            throw new RuntimeException('Missing grid fixture bindings.');
        }
        $id = $owner . '/upgrade-grid';
        $composition['documents'][] = [
            'kind' => 'migration',
            'canonical' => CanonicalJson::stringify((object) [
                'kind' => 'migration',
                'contractVersion' => '0.1-draft',
                'id' => $id,
                'version' => '1.1.0',
                'owner' => (object) ['id' => $owner . '/catalog', 'version' => $manifest['version']],
                'label' => (object) ['key' => $id, 'defaultMessage' => 'Upgrade the grid'],
                'artifactKinds' => ['block-definition'],
                'sourceVersions' => '1.0.0',
                'targetVersion' => '1.1.0',
                'lossClassification' => 'lossless',
                'extensions' => (object) ['kumwe.app/content-block' => (object) [
                    'targetId' => $owner . '/product-content',
                    'type' => $owner . '/grid',
                    'fromRevision' => 'grid-block-r1',
                    'toRevision' => 'grid-block-r2',
                ]],
            ]),
        ];
        $composition['host_bindings'][] = ['kind' => 'migration', 'id' => $id];
        $manifest['contributions']['composition'] = $composition;

        return json_encode($manifest, JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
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
