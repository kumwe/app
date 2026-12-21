<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Projection;

use InvalidArgumentException;
use Kumwe\App\Studio\Application\Projection\StudioPageLinks;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Page destinations can be edited from the Inspector or the structured Studio values.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioPageLinks::class)]
final class StudioPageLinksTest extends TestCase
{
    /**
     * Only the original button can write an existing field, even after a block move or duplication.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testDestinationsAndAnchorsResolveFromTheEntryAndChangesGoBackToIt(): void
    {
        $button = self::button('/first');
        $duplicate = self::button('/external');
        $duplicate->id = 'studio/duplicate';
        $stack = (object) [
            'id' => 'page/stack/data_sections.item-1',
            'extensions' => (object) ['kumwe.app/anchor' => 'original'],
            'slots' => (object) ['items' => [$button, $duplicate]],
        ];
        $layout = (object) ['roots' => [$stack]];
        $row = (object) ['anchor' => 'changed', 'action' => (object) ['url' => '/field']];
        $values = (object) ['data_sections' => (object) ['item-1' => $row]];
        StudioPageLinks::present($layout, $values);
        self::assertSame('changed', $stack->extensions->{'kumwe.app/anchor'});
        self::assertSame('/field', $button->properties->href);
        self::assertSame('/external', $duplicate->properties->href);

        $edited = (object) ['roots' => [self::button('/inspector')]];
        $entry = (object) ['values' => $values];
        StudioPageLinks::reconcile($layout, $edited, $entry);
        self::assertSame('/inspector', $row->action->url);
        self::assertSame('/field', $button->properties->href);
        $row->action->url = '/different';
        $this->expectException(InvalidArgumentException::class);
        StudioPageLinks::reconcile($layout, $edited, $entry);
    }

    /**
     * Make a nested page action with a literal Inspector destination.
     *
     * @param   string  $url  Target URL.
     *
     * @return  stdClass  Minimal button.
     *
     * @since   2.0.0
     */
    private static function button(string $url): stdClass
    {
        return (object) [
            'id' => 'page/call-to-action/data_sections.item-1.action.label',
            'type' => 'studio.core/call-to-action',
            'properties' => (object) ['href' => $url],
        ];
    }
}
