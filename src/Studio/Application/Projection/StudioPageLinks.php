<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Projection;

use Generator;
use InvalidArgumentException;
use stdClass;

/**
 * Keep Studio's literal button destinations and section anchors tied to the page's Content fields.
 *
 * The production button exposes a binding for its label only. Resolve URLs from authorized fields
 * on every read. On save, a new target entered in the Inspector is also a Content edit. Never infer
 * a field from a new or duplicated block, or allow a block to add back an omitted field.
 *
 * @since  2.0.0
 */
final class StudioPageLinks
{
    /**
     * Apply the disclosed entry values to a detached document before editing or rendering it.
     *
     * @param   stdClass  $document  Detached Blueprint.
     * @param   stdClass  $values    Projected Studio values.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public static function present(stdClass $document, stdClass $values): void
    {
        foreach (self::nodes($document->roots ?? null) as $id => $node) {
            $properties = $node->properties ?? null;
            if (
                ($node->type ?? null) === 'studio.core/call-to-action'
                && $properties instanceof stdClass
                && 1 === preg_match('~^page/call-to-action/(data_[a-z0-9_.-]+)\.label$~D', $id, $match)
            ) {
                $action = self::field($values, $match[1]);
                $properties->href = $action !== null && is_string($action->url ?? null) ? $action->url : '';
            }
            $extensions = $node->extensions ?? null;
            if (
                $extensions instanceof stdClass
                && isset($extensions->{'kumwe.app/anchor'})
                && 1 === preg_match('~^page/stack/(data_[a-z0-9_.-]+)$~D', $id, $match)
            ) {
                $source = self::field($values, $match[1]);
                $extensions->{'kumwe.app/anchor'} = $source !== null && is_string($source->anchor ?? null)
                    ? $source->anchor
                    : '';
            }
        }
    }

    /**
     * Reconcile edits only after the host has admitted the item layout against the current revision.
     *
     * @param   stdClass  $current  Original page with Content destinations already resolved.
     * @param   stdClass  $layout   Submitted item layout.
     * @param   stdClass  $entry    Submitted entry.
     *
     * @return  void
     *
     * @throws  InvalidArgumentException  When a single destination has conflicting edits.
     *
     * @since   2.0.0
     */
    public static function reconcile(stdClass $current, stdClass $layout, stdClass $entry): void
    {
        $values = $entry->values ?? null;
        if (!$values instanceof stdClass) {
            throw new InvalidArgumentException('Missing page values.');
        }
        $before = iterator_to_array(self::nodes($current->roots ?? null));
        foreach (self::nodes($layout->roots ?? null) as $id => $node) {
            if (
                !isset($before[$id])
                || ($node->type ?? null) !== 'studio.core/call-to-action'
                || ($before[$id]->type ?? null) !== $node->type
                || 1 !== preg_match('~^page/call-to-action/(data_[a-z0-9_.-]+)\.label$~D', $id, $match)
            ) {
                continue;
            }
            $stored = $before[$id]->properties ?? null;
            $changed = $node->properties ?? null;
            $old = $stored instanceof stdClass ? $stored->href ?? null : null;
            $new = $changed instanceof stdClass ? $changed->href ?? null : null;
            if (!is_string($old) || !is_string($new) || $new === $old) {
                continue;
            }
            $action = self::field($values, $match[1]);
            if ($action === null || !in_array($action->url ?? null, [$old, $new], true)) {
                throw new InvalidArgumentException('The button destination conflicts with the Content URL.');
            }
            $action->url = $new;
        }
    }

    /**
     * Resolve one object using the same named row paths as the page projection.
     *
     * @param   stdClass  $values  Disclosed fields.
     * @param   string    $path    Dotted field path.
     *
     * @return  ?stdClass  Field group, when disclosed.
     *
     * @since   2.0.0
     */
    private static function field(stdClass $values, string $path): ?stdClass
    {
        foreach (explode('.', $path) as $key) {
            $next = $values->{$key} ?? null;
            if (!$next instanceof stdClass) {
                return null;
            }
            $values = $next;
        }

        return $values;
    }

    /**
     * Walk only canonical block slots. Movement within the tree keeps the same identity.
     *
     * @param   mixed  $nodes  Roots or children of a slot.
     *
     * @return  Generator<string, stdClass>  Nodes by identity.
     *
     * @since   2.0.0
     */
    private static function nodes(mixed $nodes): Generator
    {
        if (!is_array($nodes)) {
            return;
        }
        foreach ($nodes as $node) {
            if (!$node instanceof stdClass || !is_string($node->id ?? null)) {
                continue;
            }
            yield $node->id => $node;
            $slots = $node->slots ?? null;
            if ($slots instanceof stdClass) {
                foreach (get_object_vars($slots) as $children) {
                    yield from self::nodes($children);
                }
            }
        }
    }
}
