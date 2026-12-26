<?php

declare(strict_types=1);

namespace Kumwe\App\Delivery\Http\Api\Business;

use Kumwe\App\BusinessRecord\Application\BusinessRecordView;
use Kumwe\App\BusinessRecord\Application\RecordBrowseResult;
use Kumwe\App\BusinessRecord\Application\RecordHistoryResult;
use Kumwe\Record\Model\RecordMutationResult;
use Kumwe\App\BusinessSurface\Application\BusinessRecordProjector;

/**
 * Adapts the shared generated-business projection to REST response methods.
 *
 * The shared projector owns disclosure and exact values. Only the REST envelope knows which empty PHP
 * arrays represent JSON objects. Preserve lists, including empty relationships and nested field data.
 *
 * @phpstan-import-type ProjectedRecord from BusinessRecordProjector
 *
 * @since  2.0.0
 */
final readonly class BusinessRecordApiPresenter
{
    /**
     * Bind REST presentation to the one delivery-neutral record projector.
     *
     * @param  BusinessRecordProjector  $projector  Shared safe generated-business projector.
     *
     * @since  2.0.0
     */
    public function __construct(private BusinessRecordProjector $projector)
    {
    }

    /**
     * Present one policy-filtered record.
     *
     * @param   BusinessRecordView  $record  Application record view.
     *
     * @return  array<string, mixed>  Public exact record representation.
     *
     * @since   2.0.0
     */
    public function record(BusinessRecordView $record): array
    {
        return self::recordEnvelope($this->projector->record($record));
    }

    /**
     * Present one bounded browse page.
     *
     * @param   RecordBrowseResult  $result  Bounded application browse result.
     *
     * @return  array<string, mixed>  Public exact browse representation.
     *
     * @since   2.0.0
     */
    public function browse(RecordBrowseResult $result): array
    {
        $page = $this->projector->browse($result);
        $page['items'] = array_map(self::recordEnvelope(...), $page['items']);
        if ($page['aggregates'] === []) {
            $page['aggregates'] = (object) [];
        }

        return $page;
    }

    /**
     * Keep an empty field selection distinct from an empty list of related records.
     *
     * @param   ProjectedRecord  $record  Policy-filtered record and related rows.
     *
     * @return  array<string, mixed>  JSON-ready record envelope.
     *
     * @since   2.0.0
     */
    private static function recordEnvelope(array $record): array
    {
        if ($record['values'] === []) {
            $record['values'] = (object) [];
        }
        foreach ($record['includes'] as $handle => $rows) {
            foreach ($rows as $position => $row) {
                if ($row['values'] === []) {
                    $record['includes'][$handle][$position]['values'] = (object) [];
                }
            }
        }
        if ($record['includes'] === []) {
            $record['includes'] = (object) [];
        }

        return $record;
    }

    /**
     * Present one idempotent mutation result.
     *
     * @param   RecordMutationResult  $result  Application mutation result or replay.
     *
     * @return  array<string, int|string|bool|null>  Public mutation representation.
     *
     * @since   2.0.0
     */
    public function mutation(RecordMutationResult $result): array
    {
        /** @var array<string, int|string|bool|null> $projected */
        $projected = $this->projector->mutation($result);

        return $projected;
    }

    /**
     * Present one bounded history page.
     *
     * @param   RecordHistoryResult  $result  Disclosure-filtered history result.
     *
     * @return  array<string, mixed>  Public history representation.
     *
     * @since   2.0.0
     */
    public function history(RecordHistoryResult $result): array
    {
        $page = $this->projector->history($result);
        foreach ($page['items'] as $index => $revision) {
            if ($revision['snapshot'] === []) {
                $page['items'][$index]['snapshot'] = (object) [];
            }
        }

        return $page;
    }

    /**
     * Present a contract-validated custom document exactly.
     *
     * Signed custom schemas reject reserved persistence and audit property names before activation. The
     * result has also passed that schema after handler execution, so applying a REST-only recursive filter
     * here would violate the contract and diverge from browser, CLI and MCP output.
     *
     * @param   array<string, mixed>  $document  Contract-validated custom result document.
     *
     * @return  array<string, mixed>  Recursively omission-safe public document.
     *
     * @since   2.0.0
     */
    public function document(array $document): array
    {
        return $document;
    }
}
