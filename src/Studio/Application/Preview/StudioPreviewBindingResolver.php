<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Preview;

use Kumwe\App\Media\Application\MediaStorage;
use Kumwe\App\Studio\Application\Media\StudioMediaAssetProjector;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Render\BindingResolution;
use Kumwe\Producer\Render\RenderContext;
use Kumwe\Producer\Render\RenderPolicy;
use Kumwe\Producer\Render\ResolvedMedia;
use stdClass;

/**
 * One binding policy for both authenticated previews and the public Studio renderer.
 *
 * Entry fields and registered context values come only from {@see StudioPreviewBindingValues}; static
 * values are already part of the schema-admitted Blueprint. Only the native collection query can list content, and
 * it reads the public index, even in an authenticated preview.
 *
 * @since  2.0.0
 */
final readonly class StudioPreviewBindingResolver
{
    /**
     * Bind media references to the site's Media library and its revision authority.
     *
     * @param  ?MediaStorage              $media      Site-aware storage, absent on text-only hosts.
     * @param  StudioMediaAssetProjector  $projector  Canonical asset digest and metadata.
     * @param  ?StudioContentCollection   $content    Site-scoped, public-only collections.
     *
     * @since  2.0.0
     */
    public function __construct(
        private ?MediaStorage $media = null,
        private StudioMediaAssetProjector $projector = new StudioMediaAssetProjector(),
        private ?StudioContentCollection $content = null,
    ) {
    }

    /**
     * Both surfaces must use the same renderer profile, exact dependencies and authorized values.
     *
     * @param   SiteContext                 $site       Trusted owning site.
     * @param   StudioPreviewBindingValues  $values     Authorized entry and context values.
     * @param   array<string, string>|null  $markers    Exact marker to node inventory for a preview.
     * @param   ?stdClass                   $siteStyle  Validated Website defaults for Producer's native styles.
     *
     * @return  RenderContext  Producer settings and callbacks for this document only.
     *
     * @since   2.0.0
     */
    public function renderContext(
        SiteContext $site,
        StudioPreviewBindingValues $values,
        ?array $markers = null,
        ?stdClass $siteStyle = null,
    ): RenderContext {
        $reader = $this->content?->reader($site);

        return new RenderContext(
            resolveBinding: fn (stdClass $node, string $port) => $this->resolve($node, $port, $values, $reader),
            resolveMedia: fn (stdClass $reference) => $this->media($site, $reference, $values),
            previewMarkerMap: $markers,
            policy: RenderPolicy::RequireRegistered,
            visualStyles: true,
            siteStyle: $siteStyle,
        );
    }

    /**
     * Resolve the exact port the registered renderer requested, including native Studio blocks.
     *
     * @param   stdClass                        $node    Schema-admitted Blueprint node.
     * @param   string                          $port    Exact port requested by the Producer renderer.
     * @param   StudioPreviewBindingValues      $values  Trusted host-owned value namespaces.
     * @param   ?StudioContentCollectionReader  $reader  Public index for the render decision.
     *
     * @return  BindingResolution  Plain JSON value, hidden result, or closed unresolved result.
     *
     * @since   2.0.0
     */
    public function resolve(
        stdClass $node,
        string $port,
        StudioPreviewBindingValues $values,
        ?StudioContentCollectionReader $reader = null,
    ): BindingResolution {
        $bindings = $node->bindings ?? null;
        $binding = $bindings instanceof stdClass ? $bindings->{$port} ?? null : null;
        if (!$binding instanceof stdClass) {
            return BindingResolution::unavailable();
        }
        $transforms = $binding->transforms ?? null;
        if (!is_array($transforms) || $transforms !== []) {
            return self::failed($binding);
        }
        $source = $binding->source ?? null;
        if (!$source instanceof stdClass || !is_string($source->kind ?? null)) {
            return self::failed($binding);
        }
        if ($reader !== null && StudioContentCollection::supports($node, $port, $source)) {
            return BindingResolution::available($reader->references());
        }
        [$found, $value] = match ($source->kind) {
            'entry-field' => self::entryField($source, $values->entry()),
            'context-value' => self::contextValue($source, $values->context()),
            'static-value' => property_exists($source, 'value')
                ? [true, $source->value]
                : [false, null],
            default => [false, null],
        };
        if (!$found) {
            return self::failed($binding);
        }
        if ($value === null) {
            return self::null($binding);
        }

        return BindingResolution::available($value);
    }

    /**
     * Only the owning site's validated storage record supplies the public asset path. A stored
     * revision, when present, must match those exact bytes. Bound descriptions read from the same
     * disclosed entry snapshot as every other port.
     *
     * @param   SiteContext                 $site       Trusted owning site.
     * @param   stdClass                    $reference  Canonical Studio media reference.
     * @param   StudioPreviewBindingValues  $values     Authorized entry and context values.
     *
     * @return  ?ResolvedMedia  Verified asset URL and description, or null for an unresolved reference.
     *
     * @since   2.0.0
     */
    private function media(
        SiteContext $site,
        stdClass $reference,
        StudioPreviewBindingValues $values,
    ): ?ResolvedMedia {
        $id = $reference->assetId ?? null;
        $description = $reference->accessibility ?? null;
        if (!is_string($id) || !$description instanceof stdClass) {
            return null;
        }
        $asset = $this->media?->find($site, $id);
        if ($asset === null || $asset->id !== $id) {
            return null;
        }
        if (
            property_exists($reference, 'assetRevision')
            && $reference->assetRevision !== $this->projector->accepted($asset)->revision
        ) {
            return null;
        }

        $caption = null;
        switch ($description->mode ?? null) {
            case 'informative':
                $alt = $description->altText ?? null;
                $caption = $description->caption ?? null;
                break;
            case 'decorative':
                $alt = '';
                break;
            case 'bound':
                $entry = $values->entry();
                [, $alt] = self::entryField((object) ['fieldPath' => $description->altFieldPath ?? null], $entry);
                if (isset($description->captionFieldPath)) {
                    [, $caption] = self::entryField((object) ['fieldPath' => $description->captionFieldPath], $entry);
                }
                break;
            default:
                return null;
        }
        $url = $asset->toArray()['url'];
        if (!is_string($url) || !is_string($alt) || ($description->mode !== 'decorative' && trim($alt) === '')) {
            return null;
        }

        return new ResolvedMedia($url, $alt, is_string($caption) ? $caption : null, $asset->mimeType);
    }

    /**
     * Walk a projected entry-field path without coercing objects or arrays.
     *
     * @param   stdClass  $source  Schema-admitted entry-field source.
     * @param   stdClass  $entry   Authorized projected entry values.
     *
     * @return  array{bool, mixed}  Presence and exact JSON value.
     *
     * @since   2.0.0
     */
    private static function entryField(stdClass $source, stdClass $entry): array
    {
        $path = $source->fieldPath ?? null;
        if (!is_array($path) || $path === []) {
            return [false, null];
        }
        $value = $entry;
        foreach ($path as $member) {
            if (!is_string($member)) {
                return [false, null];
            }
            if ($value instanceof stdClass && property_exists($value, $member)) {
                $value = $value->{$member};
                continue;
            }
            if (is_array($value) && ctype_digit($member) && array_key_exists((int) $member, $value)) {
                $value = $value[(int) $member];
                continue;
            }

            return [false, null];
        }

        return [true, $value];
    }

    /**
     * Resolve one explicitly registered qualified context key.
     *
     * @param   stdClass  $source   Schema-admitted context-value source.
     * @param   stdClass  $context  Registered host context values.
     *
     * @return  array{bool, mixed}  Presence and exact JSON value.
     *
     * @since   2.0.0
     */
    private static function contextValue(stdClass $source, stdClass $context): array
    {
        $key = $source->key ?? null;
        if (!is_string($key) || !property_exists($context, $key)) {
            return [false, null];
        }

        return [true, $context->{$key}];
    }

    /**
     * Apply the binding's explicit failure policy without disclosing a refused source.
     *
     * @param   stdClass  $binding  Schema-admitted binding and its explicit error policy.
     *
     * @return  BindingResolution  Fallback, hidden, or unresolved result.
     *
     * @since   2.0.0
     */
    private static function failed(stdClass $binding): BindingResolution
    {
        return match ($binding->onError ?? null) {
            'fallback' => property_exists($binding, 'fallback')
                ? BindingResolution::available($binding->fallback)
                : BindingResolution::unavailable(),
            'hide' => BindingResolution::hidden(),
            default => BindingResolution::unavailable(),
        };
    }

    /**
     * Apply the binding's explicit null policy.
     *
     * @param   stdClass  $binding  Schema-admitted binding and its explicit null policy.
     *
     * @return  BindingResolution  Empty, fallback, hidden, or unresolved result.
     *
     * @since   2.0.0
     */
    private static function null(stdClass $binding): BindingResolution
    {
        return match ($binding->onNull ?? null) {
            'empty' => BindingResolution::available(''),
            'fallback' => property_exists($binding, 'fallback')
                ? BindingResolution::available($binding->fallback)
                : BindingResolution::unavailable(),
            'hide' => BindingResolution::hidden(),
            default => BindingResolution::unavailable(),
        };
    }
}
