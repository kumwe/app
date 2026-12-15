# Install Kumwe in production

Use a stable release for production. The same deployment instructions let you evaluate an alpha,
beta or release candidate on a separate test site. You may need a fresh installation when testing
a newer build or moving to stable. The [upgrade guarantee](upgrade.md#upgrade-policy) starts with
installations of stable `2.0.0`.

Kumwe ships as versioned Docker images, a Composer project, and a release ZIP with Composer dependencies. All methods use PHP 8.5, the same CLI and migrations, and the same administrator. MariaDB LTS is the default database; MySQL 8.4 and PostgreSQL 17 are alternatives.

Each release ships compiled browser assets. No production server needs Node.js or npm. Browsers fetch the pinned
Studio editor and public enhancement module from jsDelivr by default. If external requests are blocked,
[configure a mirror](../configuration.md#studio-browser-assets) before enabling authoring.

Choose an immutable released version, verify it as described in [Release verification](release-verification.md), and keep site configuration outside source control.

## Docker images

This is the recommended reproducible deployment.

### 1. Prepare the release and secrets

Obtain `compose.production.yaml` from the matching signed release. On a **fresh installation only**, create four
independent secrets and an empty previous-key file outside the project. On an upgrade or restore, preserve
all existing secret files, including the retired signing keys used to verify earlier generations.

```bash
umask 077
install -d -m 0700 /srv/kumwe/secrets
openssl rand -base64 48 > /srv/kumwe/secrets/app-secret
openssl rand -base64 48 > /srv/kumwe/secrets/runtime-signing-key
printf '{}\n' > /srv/kumwe/secrets/runtime-previous-keys.json
openssl rand -base64 32 | tr -d '\n' > /srv/kumwe/secrets/database-password
openssl rand -base64 32 | tr -d '\n' > /srv/kumwe/secrets/redis-password
chmod 0600 /srv/kumwe/secrets/*
```

From the directory containing the verified `kumwe-release-manifest.json`, use Bash and `jq` to bind
the release and both image digests to that same manifest. Persist these settings in your protected
service environment.

```bash
set -euo pipefail
manifest=kumwe-release-manifest.json
release="$(jq -er '.release' "$manifest")"
[[ "$release" =~ ^2\.[0-9]+\.[0-9]+(-[a-z]+\.[1-9][0-9]*)?$ ]] || exit 1
app_image="$(jq -er '.images.application | .reference + "@" + .digest' "$manifest")"
web_image="$(jq -er '.images.web | .reference + "@" + .digest' "$manifest")"
export KUMWE_RELEASE="$release"
export KUMWE_APP_IMAGE_REF="$app_image"
export KUMWE_WEB_IMAGE_REF="$web_image"
export KUMWE_BASE_URL=https://cms.example.org
export KUMWE_TRUSTED_HOSTS=cms.example.org
export KUMWE_TRUSTED_PROXIES=10.20.0.10
export KUMWE_APP_SECRET_FILE=/srv/kumwe/secrets/app-secret
export KUMWE_RUNTIME_SIGNING_KEY_FILE=/srv/kumwe/secrets/runtime-signing-key
export KUMWE_RUNTIME_PREVIOUS_KEYS_FILE=/srv/kumwe/secrets/runtime-previous-keys.json
export KUMWE_DEPLOYMENT_ID=production-primary
export KUMWE_REPLICA_ID=cms-primary
export KUMWE_SITE_CONTENT_PROFILE=documentation
export KUMWE_BUSINESS_PROFILE=vdm
export KUMWE_DB_PASSWORD_FILE=/srv/kumwe/secrets/database-password
export KUMWE_REDIS_PASSWORD_FILE=/srv/kumwe/secrets/redis-password
```

Keep the digests with the deployment record. To select MySQL or PostgreSQL, add the coherent variables from [Deployment](deploy.md#database-choice).

The example above installs the default Kumwe documentation site and the separate VDM business demonstration. For a
clean production database with no example pages or business records, set both values before the first migration:

```bash
export KUMWE_SITE_CONTENT_PROFILE=blank
export KUMWE_BUSINESS_PROFILE=none
```

The named business profile takes precedence. Deployments using the legacy `KUMWE_BUSINESS_DEMO=false`
can keep it by leaving `KUMWE_BUSINESS_PROFILE` unset.

`placeholder` remains available as the compact legacy site-content choice. Profile selection is not a credential
bootstrap: no option creates a user, password, token, or secret. Create every production identity explicitly, as in
step 3 below.

Each dataset's choice is frozen independently when its first reconciliation passes validation and begins. Once
recorded, a later failure does not release it. Keep each recorded value stable in the service environment for every
subsequent migration. A mismatch is refused so an upgrade cannot silently switch datasets. To recover from an
accidental configuration change, restore the original values and rerun the migration;
customize installed examples through the normal administrator and business services instead of changing selectors.
On later releases, untouched site-content fixtures may advance or retire while operator changes remain untouched. VDM
definitions may advance only while untouched. Operators may edit runtime records normally; applied VDM manifest
create, relation, action, archive, and policy checkpoints are immutable, and later manifests may append new operations
but may not rewrite or remove an applied fixture.

### 2. Validate and start

```bash
docker compose -f compose.production.yaml config --quiet
docker compose -f compose.production.yaml pull
docker compose -f compose.production.yaml up -d --wait
docker compose -f compose.production.yaml ps
curl --fail --silent http://127.0.0.1:8080/health/ready
```

The one-shot `migrate` service applies the portable Doctrine schema and reconciles the frozen initial-data profiles
before `app` starts. The shared Compose environment passes both selectors to that service and every application
process. Enable the scheduler and the default and export workers for background processing.

```bash
docker compose -f compose.production.yaml --profile automation up -d --wait
docker compose -f compose.production.yaml --profile automation ps worker scheduler exports
```

The production deployment test verifies unattended report exports before and after restart. It also checks
that a scheduled job completes in one attempt and retains its ID and completion time across restart.

### 3. Create the owner

```bash
(
  set -euo pipefail
  IFS= read -r -s -p 'Owner password (at least 12 characters): ' owner_password
  printf '\n'
  printf %s "$owner_password" | docker compose -f compose.production.yaml run --rm -T --no-deps app sh -euc '
    umask 077
    password_file="$(mktemp)"
    trap '\''rm -f "$password_file"'\'' EXIT
    cat > "$password_file"
    php bin/kumwe user:create-admin \
      --email=owner@example.com \
      --name="Site owner" \
      --password-file="$password_file"
  '
)
```

The container creates the temporary password file under the service account in its in-memory `/tmp`.
The password travels through standard input and stays out of container arguments and environment variables.

Open the canonical `/administrator` URL, sign in, and follow [Administrator](../administration.md).

## Composer project

Choose an exact [published Kumwe App version](https://packagist.org/packages/kumwe/app) and provision
the [native computation runtime](native-runtime.md) pinned by **that version** before running Composer.
The published Docker images already include it. For a beta or release candidate, include the full
prerelease suffix. Run the following in a protected terminal as the deployment account:

```bash
read -r -p 'Exact Kumwe App version from Packagist: ' version
release="${version#v}"
[[ "$release" =~ ^2\.[0-9]+\.[0-9]+(-[a-z]+\.[1-9][0-9]*)?$ ]] || exit 1
composer create-project --no-dev --prefer-dist kumwe/app /srv/kumwe "$release"
```

The post-create hook asks for the canonical HTTPS URL, initial site-content and business-demo profiles,
MariaDB/MySQL/PostgreSQL connection, table prefix and Redis connection. It generates independent secrets
locally, assigns this installation a Redis namespace and writes `.env` with mode `0600`. Confirm the
migration and administrator prompts to run `database:migrate` and `user:create-admin` immediately.
Then [start the native services](#native-services) before routing traffic.

With `--no-interaction`, Composer installs the project without creating `.env`. Supply production
settings externally and run the two CLI commands, or finish setup in a protected terminal:

```bash
cd /srv/kumwe
php bin/kumwe-install
```

Running the installer again preserves an existing `.env`. If you deferred migration or administrator
creation, finish those steps through the CLI. The [Composer installation workflow](../../.github/workflows/composer-install.yml)
checks the source archive on packaging changes and verifies the exact public Packagist project after
publication. It starts the configured app in a fresh process and signs in with the administrator created
by the terminal prompts. A manual run takes the published version without the leading `v`.

Requirements for a native installation:

- Linux x86_64 with glibc and the exact `ext-kumwe_engine` version required by the selected project's `composer.json`;
- PHP 8.5 with all extensions required by `composer.json` and the PDO driver for the selected database (`pdo_mysql` for MariaDB/MySQL or `pdo_pgsql` for PostgreSQL);
- Composer 2 for installation and locked upgrades;
- a supported database and Redis 8 endpoint;
- writable `storage/` and `extensions/` for the PHP-FPM service account;
- a web server whose only document root is `/srv/kumwe/public`;
- a service supervisor for the runtime watcher, workers and scheduler.

Composer scripts never run with a web-server identity or an unrestricted database administrator account. After installation, remove interactive shell access that is not operationally required and protect `.env` from the web server and backups according to the site's secret policy.

## Release ZIP

The ZIP contains production dependencies and is intended for hosts that cannot run Composer on the server.

1. Download `kumwe-app-VERSION.zip`, `SHA256SUMS`, and the Cosign bundle from the GitHub release.
2. Verify the checksum, signature, and provenance.
3. Extract into a new versioned directory, never over a running release.
4. Run `php bin/kumwe-install` in a protected terminal.
5. Set the web document root to the extracted `public/` directory.
6. [Start the native services](#native-services) and run the [deployment acceptance](deploy.md#post-deployment-acceptance).

Example extraction:

```bash
read -r -p 'Verified ZIP release version including any prerelease suffix: ' version
release="${version#v}"
[[ "$release" =~ ^2\.[0-9]+\.[0-9]+(-[a-z]+\.[1-9][0-9]*)?$ ]] || exit 1
install -d -m 0750 "/srv/kumwe/releases/${release:?}"
unzip -q "kumwe-app-$release.zip" -d "/srv/kumwe/releases/$release"
cd "/srv/kumwe/releases/$release"
php bin/kumwe-install
```

Keep `.env`, media, extension packages, sessions, logs, and other persistent state outside disposable release directories where the host permits. Use an atomic symlink or release switch for upgrades.

## Native services

For Composer and ZIP deployments, run the following checks from each migrated release directory
as the PHP service account. Require both commands to succeed before admitting traffic.

```bash
php bin/kumwe extension:runtime:watch --once
php bin/kumwe app:health
```

Supervise the following command on **each web replica**. Use the web process's release directory,
configuration, replica identity and writable local runtime cache. Restart it on failure and switch it
with the web process on every deployment.

```bash
KUMWE_PROCESS_ID=runtime-watcher php bin/kumwe extension:runtime:watch --interval=10
```

The watcher verifies the runtime and refreshes a signed local marker. The startup check alone leaves
`/health/ready` returning 503 once that marker is over 30 seconds old. Check readiness through the proxy
at startup and again after the first 30 seconds. The production PHP-FPM image starts its own watcher.

Supervise `queue:work --queue=default`, `queue:work --queue=exports` and `schedule:run --loop` separately.
Add `integration:work` for durable integrations. Give every long-running service a distinct,
stable `KUMWE_PROCESS_ID`. Keep the deployment identity stable and use a distinct replica ID for each
concurrent replica.

Keep one stable `REDIS_NAMESPACE` across all processes and replicas of an installation. When independent
installations share a Redis database, give each a different namespace even if their SQL table prefixes
differ. The interactive installer sets this for new configurations. For existing or manually provisioned
sites, check the effective value before sharing Redis. An omitted value defaults to `kumwe.app`.
Coordinate any change across all processes during a maintenance window. A new prefix cannot see the
previous cache, rate limits or leases.

## Complete installation checklist

- `/health/live` and `/health/ready` succeed through the real proxy.
- The persisted content/business profile selections match the deployment environment and the chosen fixtures are present or absent as intended.
- The owner can sign in and a limited account is denied a forbidden route.
- A page can complete the workflow and render publicly.
- Menu, user/group, setting, extension, REST, MCP, worker, and scheduler smoke checks pass.
- Backup creation, backup verification, and clean-target recovery are exercised.
- Exact application, web, database, and Redis digests are recorded.

Continue with [Production deployment](deploy.md), [Monitoring](monitoring.md), and [Backup and restore](backup-restore.md).
