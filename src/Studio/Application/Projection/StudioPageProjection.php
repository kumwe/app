<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Projection;

use InvalidArgumentException;
use stdClass;

/**
 * Adapt disclosed page fields for Studio's visual controls without changing the stored Content type.
 *
 * Studio binds through single objects identified by local names. A list index is neither a local
 * name nor a stable position in a block tree. Expose the existing rows as named children so moving
 * a block keeps its source row. The original Content schema still governs the restored payload.
 *
 * @since  2.0.0
 */
final readonly class StudioPageProjection
{
    /**
     * Upper bound on the number of child fields in one Studio object.
     *
     * @var    int
     * @since  2.0.0
     */
    public const int MAX_ROWS = 1000;

    /**
     * Pattern for an asset identifier in a local Media path.
     *
     * @var    string
     * @since  2.0.0
     */
    private const string MEDIA_ID = '[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}';

    /**
     * Project a detached pair for one authorized item, retaining the model's original source metadata.
     *
     * @param   stdClass  $model  Disclosed model whose fields receive Studio controls.
     * @param   stdClass  $entry  Entry whose values are adapted to those fields.
     *
     * @return  void
     *
     * @throws  InvalidArgumentException  When the model or entry cannot be projected.
     *
     * @since   2.0.0
     */
    public static function present(stdClass $model, stdClass $entry): void
    {
        if (!($entry->values ?? null) instanceof stdClass) {
            throw new InvalidArgumentException('The Studio page has no value map.');
        }
        $fields = self::fields($model->fields ?? null, $entry->values);
        $values = self::values($entry->values);
        $model->fields = $fields;
        $entry->values = $values;
    }

    /**
     * Adapt values for public rendering and preview without mutating the entry snapshot.
     *
     * @param   stdClass  $values  Original or already projected entry values.
     *
     * @return  stdClass  Object containing the fields addressed by Studio bindings.
     *
     * @since   2.0.0
     */
    public static function values(stdClass $values): stdClass
    {
        $result = new stdClass();
        foreach (get_object_vars($values) as $key => $value) {
            $result->{$key} = self::projectValue($key, $value);
        }

        return $result;
    }

    /**
     * Convert submitted data back to the host's representation before Content schema validation.
     * Never pull omitted values into the submitted map. Resolve new asset paths from trusted storage.
     *
     * @param   array<string, mixed>              $data      Submitted values mapped to Content keys.
     * @param   array<string, mixed>              $original  Exact version of the original Content data.
     * @param   (callable(string): ?string)|null  $mediaUrl  Lookup scoped to the current site.
     *
     * @return  array<string, mixed>  Content data with list order, source text and media paths restored.
     *
     * @throws  InvalidArgumentException  When submitted content has no valid mapping back to Content.
     *
     * @since   2.0.0
     */
    public static function restore(array $data, array $original, ?callable $mediaUrl = null): array
    {
        foreach ($data as $key => $value) {
            $previous = $original[$key] ?? null;
            if ($key === 'logo' && $value !== $previous) {
                if (!is_array($value)) {
                    throw new InvalidArgumentException('A page image must be selected through Media.');
                }
                $data[$key] = self::mediaPath($value, $previous, $mediaUrl);
            } else {
                $data[$key] = self::restoreValue($key, $value, $previous);
            }
        }

        return $data;
    }

    /**
     * Copy the authorized field descriptions and derive controls from the matching values.
     *
     * @param   mixed     $definitions  Field descriptions on the current model or child object.
     * @param   stdClass  $values       Values at the same depth as the field descriptions.
     *
     * @return  list<stdClass>  Projected fields in model order.
     *
     * @since   2.0.0
     */
    private static function fields(mixed $definitions, stdClass $values): array
    {
        if (!is_array($definitions)) {
            throw new InvalidArgumentException('A Studio page needs field definitions.');
        }
        $fields = [];
        foreach ($definitions as $definition) {
            if (!$definition instanceof stdClass || !is_string($definition->id ?? null)) {
                throw new InvalidArgumentException('A Studio page field has no identity.');
            }
            $field = clone $definition;
            $id = $definition->id;
            $value = $values->{$id} ?? null;
            if ($field->kind === 'collection' && is_array($value)) {
                self::projectCollection($field, $value);
            } elseif ($field->kind === 'object') {
                $nested = $value instanceof stdClass ? $value : new stdClass();
                $field->fields = self::fields($field->fields ?? null, $nested);
            } elseif ($field->kind === 'string' && self::isRichText($id)) {
                self::control($field, 'rich-text', 'studio.control/rich-text');
            } elseif ($id === 'data_logo' && is_string($value) && self::assetId($value) !== null) {
                self::control($field, 'media', 'studio.control/media-reference');
                $field->constraints = (object) ['allowedMediaKinds' => ['image']];
            }
            $fields[] = $field;
        }

        return $fields;
    }

    /**
     * Switch a cloned field to its Studio control and adapt any default value.
     *
     * @param   stdClass  $field    Definition to update.
     * @param   string    $kind     Target Studio field kind.
     * @param   string    $control  Authoring control identifier.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    private static function control(stdClass $field, string $kind, string $control): void
    {
        $field->kind = $kind;
        $authoring = $field->authoring ?? null;
        $field->authoring = $authoring instanceof stdClass ? clone $authoring : new stdClass();
        $field->authoring->control = $control;
        // The original text limits apply to Markdown and URLs, not to Studio's document objects.
        unset($field->constraints);
        if (isset($field->defaultValue) && is_string($field->id)) {
            $field->defaultValue = self::projectValue($field->id, $field->defaultValue);
        }
    }

    /**
     * Give each existing row a named child field so blocks can bind to its original position.
     *
     * @param   stdClass                 $field  Collection definition to convert to a single object.
     * @param   array<array-key, mixed>  $rows   Current list of row values.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    private static function projectCollection(stdClass $field, array $rows): void
    {
        self::checkRows($rows);
        $children = [];
        $highlights = $field->id === 'data_highlights';
        foreach ($rows as $index => $row) {
            $number = $index + 1;
            $child = (object) [
                'id' => 'item-' . $number,
                'label' => (object) [
                    'key' => 'kumwe.content/page-item-' . $number,
                    'defaultMessage' => 'Item ' . $number,
                ],
                'kind' => $highlights ? 'rich-text' : 'object',
                'required' => true,
                'localized' => $field->localized,
                'cardinality' => 'one',
                'authoring' => (object) [
                    'order' => $index,
                    'control' => $highlights ? 'studio.control/rich-text' : 'kumwe.app/schema-group',
                ],
            ];
            if ($row instanceof stdClass && !$highlights) {
                $child->fields = self::fields($field->fields ?? null, $row);
            } elseif (!$highlights || !is_string($row)) {
                throw new InvalidArgumentException('The Studio page collection has an unsupported item.');
            }
            $children[] = $child;
        }
        self::control($field, 'object', 'kumwe.app/schema-group');
        $field->fields = $children;
        $field->cardinality = 'one';
        unset($field->itemKind);
    }

    /**
     * Identify page fields stored as Markdown.
     *
     * @param   string  $id  Root field identifier or child property.
     *
     * @return  bool  Whether the field uses the rich text control.
     *
     * @since   2.0.0
     */
    private static function isRichText(string $id): bool
    {
        return in_array($id, ['data_body', 'data_summary', 'body', 'summary', 'highlights'], true);
    }

    /**
     * Project one value recursively, retaining any documents already supplied by Studio.
     *
     * @param   string  $key    Field identifier at this depth.
     * @param   mixed   $value  Value from Content or an editor preview.
     *
     * @return  mixed  Value readable by the matching Studio field.
     *
     * @since   2.0.0
     */
    private static function projectValue(string $key, mixed $value): mixed
    {
        if (is_string($value) && self::isRichText($key)) {
            return StudioPageValues::richText($value);
        }
        if ($key === 'data_logo' && is_string($value) && ($assetId = self::assetId($value)) !== null) {
            return (object) [
                'contractVersion' => ContentStudioProjector::CONTRACT_VERSION,
                'kind' => 'media-reference',
                'assetId' => $assetId,
                'usage' => 'studio.media/content',
                'accessibility' => (object) ['mode' => 'decorative'],
            ];
        }
        if ($value instanceof stdClass) {
            // A preview can already carry projected values from the editor.
            if (($value->type ?? null) === 'doc' || ($value->kind ?? null) === 'media-reference') {
                return $value;
            }

            return self::values($value);
        }
        if (!is_array($value)) {
            return $value;
        }
        self::checkRows($value);
        $result = new stdClass();
        foreach ($value as $index => $item) {
            $result->{'item-' . ($index + 1)} = self::projectValue(
                $key === 'data_highlights' ? 'highlights' : 'item',
                $item,
            );
        }

        return $result;
    }

    /**
     * Require consecutive positions within the Studio field limit.
     *
     * @param   array<array-key, mixed>  $rows  Collection to expose as named children.
     *
     * @return  void
     *
     * @throws  InvalidArgumentException  When the collection is sparse or too large.
     *
     * @phpstan-assert list<mixed> $rows
     *
     * @since   2.0.0
     */
    private static function checkRows(array $rows): void
    {
        if (!array_is_list($rows) || count($rows) > self::MAX_ROWS) {
            throw new InvalidArgumentException('The Studio page collection is outside the field limit.');
        }
    }

    /**
     * Restore original row order and serialize edited documents back to Markdown.
     *
     * @param   string  $key       Content property name.
     * @param   mixed   $value     Decoded Studio value.
     * @param   mixed   $original  Original value at the same position.
     *
     * @return  mixed  Restored value ready for validation against the Content schema.
     *
     * @since   2.0.0
     */
    private static function restoreValue(string $key, mixed $value, mixed $original): mixed
    {
        if (!is_array($value)) {
            return $value;
        }
        if (self::isRichText($key) && ($value['type'] ?? null) === 'doc') {
            $document = json_decode(json_encode($value, JSON_THROW_ON_ERROR), false, 64, JSON_THROW_ON_ERROR);
            if (!$document instanceof stdClass) {
                throw new InvalidArgumentException('The Studio page text is invalid.');
            }

            return StudioPageValues::markdown($document, is_string($original) ? $original : null);
        }
        if (is_array($original) && array_is_list($original) && $original !== []) {
            if (count($value) !== count($original) || count($original) > self::MAX_ROWS) {
                throw new InvalidArgumentException('The Studio page collection size changed.');
            }
            // JSON object members can arrive in lexical order, e.g. item-10 before item-2.
            $rows = [];
            foreach ($original as $index => $row) {
                $item = 'item-' . ($index + 1);
                if (!array_key_exists($item, $value)) {
                    throw new InvalidArgumentException('The Studio page collection has a missing item.');
                }
                $rows[] = self::restoreValue($key, $value[$item], $row);
            }

            return $rows;
        }
        foreach ($value as $member => $child) {
            $previous = is_array($original) ? ($original[$member] ?? null) : null;
            $value[$member] = self::restoreValue((string) $member, $child, $previous);
        }

        return $value;
    }

    /**
     * Extract an asset identifier only from a local Media path.
     *
     * @param   string  $url  URL stored in the Content image field.
     *
     * @return  ?string  Asset identifier for local media, otherwise null.
     *
     * @since   2.0.0
     */
    private static function assetId(string $url): ?string
    {
        $pattern = '~^/media/(' . self::MEDIA_ID . ')/[^/?#]+$~Di';

        return preg_match($pattern, $url, $matches) === 1 ? $matches[1] : null;
    }

    /**
     * Keep the stored path for the same image and resolve a replacement within the current site.
     *
     * @param   array<array-key, mixed>           $value     Submitted media reference.
     * @param   mixed                             $original  Previously stored Content value.
     * @param   (callable(string): ?string)|null  $mediaUrl  Lookup scoped to the current site.
     *
     * @return  string  Verified local Media path.
     *
     * @throws  InvalidArgumentException  When the image is malformed or inaccessible.
     *
     * @since   2.0.0
     */
    private static function mediaPath(array $value, mixed $original, ?callable $mediaUrl): string
    {
        $id = $value['assetId'] ?? null;
        if (
            ($value['kind'] ?? null) !== 'media-reference'
            || ($value['contractVersion'] ?? null) !== ContentStudioProjector::CONTRACT_VERSION
            || !is_string($id)
            || preg_match('/^' . self::MEDIA_ID . '$/Di', $id) !== 1
        ) {
            throw new InvalidArgumentException('A valid Studio image reference is required.');
        }
        if (is_string($original) && self::assetId($original) === $id) {
            return $original;
        }
        $url = $mediaUrl === null ? null : $mediaUrl($id);
        if ($url === null || self::assetId($url) !== $id) {
            throw new InvalidArgumentException('The selected page image is unavailable.');
        }

        return $url;
    }
}
