<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Release;

use JsonException;
use Kumwe\App\Studio\Application\Rendering\StudioContentFieldBlockRenderer;
use Kumwe\App\Studio\Application\Rendering\StudioLayoutBlockRenderer;
use Kumwe\Producer\Canonical\CanonicalJson;
use Kumwe\Producer\Render\BlockCoordinate;
use Kumwe\Producer\Schema\StudioContractResources;
use RuntimeException;
use stdClass;

/**
 * The exact first-party block and pattern coordinates the pinned Studio browser module compiles in.
 *
 * Studio's hosted runtime admits a built-in block only when the resolved session locks its exact
 * version and revision, and Producer's published rendering executes only exactly registered
 * coordinates. Neither authority publishes those revisions to PHP, so the App materializes them
 * from the installed exact `@kumwe/studio-core` package into
 * `resources/studio-contract/core-catalog.json` and proves the record against that package in its
 * release gate. This class reads that record fail-closed: a malformed, unpinned or drifted record
 * is refused at boot rather than locking an unknown catalog into an authoring session.
 *
 * @since  2.0.0
 */
final readonly class StudioCoreCatalog
{
    /**
     * Document kind the materialized record declares.
     *
     * @var    string
     * @since  2.0.0
     */
    public const string KIND = 'studio-core-catalog';

    /**
     * Hold the validated coordinates.
     *
     * @param  string                   $release            Exact coordinated Studio release.
     * @param  stdClass                 $coreLayout         Hosted target options supplied to Studio's layout factory.
     * @param  array<string, stdClass>  $layoutDefinitions  Materialized layout definitions keyed by exact type.
     * @param  array<string, stdClass>  $productionDefinitions  Native website blocks indexed by type.
     * @param  list<stdClass>           $blocks             `{type, version, revision}` locks in type order.
     * @param  list<stdClass>           $patterns           `{id, version, revision}` references in identifier order.
     * @param  array<string, list<string>>  $patternRootTypes  Native pattern roots keyed by identifier.
     * @param  array<string, stdClass>  $hostedPatterns  Versions that lock the App layout family, keyed by ID.
     *
     * @since  2.0.0
     */
    private function __construct(
        public string $release,
        public stdClass $coreLayout,
        public array $layoutDefinitions,
        public array $productionDefinitions,
        public array $blocks,
        public array $patterns,
        public array $patternRootTypes,
        public array $hostedPatterns,
    ) {
    }

    /**
     * Decode and prove one materialized catalog record.
     *
     * @param   string  $json     Exact record bytes.
     * @param   string  $release  Exact release the record must belong to.
     *
     * @return  self  Validated catalog.
     *
     * @throws  RuntimeException  When the record is malformed, names another release, or repeats a coordinate.
     *
     * @since   2.0.0
     */
    public static function fromJson(string $json, string $release): self
    {
        try {
            $decoded = json_decode($json, false, 32, JSON_THROW_ON_ERROR);
        } catch (JsonException $error) {
            throw new RuntimeException('The Studio core catalog record is not valid JSON.', 0, $error);
        }
        if (
            !$decoded instanceof stdClass
            || ($decoded->kind ?? null) !== self::KIND
            || ($decoded->release ?? null) !== $release
            || !($decoded->coreLayout ?? null) instanceof stdClass
            || !is_array($decoded->layoutDefinitions ?? null)
            || !array_is_list($decoded->layoutDefinitions)
            || !is_array($decoded->blocks ?? null)
            || !array_is_list($decoded->blocks)
            || $decoded->blocks === []
            || !is_array($decoded->patterns ?? null)
            || !array_is_list($decoded->patterns)
            || $decoded->patterns === []
            || !($decoded->patternRootTypes ?? null) instanceof stdClass
            || !is_array($decoded->hostedPatterns ?? null)
            || !array_is_list($decoded->hostedPatterns)
        ) {
            throw new RuntimeException('The Studio core catalog record does not describe the pinned release.');
        }

        $blocks = self::coordinates($decoded->blocks, 'type');

        $definitions = [];
        $production = $decoded->productionDefinitions ?? null;
        if (!is_array($production) || count($production) !== count($blocks)) {
            throw new RuntimeException('Missing Studio website block definitions.');
        }
        $indexed = array_column($blocks, null, 'type');
        foreach ($production as $definition) {
            $type = $definition instanceof stdClass ? $definition->type ?? null : null;
            if (
                !$definition instanceof stdClass || !is_string($type)
                || !isset($indexed[$type]) || isset($definitions[$type])
                || ($definition->kind ?? null) !== 'block-definition'
                || ($definition->version ?? null) !== $indexed[$type]->version
                || !is_string($definition->revision ?? null)
                || (!in_array($type, StudioLayoutBlockRenderer::BLOCK_TYPES, true)
                    && $definition->revision !== $indexed[$type]->revision)
            ) {
                throw new RuntimeException('Inconsistent Studio website catalog.');
            }
            $definitions[$type] = $definition;
        }

        $layouts = self::layouts($decoded->coreLayout, $decoded->layoutDefinitions, $blocks, $definitions);
        $patterns = self::coordinates($decoded->patterns, 'id');
        $roots = self::patternRoots($decoded->patternRootTypes, $patterns, $definitions);

        return new self(
            $release,
            $decoded->coreLayout,
            $layouts,
            $definitions,
            $blocks,
            $patterns,
            $roots,
            self::hostedPatterns($decoded->hostedPatterns, $patterns, $roots, $layouts + $definitions),
        );
    }

    /**
     * Load core contributions against the contract release bundled with Producer, including recovery registries.
     *
     * @return  self  Validated deployment catalog.
     *
     * @since   2.0.0
     */
    public static function bundled(): self
    {
        return self::fromFile(
            dirname(__DIR__, 4) . '/resources/studio-contract/core-catalog.json',
            StudioContractResources::releaseRecord()->release(),
        );
    }

    /**
     * Read and prove the record one deployment ships.
     *
     * @param   string  $path     Absolute path of `core-catalog.json`.
     * @param   string  $release  Exact release the record must belong to.
     *
     * @return  self  Validated catalog.
     *
     * @throws  RuntimeException  When the record is unreadable or invalid.
     *
     * @since   2.0.0
     */
    public static function fromFile(string $path, string $release): self
    {
        $json = is_file($path) ? file_get_contents($path) : false;
        if (!is_string($json)) {
            throw new RuntimeException('The Studio core catalog record is unavailable.');
        }

        return self::fromJson($json, $release);
    }

    /**
     * The exact Producer coordinates of every first-party block.
     *
     * @return  list<BlockCoordinate>  Coordinates in type order.
     *
     * @since   2.0.0
     */
    public function blockCoordinates(): array
    {
        $coordinates = [];
        foreach ($this->blocks as $block) {
            $type = $block->type;
            $version = $block->version;
            $revision = $block->revision;
            if (is_string($type) && is_string($version) && is_string($revision)) {
                $coordinates[] = new BlockCoordinate($type, $version, $revision);
            }
        }

        return $coordinates;
    }

    /**
     * Whether the catalog compiles in one exact block type.
     *
     * @param   string  $type  Qualified block type.
     *
     * @return  bool  True when the type is first-party.
     *
     * @since   2.0.0
     */
    public function hasBlock(string $type): bool
    {
        foreach ($this->blocks as $block) {
            if ($block->type === $type) {
                return true;
            }
        }

        return false;
    }

    /**
     * Whether the catalog compiles in one exact pattern identifier.
     *
     * @param   string  $id  Qualified pattern identifier.
     *
     * @return  bool  True when the pattern is first-party.
     *
     * @since   2.0.0
     */
    public function hasPattern(string $id): bool
    {
        foreach ($this->patterns as $pattern) {
            if ($pattern->id === $id) {
                return true;
            }
        }

        return false;
    }

    /**
     * Check Studio's materialized family against the App renderers, session locks and target options.
     *
     * The release gate compares all bytes with the package factory's output. Never compute its revision
     * here. A mixed or stale record must also fail closed when the App loads its core contributions.
     *
     * @param   stdClass        $options      Core layout options declared to the hosted session.
     * @param   list<mixed>     $definitions  Package-generated layout definitions.
     * @param   list<stdClass>  $blocks       Validated block locks.
     * @param   array<string, stdClass>  $production  Native block definitions keyed by type.
     *
     * @return  array<string, stdClass>  Exact registered definitions keyed by layout type.
     *
     * @throws  RuntimeException  When the record cannot describe one renderable layout family.
     *
     * @since   2.0.0
     */
    private static function layouts(
        stdClass $options,
        array $definitions,
        array $blocks,
        array $production,
    ): array {
        $fields = StudioContentFieldBlockRenderer::BLOCK_TYPES;
        sort($fields, SORT_STRING);
        $types = StudioLayoutBlockRenderer::BLOCK_TYPES;
        // Studio excludes children that require a specific parent (e.g. a tab).
        // Use the production slot, not every block that the session can lock.
        $native = [];
        foreach ($types as $type) {
            $slots = $production[$type]->slots ?? null;
            $slot = is_array($slots) && count($slots) === 1 ? $slots[0] ?? null : null;
            $accepts = $slot instanceof stdClass ? $slot->accepts ?? null : null;
            $children = $accepts instanceof stdClass ? $accepts->types ?? null : null;
            if (!is_array($children) || !array_is_list($children) || $children === []) {
                throw new RuntimeException('Missing Studio production layout slot.');
            }
            if ($native !== [] && $native !== $children) {
                throw new RuntimeException('Inconsistent Studio production layout slots.');
            }
            $native = $children;
        }
        foreach ($native as $child) {
            if (!is_string($child) || !isset($production[$child])) {
                throw new RuntimeException('Unknown Studio production layout child.');
            }
        }
        $accepted = array_merge($fields, $native);
        sort($accepted, SORT_STRING);
        $requirements = [
            (object) ['surface' => 'web', 'capability' => 'core.renderer/layout', 'versions' => '^1.0.0'],
            (object) ['surface' => 'preview', 'capability' => 'core.renderer/layout', 'versions' => '^1.0.0'],
        ];
        $renderers = CanonicalJson::stringify($requirements);
        if (
            ($options->includeProductionContent ?? null) !== true
            || ($options->includeProductionPresentation ?? null) !== true
            || ($options->acceptedChildTypes ?? null) !== $fields
            || CanonicalJson::stringify($options->rendererRequirements ?? null) !== $renderers
            || count($definitions) !== count($types)
        ) {
            throw new RuntimeException('The Studio core layout does not describe the App renderers.');
        }

        $locks = [];
        foreach ($blocks as $block) {
            if (is_string($block->type)) {
                $locks[$block->type] = $block;
            }
        }
        $layouts = [];
        $family = null;
        foreach ($definitions as $definition) {
            $type = $definition instanceof stdClass ? $definition->type ?? null : null;
            if (
                !$definition instanceof stdClass || !is_string($type)
                || !in_array($type, $types, true) || isset($layouts[$type])
            ) {
                throw new RuntimeException('The Studio core layout type is missing, unknown or repeated.');
            }
            $revision = $definition->revision ?? null;
            $slots = $definition->slots ?? null;
            $slot = is_array($slots) && count($slots) === 1 ? $slots[0] ?? null : null;
            $accepts = $slot instanceof stdClass ? $slot->accepts ?? null : null;
            $local = substr($type, strlen('studio.core/'));
            if (
                ($definition->kind ?? null) !== 'block-definition'
                || !isset($locks[$type])
                || ($definition->version ?? null) !== $locks[$type]->version
                || !is_string($revision)
                || $revision !== $locks[$type]->revision
                || preg_match('/^layout-' . $local . '-h([0-9a-f]{16})$/D', $revision, $match) !== 1
                || ($family !== null && $family !== $match[1])
                || !$slot instanceof stdClass
                || ($slot->id ?? null) !== ($local === 'section' ? 'content' : 'items')
                || !$accepts instanceof stdClass || ($accepts->types ?? null) !== $accepted
                || CanonicalJson::stringify($definition->propertySchema ?? null)
                    !== CanonicalJson::stringify($production[$type]->propertySchema ?? null)
                || CanonicalJson::stringify($definition->propertyControls ?? null)
                    !== CanonicalJson::stringify($production[$type]->propertyControls ?? null)
                || CanonicalJson::stringify($definition->rendererRequirements ?? null) !== $renderers
            ) {
                throw new RuntimeException('The Studio core layout definition disagrees with its target or lock.');
            }
            $family = $match[1];
            $layouts[$type] = $definition;
        }

        return $layouts;
    }

    /**
     * Admit only root types present in this release's production block catalog.
     *
     * @param   stdClass  $roots  Pattern to native root types.
     * @param   list<stdClass>  $patterns  Native pattern coordinates.
     * @param   array<string, stdClass>  $blocks  Native definitions by type.
     *
     * @return  array<string, list<string>>  Root types by native pattern ID.
     *
     * @since   2.0.0
     */
    private static function patternRoots(stdClass $roots, array $patterns, array $blocks): array
    {
        $result = [];
        foreach ($patterns as $pattern) {
            $id = $pattern->id;
            $types = is_string($id) ? $roots->{$id} ?? null : null;
            if (!is_string($id) || !is_array($types) || !array_is_list($types) || $types === []) {
                throw new RuntimeException('Missing Studio pattern roots.');
            }
            foreach ($types as $type) {
                if (!is_string($type) || !isset($blocks[$type])) {
                    throw new RuntimeException('Unknown Studio pattern root.');
                }
                $result[$id][] = $type;
            }
        }
        if (count($result) !== count(get_object_vars($roots))) {
            throw new RuntimeException('Unexpected Studio pattern roots.');
        }

        return $result;
    }

    /**
     * Check the alternate version against its native roots and every exact hosted block lock.
     *
     * @param   list<mixed>  $documents  Package-derived pattern documents.
     * @param   list<stdClass>  $patterns  Native coordinates.
     * @param   array<string, list<string>>  $roots  Root types by pattern ID.
     * @param   array<string, stdClass>  $blocks  Hosted definitions by type.
     *
     * @return  array<string, stdClass>  Alternate pattern documents keyed by native ID.
     *
     * @since   2.0.0
     */
    private static function hostedPatterns(array $documents, array $patterns, array $roots, array $blocks): array
    {
        $section = $blocks['studio.core/section']->revision ?? null;
        if (!is_string($section)) {
            throw new RuntimeException('The Studio hosted pattern family is unavailable.');
        }
        $family = substr($section, strlen('layout-section-'));
        $native = array_column($patterns, null, 'id');
        $hosted = [];
        foreach ($documents as $document) {
            $id = $document instanceof stdClass ? $document->id ?? null : null;
            if (
                !$document instanceof stdClass || !is_string($id) || !isset($native[$id]) || isset($hosted[$id])
                || ($document->kind ?? null) !== 'pattern'
                || !($document->owner ?? null) instanceof stdClass
                || ($document->owner->id ?? null) !== 'studio.core/blocks'
                || !is_string($native[$id]->version)
                || ($document->version ?? null) !== $native[$id]->version . '-layout.' . $family
                || !is_string($native[$id]->revision)
                || ($document->revision ?? null) !== $native[$id]->revision . '-' . $family
                || !is_array($document->roots ?? null) || array_column($document->roots, 'type') !== $roots[$id]
                || !is_array($document->blockDependencies ?? null)
            ) {
                throw new RuntimeException('Inconsistent Studio hosted pattern.');
            }
            $types = [];
            foreach ($document->blockDependencies as $lock) {
                $type = $lock instanceof stdClass ? $lock->type ?? null : null;
                if (
                    !is_string($type) || !isset($blocks[$type]) || isset($types[$type])
                    || ($lock->version ?? null) !== $blocks[$type]->version
                    || ($lock->revision ?? null) !== $blocks[$type]->revision
                ) {
                    throw new RuntimeException('Inconsistent Studio hosted pattern dependency.');
                }
                $types[$type] = true;
            }
            if (
                array_diff($roots[$id], array_keys($types)) !== []
                || array_intersect(array_keys($types), StudioLayoutBlockRenderer::BLOCK_TYPES) === []
            ) {
                throw new RuntimeException('Incomplete Studio hosted pattern dependencies.');
            }
            $hosted[$id] = $document;
        }
        foreach ($roots as $id => $types) {
            if (!isset($hosted[$id]) && array_intersect($types, StudioLayoutBlockRenderer::BLOCK_TYPES) !== []) {
                throw new RuntimeException('Missing Studio hosted pattern.');
            }
        }

        return $hosted;
    }

    /**
     * Admit one ordered list of exact coordinates keyed by an identifying member.
     *
     * @param   list<mixed>  $entries  Decoded list.
     * @param   string       $key      `type` for blocks, `id` for patterns.
     *
     * @return  list<stdClass>  Coordinates carrying exactly the key, `version` and `revision`.
     *
     * @throws  RuntimeException  When an entry is malformed, unordered or repeated.
     *
     * @since   2.0.0
     */
    private static function coordinates(array $entries, string $key): array
    {
        $coordinates = [];
        $previous = null;
        foreach ($entries as $entry) {
            $members = $entry instanceof stdClass ? array_keys(get_object_vars($entry)) : [];
            sort($members, SORT_STRING);
            $expected = [$key, 'revision', 'version'];
            sort($expected, SORT_STRING);
            $identity = $entry instanceof stdClass ? ($entry->{$key} ?? null) : null;
            $version = $entry instanceof stdClass ? ($entry->version ?? null) : null;
            $revision = $entry instanceof stdClass ? ($entry->revision ?? null) : null;
            if (
                !$entry instanceof stdClass
                || $members !== $expected
                || !is_string($identity)
                || preg_match('#^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$#D', $identity) !== 1
                || !is_string($version)
                || preg_match('/^(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)\.(?:0|[1-9][0-9]*)$/D', $version) !== 1
                || !is_string($revision)
                || $revision === ''
                || ($previous !== null && strcmp($previous, $identity) >= 0)
            ) {
                throw new RuntimeException('The Studio core catalog record carries a malformed coordinate.');
            }
            $previous = $identity;
            $coordinates[] = (object) [$key => $identity, 'version' => $version, 'revision' => $revision];
        }

        return $coordinates;
    }
}
