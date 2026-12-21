<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Preview;

use Kumwe\App\Content\Application\PublishedContentIndex;
use Kumwe\Content\Application\ContentRepository;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Producer\Render\BlockTypes;
use Psr\Clock\ClockInterface;
use stdClass;

/**
 * The one native query used by Studio's collection-index pattern.
 *
 * @since  2.0.0
 */
final readonly class StudioContentCollection
{
    /**
     * Only a repository offering the public projection may resolve a content collection.
     *
     * @param  ContentRepository  $content  Host content store.
     * @param  ClockInterface     $clock    Public visibility clock.
     *
     * @since  2.0.0
     */
    public function __construct(private ContentRepository $content, private ClockInterface $clock)
    {
    }

    /**
     * Accept only Studio's built-in, parameter-free query on the collection's items port.
     *
     * @param   stdClass  $node    Native block.
     * @param   string    $port    Port requested by its renderer.
     * @param   stdClass  $source  Source from the schema-admitted binding.
     *
     * @return  bool  Whether this exact reference is registered.
     *
     * @since   2.0.0
     */
    public static function supports(stdClass $node, string $port, stdClass $source): bool
    {
        return ($node->type ?? null) === BlockTypes::CONTENT_COLLECTION
            && ($node->version ?? null) === '1.0.0'
            && $port === 'items'
            && count(get_object_vars($source)) === 4
            && ($source->kind ?? null) === 'query-reference'
            && ($source->query ?? null) === 'studio.query/content'
            && ($source->version ?? null) === '1.0.0'
            && ($source->parameters ?? null) instanceof stdClass
            && get_object_vars($source->parameters) === [];
    }

    /**
     * Resolve lazily once per document. Even a page with many collections can issue only one listing.
     * Producer applies the individual block limit and escapes each public title and permalink.
     *
     * @param   SiteContext  $site  Trusted site of the render decision.
     *
     * @return  ?StudioContentCollectionReader  Unavailable when the host has no public projection.
     *
     * @since   2.0.0
     */
    public function reader(SiteContext $site): ?StudioContentCollectionReader
    {
        return $this->content instanceof PublishedContentIndex
            ? new StudioContentCollectionReader($this->content, $site, $this->clock)
            : null;
    }
}
