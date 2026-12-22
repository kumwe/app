<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Projection;

use Kumwe\App\Studio\Application\Media\StudioMediaAssetProjector;
use Kumwe\App\Studio\Domain\Projection\StudioProjectionRejection;
use Kumwe\Content\Domain\InvalidContentData;
use Kumwe\App\Media\Application\MediaAsset;
use Kumwe\Producer\Render\RenderException;
use Kumwe\Producer\Render\RichText;
use stdClass;

/**
 * Storage for a single Studio rich-text document or media reference created from a block.
 *
 * The Content schema fixes the value's identity. A familiar field name or a user-supplied
 * control alone must never reinterpret an existing string or a group of ordinary properties.
 *
 * @since  2.0.0
 */
final class StudioBlockValue
{
    /**
     * Only these Studio member names need conversion to legal Content schema keys.
     *
     * @var    array<string, string>
     * @since  2.0.0
     */
    private const array KEYS = [
        'contractVersion' => 'contract_version',
        'assetId' => 'asset_id',
        'assetRevision' => 'asset_revision',
        'altText' => 'alt_text',
        'altFieldPath' => 'alt_field_path',
        'captionFieldPath' => 'caption_field_path',
        'focalPoint' => 'focal_point',
        'cropIntent' => 'crop_intent',
        'renditionIntent' => 'rendition_intent',
        'preferredMediaTypes' => 'preferred_media_types',
    ];

    /**
     * Return a closed Content property for an explicitly structured, single Studio control.
     *
     * @param   stdClass  $field  Newly declared Studio field.
     *
     * @return  ?array<string, mixed>  Storage schema or null for a regular field.
     *
     * @since   2.0.0
     */
    public static function property(stdClass $field): ?array
    {
        if (($field->cardinality ?? 'one') !== 'one') {
            return null;
        }

        $authoring = $field->authoring ?? null;
        $control = $authoring instanceof stdClass ? ($authoring->control ?? null) : null;

        return match ([$field->kind ?? null, $control]) {
            ['rich-text', 'studio.control/rich-text'] => self::document(),
            ['media', 'studio.control/media-reference'] => self::media(),
            default => null,
        };
    }

    /**
     * Recognize only the exact generated schemas, allowing labels and map key order to vary.
     *
     * @param   array<string, mixed>  $schema  Content property definition.
     *
     * @return  ?string  The native Studio field kind.
     *
     * @since   2.0.0
     */
    public static function kind(array $schema): ?string
    {
        if (($schema['type'] ?? null) !== 'object') {
            return null;
        }
        unset($schema['title'], $schema['description']);

        return match (true) {
            self::matches($schema, self::document()) => 'rich-text',
            self::matches($schema, self::media()) => 'media',
            default => null,
        };
    }

    /**
     * Compare schema maps independently of the order in which the database returned their keys.
     *
     * @param   mixed  $actual    Stored schema or one of its members.
     * @param   mixed  $expected  Corresponding generated member.
     *
     * @return  bool  Whether keys, types and values agree.
     *
     * @since   2.0.0
     */
    private static function matches(mixed $actual, mixed $expected): bool
    {
        if (!is_array($actual) || !is_array($expected)) {
            return $actual === $expected;
        }
        if (count($actual) !== count($expected)) {
            return false;
        }
        foreach ($expected as $key => $child) {
            if (!array_key_exists($key, $actual) || !self::matches($actual[$key], $child)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Convert a value from an authorized model and check any referenced bytes on the owning site.
     *
     * @param   string                         $kind    Native Studio field kind.
     * @param   mixed                          $value   Submitted value.
     * @param   callable(string): ?MediaAsset  $lookup  Authorized Media lookup.
     *
     * @return  mixed  Value ready to convert to Content arrays.
     *
     * @throws  InvalidContentData  When the value cannot be stored as authored.
     *
     * @since   2.0.0
     */
    public static function store(string $kind, mixed $value, callable $lookup): mixed
    {
        if ($kind === 'rich-text') {
            try {
                return RichText::parse($value);
            } catch (RenderException) {
                throw new InvalidContentData(['The rich text is not a valid Studio document.']);
            }
        }
        $id = $value instanceof stdClass ? ($value->assetId ?? null) : null;
        $asset = is_string($id) && preg_match('/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/D', $id) === 1
            ? $lookup($id) : null;
        if (
            !$asset instanceof MediaAsset || $asset->id !== $id
            || (isset($value->assetRevision)
                && $value->assetRevision !== (new StudioMediaAssetProjector())->accepted($asset)->revision)
        ) {
            throw new InvalidContentData(['Choose an available asset from Media.']);
        }

        return self::translate($value, self::KEYS);
    }

    /**
     * Recover the original Studio value after Content validation, including on public reads.
     *
     * @param   string  $kind     Native Studio field kind.
     * @param   mixed   $value    Value with maps already restored to JSON objects.
     * @param   string  $pointer  Source location of an invalid value.
     *
     * @return  mixed  Native Studio value.
     *
     * @throws  StudioProjectionRejected  When a stored document is invalid.
     *
     * @since   2.0.0
     */
    public static function present(string $kind, mixed $value, string $pointer): mixed
    {
        if ($kind === 'media') {
            return self::translate($value, array_flip(self::KEYS));
        }
        try {
            return RichText::parse($value);
        } catch (RenderException) {
            throw new StudioProjectionRejected(StudioProjectionRejection::LossyValue, $pointer);
        }
    }

    /**
     * Rename known members without changing text or paths. Reject aliases from the opposite side.
     *
     * @param   mixed                  $value  Native JSON value.
     * @param   array<string, string>  $names  Keys to rename in this direction.
     *
     * @return  mixed  Detached value.
     *
     * @since   2.0.0
     */
    private static function translate(mixed $value, array $names): mixed
    {
        if (!$value instanceof stdClass) {
            return $value;
        }
        $result = new stdClass();
        foreach (get_object_vars($value) as $key => $child) {
            if (in_array($key, $names, true)) {
                throw new InvalidContentData(['The media reference has an unexpected member.']);
            }
            $result->{$names[$key] ?? $key} = self::translate($child, $names);
        }

        return $result;
    }

    /**
     * Producer checks the recursive grammar and budgets inside each document.
     *
     * @return  array<string, mixed>  Closed rich-text property.
     *
     * @since   2.0.0
     */
    private static function document(): array
    {
        return self::object(['type'], [
            'type' => ['type' => 'string', 'const' => 'doc'],
            'content' => ['type' => 'array', 'maxItems' => 5000, 'items' => ['type' => 'object']],
        ]);
    }

    /**
     * Preserve descriptions, intent and focal points. Delivery URLs and storage paths are never stored.
     *
     * @return  array<string, mixed>  Closed media property.
     *
     * @since   2.0.0
     */
    private static function media(): array
    {
        $name = ['type' => 'string', 'maxLength' => 100, 'pattern' => '^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$'];
        $path = ['type' => 'array', 'items' => $name, 'minItems' => 1, 'maxItems' => 32];
        $unit = ['type' => 'number', 'minimum' => 0, 'maximum' => 1];
        $ratio = ['type' => 'integer', 'minimum' => 1, 'maximum' => 10000];

        return self::object(['kind', 'contract_version', 'asset_id', 'usage', 'accessibility'], [
            'kind' => ['type' => 'string', 'const' => 'media-reference'],
            'contract_version' => ['type' => 'string', 'const' => ContentStudioProjector::CONTRACT_VERSION],
            'asset_id' => ['type' => 'string', 'format' => 'uuid'],
            'asset_revision' => ['type' => 'string', 'pattern' => '^sha256-[0-9a-f]{64}$'],
            'usage' => ['type' => 'string', 'enum' => ['studio.media/content', 'studio.entry/value']],
            'accessibility' => ['oneOf' => [
                self::object(['mode'], ['mode' => ['const' => 'decorative']]),
                self::object(['mode', 'alt_text'], [
                    'mode' => ['const' => 'informative'],
                    'alt_text' => ['type' => 'string', 'minLength' => 1, 'maxLength' => 5000],
                    'caption' => ['type' => 'string', 'maxLength' => 20000],
                ]),
                self::object(['mode', 'alt_field_path'], [
                    'mode' => ['const' => 'bound'], 'alt_field_path' => $path, 'caption_field_path' => $path,
                ]),
            ]],
            'focal_point' => self::object(['x', 'y'], ['x' => $unit, 'y' => $unit]),
            'rendition_intent' => self::object(['role'], [
                'role' => $name,
                'fit' => ['enum' => ['contain', 'cover', 'fill', 'scale-down']],
                'preferred_media_types' => ['type' => 'array', 'maxItems' => 10, 'items' => [
                    'type' => 'string', 'maxLength' => 200, 'pattern' => '^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+$',
                ]],
            ]),
            'crop_intent' => ['oneOf' => [
                self::object(['mode', 'width', 'height'], [
                    'mode' => ['const' => 'aspect-ratio'], 'width' => $ratio, 'height' => $ratio,
                ]),
                self::object(['mode', 'x', 'y', 'width', 'height'], [
                    'mode' => ['const' => 'rectangle'], 'x' => $unit, 'y' => $unit, 'width' => $unit, 'height' => $unit,
                ]),
            ]],
        ]);
    }

    /**
     * Build one closed map using the supported Content schema vocabulary.
     *
     * @param   list<string>          $required    Required keys.
     * @param   array<string, mixed>  $properties  Declared keys.
     *
     * @return  array<string, mixed>  Content object schema.
     *
     * @since   2.0.0
     */
    private static function object(array $required, array $properties): array
    {
        return [
            'type' => 'object', 'additionalProperties' => false, 'required' => $required, 'properties' => $properties,
        ];
    }
}
