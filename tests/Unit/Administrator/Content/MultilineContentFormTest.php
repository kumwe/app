<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Administrator\Content;

use DateTimeImmutable;
use Dom\HTMLDocument;
use Kumwe\App\Administrator\Content\ContentFormDataMapper;
use Kumwe\App\Administrator\Content\ContentFormPresenter;
use Kumwe\Content\Domain\ContentTypeDefinition;
use Kumwe\Context\Value\SiteContext;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use Twig\Environment;
use Twig\Loader\FilesystemLoader;
use Twig\TwigFunction;

/** A structured edit must round-trip plain strings authored through another Content surface. */
#[CoversClass(ContentFormPresenter::class)]
#[CoversClass(ContentFormDataMapper::class)]
final class MultilineContentFormTest extends TestCase
{
    public function testUntouchedMultilineTextKeepsLeadingAndMixedLineBreaks(): void
    {
        $date = new DateTimeImmutable('2026-12-12T12:00:00Z');
        $definition = new ContentTypeDefinition(
            '2d4dad82-d352-48db-b32c-3fac0bbb89ee',
            SiteContext::default(),
            'studio-product',
            'Product',
            'd475d618-76db-40c8-b497-90cc97e05b33',
            1,
            ['type' => 'object', 'properties' => ['summary' => ['type' => 'string']]],
            1,
            $date,
            $date,
        );
        $presenter = new ContentFormPresenter();
        $mapper = new ContentFormDataMapper();
        $stored = ['summary' => "\nWindhoek\rSwakopmund\r\nWalvis Bay\n"];
        $fields = $presenter->fields($definition, $stored);
        $twig = new Environment(new FilesystemLoader(dirname(__DIR__, 4) . '/templates'));
        $twig->addFunction(new TwigFunction('t', static fn (string $key): string => $key));
        $html = $twig->createTemplate(
            '{% import "administrator/_fields.twig" as form %}{{ form.render(fields) }}',
        )->render(['fields' => $fields]);
        $textarea = HTMLDocument::createFromString('<!doctype html>' . $html)->querySelector('textarea');
        self::assertNotNull($textarea);
        self::assertSame("\nWindhoek\nSwakopmund\nWalvis Bay\n", $textarea->textContent);

        $posted = ['field__summary' => str_replace("\n", "\r\n", $textarea->textContent)];
        self::assertSame($stored, $mapper->map($definition, $posted, $stored));
        $edited = ['field__summary' => "Windhoek\r\nWalvis Bay"];
        self::assertSame(['summary' => $edited['field__summary']], $mapper->map($definition, $edited, $stored));
        self::assertSame([], $mapper->map($definition, ['field__summary' => ''], $stored));

        $plain = '2026-12-12T12:00:00 is the scheduled start';
        $field = $presenter->fields($definition, ['summary' => $plain])[0];
        self::assertSame('text', $field['input']);
        self::assertSame($plain, $field['value']);
    }
}
