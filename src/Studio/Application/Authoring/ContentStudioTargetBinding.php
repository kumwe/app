<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\Extension\Spi\Contribution\CanonicalCompositionDocument;
use LogicException;
use stdClass;

/**
 * A trusted extension declaration admitted to the Content host for a single operation.
 *
 * The manifest supplies identity and intent. The host owns Content authorization, the exact
 * renderer locks and field dependencies. Extension manifests cannot grant a permission.
 *
 * @since  2.0.0
 */
final readonly class ContentStudioTargetBinding
{
    /** Host-compiled plain text editor, available only to the configured fields of this target. */
    public const string MULTILINE = 'kumwe.app/multiline';

    /**
     * Capture the already verified declaration and the active owner's generation.
     *
     * @param  string  $id            Qualified authoring target identifier.
     * @param  string  $surface       Qualified extension surface.
     * @param  string  $resourceType  The single extension-owned resource type.
     * @param  string  $generation    Digest of the runtime generation, active release and exact declaration.
     * @param  string  $canonical     Canonical declaration bytes from the signed package.
     * @param  array<string, CanonicalCompositionDocument>  $fieldAdapters  Approved adapter by Content data key.
     * @param  ?string  $package  Exact signed registry owner, independent of portable owner labels.
     *
     * @since  2.0.0
     */
    public function __construct(
        public string $id,
        public string $surface,
        public string $resourceType,
        public string $generation,
        public string $canonical,
        public array $fieldAdapters = [],
        public ?string $package = null,
    ) {
    }

    /**
     * Return a fresh declaration for the deployment's contribution and layout dependencies.
     *
     * @return  stdClass  Admitted Studio authoring target.
     *
     * @throws  LogicException  When the immutable target disagrees with its declaration.
     *
     * @since   2.0.0
     */
    public function declaration(): stdClass
    {
        $target = json_decode($this->canonical, false, 64, JSON_THROW_ON_ERROR);
        if (
            !$target instanceof stdClass
            || ($target->id ?? null) !== $this->id
            || ($target->surface ?? null) !== $this->surface
            || ($target->resourceTypes ?? null) !== [$this->resourceType]
            || ($target->saveOutcomes ?? null) !== ['save-item']
        ) {
            throw new LogicException('The extension target disagrees with its admitted Content binding.');
        }

        return $target;
    }
}
