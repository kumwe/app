# Upgrade Kumwe

## Upgrade policy

**Kumwe App guarantees upgrades from stable `2.0.0` onward.**
Subsequent stable releases must preserve existing installations and their
data through the documented upgrade path. Check the target release notes for required migration steps
and compatible PHP, database, Redis and extension versions.

Alpha, beta and release candidate (RC) builds are for testing. Upgrades between prereleases and
from a prerelease to `2.0.0` are best effort. A change may require a fresh installation. A passing
upgrade test covers the versions and data it exercised and creates no support commitment for that RC.

If you want to keep a test site's work, save the original release, keys and a
[verified backup](backup-restore.md). Rehearse on an isolated copy. If the target cannot use the
old data, keep the original intact and install the target separately. Never bypass a migration
checksum or force a saved layout to match a different renderer.

Kumwe uses forward-only Doctrine migrations serialized by a database-backed lock. Start from a
healthy installation. The prerelease notes below describe specific builds. The
[upgrade procedure](#procedure) covers the steps common to supported upgrades and rehearsals.

## Pre-stable 2.0 development reset

The canonical extraction of the extension manifest, package, runtime and author-facing SPI contracts into
`kumwe/extension-sdk` was an intentional ownership reset before the first 2.0 alpha. It changed the
self-checksums of these migration-ledger entries because their source now imports the canonical SDK types:

- `20260805040000_token_and_trust_lifecycles`
- `20260809010000_business_security_portal`
- `20260816010000_resource_ownership_scope`
- `20260817010000_interface_message_overrides`
- `20260821010000_period_posting_lock`
- `20260824020000_studio_host_sessions`

An installation made from an earlier, unsupported 2.0 development snapshot must be reinstalled from a clean
schema and its migration ledger established by the new baseline. Do not copy the old ledger forward or add
historical checksum exceptions. There is intentionally no legacy namespace loader, alias, remapping layer,
or dual App/SDK contract ownership.

## Configuration vocabulary

The current release recognises earlier spellings of `EXTENSIONS_CONFORMANCE_ADMISSION`. This setting
previously accepted `enforce`, `warn` and `off`. Both `enforce` and `warn` now select `scan`, so an
installation configured from the earlier example boots unchanged.
Update the value to `scan` at the next convenient edit. A spelling that was never documented still
stops the boot, because a typo must not silently select a default.

## Upgrade from RC1, RC2 or RC3

Retain the migration ledger and data. The reset above applies only to unsupported pre-alpha snapshots.
Reopen Studio after cutover because live sessions are bound to the application release. The built-in
theme keeps saved Blueprints usable across binary-only upgrades. The reviewed build recognises earlier stock theme
locks listed in [StudioBuiltInThemeRelease](../../src/Studio/Application/Composition/StudioBuiltInThemeRelease.php).
This requires the same site presentation and the reviewed renderer, page projections, templates and
public assets. Custom builds cannot inherit an earlier lock by reusing its release label. Signed
extension themes still require their exact trusted package coordinate.

Run `php bin/kumwe database:migrate` before reopening the site. The
[mixed layout migration](../studio-artifact-persistence.md) updates known field-only layout locks in
Blueprint heads and history so those layouts can also accept Studio blocks and design controls.
It preserves revision identities, authored nodes, field bindings and the native website layouts.

If a public-theme mismatch occurs, keep traffic closed and compare those inputs against the working
release. Restore the matching theme or explicitly migrate the design before retrying acceptance.
Never edit immutable Blueprint rows or override the application release to force a match.

### What the RC1 rehearsal checks

In the database matrix, CI checks out the pinned `v2.0.0-rc.1` source and installs its locked dependencies.
Each engine gets an isolated database with the complete RC1 migration ledger, encrypted business records,
relationships, audit data, approvals, sessions and scheduled work. The drill also compares both signed
Studio grids, the Blueprint head and its stored revision, and two Content revisions. The RC1 fixture
predicts the four hosted layout revision changes in the block lock and dependency list. The comparison
uses the candidate's stored bytes directly and requires every other byte to match.
The candidate runs the migration twice,
compares the retained state with the original manifest and exercises the upgraded application, including
a typed update and scheduled job. The rehearsal uses a distinct test release label. Run your own rehearsal
against a verified backup with the actual target artifacts, keys, extensions and site data before cutover.

## Procedure

1. Read the release notes and [verify](release-verification.md) signatures, checksums, provenance, SBOMs
   and both image digests. Check PHP, the [native runtime](native-runtime.md), database server line,
   Redis and every active extension against the target. Stage the complete release separately.
2. Close ingress and stop new scheduled work. Let active requests and jobs finish. Drain **all** replicas
   of the old scheduler, default worker, exports queue, integration runner and any custom workers.
   Stop old web processes and their runtime watchers. Prevent supervisors from restarting them.
3. With writes still closed, create and independently [verify a backup](backup-restore.md) under the
   **old** release identity. Keep the old artifacts, environment and key material available for recovery.
4. Set `KUMWE_RELEASE` to the verified target version without the leading `v` on the migration process,
   web replicas, watchers and workers. Retain site profile selections, deployment identity, secret keys
   and persistent volumes. Run the target migration once under the migration account.
5. Start the new application behind the closed ingress. Check `app:health`, HTTP liveness and readiness
   on each replica. Verify readiness again after 30 seconds to catch a stopped runtime watcher.
6. Start the target workers and scheduler. Follow [deployment acceptance](deploy.md#post-deployment-acceptance),
   including login, public rendering, a reversible draft edit, menu reads, denied access, API replay
   and scheduled work. Check the exports queue and any enabled integrations. Reopen traffic only after
   acceptance succeeds. Record deployed digests and retain the backup according to site policy.

### Process compatibility

Keep extension changes, trust-key rotation and revocations paused until every old process has exited.
Older binaries can use a different extension lifecycle lock scope or queue permit model. A worker
predating the per-site export budget can finish an uncharged export, and an older web process can serve
record browses without the target execution and byte limits. Avoid mixing these binaries.

### Compose

Use the same Compose project name and volume bindings across releases. Include any secret or deployment
overlays on every command. With the **old** configuration, stop the services actually deployed. RC1
included `worker` and `scheduler` under `automation`. Stop any separately supervised exports or integration
processes too. Allow enough time for in-flight work to finish and investigate any forced termination.

```bash
docker compose -f compose.production.yaml --profile automation stop scheduler
docker compose -f compose.production.yaml --profile automation stop worker web app
```

After the verified backup, load the **target** configuration. Set `KUMWE_APP_IMAGE_REF` and
`KUMWE_WEB_IMAGE_REF` to the verified image digests and check `KUMWE_RELEASE` before proceeding.
Leave the existing database and Redis running. The target `automation` profile includes `exports`.

```bash
set -euo pipefail
: "${KUMWE_RELEASE:?}" "${KUMWE_APP_IMAGE_REF:?}" "${KUMWE_WEB_IMAGE_REF:?}"
compose=(docker compose -f compose.production.yaml --profile automation)
"${compose[@]}" config --quiet
"${compose[@]}" pull app web
"${compose[@]}" run --rm --no-deps migrate
"${compose[@]}" up -d --no-deps --wait app web
"${compose[@]}" exec -T app /usr/local/bin/kumwe-entrypoint php bin/kumwe app:health
curl --fail --silent http://127.0.0.1:8080/health/live
curl --fail --silent http://127.0.0.1:8080/health/ready
sleep 31
curl --fail --silent http://127.0.0.1:8080/health/ready
"${compose[@]}" up -d --no-deps --wait worker scheduler exports
```

Only for deployments that process integration effects, also run
`docker compose -f compose.production.yaml --profile integration up -d --no-deps --wait integration`.
On subsequent upgrades, drain and stop `exports` with the other automation services and use
`docker compose -f compose.production.yaml --profile integration stop integration` before the backup.

### Composer and release ZIP

Stage a sibling directory with site configuration, secrets and persistent data outside the release tree.
Provision the target [native engine and independent compatibility tuple](native-runtime.md) for CLI and
FPM. Set `KUMWE_NATIVE_EXPECTED_TUPLE` to the matching read-only record and rebuild it if the PHP patch,
toolchain or engine changes. Run `php bin/kumwe database:migrate` from the staged directory. Switch the web
release link atomically and restart FPM. Follow the [native service checks](install.md#native-services)
and supervise `extension:runtime:watch` on each new web replica. Restart workers from the new directory,
including `queue:work --queue=exports` and, where enabled, `integration:work`.

## Failure handling

Schema migrations are forward-only. Do not attempt a down-migration against a live database. Keep writes closed and preserve logs. If the schema is healthy, deploy a compatible fixed application release. If durable state must be reverted, restore the verified pre-upgrade backup into an empty database and new media/extension targets, validate it in isolation, and then cut over.

Changing MariaDB, MySQL, or PostgreSQL engine is a data-migration project, not an ordinary Kumwe release upgrade. Rehearse logical export/import, type conversion, sequence/identity behavior, collation, timezones, extensions, query plans, and full acceptance tests before cutover.
