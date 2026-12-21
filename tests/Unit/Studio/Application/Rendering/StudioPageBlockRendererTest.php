<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Rendering;

use DateTimeImmutable;
use Kumwe\App\Media\Application\MediaAsset;
use Kumwe\App\Media\Application\MediaStorage;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingResolver;
use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\App\Studio\Application\Rendering\StudioPageBlockRenderer;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Render\BlockCoordinate;
use Kumwe\Producer\Render\BlockRendererRegistry;
use Kumwe\Producer\Render\BlockTypes;
use Kumwe\Producer\Render\CompositionRenderer;
use Kumwe\Producer\Render\RenderResult;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Checks bound website values, links, images, anchors and visual style against Producer's native blocks.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioPageBlockRenderer::class)]
#[CoversClass(StudioPreviewBindingResolver::class)]
final class StudioPageBlockRendererTest extends TestCase
{
    /**
     * Code, static literals, nested markup and unsafe targets never become links.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testBoundRichTextLinksStayInTextNodesAndCodeAndUnknownSchemesStayLiteral(): void
    {
        $values = (object) ['data_steps' => (object) ['item-1' => (object) ['body' => (object) [
            'type' => 'doc',
            'content' => [
                (object) ['type' => 'paragraph', 'content' => [
                    (object) ['type' => 'text', 'text' => '[A & <B>](/first?a=1&b=2) [More](#more) '],
                    (object) ['type' => 'text', 'text' => '[bad](javascript:alert) [bad](//evil.test) '],
                    (object) ['type' => 'text', 'text' => '[literal](/code)', 'marks' => [(object) ['type' => 'code']]],
                ]],
                (object) [
                    'type' => 'codeBlock',
                    'text' => '[literal](/pre)',
                    'attrs' => (object) ['language' => 'text'],
                ],
            ],
        ]]]];
        $block = self::block(BlockTypes::RICH_TEXT, 'content', ['data_steps', 'item-1', 'body']);
        $html = $this->render($block, $values)->html;
        self::assertStringContainsString('<a href="/first?a=1&amp;b=2">A &amp; &lt;B&gt;</a>', $html);
        self::assertStringContainsString('<a href="#more">More</a>', $html);
        self::assertSame(2, substr_count($html, '<a '));
        self::assertStringContainsString('[bad](javascript:alert) [bad](//evil.test)', $html);
        self::assertStringContainsString('<code>[literal](/code)</code>', $html);
        self::assertStringContainsString('[literal](/pre)', $html);

        $block->bindings = (object) ['content' => (object) [
            'source' => (object) [
                'kind' => 'static-value',
                'value' => $values->data_steps->{'item-1'}->body,
            ],
            'transforms' => [],
        ]];
        self::assertStringNotContainsString('<a ', $this->render($block, $values)->html);
    }

    /**
     * Each native rich-text port restores links and preserves plain sibling labels.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testLinkFormattingIsLimitedToEachNativeRichTextPort(): void
    {
        $values = (object) [
            'data_body' => (object) [
                'type' => 'doc',
                'content' => [(object) ['type' => 'paragraph', 'content' => [
                    (object) ['type' => 'text', 'text' => '[linked](/body)'],
                ]]],
            ],
            'title' => '[plain](/title)',
        ];
        $ports = [
            BlockTypes::CARD => 'summary',
            BlockTypes::CALLOUT => 'content',
            BlockTypes::NOTICE => 'content',
            BlockTypes::DESCRIPTION_ITEM => 'description',
        ];
        foreach ($ports as $type => $port) {
            $node = self::block($type, $port, ['data_body']);
            $title = $type === BlockTypes::DESCRIPTION_ITEM ? 'term' : 'title';
            self::assertInstanceOf(stdClass::class, $node->bindings);
            $node->bindings->{$title} = (object) [
                'source' => (object) ['kind' => 'entry-field', 'fieldPath' => ['title']],
                'transforms' => [],
            ];
            $html = $this->render($node, $values)->html;
            self::assertStringContainsString('<a href="/body">linked</a>', $html);
            self::assertStringContainsString('[plain](/title)', $html);
        }
    }

    /**
     * A heading inherits the page colour and retains its authored font.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testNativeHeadingsResolveTheRightFieldAndRetainPageTypographyAndOverrides(): void
    {
        $heading = self::block(BlockTypes::HEADING, 'text', ['data_heading']);
        $heading->properties = (object) ['level' => 1];
        $heading->typography = (object) ['heading' => (object) ['font' => 'serif']];
        $result = $this->render($heading, (object) ['data_heading' => 'Site & docs', 'title' => 'Wrong field']);
        self::assertStringContainsString('<h1 data-studio-part="heading">Site &amp; docs</h1>', $result->html);
        self::assertStringNotContainsString('Wrong field', $result->html);
        self::assertStringContainsString('color:#123456;font-family:Georgia,serif', $result->css);
    }

    /**
     * A malformed fragment name cannot inject an HTML attribute.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnchorsAreBoundedAndNeverBecomeNewAttributes(): void
    {
        $section = (object) [
            'id' => 'lead',
            'type' => BlockTypes::SECTION,
            'version' => '1.0.0',
            'slots' => (object) ['content' => []],
            'extensions' => (object) ['kumwe.app/anchor' => 'safe-tour'],
        ];
        self::assertStringContainsString(
            '<div id="safe-tour" data-studio-layout="section"',
            $this->render($section, new stdClass())->html,
        );
        $section->extensions->{'kumwe.app/anchor'} = 'bad" onload="anything';
        self::assertStringNotContainsString('onload', $this->render($section, new stdClass())->html);
    }

    /**
     * Images must resolve through the owning site and match their exact pinned revision.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testOnlySiteOwnedMediaAtTheRequestedRevisionIsRendered(): void
    {
        $asset = new MediaAsset(
            '00000000-0000-7000-8000-000000000902',
            'company logo.svg',
            'image/svg+xml',
            (int) filesize(__FILE__),
            new DateTimeImmutable(),
            __FILE__,
        );
        $storage = $this->createMock(MediaStorage::class);
        $storage->expects(self::exactly(2))->method('find')->with(SiteContext::default(), $asset->id)
            ->willReturn($asset);
        $image = self::block(BlockTypes::IMAGE, 'asset', ['data_logo']);
        $values = (object) [
            'alt' => 'Publisher & team',
            'data_logo' => (object) [
                'kind' => 'media-reference',
                'assetId' => $asset->id,
                'assetRevision' => 'sha256-' . hash_file('sha256', __FILE__),
                'accessibility' => (object) ['mode' => 'bound', 'altFieldPath' => ['alt']],
                'src' => 'https://untrusted.example.invalid',
            ],
        ];
        $html = $this->render($image, $values, $storage)->html;
        self::assertStringContainsString('src="/media/' . $asset->id . '/company%20logo.svg"', $html);
        self::assertStringContainsString('alt="Publisher &amp; team"', $html);
        self::assertStringNotContainsString('untrusted', $html);
        $values->data_logo->assetRevision = 'stale';
        self::assertStringNotContainsString('<img', $this->render($image, $values, $storage)->html);
    }

    /**
     * Build a native block with one entry-field binding.
     *
     * @param   string        $type  Native Studio block type.
     * @param   string        $port  Port to bind.
     * @param   list<string>  $path  Projected entry path.
     *
     * @return  stdClass  Bound node.
     *
     * @since   2.0.0
     */
    private static function block(string $type, string $port, array $path): stdClass
    {
        return (object) [
            'type' => $type,
            'id' => 'item',
            'version' => '1.0.0',
            'properties' => new stdClass(),
            'slots' => new stdClass(),
            'bindings' => (object) [$port => (object) [
                'source' => (object) ['kind' => 'entry-field', 'fieldPath' => $path],
                'transforms' => [],
                'onNull' => 'empty',
                'onError' => 'error',
            ]],
        ];
    }

    /**
     * Exercise the document renderer with a single known registration.
     *
     * @param   stdClass       $node    Block to render.
     * @param   stdClass       $values  Disclosed entry values.
     * @param   ?MediaStorage  $media   Optional storage for media references.
     *
     * @return  RenderResult  Composition output with styles.
     *
     * @since   2.0.0
     */
    private function render(stdClass $node, stdClass $values, ?MediaStorage $media = null): RenderResult
    {
        self::assertIsString($node->type);
        $registry = BlockRendererRegistry::withCoreCatalog();
        $renderer = $registry->draftRendererFor($node->type, '1.0.0');
        self::assertNotNull($renderer);
        $coordinate = new BlockCoordinate($node->type, '1.0.0', 'test-revision');
        $registry->register($coordinate, new StudioPageBlockRenderer($renderer));

        return (new CompositionRenderer($registry))->renderDocument(
            (object) [
                'typography' => (object) ['heading' => (object) ['color' => '#123456']],
                'dependencyLock' => (object) ['blocks' => [(object) get_object_vars($coordinate)]],
                'roots' => [$node],
            ],
            (new StudioPreviewBindingResolver($media))->renderContext(
                SiteContext::default(),
                new StudioPreviewBindingValues($values, new stdClass()),
            ),
        );
    }
}
