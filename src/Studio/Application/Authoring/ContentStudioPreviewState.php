<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\App\Studio\Application\Preview\StudioPreviewBindingValues;
use Kumwe\App\Studio\Domain\Preview\StudioPreviewDraft;
use Kumwe\Content\Application\ContentRecord;

/**
 * A single render of the current editor state. Only the authorized record supplies routing context.
 *
 * @since  2.0.0
 */
final readonly class ContentStudioPreviewState
{
    /**
     * Bind admitted draft values to the layout and the source item's route.
     *
     * @param  StudioPreviewDraft          $draft   Validated layout with its original preview identity.
     * @param  StudioPreviewBindingValues  $values  Current values of the editor's disclosed fields.
     * @param  ?ContentRecord              $record  Current persisted item or null while creating an item.
     *
     * @since  2.0.0
     */
    public function __construct(
        public StudioPreviewDraft $draft,
        public StudioPreviewBindingValues $values,
        public ?ContentRecord $record,
    ) {
    }
}
