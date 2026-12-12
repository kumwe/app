<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Authoring;

use Kumwe\App\Studio\Application\Composition\StudioCompositionContributionProjection;
use Kumwe\App\Studio\Domain\Projection\EntryCompositionOverrides;
use Kumwe\Extension\Manifest\SemanticVersion;
use Kumwe\Producer\Canonical\CanonicalJson;
use stdClass;

/**
 * Interpret a signed, lossless block-version step for a mapped Content item.
 *
 * The Studio declaration describes the block-definition versions. The host only advances the
 * corresponding lock and node versions. Properties, bindings, slots and the item revision stay
 * unchanged until publication validation and a confirmed item save mint a successor.
 *
 * @since  2.0.0
 */
final class ContentStudioBlockMigration
{
    /**
     * Match all outdated locks or offer nothing. Never chain steps or choose between two candidates.
     *
     * @param   stdClass                                 $saved    Authorized saved item Blueprint.
     * @param   ContentStudioTargetBinding               $target   Active owner selected for this item.
     * @param   StudioCompositionContributionProjection  $catalog  Live, renderer-filtered contributions.
     *
     * @return  ?stdClass  Independent candidate for the host publication guard.
     *
     * @since   2.0.0
     */
    public static function propose(
        stdClass $saved,
        ContentStudioTargetBinding $target,
        StudioCompositionContributionProjection $catalog,
    ): ?stdClass {
        if (
            $target->package === null || !is_string($saved->id ?? null)
            || !str_starts_with($saved->id, EntryCompositionOverrides::ITEM_BLUEPRINT_PREFIX)
        ) {
            return null;
        }
        $dependencies = $saved->dependencyLock ?? null;
        $locks = $dependencies instanceof stdClass ? ($dependencies->blocks ?? null) : null;
        if (!is_array($locks) || !array_is_list($locks)) {
            return null;
        }
        $steps = [];
        foreach ($locks as $lock) {
            if (
                !$lock instanceof stdClass || !is_string($lock->type ?? null)
                || !is_string($lock->version ?? null) || !is_string($lock->revision ?? null)
            ) {
                return null;
            }
            $type = $lock->type;
            $next = $catalog->blockDefinitions[$type] ?? null;
            if (
                $next === null || !isset($catalog->blockRenderers[$type])
                || !is_string($next->version ?? null) || !is_string($next->revision ?? null)
            ) {
                return null;
            }
            if ($next->version === $lock->version && $next->revision === $lock->revision) {
                continue;
            }
            if (
                property_exists($lock, 'integrity') || isset($steps[$type])
                || ($catalog->owners['block-definition ' . $type] ?? null) !== $target->package
                || !self::declared($target, $catalog, $lock, $next)
            ) {
                return null;
            }
            $steps[$type] = [$lock->version, $next->version, $next->revision];
        }
        if ($steps === []) {
            return null;
        }

        $draft = CanonicalJson::decode(CanonicalJson::stringify($saved));
        $dependencies = $draft instanceof stdClass ? ($draft->dependencyLock ?? null) : null;
        $copies = $dependencies instanceof stdClass ? ($dependencies->blocks ?? null) : null;
        if (!$draft instanceof stdClass || !is_array($copies) || !self::advance($draft->roots ?? null, $steps)) {
            return null;
        }
        foreach ($copies as $copy) {
            if (!$copy instanceof stdClass || !is_string($copy->type ?? null)) {
                return null;
            }
            if (isset($steps[$copy->type])) {
                [, $copy->version, $copy->revision] = $steps[$copy->type];
            }
        }

        return $draft;
    }

    /**
     * Require one exact, active host binding for a forward step by the mapped package.
     *
     * @param   ContentStudioTargetBinding               $target   Authorized owner and target.
     * @param   StudioCompositionContributionProjection  $catalog  Live documents and package identities.
     * @param   stdClass                                 $lock     Saved block coordinate.
     * @param   stdClass                                 $next     Renderable successor.
     *
     * @return  bool  Whether this exact step has an unambiguous signed declaration.
     *
     * @since   2.0.0
     */
    private static function declared(
        ContentStudioTargetBinding $target,
        StudioCompositionContributionProjection $catalog,
        stdClass $lock,
        stdClass $next,
    ): bool {
        if (!is_string($lock->version) || !is_string($next->version)) {
            return false;
        }
        try {
            $from = SemanticVersion::fromString($lock->version);
            $to = SemanticVersion::fromString($next->version);
        } catch (\InvalidArgumentException) {
            return false;
        }
        if ($to->compare($from) <= 0) {
            return false;
        }
        $matches = 0;
        foreach ($catalog->documents as $document) {
            $extensions = $document->extensions ?? null;
            $step = $extensions instanceof stdClass ? $extensions->{'kumwe.app/content-block'} ?? null : null;
            if (
                $document->kind === 'migration' && is_string($document->id)
                && ($catalog->owners['migration ' . $document->id] ?? null) === $target->package
                && $document->artifactKinds === ['block-definition']
                && $document->lossClassification === 'lossless'
                && $document->sourceVersions === $lock->version
                && $document->targetVersion === $next->version
                && $step instanceof stdClass && count(get_object_vars($step)) === 4
                && ($step->targetId ?? null) === $target->id
                && ($step->type ?? null) === $lock->type
                && ($step->fromRevision ?? null) === $lock->revision
                && ($step->toRevision ?? null) === $next->revision
            ) {
                $matches++;
            }
        }

        return $matches === 1;
    }

    /**
     * Update every occurrence, including nested slots, without entering arbitrary JSON properties.
     *
     * @param   mixed                                         $nodes  Nodes of the isolated candidate.
     * @param   array<string, array{string, string, string}>  $steps  Old and new versions and new revision by type.
     *
     * @return  bool  False on a mixed-version subtree.
     *
     * @since   2.0.0
     */
    private static function advance(mixed $nodes, array $steps): bool
    {
        if (!is_array($nodes) || !array_is_list($nodes)) {
            return false;
        }
        foreach ($nodes as $node) {
            if (
                !$node instanceof stdClass || !is_string($node->type ?? null)
                || !($node->slots ?? null) instanceof stdClass
            ) {
                return false;
            }
            if (isset($steps[$node->type])) {
                [$from, $next] = $steps[$node->type];
                if (($node->version ?? null) !== $from) {
                    return false;
                }
                $node->version = $next;
            }
            foreach (get_object_vars($node->slots) as $children) {
                if (!self::advance($children, $steps)) {
                    return false;
                }
            }
        }

        return true;
    }
}
