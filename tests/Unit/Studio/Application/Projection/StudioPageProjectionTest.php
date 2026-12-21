<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Studio\Application\Projection;

use DateTimeImmutable;
use InvalidArgumentException;
use Kumwe\App\Application\Authorization\SystemIdentity;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Studio\Application\Projection\ContentStudioProjector;
use Kumwe\App\Studio\Application\Projection\RecordAuthorizedStudioContentFieldDisclosure;
use Kumwe\App\Studio\Application\Projection\StudioPageProjection;
use Kumwe\App\Studio\Application\Projection\StudioPageValues;
use Kumwe\Content\Domain\ContentTypeDefinition;
use Kumwe\Content\Domain\JsonSchemaValidator;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\UsesClass;
use PHPUnit\Framework\TestCase;
use stdClass;

/**
 * Verify the reversible mapping between Content data and editable Studio page fields.
 *
 * @since  2.0.0
 */
#[CoversClass(StudioPageProjection::class)]
#[UsesClass(ContentStudioProjector::class)]
#[UsesClass(RecordAuthorizedStudioContentFieldDisclosure::class)]
#[UsesClass(StudioPageValues::class)]
final class StudioPageProjectionTest extends TestCase
{
    /**
     * Ensure projecting and reopening every demonstration page preserves the original Content values.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testEveryDemonstrationPageReturnsToTheExactStoredDataAfterOpening(): void
    {
        $file = dirname(__DIR__, 5) . '/resources/demo/content/documentation.json';
        $profile = json_decode((string) file_get_contents($file), false, 64, JSON_THROW_ON_ERROR);
        self::assertCount(28, $profile->content);
        foreach ($profile->content as $page) {
            $values = new stdClass();
            foreach ($page->data as $key => $value) {
                $values->{'data_' . $key} = $value;
            }
            $before = self::data($values);
            $projected = StudioPageProjection::values($values);
            self::assertEquals($projected, StudioPageProjection::values($projected));
            self::assertSame('doc', $projected->data_summary->type);
            self::assertSame($before, self::data($values), $page->title);
            self::assertSame($before, StudioPageProjection::restore(self::data($projected), $before), $page->title);
        }
    }

    /**
     * Edit the tenth row of a projected model and restore it in numeric order.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testModelAndEntryShareEachNestedPathAndKeepTheContentSchemaOnSave(): void
    {
        $schemas = StudioDocumentSchemaRegistry::fromVendoredCorpus();
        $projector = new ContentStudioProjector(
            $schemas,
            new RecordAuthorizedStudioContentFieldDisclosure(),
            new JsonSchemaValidator(),
        );
        $site = SiteContext::default();
        $context = ExecutionContext::issueSystem($this, SystemIdentity::Worker, $site, 'page-projection-test');
        $now = new DateTimeImmutable();
        $definition = new ContentTypeDefinition(
            '018f22e2-7c8b-7ab0-8f3a-88e8026bb413',
            $site,
            'faq',
            'Questions and answers',
            ContentService::CORE_WORKFLOW_ID,
            1,
            [
                'type' => 'object',
                'additionalProperties' => false,
                'properties' => [
                    'items' => [
                        'type' => 'array',
                        'maxItems' => 40,
                        'items' => [
                            'type' => 'object',
                            'additionalProperties' => false,
                            'properties' => [
                                'question' => ['type' => 'string'],
                                'body' => ['type' => 'string', 'maxLength' => 12000],
                            ],
                        ],
                    ],
                ],
            ],
            1,
            $now,
            $now,
        );
        $model = $projector->contentModel($context, $definition);
        $collection = $model->fields[2];
        $items = [];
        foreach (range(1, 12) as $number) {
            $items[] = (object) ['question' => "Question $number", 'body' => "Answer $number"];
        }
        $entry = (object) ['values' => (object) ['data_items' => $items]];
        $before = self::data($entry->values);
        StudioPageProjection::present($model, $entry);
        self::assertTrue($schemas->validate('content-model', $model)->valid());
        self::assertSame('collection', $collection->kind);
        self::assertSame('object', $model->fields[2]->kind);
        self::assertSame('one', $model->fields[2]->cardinality);
        self::assertEquals($collection->extensions, $model->fields[2]->extensions);
        $target = $model->fields[2]->fields[9];
        self::assertSame('item-10', $target->id);
        self::assertSame('body', $target->fields[0]->id);
        self::assertSame('rich-text', $target->fields[0]->kind);
        self::assertSame('studio.control/rich-text', $target->fields[0]->authoring->control);
        self::assertSame('string', $collection->fields[0]->kind);
        $entry->values->data_items->{$target->id}->body = StudioPageValues::richText('Updated answer');
        $submitted = self::data($entry->values);
        ksort($submitted['items'], SORT_STRING);
        $expected = $before;
        $expected['items'][9]['body'] = 'Updated answer';
        self::assertSame($expected, StudioPageProjection::restore($submitted, $before));
    }

    /**
     * Reject a missing row instead of changing the target of a saved binding.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMissingOrRenumberedRowsCannotMoveContentToAnotherBinding(): void
    {
        $this->expectException(InvalidArgumentException::class);
        StudioPageProjection::restore(
            ['highlights' => ['item-1' => 'First', 'item-3' => 'Third']],
            ['highlights' => ['First', 'Second']],
        );
    }

    /**
     * Resolve new media references only against trusted storage for the current site.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testNewLogoNeedsAPathFromCurrentSiteStorage(): void
    {
        $asset = '00000000-0000-7000-8000-000000000902';
        $path = '/media/' . $asset . '/kumwe-wordmark.svg';
        $values = StudioPageProjection::values((object) ['data_logo' => $path]);
        self::assertSame('media-reference', $values->data_logo->kind);
        self::assertSame($asset, $values->data_logo->assetId);
        self::assertObjectNotHasProperty('url', $values->data_logo);
        $data = self::data($values);
        $lookup = static fn (string $id): ?string => $id === $asset ? $path : null;
        self::assertSame(['logo' => $path], StudioPageProjection::restore($data, [], $lookup));
        $this->expectException(InvalidArgumentException::class);
        StudioPageProjection::restore($data, [], static fn (string $id): ?string => null);
    }

    /**
     * Convert the projected map to the submitted Content representation.
     *
     * @param   stdClass  $values  Entry values with data-prefixed field names.
     *
     * @return  array<string, mixed>  Decoded values keyed by original field names.
     *
     * @since   2.0.0
     */
    private static function data(stdClass $values): array
    {
        $data = [];
        foreach (get_object_vars($values) as $key => $value) {
            $encoded = json_encode($value, JSON_THROW_ON_ERROR);
            $data[substr($key, 5)] = json_decode($encoded, true, 64, JSON_THROW_ON_ERROR);
        }

        return $data;
    }
}
