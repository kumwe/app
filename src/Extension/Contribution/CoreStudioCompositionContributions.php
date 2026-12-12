<?php

declare(strict_types=1);

namespace Kumwe\App\Extension\Contribution;

use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\Extension\Spi\Contribution\CompositionHostBinding;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionKind;
use Kumwe\Extension\Spi\Contribution\CanonicalCompositionDocument;
use Kumwe\Producer\Canonical\CanonicalJson;
use stdClass;

/**
 * Core's six canonical Studio contribution kinds and their host renderer bindings.
 *
 * @since  2.0.0
 */
final class CoreStudioCompositionContributions
{
    /**
     * Canonical core Content-field block types keyed by identifier and mapped to their local names.
     *
     * @var    array<string, string>
     * @since  2.0.0
     */
    private const array FIELD_BLOCKS = [
        'core/field-text' => 'field-text',
        'core/field-rich-text' => 'field-rich-text',
        'core/field-integer' => 'field-integer',
        'core/field-decimal' => 'field-decimal',
        'core/field-boolean' => 'field-boolean',
        'core/field-date' => 'field-date',
        'core/field-date-time' => 'field-date-time',
        'core/field-media' => 'field-media',
        'core/field-resource' => 'field-resource',
    ];

    /**
     * Register canonical documents and binding metadata through core's owner-bound registrar.
     *
     * @param   CoreContributionRegistrar  $registrar  Trusted core-owned registrar.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public static function register(CoreContributionRegistrar $registrar): void
    {
        $catalog = StudioCoreCatalog::bundled();
        foreach ($catalog->layoutDefinitions as $type => $definition) {
            self::document($registrar, CanonicalCompositionKind::BlockDefinition, $definition);
            $registrar->compositionHostBinding(new CompositionHostBinding(
                CanonicalCompositionKind::BlockDefinition,
                $type,
                'core.renderer/layout',
            ));
        }
        foreach (self::FIELD_BLOCKS as $type => $local) {
            self::document($registrar, CanonicalCompositionKind::BlockDefinition, self::fieldBlock($type, $local));
            $registrar->compositionHostBinding(new CompositionHostBinding(
                CanonicalCompositionKind::BlockDefinition,
                $type,
                'core.renderer/field',
            ));
        }
        $section = $catalog->layoutDefinitions['studio.core/section'];
        foreach (self::otherDocuments($section) as [$kind, $document]) {
            $canonical = self::document($registrar, $kind, $document);
            $registrar->compositionHostBinding(new CompositionHostBinding(
                $kind,
                $canonical->identity(),
            ));
        }
    }

    /**
     * Admit one canonical composition document through the owned registry path.
     *
     * @param   CoreContributionRegistrar  $registrar  Trusted core-owned registrar.
     * @param   CanonicalCompositionKind   $kind       Canonical document kind.
     * @param   stdClass                   $document   Canonical document value.
     *
     * @return  CanonicalCompositionDocument  The admitted canonical declaration.
     *
     * @since   2.0.0
     */
    private static function document(
        CoreContributionRegistrar $registrar,
        CanonicalCompositionKind $kind,
        stdClass $document,
    ): CanonicalCompositionDocument {
        $canonical = new CanonicalCompositionDocument(
            $kind,
            CanonicalJson::stringify($document),
        );
        $registrar->canonicalCompositionDocument($canonical);

        return $canonical;
    }

    /**
     * Build one core Content-field block definition.
     *
     * Text, integer and yes-or-no value ports name the inspector control Studio edits a bound entry value
     * with; revision r2 added them (App ADR 0024).
     *
     * @param   string  $type   Exact canonical block type.
     * @param   string  $local  Local field block name.
     *
     * @return  stdClass  Canonical block-definition document.
     *
     * @since   2.0.0
     */
    private static function fieldBlock(string $type, string $local): stdClass
    {
        $label = match ($local) {
            'field-boolean' => 'Yes or no',
            'field-date' => 'Date',
            'field-date-time' => 'Date and time',
            'field-decimal' => 'Decimal',
            'field-integer' => 'Integer',
            'field-media' => 'Media',
            'field-resource' => 'Resource',
            'field-rich-text' => 'Rich text',
            default => 'Text',
        };
        $port = (object) [
            'id' => 'value',
            'label' => self::message('value', 'Value'),
            'valueType' => str_replace('field-', '', $local),
            'required' => false,
            'multiple' => false,
        ];
        $control = match ($local) {
            'field-text' => 'studio.control/multi-line-text',
            'field-integer' => 'studio.control/integer',
            'field-boolean' => 'studio.control/switch',
            default => null,
        };
        if ($control !== null) {
            $port->authoring = (object) ['control' => $control];
        }

        return (object) [
            'contractVersion' => '0.1-draft',
            'kind' => 'block-definition',
            'type' => $type,
            'version' => '1.0.0',
            'revision' => 'core-block-r2',
            'owner' => (object) ['id' => 'studio.core/blocks', 'version' => '1.0.0'],
            'label' => self::message($local, $label),
            'category' => 'core.category/content-field',
            'propertySchema' => (object) [
                '$schema' => 'https://json-schema.org/draft/2020-12/schema',
                'type' => 'object',
                'additionalProperties' => false,
                'properties' => new stdClass(),
            ],
            'slots' => [],
            'ports' => [$port],
            'editingModes' => ['blueprint', 'content'],
            'themeControls' => [],
            'rendererRequirements' => [
                (object) [
                    'surface' => 'web',
                    'capability' => 'core.renderer/field',
                    'versions' => '^1.0.0',
                ],
                (object) [
                    'surface' => 'preview',
                    'capability' => 'core.renderer/field',
                    'versions' => '^1.0.0',
                ],
            ],
            'accessibility' => (object) [
                'category' => $local === 'field-media' ? 'media' : 'data-display',
                'accessibleName' => 'derived',
                'keyboard' => self::message(
                    'keyboard',
                    'Select the block, then use the inspector to choose its field binding.',
                ),
                'reducedMotion' => 'not-applicable',
                'outputChecks' => ['core.check/reflow'],
            ],
        ];
    }

    /**
     * Build the five remaining canonical contribution kinds.
     *
     * @param   stdClass  $section  Exact Studio layout definition required by the empty section pattern.
     *
     * @return  list<array{CanonicalCompositionKind, stdClass}>
     *
     * @since   2.0.0
     */
    private static function otherDocuments(stdClass $section): array
    {
        $owner = (object) ['id' => 'studio.core/blocks', 'version' => '1.0.0'];

        return [
            [CanonicalCompositionKind::Pattern, (object) [
                'contractVersion' => '0.1-draft', 'kind' => 'pattern',
                'id' => 'core/pattern-empty-section', 'version' => '1.0.0', 'revision' => 'pattern-r2',
                'owner' => $owner, 'label' => self::message('pattern', 'Empty section'),
                'blockDependencies' => [(object) [
                    'type' => $section->type, 'version' => $section->version, 'revision' => $section->revision,
                ]],
                'roots' => [(object) [
                    'id' => 'pattern-section', 'type' => 'studio.core/section', 'version' => '1.0.0',
                    'properties' => new stdClass(), 'bindings' => new stdClass(),
                    'slots' => (object) ['content' => []],
                    'authoring' => (object) ['mode' => 'structural'],
                ]],
            ]],
            [CanonicalCompositionKind::FieldAdapter, (object) [
                'contractVersion' => '0.1-draft', 'kind' => 'field-adapter',
                'id' => 'core/content-field-adapter', 'version' => '1.0.0', 'owner' => $owner,
                'label' => self::message('adapter', 'Content field'),
                'control' => 'core.control/content-field',
                'fieldKinds' => [
                    'studio.field/string',
                    'studio.field/rich-text',
                    'studio.field/integer',
                    'studio.field/decimal',
                    'studio.field/boolean',
                    'studio.field/date',
                    'studio.field/date-time',
                    'studio.field/media',
                    'studio.field/resource',
                ],
            ]],
            [CanonicalCompositionKind::Inspector, (object) [
                'contractVersion' => '0.1-draft', 'kind' => 'inspector',
                'id' => 'core/content-field-inspector', 'version' => '1.0.0', 'owner' => $owner,
                'label' => self::message('inspector', 'Content field'),
                'blockTypes' => array_keys(self::FIELD_BLOCKS), 'placement' => 'augment',
                'requiredCapability' => 'studio.permission/edit-blueprint',
            ]],
            [CanonicalCompositionKind::DesignVocabulary, (object) [
                'contractVersion' => '0.1-draft', 'kind' => 'design-vocabulary',
                'id' => 'core/content-design', 'version' => '1.0.0', 'owner' => $owner,
                'label' => self::message('design', 'Content design'),
                'designControls' => self::layoutDesignControls(), 'recipes' => self::layoutRecipes(),
            ]],
            [CanonicalCompositionKind::Migration, (object) [
                'contractVersion' => '0.1-draft', 'kind' => 'migration',
                'id' => 'core/blueprint-v1', 'version' => '1.0.0', 'owner' => $owner,
                'label' => self::message('migration', 'Blueprint version 1'),
                'artifactKinds' => ['blueprint'], 'sourceVersions' => '^1.0.0',
                'targetVersion' => '1.0.0', 'lossClassification' => 'lossless',
            ]],
        ];
    }

    /**
     * Build the five closed core layout design controls.
     *
     * @return  list<stdClass>
     *
     * @since   2.0.0
     */
    private static function layoutDesignControls(): array
    {
        return [
            self::designControl('layout-alignment', 'enum', 'Alignment', [
                ['center', 'Centre'], ['end', 'End'], ['start', 'Start'], ['stretch', 'Stretch'],
            ]),
            self::designControl('layout-collapse', 'enum', 'Responsive collapse', [
                ['preserve', 'Preserve'], ['stack', 'Stack'], ['wrap', 'Wrap'],
            ]),
            self::designControl('layout-direction', 'enum', 'Direction', [
                ['block', 'Vertical'], ['inline', 'Horizontal'],
            ]),
            self::designControl('layout-spacing', 'spacing-role', 'Spacing', [
                ['comfortable', 'Comfortable'], ['compact', 'Compact'],
                ['none', 'None'], ['spacious', 'Spacious'],
            ]),
            self::designControl('layout-visibility', 'enum', 'Visibility', [
                ['hidden', 'Hidden'], ['visible', 'Visible'],
            ]),
        ];
    }

    /**
     * Build one closed core layout design control.
     *
     * @param   string                      $id       Closed layout control ID.
     * @param   string                      $kind     Canonical theme control kind.
     * @param   string                      $label    Source label.
     * @param   list<array{string,string}>  $choices  Closed choice identifiers and labels.
     *
     * @return  stdClass  Canonical theme design control.
     *
     * @since   2.0.0
     */
    private static function designControl(string $id, string $kind, string $label, array $choices): stdClass
    {
        return (object) [
            'choices' => array_map(static fn (array $choice): stdClass => (object) [
                'id' => $choice[0],
                'label' => self::message($id . '-' . $choice[0], $choice[1]),
            ], $choices),
            'id' => $id,
            'kind' => $kind,
            'label' => self::message($id, $label),
        ];
    }

    /**
     * Build the bounded responsive layout recipe.
     *
     * @return  list<stdClass>
     *
     * @since   2.0.0
     */
    private static function layoutRecipes(): array
    {
        return [(object) [
            'blockType' => 'studio.core/grid',
            'designValues' => (object) [
                'layout-alignment' => 'stretch',
                'layout-collapse' => 'stack',
                'layout-spacing' => 'comfortable',
                'layout-visibility' => 'visible',
            ],
            'id' => 'responsive-content-grid',
            'label' => self::message('responsive-content-grid', 'Responsive content grid'),
        ]];
    }

    /**
     * Build one canonical localized label reference.
     *
     * @param   string  $key      Core-local message key suffix.
     * @param   string  $default  English source message.
     *
     * @return  stdClass  Canonical message reference.
     *
     * @since   2.0.0
     */
    private static function message(string $key, string $default): stdClass
    {
        return (object) ['key' => 'core.composition/' . $key, 'defaultMessage' => $default];
    }
}
