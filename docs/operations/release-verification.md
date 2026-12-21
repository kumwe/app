# Verify a release

## Release identity and authority

Kumwe App 2.0 uses the `rc` channel. Start with a [published release](https://github.com/kumwe/app/releases)
and its signed manifest. For example, the [RC3 workflow](https://github.com/kumwe/app/actions/runs/49109170321)
qualified and published [`v2.0.0-rc.3`](https://github.com/kumwe/app/releases/tag/v2.0.0-rc.3).
These checks apply to the exact artifacts tested. The [upgrade policy](upgrade.md#upgrade-policy)
sets stable `2.0.0` as the first guaranteed source version. Publishing a candidate does not commit
Kumwe to supporting upgrades from it.

The continuous workflow selects the next `<base>-rc.<n>` for an untagged commit after successful
`master` push CI. The builder stamps that version into its distribution inputs and records
their digests. The working tree can still have RC1 defaults. Composer derives its version from the
Git tag. Leave `composer.json` without a version field.

For a stable transition, prepare one change that clears `channel` in `.github/release-channel.json`
and aligns `package.json`, both root entries in `package-lock.json`, `.env.example`, `bin/kumwe-install`,
`src/Kernel/Configuration/ConfigurationFactory.php` and both version arguments in `docker/php/Dockerfile`
to the stable base. Run `node tools/release-artifacts.mjs identity 2.0.0` and the release tooling
tests on that change. After maintainer acceptance and successful master CI, the maintainer can tag
the exact tested commit manually. Stable qualification runs against the tagged bytes.

The release workflow checks each of the following conditions.

- the workflow runs from the release tag, the requested tag and checked-out commit agree, and the
  commit is reachable from `master`;
- GitHub records that exact commit as the result of a merged, non-draft PR into `kumwe/app` `master`;
- complete `ci.yml` push CI succeeded on that exact `master` commit;
- no GitHub release already occupies the tag; existing version/commit image aliases either agree with
  the qualified digest or publication fails.

Maintainer merge is the acceptance prerequisite. A draft PR, a feature-branch workflow, a tag on an
unmerged head or a successful subset of CI cannot publish a release. A workflow dispatch must use the tag
as its workflow ref as well as its `tag` input.

## Build once, qualify, then publish

The release workflow keeps the source quality-contract lane and all existing deployment checks. Its
order is now:

1. Check merge authority and exact-source CI, run the release quality contract, build each image once,
   create one Composer source ZIP and one dependency-complete ZIP, scan and produce SBOMs.
2. Bind both image digests, both ZIP checksums, Composer repository metadata, SBOMs, lockfiles, native
   source declaration, compiled browser asset digests and the fixed Studio family into immutable
   `kumwe-release-manifest.json` (contract version `2.0.0`). Record the merged PR, source CI run and
   build run/attempt. Sign the image digests and `SHA256SUMS`, attest the actual distribution bytes
   and preserve them as one Actions candidate artifact.
3. Download and verify that signed candidate in the existing deployment workflow. Release-mode jobs
   must not rebuild. Deploy digest-pinned images on MariaDB, MySQL and PostgreSQL, retaining the
   existing HTTP/CLI/MCP, extension lifecycle, restart and backup/restore drills. Install the preserved
   ZIP and the preserved Composer source ZIP; compare both installed lockfiles with the source lock.
   Replay the production lock in a fresh vendor directory with Composer networking disabled.
   Compare the extracted Kumwe package files from both distributions with that installation and check
   the SDK pin. This covers App's own dependency set. The SDK's wider extraction graph has separate
   qualification. Verify image signatures, SBOM attestations and provenance against the exact workflow and commit.
4. Emit receipts only after each lane succeeds: distribution, three production deployments and three resilience lanes.
   Every receipt binds the same manifest digest, commit, version, workflow run and attempt. Missing,
   duplicate, failed, substituted or previous-attempt receipts refuse promotion.
5. Recheck authority, sign the checksum set including `kumwe-release-qualification.json`, attest the
   qualification record, copy the already qualified image manifests to release aliases and verify
   their digests did not change. Publish the preserved bytes with the selected release status.

Candidate registry tags are `candidate-<run>-<attempt>` and are created only after merge/CI authority
passes. Promotion checks the version and source commit aliases of both images against their digests.
Prereleases use only those aliases and GitHub `prerelease=true` and `latest=false`. Stable releases also
receive minor, major and `latest` aliases. Deploy the verified digests.

The signed manifest is never rewritten after qualification. The separately signed qualification record
references its digest. Four completed installation/deployment receipts and three resilience receipts prove those lanes; they do not by
themselves assert the independent review, isolation, proof portfolio, chaos programme or Gate B complete.
A failed attempt is not successful evidence. Re-running only publication with an earlier attempt's
receipts is refused; a new complete attempt must rebuild and requalify, and cannot replace published bytes.

## Verify downloaded artifacts

Download the complete asset set for a single release into an empty directory. Run the following
commands in the same Bash shell from that directory. Enter the version from the release you selected.

```bash
set -euo pipefail
read -r -p 'Release tag or version: ' version
version="${version#v}"
[[ "$version" =~ ^2\.[0-9]+\.[0-9]+(-[a-z]+\.[1-9][0-9]*)?$ ]] || exit 1
identity="https://github.com/kumwe/app/.github/workflows/release.yml@refs/tags/v$version"
cosign verify-blob --bundle SHA256SUMS.cosign.bundle \
  --certificate-identity="$identity" \
  --certificate-oidc-issuer=https://token.actions.githubusercontent.com SHA256SUMS
sha256sum --strict --check SHA256SUMS
jq -e --arg version "$version" '.release == $version and .source.commit == .authority.commit
  and .source.repository == "https://github.com/kumwe/app"' kumwe-release-manifest.json
```

Inspect the signed manifest's source commit, merged PR, build identity and artifact digests. Check that
all seven qualification receipts name this manifest's SHA-256 and the same run/attempt. The Studio
`record.release` must match every package in `record.packages`; compare `recordSha256` with the tagged
`resources/studio-contract/studio-release.json`. Check the compiled asset and input hashes against the
same source. Refuse a missing artifact, unexpected source or mismatched digest.

## Verify images and attestations

```bash
commit="$(jq -er '.source.commit' kumwe-release-manifest.json)"
for image in application web; do
  ref="$(jq -er --arg image "$image" '.images[$image] | .reference + "@" + .digest' kumwe-release-manifest.json)"
  cosign verify --certificate-identity="$identity" \
    --certificate-oidc-issuer=https://token.actions.githubusercontent.com "$ref"
  cosign verify-attestation --type cyclonedx --certificate-identity="$identity" \
    --certificate-oidc-issuer=https://token.actions.githubusercontent.com "$ref"
  gh attestation verify "oci://$ref" --repo kumwe/app \
    --signer-workflow kumwe/app/.github/workflows/release.yml --source-digest "$commit"
done
gh attestation verify "kumwe-app-$version.zip" --repo kumwe/app \
  --signer-workflow kumwe/app/.github/workflows/release.yml --source-digest "$commit"
gh attestation verify "kumwe-composer-$version.zip" --repo kumwe/app \
  --signer-workflow kumwe/app/.github/workflows/release.yml --source-digest "$commit"
```

Review the SBOM and scan evidence. A passing scan
records the artifact and vulnerability database at scan time, not absence of every vulnerability.

## Install the qualified Composer distribution

The published `composer-repository.json` binds the root package version, source reference and preserved
`kumwe-composer-<version>.zip` URL/checksum. After verifying it with the signed checksum set, use it as
the Composer repository. Provision the [native runtime](native-runtime.md) first.

```bash
repository="$(jq -cn --arg url "file://$PWD/composer-repository.json" '{type:"composer",url:$url}')"
composer create-project --no-dev --prefer-dist \
  --repository="$repository" kumwe/app ./kumwe "$version"
```

Preserve `composer.lock` and run `composer audit --locked --abandoned=fail`. Composer also checks the
source ZIP's SHA-1 transport checksum; the release signature independently binds its SHA-256.
The qualification lane changes only the URL to a local file containing those exact bytes. The generic
Packagist/GitHub-generated source ZIP is a different transport artifact; successful installation of it
must not be represented as qualification of these exact bytes.

## Publication prerequisites and remaining qualification

Signing uses the existing GitHub Actions OIDC identity with `id-token: write`, `attestations: write`,
`packages: write` and `contents: write`; no manually supplied signing key is required. Authority queries
also require `actions: read` and `pull-requests: read`. The reusable acceptance caller grants read-only
package/attestation access. The runner needs access to GHCR and
Sigstore. Repository and environment protections still apply. Check the release run and the final public
Packagist installation for the selected commit. The [status history](../roadmap/STATUS.md) separates
publication evidence from broader product assessments.

## Business-security acceptance

The commands in this section run in the controlled source-build and release-qualification environment. They
are not production installation or server-operation steps. Released images and archives already contain the
compiled browser assets; an installed Kumwe production runtime must contain and require neither Node.js nor
npm.

Before promotion, retain evidence from the supported-database matrix for owner-aware catalog synchronization,
deny-overrides policy evaluation, field-usage isolation, policy-before-pagination SQL, non-enumerating direct reads,
organization/workspace freshness, scoped token non-escalation, maker-checker quorum and replay, TOTP/recovery replay,
portal cookie and CSRF isolation, extension trust lifecycle, recovery-mode isolation, and accessible browser flows.
Run `composer qa`, `npm run check`, `npm run build`, and `npm run test:browser` from the exact release source and
repeat clean install, migration, backup, restore, and post-restore security acceptance for MariaDB, MySQL, and
PostgreSQL.

### Source licences and complete dependency evidence

`resources/release/license-policy.json` is the repository's finite source-distribution policy. It permits
Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC, MIT, MPL-2.0, PHP-3.01 and Unicode-3.0 with their notice and source
obligations. The OFL-1.1 allowance is limited to the ten listed Studio font packages at their exact
versions. The frontend check compares their upstream notices with `public/assets/fonts-LICENSES.txt`.
Missing, unknown or unreviewed compound declarations fail. This policy is an agent implementation
decision reviewed with the release change; maintainer merge accepts it without a separate configuration step.

`tools/source-sbom.sh` verifies the admitted native source archive checksum and embedded source file inventory,
then `tools/source-sbom.mjs` produces CycloneDX for **every** Composer production/development dependency and npm
production/development/optional-platform lock occurrence. Native binding, Engine, PCRE2, SLJIT, Unicode and
PHP-filter notices are embedded from those verified bytes. Changing the admitted native archive requires its
licence review pin to change too. The inventory preserves distribution URLs, source references and lock-entry
hashes, including the corresponding source locations for unmodified MPL browser modules. Upstream licence,
copyright and notice files remain part of installed packages; App never modifies vendor source.

The evaluation records the exact commit, inventory digest, policy digest, component decisions and result. The
security workflow retains it for 90 days on each tested commit, alongside the existing independent Syft
filesystem inventory, and attests successful master-push evidence using GitHub OIDC. Pull-request workflows
retain evidence without requiring privileged fork credentials. OS packages and workflow actions remain in
Syft's separate inventories and scans; this source policy does not claim their licences were evaluated.

Release builds publish the same three source evidence files as signed manifest subjects and build-provenance
subjects: `kumwe-source.cdx.json`, `kumwe-license-policy.json` and `kumwe-license-evaluation.json`. Image and
archive Syft SBOMs, image vulnerability scans, Cosign signatures and deployment qualification remain required.
An absent or changed licence evidence file invalidates the candidate digest set.

### Exact-artifact resilience and schema recovery

Each release additionally requires `resilience-mariadb`, `resilience-mysql` and `resilience-pgsql` receipts.
Every lane consumes the signed candidate once, installs its dependency-complete ZIP and Composer source ZIP,
and runs the same suite inside the application image by digest. Test code and a separate locked PHPUnit
installation are supplied as qualification harnesses; the App source and production dependency classmap come
from the artifact. A distinct Composer autoloader identity prevents the test framework from shadowing the
installed artifact. The image runs with a read-only root and explicitly writable state mounts.

`resources/release/qualification-drills.json` records each drill's client outcome, retryability, durable
assertions, related metric/alert, runbook, invariant, recovery action and wall-clock ceiling. Tests fail on
warnings, notices, deprecations, risky tests and skips. These runs use testing fixture configuration on isolated
server databases; the existing production topology, web-image, extension lifecycle, probe and backup/restore
lanes remain separate required evidence. Engine-specific migration tests exercise implicit-DDL forward recovery
on MariaDB/MySQL and transactional DDL rollback on PostgreSQL, plus the artifact's real migration replay and lock.

Before the preserved worker, database, Redis and replica-fairness faults, the harness creates 1,000 real queued
jobs and ages their fixture timestamps across 1–90 days. After those faults recover, four actual artifact workers
must overlap and drain every job exactly once within 180 seconds with no failed process, excess attempt or held
fence. This is a bounded queue recovery dataset; it does not claim simultaneous fault injection during an entire
mixed enterprise workload or a long-duration soak. Any observed deadlock or lost job fails qualification.

Each successful lane packages its raw JUnit, worker logs, observed counts/timings, drill catalogue and original
candidate manifest into `kumwe-resilience-ENGINE.zip`. Its receipt binds that ZIP's digest and size to the candidate
manifest and exact workflow run/attempt. The signed `kumwe-release-qualification.json` carries these evidence
subjects, and the final signed checksum set includes every published evidence ZIP. Failed or incomplete runs
retain diagnostics but cannot issue a success receipt. Local rehearsals are development evidence, never a
substitute for the post-merge hosted qualification of the published bytes.

### Published runtime reference bundle

`kumwe-documentation-VERSION.zip` ships the API artifacts, schema and package capability/SPI references,
interface patterns, SDK examples and compatibility fixtures, operator/security procedures, recovery/migration
and supported-envelope guides, and the exact commit's known residual records. Open `RELEASE-REFERENCE.md`
in that archive; `reference-index.json` contains the runtime input hashes, guide hashes, live-verified console
commands, MCP inventory/exclusions and each canonical verifier's result. The same JSON is published separately
as `kumwe-documentation-index.json`. Both files are subjects of the original candidate manifest, checksum
signature and build provenance; qualification and publication reuse their original bytes.

`resources/release/documentation.json` maps the P7-H reference groups to their runtime authorities. CI and the
release builder fail when a mapped input disappears, an operator guide names a removed console command, or
any existing extension, CLI, MCP, browser/machine, Studio, package-capability, interface, alert/runbook or
OpenAPI verifier detects drift. Those verifiers remain the contract authorities; the bundle generator does
not establish a competing contract or turn an outstanding acceptance entry into a delivered claim.
