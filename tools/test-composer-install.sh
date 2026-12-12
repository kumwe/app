#!/usr/bin/env bash
# Exercise create-project's real terminal hook on a disposable MariaDB and Redis instance.
set -euo pipefail
umask 077

source_kind="${1:?Specify candidate or packagist}"
version="${2:?Specify an exact version without v}"
[[ "$version" =~ ^2\.[0-9]+\.[0-9]+(-[a-z]+\.[0-9]+)?$ ]] || exit 2
commit="$(git rev-parse HEAD)"
root="$PWD"
scratch="$(mktemp -d)"
cleanup() {
    if [[ -n "${server_pid:-}" ]]; then
        kill "$server_pid" 2>/dev/null || true
        wait "$server_pid" 2>/dev/null || true
    fi
    if [[ -n "${watcher_pid:-}" ]]; then
        kill "$watcher_pid" 2>/dev/null || true
        wait "$watcher_pid" 2>/dev/null || true
    fi
    rm -rf -- "$scratch"
}
trap cleanup EXIT

# No inherited Composer configuration, local repositories, deployment settings or CI credentials.
mkdir "$scratch/home"
clean=(env -i "PATH=$PATH" "HOME=$scratch/home" SHELL=/bin/bash)
for name in PHP_INI_SCAN_DIR PHPRC KUMWE_NATIVE_EXPECTED_TUPLE LD_LIBRARY_PATH SSL_CERT_FILE https_proxy HTTPS_PROXY; do
    if [[ -v "$name" && "${!name}" != *@* ]]; then clean+=("$name=${!name}"); fi
done
project=(composer create-project --no-plugins --no-dev --prefer-dist --no-progress --no-ansi --remove-vcs)
case "$source_kind" in
    candidate)
        git archive --format=zip --output="$scratch/candidate.zip" HEAD
        repository="$(jq -cn --arg url "file://$scratch/candidate.zip" --arg version "$version" \
            '{type:"package",package:{name:"kumwe/app",version:$version,type:"project",dist:{type:"zip",url:$url}}}')"
        project+=("--repository=$repository")
        ;;
    packagist)
        [[ "$(git rev-parse "refs/tags/v$version^{commit}")" == "$commit" ]]
        # Wait for the public index only. A failed install or login must fail the job immediately.
        for attempt in {1..25}; do
            if curl --fail --silent --show-error --max-time 15 https://repo.packagist.org/p2/kumwe/app.json \
                | jq -e --arg version "v$version" --arg commit "$commit" '
                    .packages["kumwe/app"][] | select(.version == $version and .dist.reference == $commit
                    and .dist.url == ("https://api.github.com/repos/kumwe/app/zipball/" + $commit))' >/dev/null; then
                break
            fi
            if (( attempt == 25 )); then
                echo "Packagist did not index kumwe/app v$version at $commit." >&2
                exit 1
            fi
            sleep 10
        done
        ;;
    *) exit 2 ;;
esac

cd "$scratch"
echo "Installing kumwe/app $version from $source_kind at $commit"
openssl rand -hex 24 | tr -d '\n' > administrator-password
email=installer@kumwe.test
printf -v command '%q ' "${project[@]}" kumwe/app installed "$version"
# Feed a real pseudo-terminal. Suppress echo from the start, keep the transcript private and
# never put the generated password on a command line or in a workflow artifact.
if ! timeout 8m "${clean[@]}" script --quiet --return --echo never --command "umask 022; exec $command" \
    /dev/null >install.log 2>&1 <<ANSWERS
https://localhost:18087
mariadb
blank
none
127.0.0.1
19333
kumwe_project
kumwe
kumwe_project
project_
disable
mariadb-12.3.2
127.0.0.1
19639

y
y
$email
Installer Administrator
$(<administrator-password)
ANSWERS
then
    # Report only known milestones. Composer and PHP errors may contain credentials.
    for marker in 'Created project in' 'Kumwe App configuration' 'Configuration written' 'Administrator email'; do
        if grep -Fq "$marker" install.log; then echo "Reached $marker"; fi
    done
    echo "Interactive create-project failed." >&2
    exit 1
fi
grep -Fq 'Kumwe is configured.' install.log
if grep -Fq -f administrator-password install.log installed/.env; then
    echo 'The administrator password was exposed.' >&2
    exit 1
fi

echo 'Checking the lock, release identity and generated production settings'
cd installed
cmp "$root/composer.lock" composer.lock
test -f vendor/autoload.php
test ! -L .env
test "$(stat -c %a .env)" = 600
"${clean[@]}" php -r '
    require "vendor/autoload.php";
    $config = Kumwe\App\Shared\Infrastructure\Configuration\Environment::fromGlobals();
    foreach ([
        "APP_ENV" => "production", "APP_BASE_URL" => "https://localhost:18087",
        "APP_TRUSTED_HOSTS" => "localhost", "KUMWE_RELEASE" => $argv[1],
        "KUMWE_SITE_CONTENT_PROFILE" => "blank", "KUMWE_BUSINESS_PROFILE" => "none",
        "DB_DRIVER" => "mariadb", "DB_NAME" => "kumwe_project", "DB_TABLE_PREFIX" => "project_",
        "DB_PORT" => "19333", "REDIS_PORT" => "19639",
    ] as $key => $expected) {
        if ($config->string($key) !== $expected) {
            throw new RuntimeException("Unexpected value for " . $key);
        }
    }
    // The PR also exercises the previous public version, whose installer predates isolated namespaces.
    if ($argv[2] === "candidate" || version_compare($argv[1], "2.0.0-rc.1", ">")) {
        $deployment = $config->string("KUMWE_DEPLOYMENT_ID");
        if (!preg_match("/^installation-[a-f0-9]{16}$/D", $deployment)
            || $config->string("REDIS_NAMESPACE") !== "kumwe." . $deployment
        ) {
            throw new RuntimeException("Expected a Redis namespace unique to this installation.");
        }
    }
    $secret = $config->string("APP_SECRET");
    $signing = $config->string("EXTENSION_RUNTIME_SIGNING_KEY");
    if ($secret === $signing || strlen($secret) < 48 || strlen($signing) < 48) {
        throw new RuntimeException("Expected independent generated secrets.");
    }
' "$version" "$source_kind"

# New processes must boot from the on-disk configuration alone.
"${clean[@]}" php bin/kumwe extension:runtime:watch --once >../startup.log 2>&1
"${clean[@]}" php bin/kumwe app:health >>../startup.log 2>&1
"${clean[@]}" php -S 127.0.0.1:18087 -t public public/index.php >../server.log 2>&1 &
server_pid=$!
base=http://localhost:18087
request() {
    curl --ipv4 --silent --show-error --max-time 20 --write-out '%{http_code}' --output ../body "$@"
}
echo 'Checking liveness and readiness'
[[ "$(request --retry 10 --retry-connrefused "$base/health/live")" == 200 ]]
[[ "$(request "$base/health/ready")" == 200 ]]
# Simulate a missing local marker on the disposable replica instead of sleeping through
# its 30-second expiry. Only the supervised watcher can restore it during this check.
marker=storage/cache/extensions.json.ready
mv "$marker" ../startup.ready
[[ "$(request "$base/health/ready")" == 503 ]]
"${clean[@]}" KUMWE_PROCESS_ID=runtime-watcher php bin/kumwe extension:runtime:watch --interval=1 \
    >../watcher.log 2>&1 &
watcher_pid=$!
wait_for_watcher() {
    local deadline=$((SECONDS + 15))
    while [[ ! -s "$marker" ]]; do
        if ! kill -0 "$watcher_pid" 2>/dev/null || (( SECONDS >= deadline )); then
            echo 'The runtime watcher failed to publish readiness.' >&2
            return 1
        fi
        sleep 0.2
    done
    [[ "$(request "$base/health/ready")" == 200 ]]
}
wait_for_watcher
echo 'Signing in with the new administrator and opening the protected editor'
[[ "$(request --cookie-jar ../cookies "$base/administrator/login")" == 200 ]]
sed -n 's/.*name="_csrf" value="\([^"]*\)".*/\1/p' ../body | tr -d '\n' >../csrf
test -s ../csrf
[[ "$(request --cookie ../cookies --cookie-jar ../cookies --data-urlencode '_csrf@../csrf' \
    --data-urlencode "email=$email" --data-urlencode 'password@../administrator-password' \
    "$base/administrator/login")" == 303 ]]
grep -q $'\tkumwe_administrator\t' ../cookies
[[ "$(request --cookie ../cookies "$base/administrator/content/new")" == 200 ]]
grep -q 'name="_csrf"' ../body
# A one-shot watcher would pass startup but leave the replica unready later.
mv "$marker" ../first-watch.ready
wait_for_watcher
echo "Verified interactive kumwe/app $version deployment from $source_kind."
