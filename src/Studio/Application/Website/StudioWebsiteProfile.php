<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Website;

use InvalidArgumentException;
use Kumwe\App\Studio\Application\Composition\StudioPublishedBlueprintMismatch;
use Kumwe\App\Studio\Application\Composition\StudioPublishedCompositionGuard;
use Kumwe\App\Studio\Application\Preview\StudioPublishedBlockRendererUnavailable;
use Kumwe\App\Studio\Application\Release\StudioCoreCatalog;
use Kumwe\App\Studio\Domain\Artifact\StudioStoredDocumentPolicy;
use Kumwe\App\Studio\Domain\Artifact\UnsafeStudioStoredDocument;
use Kumwe\Producer\Canonical\CanonicalEncodingException;
use Kumwe\Producer\Canonical\CanonicalJson;
use Kumwe\Producer\Schema\StudioDocumentSchemaRegistry;
use stdClass;

/**
 * One version of Studio's closed siteStyle document. The browser and server both limit the entire
 * design to 512 KiB, including both block regions. Empty JSON objects must survive the round trip.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteProfile
{
    /**
     * Pair a design with its optimistic concurrency token.
     *
     * @param  int       $revision  Zero before the site's first save.
     * @param  stdClass  $style     The release-pinned Studio design.
     *
     * @since  2.0.0
     */
    public function __construct(public int $revision = 0, public stdClass $style = new stdClass())
    {
    }

    /**
     * Validate both a submitted profile and a row returning from storage before use.
     *
     * @param   int                           $revision  Persisted or proposed revision.
     * @param   mixed                         $style     Candidate JSON value.
     * @param   StudioDocumentSchemaRegistry  $schemas   Producer's pinned Studio contracts.
     * @param   StudioCoreCatalog             $catalog   Matching release of the native block catalog.
     *
     * @return  self  The original validated design.
     *
     * @throws  InvalidArgumentException  For an unsafe, unsupported or malformed profile.
     *
     * @since   2.0.0
     */
    public static function checked(
        int $revision,
        mixed $style,
        StudioDocumentSchemaRegistry $schemas,
        StudioCoreCatalog $catalog,
    ): self {
        try {
            if (
                $revision < 1
                || !$style instanceof stdClass
                || strlen(CanonicalJson::stringify($style, 64)) > 524288
                || !$schemas->validateDefinition('theme', 'siteStyle', $style)->valid()
            ) {
                throw new InvalidArgumentException('Invalid Studio website design.');
            }
            StudioStoredDocumentPolicy::assertSafe($style);
            foreach (['headerBlocks', 'footerBlocks'] as $region) {
                if (isset($style->{$region})) {
                    StudioPublishedCompositionGuard::assertSharedRegion($catalog, $schemas, $style->{$region});
                }
            }
        } catch (
            CanonicalEncodingException
            | UnsafeStudioStoredDocument
            | StudioPublishedBlueprintMismatch
            | StudioPublishedBlockRendererUnavailable $error
        ) {
            throw new InvalidArgumentException('Unsupported Studio website design.', 0, $error);
        }

        return new self($revision, $style);
    }
}
