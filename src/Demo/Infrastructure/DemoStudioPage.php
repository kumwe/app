<?php

declare(strict_types=1);

namespace Kumwe\App\Demo\Infrastructure;

use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringCatalog;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Projection\ContentProjectionBindingRepository;
use Kumwe\Content\Application\ContentRecord;
use Kumwe\Context\Value\ExecutionContext;
use RuntimeException;
use stdClass;

/**
 * Compose the bundled website from the actual installed entries after applying the site's theme.
 * Each page owns an editable item revision. No page identifiers or demo text are baked into the design.
 *
 * @since  2.0.0
 */
final readonly class DemoStudioPage
{
    /**
     * Bind page installation to the same composition and rendering authorities as the Content editor.
     *
     * @param  StudioContentCompositionService     $compositions  Validates and persists each item layout.
     * @param  ContentProjectionBindingRepository  $bindings      Reads existing authored layout decisions.
     * @param  ContentStudioAuthoringCatalog       $catalog       Resolves exact renderable blocks.
     *
     * @since  2.0.0
     */
    public function __construct(
        private StudioContentCompositionService $compositions,
        private ContentProjectionBindingRepository $bindings,
        private ContentStudioAuthoringCatalog $catalog,
    ) {
    }

    /**
     * Install the initial layout while preserving the author's choices on later profile reconciliation.
     *
     * @param   ExecutionContext  $context  Authorized profile installer.
     * @param   ContentRecord     $record   Exact installed entry and type coordinates.
     *
     * @return  void
     *
     * @throws  RuntimeException  When the deployed catalog cannot reproduce the layout.
     *
     * @since   2.0.0
     */
    public function install(ExecutionContext $context, ContentRecord $record): void
    {
        $id = $record->entry->id();
        if ($this->bindings->overrides($context->site(), $id) !== null) {
            return;
        }
        $type = $this->compositions->provision(
            $context,
            $record->contentTypeId,
            $record->contentTypeVersion,
            StudioContentCompositionService::RENDERERS,
        );
        if ($type->blueprint->status !== 'draft' || $type->binding->fieldIds !== null) {
            return;
        }

        $roots = self::layout($record->entry->data());
        $locks = $this->catalog->renderableBlockLocks(true);
        $used = self::types($roots);
        $selected = array_values(array_filter(
            $locks,
            static fn (stdClass $lock): bool => is_string($lock->type ?? null) && isset($used[$lock->type]),
        ));
        if (count($selected) !== count($used)) {
            throw new RuntimeException('The active Studio release cannot render every required website block.');
        }
        $layout = $this->compositions->admitItemLayout(
            $context,
            $id,
            $record->contentTypeId,
            $record->contentTypeVersion,
            $roots,
            $selected,
            $locks,
            $type->blueprint->document(),
            true,
        );
        $this->compositions->keepItemLayout(
            $context,
            $id,
            $record->entry->version(),
            $record->contentTypeVersion,
            $layout,
            null,
            'kept',
        );
    }

    /**
     * Use the native block palette for the page, landing, guide, document, reference, FAQ and article types.
     *
     * @param   array<string, mixed>  $data  Schema-validated Content values.
     *
     * @return  list<stdClass>  Studio root nodes in the published reading order.
     *
     * @since   2.0.0
     */
    public static function layout(array $data): array
    {
        $intro = [];
        if (isset($data['eyebrow'])) {
            $intro[] = self::leaf('badge', 'label', 'data_eyebrow', ['tone' => 'information']);
        }
        $intro[] = self::leaf('heading', 'text', isset($data['heading']) ? 'data_heading' : 'title', ['level' => 1]);
        if (isset($data['published_label'])) {
            $intro[] = self::leaf('label', 'text', 'data_published_label');
        }
        if (isset($data['summary'])) {
            $intro[] = self::prose('data_summary');
        }
        $actions = [];
        foreach (['primary_action', 'secondary_action'] as $key) {
            if (is_array($data[$key] ?? null)) {
                $appearance = $key === 'primary_action' ? 'primary' : 'secondary';
                $actions[] = self::action('data_' . $key, $data[$key], $appearance);
            }
        }
        if ($actions !== []) {
            $intro[] = self::group('stack', 'actions', $actions, ['direction' => 'inline', 'spacing' => 'compact']);
        }
        if (isset($data['logo'])) {
            $intro = [self::group('columns', 'hero-columns', [
                self::group('stack', 'hero-copy', $intro, ['direction' => 'block']),
                self::leaf('image', 'asset', 'data_logo', ['fit' => 'contain', 'loading' => 'eager']),
            ], ['columns' => 2, 'collapse' => 'stack'])];
        }
        $roots = [self::group('section', 'intro', $intro, ['spacing' => 'comfortable'])];
        if (isset($data['body'])) {
            $roots[] = self::group('section', 'body', [self::prose('data_body')]);
        }
        foreach (['features', 'sections', 'steps', 'entries', 'items', 'highlights', 'further_reading'] as $key) {
            $rows = $data[$key] ?? null;
            if (!is_array($rows) || $rows === []) {
                continue;
            }
            $children = [];
            foreach (array_values($rows) as $index => $row) {
                $path = 'data_' . $key . '.item-' . ($index + 1);
                if ($key === 'highlights') {
                    $children[] = self::prose($path);
                    continue;
                }
                if (!is_array($row)) {
                    throw new RuntimeException('A website row needs an object.');
                }
                if ($key === 'items') {
                    $item = self::group('accordion-item', $path, [self::prose($path . '.body')]);
                    $item->bindings = (object) ['title' => self::binding($path . '.question')];
                    $children[] = $item;
                } elseif ($key === 'further_reading') {
                    $children[] = self::action($path, $row, 'link');
                } else {
                    $children[] = self::textGroup($path, $row);
                }
            }
            $roots[] = match ($key) {
                'features' => self::group('section', $key, [
                    self::group('grid', 'feature-grid', $children, ['columns' => 3, 'collapse' => 'stack']),
                ]),
                'items' => self::group('section', $key, [self::group('accordion', 'questions', $children)]),
                default => self::group('section', $key, $children, ['spacing' => 'comfortable']),
            };
        }
        foreach (['capabilities', 'platform', 'outcome', 'closing'] as $key) {
            if (is_array($data[$key] ?? null)) {
                $roots[] = self::group('section', $key, [self::textGroup('data_' . $key, $data[$key])]);
            }
        }

        return $roots;
    }

    /**
     * Build a row from the entry's label, heading, prose and optional example or action.
     *
     * @param   string                   $path  Projected source path.
     * @param   array<array-key, mixed>  $row   Schema-validated row values.
     *
     * @return  stdClass  Vertical stack retaining an optional named section target.
     *
     * @since   2.0.0
     */
    private static function textGroup(string $path, array $row): stdClass
    {
        $children = [];
        if (isset($row['kind'])) {
            $children[] = self::leaf('badge', 'label', $path . '.kind');
        }
        $heading = $path . (isset($row['term']) ? '.term' : '.heading');
        $children[] = self::leaf('heading', 'text', $heading, ['level' => 2]);
        $children[] = self::prose($path . '.body');
        if (isset($row['example'])) {
            $children[] = self::leaf('code', 'source', $path . '.example');
        }
        if (is_array($row['action'] ?? null)) {
            $children[] = self::action($path . '.action', $row['action'], 'primary');
        }
        $group = self::group('stack', $path, $children, ['direction' => 'block', 'spacing' => 'compact']);
        if (is_string($row['anchor'] ?? null)) {
            $group->extensions = (object) ['kumwe.app/anchor' => $row['anchor']];
        }

        return $group;
    }

    /**
     * Bind the action's label and seed the link target in Studio's native href property.
     *
     * @param   string                   $path        Projected action object path.
     * @param   array<array-key, mixed>  $action      Validated destination and label.
     * @param   string                   $appearance  Studio action style.
     *
     * @return  stdClass  Editable call to action.
     *
     * @since   2.0.0
     */
    private static function action(string $path, array $action, string $appearance): stdClass
    {
        return self::leaf('call-to-action', 'label', $path . '.label', [
            'href' => $action['url'] ?? '', 'appearance' => $appearance,
        ]);
    }

    /**
     * Connect a Studio rich-text block to projected Markdown.
     *
     * @param   string  $path  Projected source path.
     *
     * @return  stdClass  Editable rich-text block.
     *
     * @since   2.0.0
     */
    private static function prose(string $path): stdClass
    {
        return self::leaf('rich-text', 'content', $path);
    }

    /**
     * Create a block bound to one Content field.
     *
     * @param   string                $type        Local Studio block name.
     * @param   string                $port        Native value port.
     * @param   string                $path        Projected source path.
     * @param   array<string, mixed>  $properties  Initial design properties.
     *
     * @return  stdClass  Bound block with no children.
     *
     * @since   2.0.0
     */
    private static function leaf(string $type, string $port, string $path, array $properties = []): stdClass
    {
        $node = self::node($type, $path, $properties);
        $node->bindings = (object) [$port => self::binding($path)];

        return $node;
    }

    /**
     * Describe an optional field relative to the entry disclosed to this page.
     *
     * @param   string  $path  Dot-separated local field identifiers.
     *
     * @return  stdClass  Entry-field binding without transforms.
     *
     * @since   2.0.0
     */
    private static function binding(string $path): stdClass
    {
        return (object) [
            'source' => (object) ['kind' => 'entry-field', 'fieldPath' => explode('.', $path)],
            'transforms' => [], 'onNull' => 'hide', 'onError' => 'hide',
        ];
    }

    /**
     * Place children in the native container slot and collapse columns on compact screens.
     *
     * @param   string                $type        Local container name.
     * @param   string                $id          Group identifier within the layout.
     * @param   list<stdClass>        $children    Ordered child blocks.
     * @param   array<string, mixed>  $properties  Initial design properties.
     *
     * @return  stdClass  Editable container block.
     *
     * @since   2.0.0
     */
    private static function group(string $type, string $id, array $children, array $properties = []): stdClass
    {
        $node = self::node($type, $id, $properties);
        $slot = in_array($type, ['section', 'accordion-item'], true) ? 'content' : 'items';
        $node->slots = (object) [$slot => $children];
        if (isset($properties['columns'])) {
            $node->responsive = (object) [
                'columns' => (object) ['compact' => 1, 'medium' => 2, 'expanded' => $properties['columns']],
            ];
        }

        return $node;
    }

    /**
     * Give the node an identity derived from its source path and role.
     *
     * @param   string                $type        Local Studio block name.
     * @param   string                $id          Source path or logical section name.
     * @param   array<string, mixed>  $properties  Native block properties.
     *
     * @return  stdClass  Unbound structural node.
     *
     * @since   2.0.0
     */
    private static function node(string $type, string $id, array $properties): stdClass
    {
        return (object) [
            'id' => 'page/' . $type . '/' . $id,
            'type' => 'studio.core/' . $type,
            'version' => '1.0.0',
            'properties' => (object) $properties,
            'bindings' => new stdClass(),
            'slots' => new stdClass(),
            'authoring' => (object) ['mode' => 'structural'],
        ];
    }

    /**
     * Collect the used block types so each page locks only its own dependencies.
     *
     * @param   list<mixed>  $nodes  Nodes from the current slot or the root list.
     *
     * @return  array<string, true>  Index of fully qualified block types.
     *
     * @since   2.0.0
     */
    private static function types(array $nodes): array
    {
        $types = [];
        foreach ($nodes as $node) {
            if (!$node instanceof stdClass || !is_string($node->type) || !$node->slots instanceof stdClass) {
                throw new RuntimeException('A website layout requires typed Studio nodes.');
            }
            $types[$node->type] = true;
            foreach (get_object_vars($node->slots) as $children) {
                if (!is_array($children) || !array_is_list($children)) {
                    throw new RuntimeException('A website block slot requires ordered child nodes.');
                }
                $types += self::types($children);
            }
        }

        return $types;
    }
}
