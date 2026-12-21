<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Website;

use Kumwe\Producer\Deployment\StudioBrowserAssetLocation;
use stdClass;

/**
 * Shared public layout. Only the two Producer fragments carry HTML, never the style's labels or URLs.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteView
{
    /**
     * Keep the stylesheet and markup from one render decision together.
     *
     * @param  stdClass                     $style        Validated Studio Website profile.
     * @param  string                       $header       Escaped Producer header blocks.
     * @param  string                       $footer       Escaped Producer footer blocks.
     * @param  string                       $css          Closed same-origin theme declarations.
     * @param  ?StudioBrowserAssetLocation  $enhancement  Pinned runtime requested by either region.
     *
     * @since  2.0.0
     */
    public function __construct(
        public stdClass $style,
        public string $header,
        public string $footer,
        public string $css,
        public ?StudioBrowserAssetLocation $enhancement,
    ) {
    }
}
