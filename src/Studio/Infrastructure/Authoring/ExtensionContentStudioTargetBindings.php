<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Infrastructure\Authoring;

use Kumwe\App\Extension\Contribution\ExtensionContributionRegistrySet;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringContextRefused;
use Kumwe\App\Studio\Application\Authoring\ContentStudioTargetBinding;
use Kumwe\App\Studio\Application\Authoring\ContentStudioTargetBindings;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionDocument;
use Kumwe\Extension\Spi\Contribution\CompositionHostBinding;
use Kumwe\Producer\Canonical\CanonicalJson;

/**
 * Resolve a deployment's exact site and Content type against the currently trusted SDK publication.
 *
 * Only the deployment selects a target. An absent mapping keeps App's core editor, but a withdrawn
 * or incompatible mapping must never silently regain the core editor's wider save outcomes.
 *
 * @since  2.0.0
 */
final readonly class ExtensionContentStudioTargetBindings implements ContentStudioTargetBindings
{
    /**
     * Keep the registry, never a cached declaration or trust decision.
     *
     * @param  ExtensionContributionRegistrySet          $registries         Active extension contributions.
     * @param  array<array<string, string|array{
     *           targetId: string, fieldAdapters: array<string, string>
     *         }>>  $targets  Target IDs and optional adapters by site and Content type UUID.
     * @param  int                                      $runtimeGeneration  Publication loaded by the execution gate.
     *
     * @since  2.0.0
     */
    public function __construct(
        private ExtensionContributionRegistrySet $registries,
        private array $targets,
        private int $runtimeGeneration,
    ) {
    }

    /**
     * Admit the item-only Content profile after PHP has authorized the exact site and type.
     *
     * The SDK validates the signed declaration and its ownership. Content supports one resource
     * per target and supplies its own dependencies and layout policy for the authorized type.
     *
     * @param   string  $siteId         Current authorized site.
     * @param   string  $contentTypeId  Exact Content type UUID, never a user-supplied target identifier.
     *
     * @return  ?ContentStudioTargetBinding  The current signed binding, or null only for an unmapped type.
     *
     * @throws  ContentStudioAuthoringContextRefused  When a mapped target is unavailable or unsupported.
     *
     * @since   2.0.0
     */
    public function forModel(string $siteId, string $contentTypeId): ?ContentStudioTargetBinding
    {
        $mapping = $this->targets[$siteId][strtolower($contentTypeId)] ?? null;
        if ($mapping === null) {
            return null;
        }

        $identifier = is_string($mapping) ? $mapping : $mapping['targetId'];
        $active = $this->registries->studioAuthoringTargets()->find($identifier);
        if ($active === null) {
            throw new ContentStudioAuthoringContextRefused('The Studio Content authoring context was refused.');
        }

        $target = $active->definition->document();
        $namespace = $active->owner->namespace() . '/';
        if (
            $target->id !== $identifier
            || !str_starts_with($identifier, $namespace)
            || !is_string($target->surface)
            || !str_starts_with($target->surface, $namespace)
            || !is_array($target->resourceTypes)
            || count($target->resourceTypes) !== 1
            || !is_string($target->resourceTypes[0] ?? null)
            || !str_starts_with($target->resourceTypes[0], $namespace)
            || $target->eligibility !== ['create', 'edit']
            || $target->modes !== ['model', 'blueprint', 'content']
            || $target->startKinds !== ['from-type', 'existing']
            || $target->presentationStates !== ['inline', 'minimized', 'maximized', 'fullscreen']
            || $target->saveOutcomes !== ['save-item']
            || $target->requiredCapabilities !== []
            || $target->contributionDependencies !== []
            || property_exists($target, 'coreLayout')
        ) {
            throw new ContentStudioAuthoringContextRefused('The Studio Content authoring context was refused.');
        }

        // A portable owner label cannot establish package ownership. Resolve both declarations
        // under the active target's registry owner. Never bypass an additional actor gate.
        $selection = is_string($mapping) ? [] : $mapping['fieldAdapters'];
        $adapters = [];
        foreach ($selection as $field => $id) {
            $key = 'field-adapter ' . $id;
            $adapter = $this->registries->canonicalCompositionDocuments()->definition($active->owner, $key);
            $binding = $this->registries->compositionHostBindings()->definition($active->owner, $key);
            if (
                !$adapter instanceof CanonicalCompositionDocument
                || !$binding instanceof CompositionHostBinding
                || $binding->capability !== null || $binding->renderer !== null
            ) {
                throw new ContentStudioAuthoringContextRefused('The Studio field adapter is unavailable.');
            }
            $document = $adapter->document();
            if (
                !is_string($document->control) || !str_starts_with($document->control, $namespace)
                || ($document->requiredCapability ?? null) !== ContentStudioTargetBinding::MULTILINE
                || $document->fieldKinds !== ['studio.field/string']
                || CanonicalJson::stringify($document->owner) !== CanonicalJson::stringify($target->owner)
            ) {
                throw new ContentStudioAuthoringContextRefused('The Studio field adapter is incompatible.');
            }
            $adapters[$field] = $adapter;
        }

        // Reactivation or a changed field selection must invalidate previously opened contexts.
        $generation = $this->runtimeGeneration . "\0" . $active->generation;
        if ($selection !== []) {
            $generation .= "\0" . CanonicalJson::stringify((object) $selection);
        }

        return new ContentStudioTargetBinding(
            $identifier,
            $target->surface,
            $target->resourceTypes[0],
            hash('sha256', $generation),
            $active->definition->canonical,
            $adapters,
            $active->owner->identifier(),
        );
    }
}
