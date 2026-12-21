<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Preview;

use Kumwe\App\Content\Application\PublishedContentIndex;
use Kumwe\Context\Value\SiteContext;
use Psr\Clock\ClockInterface;
use stdClass;

/**
 * Lazy public listing scoped to just one Producer render context, never shared across sites or requests.
 *
 * @since  2.0.0
 */
final class StudioContentCollectionReader
{
    /**
     * The first collection in this document captures the list for every subsequent one.
     *
     * @var    list<stdClass>|null
     * @since  2.0.0
     */
    private ?array $items = null;

    /**
     * Bind one render decision to the trusted host's visibility policy.
     *
     * @param  PublishedContentIndex  $content  Site-scoped public metadata only.
     * @param  SiteContext            $site     Trusted site of the render decision.
     * @param  ClockInterface         $clock    Public visibility clock.
     *
     * @since  2.0.0
     */
    public function __construct(
        private readonly PublishedContentIndex $content,
        private readonly SiteContext $site,
        private readonly ClockInterface $clock,
    ) {
    }

    /**
     * Map the bounded public reference list to Producer's resource contract without reading bodies.
     *
     * @return  list<stdClass>  Public titles and site-relative permalinks.
     *
     * @since   2.0.0
     */
    public function references(): array
    {
        return $this->items ??= array_map(
            static fn (array $entry): stdClass => (object) [
                'id' => $entry['id'],
                'label' => $entry['title'],
                'url' => '/pages/' . rawurlencode($entry['slug']),
            ],
            $this->content->recentPublished($this->site, $this->clock->now()),
        );
    }
}
