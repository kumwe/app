<?php

declare(strict_types=1);

namespace Kumwe\App\Extension\Contribution;

use InvalidArgumentException;
use Kumwe\App\Extension\Application\ExtensionExecutionGate;
use Kumwe\App\Extension\Application\Trust\RuntimePublicationMismatch;
use Kumwe\App\Extension\Application\Trust\TrustStore;
use Kumwe\App\Extension\Application\Trust\UntrustedPackage;
use Kumwe\App\Extension\Runtime\RuntimeCanonicalJson;
use Kumwe\Contribution\ContributionOwner;
use Kumwe\Contribution\ContributionSurface;
use Kumwe\Extension\Manifest\ManifestContributions;
use Kumwe\Extension\Spi\Contribution\StudioAuthoringTarget;

/**
 * Reconcile SDK authoring targets with the exact extension publication and live trust on every read.
 *
 * Ownership, duplicate rejection and removal use the shared declarative registry. The signed graph
 * supplies metadata only. It cannot install code or authorize access to a host resource.
 *
 * @since  2.0.0
 */
final class StudioAuthoringTargetRegistry implements ContributionSurface
{
    /**
     * Canonical manifest targets, including inventory-only declarations with no resident authority.
     *
     * @var    OwnedRuntimeContributionRegistry
     * @since  2.0.0
     */
    private readonly OwnedRuntimeContributionRegistry $definitions;

    /**
     * Host authority keyed by exact package owner, withdrawn with its declarations.
     *
     * @var    array<string, array{
     *             trust: TrustStore,
     *             execution: ExtensionExecutionGate,
     *             version: string,
     *             entry: array<string, mixed>,
     *             digest: string
     *         }>
     * @since  2.0.0
     */
    private array $releases = [];

    /**
     * Use the SDK's qualified target identifier policy on the data-only surface.
     *
     * @since  2.0.0
     */
    public function __construct()
    {
        $this->definitions = new OwnedRuntimeContributionRegistry('studio_authoring_target');
    }

    /**
     * Accept only the declarations from one canonical SDK graph and bind its exact publication if present.
     *
     * The SDK checks the owner namespace on each target, surface and resource type. A missing runtime
     * authority leaves only operator inventory. A different graph under the same owner is refused.
     *
     * @param   ManifestContributions      $manifest        SDK-owned declaration graph.
     * @param   ?TrustStore                $trust           Live package trust boundary.
     * @param   ?ExtensionExecutionGate    $execution       Resident generation authority.
     * @param   ?string                    $runtimeVersion  Published package version.
     * @param   array<string, mixed>|null  $runtimeEntry    Compiled runtime map entry.
     *
     * @return  void
     *
     * @throws  InvalidArgumentException  When the publication does not describe these exact declarations.
     *
     * @since   2.0.0
     */
    public function activate(
        ManifestContributions $manifest,
        ?TrustStore $trust,
        ?ExtensionExecutionGate $execution,
        ?string $runtimeVersion,
        ?array $runtimeEntry,
    ): void {
        $targets = $manifest->studioAuthoringTargets();
        if ($targets === []) {
            return;
        }
        $owner = $manifest->owner;
        $identifier = $owner->identifier();
        if (
            $runtimeEntry !== null
            && (
                ($runtimeEntry['identifier'] ?? null) !== $identifier
                || ($runtimeEntry['version'] ?? null) !== $runtimeVersion
                || ($runtimeEntry['manifest_schema'] ?? null) !== 7
                || RuntimeCanonicalJson::encode($runtimeEntry['contributions'] ?? null)
                    !== RuntimeCanonicalJson::encode($manifest->declarations())
            )
        ) {
            throw new InvalidArgumentException('The Studio authoring targets do not match the runtime publication.');
        }
        if ($this->definitions->ownedBy($owner) !== []) {
            throw new InvalidArgumentException('A Studio target owner must be withdrawn before reactivation.');
        }
        foreach ($targets as $target) {
            $this->definitions->register($owner, $target);
        }
        if ($trust === null || $execution === null || $runtimeVersion === null || $runtimeEntry === null) {
            return;
        }
        $this->releases[$identifier] = [
            'trust' => $trust,
            'execution' => $execution,
            'version' => $runtimeVersion,
            'entry' => $runtimeEntry,
            'digest' => hash('sha256', RuntimeCanonicalJson::encode($runtimeEntry)),
        ];
    }

    /**
     * Resolve one exact target under current trust without reading unrelated package authorities.
     *
     * @param   string  $identifier  Qualified target identifier selected by the host.
     *
     * @return  ?ActiveStudioAuthoringTarget  Trusted declaration, or null when absent or withdrawn.
     *
     * @since   2.0.0
     */
    public function find(string $identifier): ?ActiveStudioAuthoringTarget
    {
        return $this->resolve($identifier)[0] ?? null;
    }

    /**
     * Read all currently trusted declarations in deterministic identifier order.
     *
     * @return  list<ActiveStudioAuthoringTarget>  Metadata only, before any actor or resource decision.
     *
     * @since   2.0.0
     */
    public function active(): array
    {
        return $this->resolve(null);
    }

    /**
     * Project operator inventory, including inert metadata, without exposing the trust authority.
     *
     * @param   ContributionOwner  $owner  Package being inspected.
     *
     * @return  list<array<string, mixed>>  Signed canonical declarations.
     *
     * @since   2.0.0
     */
    public function ownedBy(ContributionOwner $owner): array
    {
        return $this->definitions->ownedBy($owner);
    }

    /**
     * Withdraw all declaration and authority state for a single package.
     *
     * @param   ContributionOwner  $owner  Package disabled, removed or distrusted.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function remove(ContributionOwner $owner): void
    {
        unset($this->releases[$owner->identifier()]);
        $this->definitions->remove($owner);
    }

    /**
     * Recheck each affected release once within this decision. Infrastructure failures propagate.
     *
     * @param   ?string  $identifier  Exact identifier to resolve, or null for all.
     *
     * @return  list<ActiveStudioAuthoringTarget>  Declarations trusted at this decision.
     *
     * @since   2.0.0
     */
    private function resolve(?string $identifier): array
    {
        $result = [];
        $trusted = [];
        foreach ($this->definitions->entries() as $entry) {
            $definition = $entry['definition'];
            if (
                !$definition instanceof StudioAuthoringTarget
                || ($identifier !== null && $definition->identifier() !== $identifier)
            ) {
                continue;
            }
            $owner = $entry['owner'];
            $package = $owner->identifier();
            $release = $this->releases[$package] ?? null;
            if ($release === null) {
                continue;
            }
            try {
                $trusted[$package] ??= $release['trust']->residentRuntimeTrusted(
                    $release['execution'],
                    $package,
                    $release['entry'],
                );
            } catch (UntrustedPackage | RuntimePublicationMismatch | InvalidArgumentException) {
                $trusted[$package] = false;
            }
            if ($trusted[$package]) {
                $result[] = new ActiveStudioAuthoringTarget(
                    $owner,
                    $release['version'],
                    $definition,
                    hash('sha256', $release['digest'] . "\0" . $definition->canonical),
                );
            }
        }

        return $result;
    }
}
