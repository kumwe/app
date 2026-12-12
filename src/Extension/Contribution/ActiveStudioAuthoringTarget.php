<?php

declare(strict_types=1);

namespace Kumwe\App\Extension\Contribution;

use Kumwe\Contribution\ContributionOwner;
use Kumwe\Extension\Spi\Contribution\StudioAuthoringTarget;

/**
 * Immutable target and signed package coordinates for one live host decision.
 *
 * The digest pins a session to this release and declaration. A new decision must fetch the target
 * again, since an earlier result cannot grant continuing trust, resource access or save permission.
 *
 * @since  2.0.0
 */
final readonly class ActiveStudioAuthoringTarget
{
    /**
     * Retain the SDK declaration and the package owner independently of the document's portable owner.
     *
     * @param  ContributionOwner      $owner       Registry owner admitted by the signed runtime map.
     * @param  string                 $version     Exact package version.
     * @param  StudioAuthoringTarget  $definition  Immutable SDK declaration with a fresh document per read.
     * @param  string                 $generation  SHA-256 of the runtime entry digest and target bytes.
     *
     * @since  2.0.0
     */
    public function __construct(
        public ContributionOwner $owner,
        public string $version,
        public StudioAuthoringTarget $definition,
        public string $generation,
    ) {
    }
}
