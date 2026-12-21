<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Composition;

use Kumwe\App\Studio\Application\Preview\StudioContentCollection;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use stdClass;

/**
 * Additional restrictions for the Website panel's shared trees, which have no current page or entry.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteRegionGuard
{
    /**
     * Verify pattern provenance and URLs against the same Studio release as the page editor.
     *
     * @param  StudioCoreCatalog             $catalog  Native patterns and permitted root types.
     * @param  StudioDocumentSchemaRegistry  $schemas  Studio's closed siteUrl definition.
     *
     * @since  2.0.0
     */
    public function __construct(private StudioCoreCatalog $catalog, private StudioDocumentSchemaRegistry $schemas)
    {
    }

    /**
     * Shared regions allow static values, the public collection query and native pattern provenance.
     *
     * @param   stdClass           $node        Admitted Studio block node.
     * @param   stdClass           $definition  Exact native block definition.
     *
     * @return  void
     *
     * @throws  StudioPublishedBlueprintMismatch  For a page-dependent binding or unknown extension.
     *
     * @since   2.0.0
     */
    public function assertNode(stdClass $node, stdClass $definition): void
    {
        $this->assertDestinations($node);
        $extensions = $node->extensions ?? new stdClass();
        if (
            !$extensions instanceof stdClass
            || !($node->bindings ?? null) instanceof stdClass
            || !is_array($definition->ports ?? null)
        ) {
            throw new StudioPublishedBlueprintMismatch();
        }
        $ports = array_column($definition->ports, 'id');
        foreach (get_object_vars($node->bindings) as $port => $binding) {
            $source = $binding instanceof stdClass ? $binding->source ?? null : null;
            if (
                !in_array($port, $ports, true)
                || !$binding instanceof stdClass
                || ($binding->transforms ?? null) !== []
                || !$source instanceof stdClass
                || (
                    ($source->kind ?? null) !== 'static-value'
                    && !StudioContentCollection::supports($node, $port, $source)
                )
            ) {
                throw new StudioPublishedBlueprintMismatch();
            }
        }
        $extensions = get_object_vars($extensions);
        if ($extensions === []) {
            return;
        }
        $source = $extensions['studio.pattern/source'] ?? null;
        if (count($extensions) === 1 && $source instanceof stdClass && count(get_object_vars($source)) === 3) {
            foreach ($this->catalog->patterns as $pattern) {
                if (
                    is_string($pattern->id ?? null)
                    && $pattern->id === ($source->id ?? null)
                    && $pattern->version === ($source->version ?? null)
                    && $pattern->revision === ($source->revision ?? null)
                    && in_array($node->type, $this->catalog->patternRootTypes[$pattern->id] ?? [], true)
                ) {
                    return;
                }
            }
        }

        throw new StudioPublishedBlueprintMismatch();
    }

    /**
     * Apply the same destination rules as the menu editor to shared buttons, links and search forms.
     * Studio initializes these properties to the empty string while an item has no target.
     *
     * @param   stdClass  $node  Shared block including its responsive property overrides.
     *
     * @return  void
     *
     * @throws  StudioPublishedBlueprintMismatch  For a destination outside Studio's site URL grammar.
     *
     * @since   2.0.0
     */
    private function assertDestinations(stdClass $node): void
    {
        $properties = $node->properties ?? null;
        $responsive = $node->responsive ?? null;
        foreach (['href', 'action'] as $key) {
            $overrides = $responsive instanceof stdClass ? $responsive->{$key} ?? null : null;
            $values = $overrides instanceof stdClass ? array_values(get_object_vars($overrides)) : [];
            if ($properties instanceof stdClass && property_exists($properties, $key)) {
                $values[] = $properties->{$key};
            }
            foreach ($values as $value) {
                if ($value !== '' && !$this->schemas->validateDefinition('theme', 'siteUrl', $value)->valid()) {
                    throw new StudioPublishedBlueprintMismatch();
                }
            }
        }
    }
}
