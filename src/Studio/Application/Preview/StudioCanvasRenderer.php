<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Preview;

use Kumwe\App\Studio\Application\Host\StudioHostSessionSnapshot;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewDraft;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewRenderedDocument;
use Kumwe\Content\Application\ContentRecord;
use stdClass;

/**
 * Draw an admitted, unsaved Content composition in the public layout of the current site.
 *
 * @since  2.0.0
 */
interface StudioCanvasRenderer
{
    /**
     * The session's record supplies the menu path and locale. A new item has no menu binding yet.
     *
     * @param   StudioHostSessionSnapshot   $snapshot   Current authorized session.
     * @param   StudioPreviewDraft          $draft      Validated draft with host-resolved dependencies.
     * @param   string                      $viewport   Requested responsive width.
     * @param   StudioPreviewBindingValues  $values     Authorized draft values.
     * @param   ?ContentRecord              $record     Server-resolved Content item.
     * @param   ?stdClass                   $siteStyle  Authorized and validated Website draft, if changed.
     *
     * @return  StudioPreviewRenderedDocument  Script-free page with the draft's exact editing markers.
     *
     * @since   2.0.0
     */
    public function renderCanvas(
        StudioHostSessionSnapshot $snapshot,
        StudioPreviewDraft $draft,
        string $viewport,
        StudioPreviewBindingValues $values,
        ?ContentRecord $record,
        ?stdClass $siteStyle = null,
    ): StudioPreviewRenderedDocument;
}
