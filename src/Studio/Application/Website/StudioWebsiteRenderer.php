<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Website;

use InvalidArgumentException;
use Kumwe\App\Studio\Application\Composition\StudioPublishedEnhancementRuntime;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Application\Rendering\StudioRenderResultAdmission;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Css\BaseStylesheet;
use Kumwe\Producer\Render\BlockCoordinate;
use Kumwe\Producer\Render\BlockRendererRegistry;
use Kumwe\Producer\Render\CompositionRenderer;
use Kumwe\Producer\Render\RenderException;
use stdClass;

/**
 * Render the two shared Studio regions with the pinned native website palette.
 *
 * Unlike a page these trees have an implicit catalog lock and no Content snapshot. They must never
 * run an extension or resolve a value belonging to the current page. Media still uses the owning site.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteRenderer
{
    /**
     * Bind rendering to one configured public site.
     *
     * @param  SiteContext                         $site          Owning site.
     * @param  StudioCoreCatalog                   $catalog       Exact native website release.
     * @param  StudioPreviewBindingResolver        $resolver      Same static values and media as page blocks.
     * @param  ?StudioPublishedEnhancementRuntime  $enhancements  Pinned public asset locator.
     *
     * @since  2.0.0
     */
    public function __construct(
        private SiteContext $site,
        private StudioCoreCatalog $catalog,
        private StudioPreviewBindingResolver $resolver,
        private ?StudioPublishedEnhancementRuntime $enhancements = null,
    ) {
    }

    /**
     * Preflight a validated Website profile or project it into the public template.
     *
     * @param   stdClass  $style  Detached, schema-admitted Studio Website design.
     *
     * @return  StudioWebsiteView  Escaped blocks and their stylesheet, with no inline styles or scripts.
     *
     * @throws  InvalidArgumentException  When Producer cannot render a region under the exact native lock.
     *
     * @since   2.0.0
     */
    public function render(stdClass $style): StudioWebsiteView
    {
        $css = StudioWebsiteStylesheet::compile($style);
        if (($style->headerBlocks ?? []) === [] && ($style->footerBlocks ?? []) === []) {
            return new StudioWebsiteView($style, '', '', $css, null);
        }
        $regions = ['header' => '', 'footer' => ''];
        $context = $this->resolver->renderContext(
            $this->site,
            new StudioPreviewBindingValues(new stdClass(), new stdClass()),
            siteStyle: $style,
        );
        $enhancement = null;
        $base = BaseStylesheet::css(true);
        try {
            $renderer = $this->nativeRenderer();
            $css .= $base;
            foreach (array_keys($regions) as $area) {
                $roots = $style->{$area . 'Blocks'} ?? [];
                if ($roots === []) {
                    continue;
                }
                $document = (object) [
                    'roots' => self::regionNodes($roots, $area),
                    'dependencyLock' => (object) ['blocks' => array_values($this->catalog->productionDefinitions)],
                ];
                $result = $renderer->renderDocument($document, $context);
                $result = StudioRenderResultAdmission::forPage($result);
                $regions[$area] = $result->html;
                $css .= str_starts_with($result->css, $base) ? substr($result->css, strlen($base)) : $result->css;
                $enhancement ??= $this->enhancements?->locationFor($result);
            }
        } catch (RenderException $error) {
            throw new InvalidArgumentException('A shared Studio region cannot be rendered.', 0, $error);
        }

        return new StudioWebsiteView($style, $regions['header'], $regions['footer'], $css, $enhancement);
    }

    /**
     * Isolate CSS scopes, enhancement ids and accordion groups from the page and the opposite region.
     * Studio permits identical node ids in independently authored trees. Never change the saved ids.
     *
     * @param   mixed   $nodes  Schema-checked roots or slot contents.
     * @param   string  $area   Header or footer.
     *
     * @return  list<stdClass>  Detached nodes carrying stable bounded rendering identities.
     *
     * @throws  RenderException  When a block tree has no usable identity.
     *
     * @since   2.0.0
     */
    private static function regionNodes(mixed $nodes, string $area): array
    {
        if (!is_array($nodes) || !array_is_list($nodes)) {
            throw new RenderException('Invalid shared Studio block list.');
        }
        $copies = [];
        foreach ($nodes as $node) {
            if (!$node instanceof stdClass || !is_string($node->id ?? null)) {
                throw new RenderException('Missing shared Studio block identity.');
            }
            $copy = clone $node;
            $copy->id = 'website/' . $area . '/' . hash('sha256', $node->id);
            if (($node->slots ?? null) instanceof stdClass) {
                $copy->slots = new stdClass();
                foreach (get_object_vars($node->slots) as $slot => $children) {
                    $copy->slots->{$slot} = self::regionNodes($children, $area);
                }
            }
            $copies[] = $copy;
        }

        return $copies;
    }

    /**
     * Bind only the native core implementations at the exact published release coordinates.
     *
     * @return  CompositionRenderer  Native registry for the implicit Website lock.
     *
     * @throws  RenderException  When a pinned implementation is unavailable.
     *
     * @since   2.0.0
     */
    private function nativeRenderer(): CompositionRenderer
    {
        $registry = BlockRendererRegistry::withCoreCatalog();
        foreach ($this->catalog->productionDefinitions as $type => $definition) {
            if (!is_string($definition->version) || !is_string($definition->revision)) {
                throw new RenderException('Invalid native Studio coordinate.');
            }
            $implementation = $registry->draftRendererFor($type, $definition->version);
            if ($implementation === null) {
                throw new RenderException('Missing native Studio implementation.');
            }
            $coordinate = new BlockCoordinate($type, $definition->version, $definition->revision);
            $registry->register($coordinate, $implementation);
        }

        return new CompositionRenderer($registry);
    }
}
