<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\App\Studio\Application\Projection\ContentStudioProjector;
use Kumwe\App\Studio\Application\Projection\StudioPageValues;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioPageView;
use stdClass;

/**
 * Editable Document stationery assembled solely from Studio blocks. The tables contain text,
 * and the author supplies every amount. Applying this design never creates a business record.
 *
 * @since  2.0.0
 */
final class StudioInvoicePattern
{
    /** @var array<string, stdClass> Exact locks for the blocks used in this pattern. */
    private array $locks = [];

    /** @param array<string, stdClass> $definitions Target's admitted Studio block definitions. */
    private function __construct(private readonly array $definitions)
    {
    }

    /**
     * Both layout families use the same editable blocks with different section and column revisions.
     *
     * @param   StudioCoreCatalog  $core      The release pinned in this App.
     * @param   bool               $sitePage  Whether this entry uses the native website layout family.
     * @param   string             $label     Localized palette name.
     *
     * @return  stdClass  Studio pattern for the Document model.
     *
     * @since   2.0.0
     */
    public static function create(StudioCoreCatalog $core, bool $sitePage, string $label): stdClass
    {
        $pattern = new self(($sitePage ? [] : $core->layoutDefinitions) + $core->productionDefinitions);
        // Keep the rows as siblings so the rich-text bindings fit the deployment depth limit.
        // Studio applies the entire pattern as one command and allows each row to be moved.
        $roots = [
            $pattern->columns('letterhead', [
                $pattern->heading('invoice-heading', 'Invoice', 1),
                $pattern->heading('company', 'Company name', 2),
            ]),
            $pattern->columns('details', [
                $pattern->table('dates', ['Invoice details', 'Value'], [
                    ['Invoice number', ''], ['Issue date', ''], ['Due date', ''],
                ]),
                $pattern->table('contact', ['Company details', 'Value'], [
                    ['Business address', ''], ['Contact details', ''], ['VAT registration number', ''],
                ]),
            ]),
            $pattern->block('rule', 'divider', ['style' => 'solid']),
            $pattern->heading('bill-to', 'Bill to', 2),
            $pattern->text('customer', "Customer name\nBilling address"),
            $pattern->table('items', ['Description', 'Quantity', 'Unit price', 'Amount'], [['', '', '', '']]),
            $pattern->columns('settlement', [
                $pattern->table('instructions', ['Payment', 'Details'], [['Instructions', ''], ['Reference', '']]),
                $pattern->table('totals', ['Summary', 'Amount'], [['Subtotal', ''], ['VAT', ''], ['Total', '']]),
            ]),
            $pattern->text('terms', "Terms and conditions\nThank you for your business."),
        ];
        ksort($pattern->locks, SORT_STRING);

        return (object) [
            'contractVersion' => ContentStudioProjector::CONTRACT_VERSION,
            'kind' => 'pattern',
            'id' => 'core/pattern-invoice',
            'version' => '1.0.0',
            'revision' => $sitePage ? 'invoice-site-r1' : 'invoice-hosted-r1',
            'owner' => (object) ['id' => 'kumwe.app/content', 'version' => '2.0.0'],
            'label' => (object) ['key' => 'core.composition/invoice', 'defaultMessage' => $label],
            'blockDependencies' => array_values($pattern->locks),
            'roots' => $roots,
            'extensions' => (object) [
                'kumwe.app/content-model' => ContentStudioProjector::modelId(StudioPageView::DOCUMENT_TYPE_ID),
            ],
        ];
    }

    /** @param list<stdClass> $children Editable children in reading order. */
    private function columns(string $id, array $children): stdClass
    {
        $properties = ['columns' => count($children), 'collapse' => 'stack'];

        return $this->block($id, 'columns', $properties, slots: ['items' => $children]);
    }

    private function heading(string $id, string $text, int $level): stdClass
    {
        return $this->block($id, 'heading', ['level' => $level], ['text' => $text]);
    }

    private function text(string $id, string $text): stdClass
    {
        return $this->block($id, 'rich-text', [], ['content' => StudioPageValues::richText($text)]);
    }

    /**
     * @param  list<string>        $columns  Table headers.
     * @param  list<list<string>>  $rows     One text value per column.
     */
    private function table(string $id, array $columns, array $rows): stdClass
    {
        return $this->block($id, 'table', [], ['table' => (object) ['columns' => $columns, 'rows' => $rows]]);
    }

    /**
     * @param  array<string, int|string>      $properties  Typed Studio properties.
     * @param  array<string, string|stdClass> $values      Editable literal values.
     * @param  array<string, list<stdClass>>  $slots       Named child lists.
     */
    private function block(string $id, string $name, array $properties, array $values = [], array $slots = []): stdClass
    {
        $type = 'studio.core/' . $name;
        $definition = $this->definitions[$type];
        $this->locks[$type] = (object) [
            'type' => $type, 'version' => $definition->version, 'revision' => $definition->revision,
        ];
        $bindings = new stdClass();
        foreach ($values as $port => $value) {
            $bindings->{$port} = (object) [
                'source' => (object) ['kind' => 'static-value', 'value' => $value],
                'onError' => 'error', 'onNull' => 'empty', 'transforms' => [],
            ];
        }

        return (object) [
            'id' => $id,
            'type' => $type,
            'version' => $definition->version,
            'properties' => (object) $properties,
            'bindings' => $bindings,
            'slots' => (object) $slots,
            'authoring' => (object) ['mode' => $slots === [] ? 'content' : 'structural'],
        ];
    }
}
