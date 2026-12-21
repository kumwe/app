<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Projection;

use InvalidArgumentException;
use Kumwe\Producer\Render\RenderException;
use Kumwe\Producer\Render\RichText;
use stdClass;

/**
 * Translate the site's stored body text to and from Studio's marketing rich-text profile.
 *
 * The Content field stays a string. Producer validates the portable document in both directions.
 * Studio has no link mark, so [label](target) remains editable text. The host's presentation
 * layer owns URL policy. HTML remains inert text and editor-specific state is rejected.
 *
 * @phpstan-import-type RichDocument from RichText
 *
 * @since  2.0.0
 */
final class StudioPageValues
{
    /**
     * Bound input before building an in-memory document and reject values Studio cannot open.
     *
     * @param   string  $markdown  Content body, summary or other authorized prose.
     *
     * @return  RichDocument  Portable document for a Studio rich-text port.
     *
     * @throws  InvalidArgumentException  When the value exceeds the marketing profile.
     *
     * @since   2.0.0
     */
    public static function richText(string $markdown): stdClass
    {
        if (strlen($markdown) > 1_048_576 || !mb_check_encoding($markdown, 'UTF-8')) {
            throw new InvalidArgumentException('Content is outside the Studio text profile.');
        }
        $lines = explode("\n", str_replace(["\r\n", "\r"], "\n", $markdown));
        $blocks = [];
        $open = null;
        $count = count($lines);
        $activeLines = 0;
        for ($index = 0; $index < $count; ++$index) {
            $line = $lines[$index];
            if (trim($line) === '') {
                $open = null;
                continue;
            }
            if (++$activeLines > 2_000) {
                throw new InvalidArgumentException('The Studio text document exceeds the marketing profile.');
            }
            if (preg_match('/^(`{3,})([a-zA-Z0-9][a-zA-Z0-9+_.#-]{0,63})?$/D', $line, $match) === 1) {
                $code = [];
                while (++$index < $count && $lines[$index] !== $match[1]) {
                    $code[] = $lines[$index];
                }
                $blocks[] = (object) [
                    'type' => 'codeBlock',
                    'attrs' => (object) ['language' => $match[2] ?? 'text'],
                    'text' => implode("\n", $code),
                ];
                $open = null;
                continue;
            }
            if (preg_match('/^(#{2,4}) (.*)$/D', $line, $match) === 1) {
                $blocks[] = (object) [
                    'type' => 'heading',
                    'attrs' => (object) ['level' => strlen($match[1])],
                    'content' => self::inline($match[2]),
                ];
                $open = null;
                continue;
            }
            if ($line === '---') {
                $blocks[] = (object) ['type' => 'horizontalRule'];
                $open = null;
                continue;
            }
            if (str_starts_with($line, '| ') && str_ends_with($line, ' |')) {
                if ($open === null || $open->type !== 'table') {
                    $open = (object) ['type' => 'table', 'attrs' => (object) ['header' => false], 'content' => []];
                    $blocks[] = $open;
                }
                $cells = explode(' | ', substr($line, 2, -2), 2_001);
                if (count($cells) > 2_000) {
                    throw new InvalidArgumentException('The Studio table exceeds the marketing profile.');
                }
                if (count($open->content) === 1 && array_diff($cells, ['---']) === []) {
                    $open->attrs = (object) ['header' => true];
                    continue;
                }
                $row = [];
                foreach ($cells as $cell) {
                    $row[] = (object) [
                        'type' => 'tableCell',
                        'content' => self::inline(str_replace('\\|', '|', $cell)),
                    ];
                }
                $open->content[] = (object) ['type' => 'tableRow', 'content' => $row];
                continue;
            }
            if (str_starts_with($line, '> ')) {
                $text = substr($line, 2);
                $quote = [];
                $tone = null;
                if (preg_match('/^\[!(INFO|SUCCESS|WARNING|DANGER)\]$/D', $text, $match) === 1) {
                    $tone = strtolower($match[1]);
                } else {
                    $quote = self::inline($text);
                }
                while (isset($lines[$index + 1]) && str_starts_with($lines[$index + 1], '> ')) {
                    if ($quote !== []) {
                        $quote[] = (object) ['type' => 'hardBreak'];
                    }
                    foreach (self::inline(substr($lines[++$index], 2)) as $node) {
                        $quote[] = $node;
                    }
                    if (count($quote) > 2_000) {
                        throw new InvalidArgumentException('The Studio quote exceeds the marketing profile.');
                    }
                }
                $block = (object) [
                    'type' => $tone === null ? 'blockquote' : 'callout',
                    'content' => [(object) ['type' => 'paragraph', 'content' => $quote]],
                ];
                if ($tone !== null) {
                    $block->attrs = (object) ['tone' => $tone];
                }
                $blocks[] = $block;
                $open = null;
                continue;
            }
            if (preg_match('/^((?:  ){0,4})- \[([ xX])\] (.*)$/D', $line, $match) === 1) {
                if ($open === null || $open->type !== 'checklist') {
                    $open = (object) ['type' => 'checklist', 'content' => []];
                    $blocks[] = $open;
                }
                $open->content[] = (object) [
                    'type' => 'checklistItem',
                    'attrs' => (object) ['level' => intdiv(strlen($match[1]), 2), 'checked' => $match[2] !== ' '],
                    'content' => self::inline($match[3]),
                ];
                continue;
            }
            if (preg_match('/^(?:- |([1-9][0-9]{0,6})[.)] )(.*)$/D', $line, $match) === 1) {
                $type = $match[1] === '' ? 'bulletList' : 'orderedList';
                if ($open === null || $open->type !== $type) {
                    $open = (object) ['type' => $type, 'content' => []];
                    if ($type === 'orderedList' && (int) $match[1] !== 1) {
                        $open->attrs = (object) ['start' => (int) $match[1]];
                    }
                    $blocks[] = $open;
                }
                $open->content[] = (object) [
                    'type' => 'listItem',
                    'content' => [(object) ['type' => 'paragraph', 'content' => self::inline($match[2])]],
                ];
                continue;
            }
            if ($open === null || $open->type !== 'paragraph') {
                $open = (object) ['type' => 'paragraph', 'content' => []];
                $blocks[] = $open;
            } else {
                $open->content[] = (object) ['type' => 'hardBreak'];
            }
            foreach (self::inline($line) as $node) {
                $open->content[] = $node;
            }
        }

        return self::validated((object) [
            'type' => 'doc',
            'content' => $blocks === [] ? [(object) ['type' => 'paragraph']] : $blocks,
        ]);
    }

    /**
     * Present a reference example without interpreting its punctuation as authoring markers.
     *
     * @param   string  $example  Plain sample text, never executable markup.
     *
     * @return  RichDocument  A single inert code block.
     *
     * @since   2.0.0
     */
    public static function code(string $example): stdClass
    {
        return self::validated((object) [
            'type' => 'doc',
            'content' => [(object) [
                'type' => 'codeBlock',
                'attrs' => (object) ['language' => 'text'],
                'text' => $example,
            ]],
        ]);
    }

    /**
     * Preserve original bytes on untouched saves and require changed values to reopen identically.
     *
     * @param   stdClass  $value     Document supplied to the save operation.
     * @param   ?string   $original  Previously stored authorized string, if present.
     *
     * @return  string  Original bytes or the equivalent edited Content markup.
     *
     * @throws  InvalidArgumentException  When a document cannot be represented without data loss.
     *
     * @since   2.0.0
     */
    public static function markdown(stdClass $value, ?string $original): string
    {
        $document = self::validated($value);
        $rendered = RichText::render($document);
        if ($original !== null && RichText::render(self::richText($original)) === $rendered) {
            return $original;
        }
        $markdown = implode("\n\n", array_map(self::block(...), $document->content));
        if (RichText::render(self::richText($markdown)) !== $rendered) {
            throw new InvalidArgumentException('The Content field cannot preserve this Studio formatting.');
        }

        return $markdown;
    }

    /**
     * Apply the tighter marketing bounds after Producer enforces the closed node and mark grammar.
     *
     * @param   stdClass  $value  Untrusted document.
     *
     * @return  RichDocument  Normalized portable document.
     *
     * @throws  InvalidArgumentException  For invalid, malformed or oversize documents.
     *
     * @since   2.0.0
     */
    private static function validated(stdClass $value): stdClass
    {
        try {
            $document = RichText::parse($value);
        } catch (RenderException) {
            throw new InvalidArgumentException('The Studio text document is invalid.');
        }
        $bytes = json_encode($document, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        if ($bytes === false || strlen($bytes) > 1_048_576) {
            throw new InvalidArgumentException('The Studio text document is invalid or too large.');
        }
        $nodes = 0;
        $characters = 0;
        $pending = [$document];
        while ($pending !== []) {
            $node = array_pop($pending);
            $characters += is_string($node->text ?? null) ? mb_strlen($node->text, 'UTF-8') : 0;
            if (++$nodes > 2_000 || $characters > 100_000) {
                throw new InvalidArgumentException('The Studio text document exceeds the marketing profile.');
            }
            foreach (self::children($node) as $child) {
                $pending[] = $child;
            }
        }

        return $document;
    }

    /**
     * Read only explicit inline markers, treating HTML and URLs as plain text.
     *
     * @param   string  $line  One line of body text.
     *
     * @return  list<stdClass>  Inline nodes in reading order.
     *
     * @since   2.0.0
     */
    private static function inline(string $line): array
    {
        $markers = ['***' => ['bold', 'italic'], '**' => ['bold'], '*' => ['italic'], '~~' => ['strike'],
            "`" => ['code'], '==' => ['highlight']];
        $nodes = [];
        $cursor = 0;
        $plain = '';
        $token = '/\\\\[\\\\*~`=#>|0-9-]|\*{1,3}|~~|`|==/';
        while (preg_match($token, $line, $match, PREG_OFFSET_CAPTURE, $cursor) === 1) {
            if (count($nodes) > 2_000) {
                throw new InvalidArgumentException('The Studio text document exceeds the marketing profile.');
            }
            [$marker, $start] = $match[0];
            $plain .= substr($line, $cursor, $start - $cursor);
            $cursor = $start + strlen($marker);
            if ($marker[0] === '\\') {
                $plain .= $marker[1];
                continue;
            }
            $end = strpos($line, $marker, $cursor);
            if ($end === false || $end === $cursor) {
                $plain .= $marker;
                continue;
            }
            if ($plain !== '') {
                $nodes[] = (object) ['type' => 'text', 'text' => $plain];
                $plain = '';
            }
            $marks = [];
            foreach ($markers[$marker] as $mark) {
                $marks[] = $mark === 'highlight'
                    ? (object) ['type' => $mark, 'attrs' => (object) ['tone' => 'accent']]
                    : (object) ['type' => $mark];
            }
            $nodes[] = (object) [
                'type' => 'text',
                'text' => substr($line, $cursor, $end - $cursor),
                'marks' => $marks,
            ];
            $cursor = $end + strlen($marker);
        }
        $plain .= substr($line, $cursor);
        if ($plain !== '') {
            $nodes[] = (object) ['type' => 'text', 'text' => $plain];
        }

        return $nodes;
    }

    /**
     * Convert validated blocks to the site's text dialect without flattening unsupported content.
     *
     * @param   stdClass  $node  Validated block.
     *
     * @return  string  Editable Content block.
     *
     * @since   2.0.0
     */
    private static function block(stdClass $node): string
    {
        $attrs = ($node->attrs ?? null) instanceof stdClass ? $node->attrs : new stdClass();
        if ($node->type === 'codeBlock') {
            $text = is_string($node->text ?? null) ? $node->text : '';
            $language = is_string($attrs->language ?? null) ? $attrs->language : 'text';
            preg_match_all('/^`{3,}$/m', $text, $fences);
            $width = max([2, ...array_map(strlen(...), $fences[0])]) + 1;
            $fence = str_repeat('`', $width);

            return $fence . $language . "\n" . $text . "\n" . $fence;
        }
        $parts = [];
        foreach (self::children($node) as $index => $child) {
            $parts[] = match ($node->type) {
                'orderedList' => (is_int($attrs->start ?? null) ? $attrs->start + $index : $index + 1)
                    . '. ' . self::block($child),
                'bulletList' => '- ' . self::block($child),
                'tableRow' => str_replace('|', '\\|', self::block($child)),
                'table', 'listItem', 'checklist', 'blockquote', 'callout' => self::block($child),
                default => self::span($child),
            };
            if ($node->type === 'table' && $index === 0 && ($attrs->header ?? false) === true) {
                $parts[] = '|' . str_repeat(' --- |', count(self::children($child)));
            }
        }

        return match ($node->type) {
            'paragraph' => self::paragraph(implode('', $parts)),
            'blockquote' => '> ' . str_replace("\n", "\n> ", implode("\n\n", $parts)),
            'callout' => '> [!' . strtoupper(is_string($attrs->tone ?? null) ? $attrs->tone : 'info') . "]\n> "
                . str_replace("\n", "\n> ", implode("\n\n", $parts)),
            'checklistItem' => str_repeat('  ', is_int($attrs->level ?? null) ? $attrs->level : 0)
                . (($attrs->checked ?? false) === true ? '- [x] ' : '- [ ] ') . implode('', $parts),
            'heading' => str_repeat('#', is_int($attrs->level ?? null) ? $attrs->level : 2) . ' ' . implode('', $parts),
            'horizontalRule' => '---',
            'tableCell' => implode('', $parts),
            'tableRow' => '| ' . implode(' | ', $parts) . ' |',
            'table', 'orderedList', 'bulletList', 'listItem', 'checklist' => implode("\n", $parts),
            default => throw new InvalidArgumentException('This Studio block requires a dedicated rich-text field.'),
        };
    }

    /**
     * Protect literal block markers typed into an ordinary paragraph during visual editing.
     *
     * @param   string  $text  Paragraph containing serialized inlines.
     *
     * @return  string  A paragraph that opens as prose on the next edit.
     *
     * @since   2.0.0
     */
    private static function paragraph(string $text): string
    {
        $lines = explode("\n", $text);
        foreach ($lines as $index => $line) {
            if ($line === '---' || preg_match('/^(?:#{2,4}|-|>|\||[1-9][0-9]{0,6}[.)]) /', $line) === 1) {
                $lines[$index] = '\\' . $line;
            }
        }

        return implode("\n", $lines);
    }

    /**
     * Encode a leaf's formatting without converting any link marker into active HTML.
     *
     * @param   stdClass  $node  Validated text or hard break.
     *
     * @return  string  Content inline markup.
     *
     * @since   2.0.0
     */
    private static function span(stdClass $node): string
    {
        if ($node->type === 'hardBreak') {
            return "\n";
        }
        $text = is_string($node->text ?? null) ? $node->text : '';
        $marks = is_array($node->marks ?? null) ? $node->marks : [];
        if ($marks === []) {
            return str_replace('==', '\\=\\=', addcslashes($text, "\\*~`"));
        }
        foreach ($marks as $mark) {
            $marker = match ($mark instanceof stdClass ? $mark->type : null) {
                'bold' => '**',
                'italic' => '*',
                'strike' => '~~',
                'code' => "`",
                'highlight' => '==',
                default => throw new InvalidArgumentException('Invalid text mark.'),
            };
            $text = $marker . $text . $marker;
        }

        return $text;
    }

    /**
     * Read a block or inline child list after Producer has validated the complete document.
     *
     * @param   stdClass  $node  Parsed node.
     *
     * @return  list<stdClass>  Parsed children, or an empty list for leaves.
     *
     * @since   2.0.0
     */
    private static function children(stdClass $node): array
    {
        /** @var list<stdClass> $children */
        $children = $node->content ?? [];

        return $children;
    }
}
