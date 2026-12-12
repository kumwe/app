#!/usr/bin/env bash
# Observe the deployed scheduler and worker through the authenticated automation CLI.
set -euo pipefail
umask 077
receipt="${KUMWE_ACCEPTANCE_WORK_ROOT:?}/automation-job.json"

compose() {
    docker compose --file compose.production.yaml --profile automation "$@"
}

automation() {
    # Expand the token file and CLI arguments in the container. Pass the secret only via stdin.
    # shellcheck disable=SC2016
    compose exec -T app /usr/local/bin/kumwe-entrypoint sh -euc '
        umask 077
        token_file="$(mktemp)"
        trap '\''rm -f "$token_file"'\'' EXIT
        cat > "$token_file"
        php bin/kumwe automation "$@" --site=default --token-file="$token_file"
    ' sh "$@" < "${KUMWE_ACCEPTANCE_CLI_TOKEN_FILE:?}"
}

create_schedule() {
    # Due immediately. Align the daily recurrence with the current UTC minute so the
    # next occurrence stays outside this run, even when it crosses midnight.
    automation create --name="$1" --queue="$2" --job=system.sessions.purge --payload='{}' \
        --cron="$(date -u +'%M %H * * *')" --timezone=UTC --first-run="$(date -u +%Y-%m-%dT%H:%M:00Z)" \
        | jq -er '.id | select(type == "string" and length > 0)'
}

read_job() {
    # Ignore unrelated maintenance jobs. Fail on duplicates, retries or a terminal failure.
    automation jobs --limit=500 | jq -ce --arg schedule "$1" --arg queue "$2" '
        [.items[] | select(.schedule_id == $schedule)]
        | if length == 0 then {status: "undispatched"}
          elif length != 1 then error("Multiple occurrences for schedule " + $schedule)
          else .[0]
            | if .queue != $queue or .job_type != "system.sessions.purge" then error("Unexpected job")
              elif .status == "pending" and .attempts == 0 then {status}
              elif .status == "reserved" and .attempts == 1 then {status}
              elif .status == "completed" and .attempts == 1
                and (.id | type == "string" and length > 0)
                and (.scheduled_for | type == "string" and length > 0)
                and (.completed_at | type == "string" and length > 0)
              then {schedule_id, id, status, attempts, scheduled_for, completed_at}
              else error("Unexpected job state for schedule " + $schedule + ": " + .status)
              end
          end'
}

daemon_instances() {
    docker inspect "$(compose ps -q scheduler)" "$(compose ps -q worker)" "$(compose ps -q exports)" \
        | jq -ce 'select(length == 3 and all(.[]; .State.Running)) | map([.Id, .State.StartedAt])'
}

if [[ "${1:-}" == verify ]]; then
    schedule="$(jq -er '.schedule_id' "$receipt")"
    job="$(read_job "$schedule" default)"
    [[ "$job" == "$(<"$receipt")" ]] || { echo "Completed job changed or disappeared after restart." >&2; exit 1; }
    echo "Verified persisted automation job $job"
    exit 0
fi
[[ "${1:-}" == exercise ]] || { echo 'Expected exercise or verify.' >&2; exit 1; }

# Preserve the isolated one-shot check before the daemons start.
compose stop worker scheduler exports
schedule="$(create_schedule deployment-acceptance deployment-acceptance)"
compose exec -T app /usr/local/bin/kumwe-entrypoint php bin/kumwe schedule:run
compose exec -T app /usr/local/bin/kumwe-entrypoint php bin/kumwe queue:work --queue=deployment-acceptance --once
read_job "$schedule" deployment-acceptance | jq -e 'select(.status == "completed")'

compose up --detach --wait worker scheduler exports
instances="$(daemon_instances)"
schedule="$(create_schedule deployment-daemons default)"
# The scheduler polls every 15 seconds. Allow several passes on a loaded runner.
deadline=$((SECONDS + 120))
while true; do
    job="$(read_job "$schedule" default)"
    if jq -e '.status == "completed"' <<< "$job" >/dev/null; then
        break
    fi
    if (( SECONDS >= deadline )); then
        echo "Timed out waiting for schedule $schedule. Last observed state: $job" >&2
        exit 1
    fi
    sleep 2
done
current="$(daemon_instances)"
[[ "$current" == "$instances" ]] || { echo "Automation services restarted during processing." >&2; exit 1; }
printf '%s\n' "$job" > "$receipt"
echo "Unattended automation completed $job"
