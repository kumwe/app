<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Rendering;

use Dom\HTMLDocument;
use Dom\Text;
use Dom\XPath;
use Kumwe\Producer\Render\BlockRenderer;
use Kumwe\Producer\Render\BlockTypes;
use Kumwe\Producer\Render\RenderState;
use Kumwe\Producer\Render\SafeMarkup;
use stdClass;

/**
 * Retain Content's section anchors and inline links when rendering a Studio website.
 *
 * Producer still owns the block, its allowed markup and all descendants. Only bound Content prose
 * needs the link adaptation, because the portable rich-text grammar has no inline link mark.
 *
 * @since  2.0.0
 */
final readonly class StudioPageBlockRenderer implements BlockRenderer
{
    /**
     * Only these native ports carry rich text. Labels and other plain-text ports remain literal.
     *
     * @var    array<string, string>
     * @since  2.0.0
     */
    private const array RICH_PORTS = [
        BlockTypes::RICH_TEXT => 'content',
        BlockTypes::CARD => 'summary',
        BlockTypes::CALLOUT => 'content',
        BlockTypes::NOTICE => 'content',
        BlockTypes::DESCRIPTION_ITEM => 'description',
    ];

    /**
     * Wrap an exact Producer implementation after the host resolves the release coordinate.
     *
     * @param  BlockRenderer  $renderer  Native Studio block renderer.
     *
     * @since  2.0.0
     */
    public function __construct(private BlockRenderer $renderer)
    {
    }

    /**
     * Select only blocks needing the App's anchor or link handling.
     *
     * @param   string  $type  Qualified block type.
     *
     * @return  bool  True if the renderer needs wrapping.
     *
     * @since   2.0.0
     */
    public static function supports(string $type): bool
    {
        return isset(self::RICH_PORTS[$type]) || in_array($type, StudioLayoutBlockRenderer::BLOCK_TYPES, true);
    }

    /**
     * Restore named section targets or inline links on the rendered block.
     *
     * @param   stdClass     $node   Schema-admitted Studio node.
     * @param   string       $scope  Producer's per-node CSS scope.
     * @param   RenderState  $state  Trusted render callbacks and active document state.
     *
     * @return  string  Safe content inside the Producer wrapper.
     *
     * @since   2.0.0
     */
    public function render(stdClass $node, string $scope, RenderState $state): string
    {
        $html = $this->renderer->render($node, $scope, $state);
        $type = $node->type ?? null;
        if (in_array($type, StudioLayoutBlockRenderer::BLOCK_TYPES, true)) {
            $extensions = $node->extensions ?? null;
            $anchor = $extensions instanceof stdClass ? $extensions->{'kumwe.app/anchor'} ?? null : null;
            if (
                is_string($anchor)
                && preg_match('/^[a-zA-Z][a-zA-Z0-9_-]{0,127}$/D', $anchor) === 1
                && str_starts_with($html, '<div data-studio-layout=')
            ) {
                return substr_replace($html, ' id="' . $anchor . '"', 4, 0);
            }

            return $html;
        }
        $port = is_string($type) ? self::RICH_PORTS[$type] ?? null : null;
        if ($port === null) {
            return $html;
        }
        $bindings = $node->bindings ?? null;
        $binding = $bindings instanceof stdClass ? $bindings->{$port} ?? null : null;
        $source = $binding instanceof stdClass ? $binding->source ?? null : null;
        if (
            !$source instanceof stdClass
            || ($source->kind ?? null) !== 'entry-field'
            || !str_contains($html, '](')
        ) {
            return $html;
        }

        // Parse only Producer's already escaped output. Never turn an authored string into HTML.
        $document = HTMLDocument::createFromString($html, LIBXML_NOERROR | LIBXML_HTML_NOIMPLIED, 'UTF-8');
        $query = new XPath($document);
        $query->registerNamespace('h', 'http://www.w3.org/1999/xhtml');
        $parts = $type === BlockTypes::DESCRIPTION_ITEM ? '/h:dd' : '(/*|/*/*)[@data-studio-part="content"]';
        $texts = $query->query(
            $parts . '//text()'
            . '[not(ancestor::h:a or ancestor::h:code or ancestor::h:pre)]',
        );
        foreach ($texts as $text) {
            if ($text instanceof Text) {
                self::expandLinks($document, $text);
            }
        }

        return $document->saveHtml();
    }

    /**
     * Replace links in a single literal text run. An unsafe target remains readable as plain text.
     *
     * @param   HTMLDocument  $document  Parsed Producer fragment.
     * @param   Text          $text      One eligible prose node.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    private static function expandLinks(HTMLDocument $document, Text $text): void
    {
        $source = $text->data;
        $offset = 0;
        $parts = [];
        $pattern = '/\[([^\[\]\n]+)\]\(([^)\s]+)\)/';
        while (preg_match($pattern, $source, $match, PREG_OFFSET_CAPTURE, $offset) === 1) {
            [$literal, $position] = $match[0];
            $parts[] = $document->createTextNode(substr($source, $offset, $position - $offset));
            $offset = $position + strlen($literal);
            $url = SafeMarkup::safeUrl($match[2][0]);
            if (
                $url === null || str_starts_with($url, '//')
                || str_contains($url, '\\') || preg_match('/[\x00-\x1f\x7f]/', $url) === 1
            ) {
                $parts[] = $document->createTextNode($literal);
                continue;
            }
            $link = $document->createElement('a');
            $link->setAttribute('href', $url);
            $link->appendChild($document->createTextNode($match[1][0]));
            $parts[] = $link;
        }
        if ($parts !== []) {
            $parts[] = $document->createTextNode(substr($source, $offset));
            $text->replaceWith(...$parts);
        }
    }
}
