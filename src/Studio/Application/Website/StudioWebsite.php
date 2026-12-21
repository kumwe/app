<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Website;

use Kumwe\Context\Value\ExecutionContext;
use stdClass;

/**
 * Shared website design for Studio and the installation's configured public site.
 *
 * @since  2.0.0
 */
interface StudioWebsite
{
    /**
     * Load the public profile without exposing any administrator-only data.
     *
     * @return  StudioWebsiteProfile  Validated design or the empty initial profile.
     *
     * @since   2.0.0
     */
    public function current(): StudioWebsiteProfile;

    /**
     * Resolve the design and the content this editor can open from Studio.
     *
     * @param   ExecutionContext  $context  Authenticated administrator and current site.
     *
     * @return  array{revision: int, style: stdClass, pages: list<array{id: string, label: string}>, canEdit: bool}
     *
     * @since   2.0.0
     */
    public function workspace(ExecutionContext $context): array;

    /**
     * Require the public site's settings grant before a machine read, mutation or idempotent replay.
     *
     * @param   ExecutionContext  $context  Current actor and site.
     *
     * @return  void
     *
     * @throws  \Kumwe\Access\AuthorizationDenied  For an ungranted or cross-site request.
     *
     * @since   2.0.0
     */
    public function authorize(ExecutionContext $context): void;

    /**
     * Replace the public profile atomically with the design a settings manager authored.
     *
     * @param   ExecutionContext  $context   Authenticated administrator and current site.
     * @param   int               $revision  Exact version opened in the editor.
     * @param   stdClass          $style     Studio siteStyle document.
     *
     * @return  StudioWebsiteProfile|null  Persisted design, or null if another editor has saved first.
     *
     * @throws  \Kumwe\Access\AuthorizationDenied  When the public site is outside the actor's settings grant.
     * @throws  \InvalidArgumentException  When the design is not valid for this release.
     *
     * @since   2.0.0
     */
    public function save(ExecutionContext $context, int $revision, stdClass $style): ?StudioWebsiteProfile;
}
