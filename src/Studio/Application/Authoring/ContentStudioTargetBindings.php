<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

/**
 * Resolve explicit deployment bindings against currently trusted extension contributions.
 *
 * @since  2.0.0
 */
interface ContentStudioTargetBindings
{
    /**
     * Resolve only after the host has authorized this Content type in this site.
     *
     * @param   string  $siteId         Current site identifier.
     * @param   string  $contentTypeId  Exact Content type UUID.
     *
     * @return  ?ContentStudioTargetBinding  Active extension binding, or null for a core type.
     *
     * @throws  ContentStudioAuthoringContextRefused  When a configured target is unavailable.
     *
     * @since   2.0.0
     */
    public function forModel(string $siteId, string $contentTypeId): ?ContentStudioTargetBinding;
}
