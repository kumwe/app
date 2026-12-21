<?php

declare(strict_types=1);

namespace Kumwe\App\Content\Application;

use DateTimeImmutable;
use Kumwe\Context\Value\SiteContext;

/**
 * Public collection projection, intentionally excluding entry bodies and editor metadata.
 *
 * @since  2.0.0
 */
interface PublishedContentIndex
{
    /**
     * List at most one hundred visible entries in reverse update order.
     *
     * @param   SiteContext        $site  Owning site.
     * @param   DateTimeImmutable  $time  Instant at which to evaluate the publication windows.
     *
     * @return  list<array{id: string, title: string, slug: string}>  Public references only.
     *
     * @since   2.0.0
     */
    public function recentPublished(SiteContext $site, DateTimeImmutable $time): array;
}
