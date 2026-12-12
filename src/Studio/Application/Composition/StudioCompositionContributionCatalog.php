<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Composition;

use Kumwe\Extension\Spi\Contribution\CanonicalCompositionDocument;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionKind;
use Kumwe\Extension\Spi\Contribution\CompositionHostBinding;
use Kumwe\Contribution\ContributionOwner;
use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\Extension\Contribution\StudioPreviewRendererContribution;
use Kumwe\App\Studio\Application\Rendering\StudioBlockRendererRuntime;
use Kumwe\Producer\Render\BlockCoordinate;
use stdClass;

/**
 * Active canonical contribution projection for Studio boot.
 *
 * Renderer support determines the immutable dependency lock and trusted runtime renderer map.
 * Actor capabilities filter only the authoring documents presented to the current user.
 *
 * @since  2.0.0
 */
final readonly class StudioCompositionContributionCatalog
{
    /**
     * Bind the catalogue to the owned live registries shared by core and extensions.
     *
     * @param  ExtensionContributionRegistrySet  $registries  Owned live contribution lifecycle.
     * @param  StudioBlockRendererRuntime        $runtime     Fresh canonical Producer registry authority.
     *
     * @since  2.0.0
     */
    public function __construct(
        private ExtensionContributionRegistrySet $registries,
        private StudioBlockRendererRuntime $runtime,
    ) {
    }

    /**
     * Return all six active kinds. Offer a pattern only when the author can use each block it
     * expands into at the declared coordinate. Actor capabilities affect only presented authoring
     * documents and never narrow the deployment-derived lock or renderer metadata.
     *
     * @param   array<string, true>  $capabilities  Current actor's capability lookup.
     * @param   list<string>         $renderers     Exact renderer capabilities implemented by this host.
     * @param   ?list<stdClass>      $lockedBlocks  Existing exact lock, or null while provisioning.
     *
     * @return  StudioCompositionContributionProjection  Owner-bound deterministic catalog snapshot.
     *
     * @since   2.0.0
     */
    public function project(
        array $capabilities,
        array $renderers,
        ?array $lockedBlocks = null,
    ): StudioCompositionContributionProjection {
        $runtime = $this->runtime->registry();
        $bindings = [];
        foreach ($this->registries->compositionHostBindings()->entries() as $entry) {
            $definition = $entry['definition'];
            if ($definition instanceof CompositionHostBinding) {
                $bindings[$definition->identifier()] = [
                    'binding' => $definition,
                    'owner' => $entry['owner'],
                ];
            }
        }
        $extensionRenderers = [];
        foreach ($this->registries->studioPreviewRenderers()->entries() as $entry) {
            $definition = $entry['definition'];
            if (
                $definition instanceof StudioPreviewRendererContribution
                && $entry['owner']->identifier() === $definition->owner->identifier()
            ) {
                $extensionRenderers[$definition->blockType] = [
                    'definition' => $definition,
                    'owner' => $entry['owner'],
                ];
            }
        }
        $lockMap = self::lockMap($lockedBlocks);
        $documents = [];
        $owners = [];
        $blockLocks = [];
        $blockRenderers = [];
        $blockDefinitions = [];
        $authoringLocks = [];
        foreach ($this->registries->canonicalCompositionDocuments()->entries() as $entry) {
            $definition = $entry['definition'];
            if (!$definition instanceof CanonicalCompositionDocument) {
                continue;
            }
            $bindingEntry = $bindings[$definition->identifier()] ?? null;
            $binding = $bindingEntry['binding'] ?? null;
            $bindingOwner = $bindingEntry['owner'] ?? null;
            if (
                !$binding instanceof CompositionHostBinding
                || !$bindingOwner instanceof ContributionOwner
                || $bindingOwner->identifier() !== $entry['owner']->identifier()
            ) {
                continue;
            }
            $permitted = $binding->capability === null || isset($capabilities[$binding->capability]);
            if ($definition->kind === CanonicalCompositionKind::BlockDefinition) {
                $document = $definition->document();
                $lock = self::blockLock($document);
                if ($lock === null) {
                    continue;
                }
                // Preserve the owner-bound coordinate even when its renderer has been withdrawn.
                // This metadata never grants a lock or adds a document to the authoring palette.
                $blockDefinitions[$lock['type']] = (object) $lock;
                if ($binding->renderer === null) {
                    continue;
                }
                $coordinate = new BlockCoordinate(
                    $lock['type'],
                    $lock['version'],
                    $lock['revision'],
                );
                if (!$runtime->supports($coordinate)) {
                    continue;
                }
                $rendererCapability = $binding->renderer;
                if ($entry['owner']->identifier() === ContributionOwner::CORE) {
                    if (!in_array($binding->renderer, $renderers, true)) {
                        continue;
                    }
                } else {
                    $runtimeEntry = $extensionRenderers[$lock['type']] ?? null;
                    $runtimeDefinition = $runtimeEntry['definition'] ?? null;
                    $runtimeOwner = $runtimeEntry['owner'] ?? null;
                    if (
                        !$runtimeDefinition instanceof StudioPreviewRendererContribution
                        || !$runtimeOwner instanceof ContributionOwner
                        || $runtimeOwner->identifier() !== $entry['owner']->identifier()
                        || !$runtimeDefinition->matches($coordinate)
                        || $runtimeDefinition->renderer !== $binding->renderer
                        || $runtimeDefinition->authoringCapability !== $binding->capability
                    ) {
                        continue;
                    }
                    $rendererCapability = $runtimeDefinition->previewCapability;
                }
                if ($lockMap !== null) {
                    $locked = $lockMap[$lock['type']] ?? null;
                    if ($locked === null) {
                        continue;
                    }
                    if (
                        $locked['version'] !== $lock['version']
                        || $locked['revision'] !== $lock['revision']
                    ) {
                        throw new StudioCompositionLockMismatch($lock['type']);
                    }
                }
                $blockLocks[$lock['type']] = $blockDefinitions[$lock['type']];
                $blockRenderers[$lock['type']] = $rendererCapability;
                if ($permitted) {
                    $authoringLocks[$lock['type']] = ['version' => $lock['version'], 'revision' => $lock['revision']];
                }
            }
            if (!$permitted) {
                continue;
            }
            $documents[$definition->identifier()] = $definition->document();
            $owners[$definition->identifier()] = $entry['owner']->identifier();
        }
        // Resolve after all owners have contributed. An unavailable dependency must withdraw just
        // its pattern, even on a blank start with no stored lock, or Studio refuses the whole mount.
        foreach ($documents as $identifier => $document) {
            if (
                $document->kind === CanonicalCompositionKind::Pattern->value
                && !self::patternIsLocked($document, $authoringLocks)
            ) {
                unset($documents[$identifier], $owners[$identifier]);
            }
        }
        ksort($documents, SORT_STRING);
        ksort($owners, SORT_STRING);
        ksort($blockLocks, SORT_STRING);
        ksort($blockRenderers, SORT_STRING);
        ksort($blockDefinitions, SORT_STRING);

        return new StudioCompositionContributionProjection(
            array_values($documents),
            $owners,
            array_values($blockLocks),
            $blockRenderers,
            $blockDefinitions,
        );
    }

    /**
     * Compile exact Blueprint lock coordinates into a type-keyed lookup.
     *
     * @param   ?list<stdClass>  $locks  Blueprint lock entries, or null for a new artifact.
     *
     * @return  ?array<string, array{version: string, revision: string}>  Exact lock lookup.
     *
     * @since   2.0.0
     */
    private static function lockMap(?array $locks): ?array
    {
        if ($locks === null) {
            return null;
        }
        $result = [];
        foreach ($locks as $lock) {
            $type = $lock->type ?? null;
            $version = $lock->version ?? null;
            $revision = $lock->revision ?? null;
            if (!is_string($type) || !is_string($version) || !is_string($revision)) {
                continue;
            }
            $result[$type] = ['version' => $version, 'revision' => $revision];
        }

        return $result;
    }

    /**
     * Project an exact immutable lock coordinate from one canonical block definition.
     *
     * @param   stdClass  $document  Canonical block-definition document.
     *
     * @return  ?array{type: string, version: string, revision: string}  Exact canonical lock coordinate.
     *
     * @since   2.0.0
     */
    private static function blockLock(stdClass $document): ?array
    {
        $type = $document->type ?? null;
        $version = $document->version ?? null;
        $revision = $document->revision ?? null;
        if (!is_string($type) || !is_string($version) || !is_string($revision)) {
            return null;
        }

        return [
            'type' => $type,
            'version' => $version,
            'revision' => $revision,
        ];
    }

    /**
     * Decide whether every block required by one pattern is exactly locked.
     *
     * @param   stdClass                                                 $document  Canonical pattern document.
     * @param   array<string, array{version: string, revision: string}>  $locks     Exact lock lookup.
     *
     * @return  bool  True only when all declared dependencies are exact lock members.
     *
     * @since   2.0.0
     */
    private static function patternIsLocked(stdClass $document, array $locks): bool
    {
        $dependencies = $document->blockDependencies ?? null;
        if (!is_array($dependencies)) {
            return false;
        }
        $versions = [];
        foreach ($dependencies as $dependency) {
            $coordinate = $dependency instanceof stdClass ? self::blockLock($dependency) : null;
            if ($coordinate === null) {
                return false;
            }
            $type = $coordinate['type'];
            $lock = $locks[$type] ?? null;
            if (
                $lock === null
                || $lock['version'] !== $coordinate['version']
                || $lock['revision'] !== $coordinate['revision']
            ) {
                return false;
            }
            $versions[$type] = $coordinate['version'];
        }

        return is_array($document->roots) && self::nodesAreDeclared($document->roots, $versions);
    }

    /**
     * A pattern may only expand to blocks named in its own dependency list, including nested slots.
     *
     * @param   array<mixed>          $nodes     Schema-validated pattern roots or slot children.
     * @param   array<string,string>  $versions  Exact admitted block versions by type.
     *
     * @return  bool  Whether every inserted node has its declared block version.
     *
     * @since   2.0.0
     */
    private static function nodesAreDeclared(array $nodes, array $versions): bool
    {
        foreach ($nodes as $node) {
            if (
                !$node instanceof stdClass
                || !is_string($node->type)
                || !isset($versions[$node->type])
                || $versions[$node->type] !== $node->version
                || !$node->slots instanceof stdClass
            ) {
                return false;
            }
            foreach (get_object_vars($node->slots) as $children) {
                if (!is_array($children) || !self::nodesAreDeclared($children, $versions)) {
                    return false;
                }
            }
        }

        return true;
    }
}
