<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Projection;

use InvalidArgumentException;
use Kumwe\App\Studio\Application\Projection\StudioPageValues;
use Kumwe\Producer\Render\RichText;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Exercise the rich-text boundary against the pages shipped with a documentation install.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioPageValues::class)]
final class StudioPageValuesTest extends TestCase
{
    /**
     * Every text field must survive a Studio save, including the nested guide, FAQ and reference rows.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAllDocumentationPagesKeepTheirProseAndLinks(): void
    {
        $source = file_get_contents(dirname(__DIR__, 5) . '/resources/demo/content/documentation.json');
        self::assertIsString($source);
        $pages = json_decode($source, true, 64, JSON_THROW_ON_ERROR)['content'];
        self::assertCount(28, $pages);
        foreach ($pages as $page) {
            $values = [$page['data']['summary'], ...($page['data']['highlights'] ?? [])];
            array_walk_recursive($page['data'], static function ($value, $key) use (&$values): void {
                if ($key === 'body') {
                    $values[] = $value;
                }
            });
            foreach ($values as $original) {
                $document = StudioPageValues::richText($original);
                $document->content[] = StudioPageValues::richText('An **edited** paragraph.')->content[0];
                $accepted = StudioPageValues::markdown($document, $original);
                self::assertStringEndsWith('An **edited** paragraph.', $accepted);
                self::assertSame(
                    RichText::render($document),
                    RichText::render(StudioPageValues::richText($accepted)),
                    $page['fixture_key'],
                );
                preg_match_all('/\[[^\]\n]+\]\([^\s)]+\)/', $original, $links);
                foreach ($links[0] as $link) {
                    self::assertStringContainsString($link, $accepted);
                }
            }
        }
    }

    /**
     * Editing a portion keeps the rest of the document as editable structured nodes.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testStudioEditPersistsAndReopensWithListsHeadingsBreaksAndFormatting(): void
    {
        $original = "## One\r\n\r\n- **First**\r\n- [Second](/two)\r\n\r\nLine 1\r\nLine 2\r\n";
        $doc = StudioPageValues::richText($original);
        self::assertSame($original, StudioPageValues::markdown($doc, $original));
        self::assertSame(
            '<h2>One</h2><ul><li><p><strong>First</strong></p></li><li><p>[Second](/two)</p></li></ul>'
            . '<p>Line 1<br>Line 2</p>',
            RichText::render($doc),
        );
        $doc->content[1]->content[0]->content[0]->content[0]->text = 'Change <button> & a quote';
        $edited = StudioPageValues::markdown($doc, $original);
        self::assertStringContainsString('**Change <button> & a quote**', $edited);
        $reopened = StudioPageValues::richText($edited);
        self::assertSame(RichText::render($doc), RichText::render($reopened));
        self::assertStringContainsString('Change &lt;button&gt; &amp; a quote', RichText::render($reopened));
    }

    /**
     * A code block may demonstrate markup and command lines without turning into active content.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testCodeAndLinkExamplesRemainInert(): void
    {
        $sample = "php bin/kumwe --flag \\\n  --name='**literal**' <script>\n```";
        $code = StudioPageValues::code($sample);
        $saved = StudioPageValues::markdown($code, null);
        self::assertEquals($code, StudioPageValues::richText($saved));
        self::assertStringContainsString('**literal**', RichText::render($code));
        self::assertStringNotContainsString('<script>', RichText::render($code));
        $line = 'See [invalid](javascript:alert) and `<code>`.';
        $doc = StudioPageValues::richText($line);
        self::assertStringNotContainsString('<a ', RichText::render($doc));
        self::assertStringContainsString('<code>&lt;code&gt;</code>', RichText::render($doc));
        self::assertSame($line, StudioPageValues::markdown($doc, null));
    }

    /**
     * Reopen common Studio block edits and distinguish literal text from a list or heading.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testStudioFormattingReopensInTheSameBlocks(): void
    {
        $markup = "> First\n> Second\n\n> [!WARNING]\n> **Read** *this*.\n\n- [x] Done\n  - [ ] Later"
            . "\n\n---\n\n3. [Read more](/guide?a=yes&b=no)\n4. ~~Removed~~\n\n\\## Literal";
        $document = StudioPageValues::richText($markup);
        self::assertSame(
            ['blockquote', 'callout', 'checklist', 'horizontalRule', 'orderedList', 'paragraph'],
            array_column($document->content, 'type'),
        );
        self::assertSame('## Literal', $document->content[5]->content[0]->text);
        self::assertSame($markup, StudioPageValues::markdown($document, null));
        $document->content[5]->content[0]->text = '- literal, **stars** and \\slashes';
        $accepted = StudioPageValues::markdown($document, $markup);
        self::assertEquals($document, StudioPageValues::richText($accepted));
    }

    /**
     * Table header settings and escaped cell separators survive a round trip.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testTablesRemainEditable(): void
    {
        $table = "| **Key** | Value |\n| --- | --- |\n| A \\| B | 2 |";
        $document = StudioPageValues::richText($table);
        self::assertStringContainsString('<th scope="col"><strong>Key</strong></th>', RichText::render($document));
        self::assertStringContainsString('<td>A | B</td>', RichText::render($document));
        self::assertSame($table, StudioPageValues::markdown($document, null));
        $document->content[0]->attrs->header = false;
        $edited = StudioPageValues::markdown($document, $table);
        self::assertEquals($document, StudioPageValues::richText($edited));
    }

    /**
     * A new style that the body format cannot preserve must be refused rather than silently stripped.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnUnrepresentableEditNeverOverwritesTheStoredBody(): void
    {
        $document = StudioPageValues::richText('==Important==');
        $document->content[0]->content[0]->marks[0]->attrs->tone = 'danger';
        $this->expectException(InvalidArgumentException::class);
        StudioPageValues::markdown($document, '==Important==');
    }

    /**
     * Malformed authoring data cannot be collapsed into a silently empty body.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testInvalidDocumentsAreRefusedBeforeSaving(): void
    {
        $document = new stdClass();
        $document->type = 'doc';
        $document->content = [(object) ['type' => 'script']];
        $this->expectException(InvalidArgumentException::class);
        StudioPageValues::markdown($document, 'Keep me');
    }

    /**
     * The editor accepts fewer characters than the wider portable profile.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMarketingLimitIsEnforcedInCodePoints(): void
    {
        $text = str_repeat('ø', 100_000);
        self::assertSame($text, StudioPageValues::markdown(StudioPageValues::richText($text), $text));
        $this->expectException(InvalidArgumentException::class);
        StudioPageValues::richText($text . 'ø');
    }
}
