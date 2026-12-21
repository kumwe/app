<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Composition;

use Kumwe\App\Extension\Runtime\RuntimeArtifactDigester;
use RuntimeException;

/**
 * Immutable deployment coordinate for the built-in public templates and exact Vite site entry.
 *
 * @since  2.0.0
 */
final readonly class StudioBuiltInThemeRelease
{
    /**
     * Exact renderer tree shared by RC1 and RC2, the supported v1 lock sources.
     *
     * @var    string
     * @since  2.0.0
     */
    private const string RC_RENDERER = 'd74cff74f2a403327098d3578c7e37e6e82f95de6a7e4a4d6f58af0260ee9272';

    /**
     * Built-in revisions from the three release candidates, before applying site settings.
     *
     * @var    list<string>
     * @since  2.0.0
     */
    private const array RC_REVISIONS = [
        'fa55d4af1f95e9cd063910584933402452ac96aed355bc7a6fa88845dbbb396c', // RC1, v1
        'b46f9947eebef408c23fe1e4566f565528bfb098dd1967cfd506992883f484f2', // RC2, v1
        'e7861fdaa948ae4e01a9f655bf9a4a8224a3fb8d91daf2345b648f2d77102227', // RC3, v2
    ];

    /**
     * Prior built-in theme used for Blueprints saved after the first Vite rebuild.
     *
     * @since  2.0.0
     */
    private const string VITE_842_REVISION = '8526494c5b2d9e4169f69b2feaa97c7001ef4e14a270c830871dbf5e06ef6e4b';

    /**
     * Earlier locks accepted by each exact deployment. Vite 8.4.4 changed only a generated comment
     * and the corresponding site import path since 8.4.2. Any other asset or renderer needs review.
     *
     * @var    array<string, list<string>>
     * @since  2.0.0
     */
    private const array REVIEWED_REBUILDS = [
        self::VITE_842_REVISION => self::RC_REVISIONS,
        '828b726895e88d596a258969348ea40658873954572bba91e95036e07e5789ed' => [
            ...self::RC_REVISIONS,
            self::VITE_842_REVISION,
        ],
    ];

    /**
     * Capture a digest already derived from trusted deployment bytes.
     *
     * @param  string        $revision            Digest of the built-in renderer, templates and assets.
     * @param  string        $applicationRelease  Exact binary release for live host-session invalidation.
     * @param  list<string>  $legacyRevisions     Prior revisions verified for this deployment.
     *
     * @since  2.0.0
     */
    public function __construct(
        public string $revision,
        public string $applicationRelease = '',
        public array $legacyRevisions = [],
    ) {
        if (preg_match('/^[a-f0-9]{64}$/D', $revision) !== 1) {
            throw new RuntimeException('The built-in public theme revision is invalid.');
        }
    }

    /**
     * Digest the exact built-in theme bytes this process will publish.
     *
     * The site entry follows its closed file, CSS, asset, static-import, and dynamic-import graph.
     * Administrator and portal assets do not invalidate a public-theme lock. A manifest-less deployment
     * binds the fallback stylesheet instead. The renderer digest covers code outside those trees.
     * RC1 and RC2 used the binary release as a proxy for renderer identity. Outside a reviewed
     * rebuild, reconstruct their locks only for the original renderer with identical assets and templates.
     *
     * @param   string                   $root      Absolute App repository/deployment root.
     * @param   string                   $release   Immutable configured application release.
     * @param   RuntimeArtifactDigester  $digester  Safe deterministic directory digester.
     *
     * @return  self  Exact built-in public-theme release coordinate.
     *
     * @throws  RuntimeException  When an advertised asset is absent, unsafe, or unreadable.
     * @throws  \JsonException  When the manifest or digest preimage cannot be decoded or encoded.
     *
     * @since   2.0.0
     */
    public static function fromDeployment(
        string $root,
        string $release,
        RuntimeArtifactDigester $digester,
    ): self {
        $renderer = hash('sha256', implode('', [
            $digester->digest($root . '/src/Studio/Application/Rendering'),
            $digester->digest($root . '/src/Studio/Presentation/Preview'),
            self::fileDigest($root . '/src/Studio/Application/Composition/CanonicalStudioPublishedContentRenderer.php'),
            self::fileDigest($root . '/src/Studio/Application/Projection/ContentStudioProjector.php'),
            self::fileDigest($root . '/src/Studio/Application/Preview/StudioPreviewBindingResolver.php'),
            self::fileDigest($root . '/resources/studio-contract/studio-release.json'),
        ]));
        $payload = [
            'templates' => $digester->digest($root . '/templates/site'),
            'assets' => self::assetDigests($root),
        ];
        $revision = hash('sha256', json_encode([
            'contract' => 'kumwe.app/built-in-site-theme-v2',
            'renderer' => $renderer,
            ...$payload,
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES));
        $legacy = self::REVIEWED_REBUILDS[$revision] ?? [];
        if ($legacy === [] && hash_equals(self::RC_RENDERER, $renderer)) {
            foreach (['2.0.0-rc.1', '2.0.0-rc.2'] as $previous) {
                $legacy[] = hash('sha256', json_encode([
                    'contract' => 'kumwe.app/built-in-site-theme-v1',
                    'release' => $previous,
                    ...$payload,
                ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES));
            }
        }

        return new self($revision, $release, $legacy);
    }

    /**
     * Hash the runtime files reachable from the exact site Vite entry, or its manifest-less fallback.
     *
     * @param   string  $root  Absolute App repository/deployment root.
     *
     * @return  array<string, string>  Path-sorted runtime file digests.
     *
     * @since   2.0.0
     */
    private static function assetDigests(string $root): array
    {
        $manifestPath = $root . '/public/assets/build/.vite/manifest.json';
        if (!is_file($manifestPath)) {
            return ['public/assets/site.css' => self::fileDigest($root . '/public/assets/site.css')];
        }
        $encoded = file_get_contents($manifestPath);
        $manifest = is_string($encoded) ? json_decode($encoded, true, 64, JSON_THROW_ON_ERROR) : null;
        if (!is_array($manifest) || array_is_list($manifest)) {
            throw new RuntimeException('The Vite manifest is invalid.');
        }
        $pending = ['assets/site/main.ts'];
        $visited = [];
        $files = [];
        while ($pending !== []) {
            $key = array_pop($pending);
            if (!is_string($key) || isset($visited[$key])) {
                continue;
            }
            $visited[$key] = true;
            $entry = $manifest[$key] ?? null;
            if (!is_array($entry) || array_is_list($entry)) {
                throw new RuntimeException('The Vite site entry is unavailable.');
            }
            foreach (['file'] as $member) {
                $file = $entry[$member] ?? null;
                if (!is_string($file)) {
                    throw new RuntimeException('A Vite site asset coordinate is invalid.');
                }
                $files['public/assets/build/' . $file] = self::assetDigest($root, $file);
            }
            foreach (['css', 'assets'] as $member) {
                $values = $entry[$member] ?? [];
                if (!is_array($values) || !array_is_list($values)) {
                    throw new RuntimeException('A Vite site asset list is invalid.');
                }
                foreach ($values as $file) {
                    if (!is_string($file)) {
                        throw new RuntimeException('A Vite site asset coordinate is invalid.');
                    }
                    $files['public/assets/build/' . $file] = self::assetDigest($root, $file);
                }
            }
            foreach (['imports', 'dynamicImports'] as $member) {
                $values = $entry[$member] ?? [];
                if (!is_array($values) || !array_is_list($values)) {
                    throw new RuntimeException('A Vite site import list is invalid.');
                }
                foreach ($values as $import) {
                    if (!is_string($import)) {
                        throw new RuntimeException('A Vite site import coordinate is invalid.');
                    }
                    $pending[] = $import;
                }
            }
        }
        ksort($files, SORT_STRING);

        return $files;
    }

    /**
     * Resolve and hash one closed manifest-relative build asset.
     *
     * @param   string  $root      Absolute App root.
     * @param   string  $relative  Manifest-relative build path.
     *
     * @return  string  Lowercase SHA-256 file digest.
     *
     * @since   2.0.0
     */
    private static function assetDigest(string $root, string $relative): string
    {
        if (
            preg_match('#^(?:[A-Za-z0-9._-]+/)*[A-Za-z0-9._-]+$#D', $relative) !== 1
            || str_contains($relative, '..')
        ) {
            throw new RuntimeException('A Vite site asset path is unsafe.');
        }

        return self::fileDigest($root . '/public/assets/build/' . $relative);
    }

    /**
     * Hash one required regular non-symbolic file.
     *
     * @param   string  $path  Absolute file path.
     *
     * @return  string  Lowercase SHA-256 digest.
     *
     * @since   2.0.0
     */
    private static function fileDigest(string $path): string
    {
        if (!is_file($path) || is_link($path)) {
            throw new RuntimeException('A built-in public theme asset is missing or unsafe.');
        }
        $digest = hash_file('sha256', $path);
        if (!is_string($digest)) {
            throw new RuntimeException('A built-in public theme asset could not be digested.');
        }

        return $digest;
    }
}
