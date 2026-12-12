#!/usr/bin/env bash
# Operator hooks are executable paths, never shell strings. All hooks must fail closed.
set -Eeuo pipefail
umask 077
script_directory="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
source "$script_directory/recovery-common.sh"
fail() { recovery_fail "Kumwe backup cycle failed: $*"; }
# The cycle records the backup outcome as a whole: a snapshot that verified but never reached its offsite
# copy is a failed backup for recovery-point purposes, so the cycle's own exit decides the final record.
recovery_begin backup backup 'backup cycle'
[[ $# == 0 ]] || fail 'usage: backup-cycle.sh (configured by environment)'
for variable in KUMWE_BACKUP_QUIESCE_HOOK KUMWE_BACKUP_RESUME_HOOK KUMWE_BACKUP_OFFSITE_HOOK; do
    hook="${!variable:-}"
    [[ "$hook" == /* && -f "$hook" && -x "$hook" ]] || fail "$variable must name an executable absolute path"
done
[[ -n "${KUMWE_BACKUP_SIGNING_SECRET_KEY_FILE:-}" && -n "${KUMWE_BACKUP_SIGNING_PUBLIC_KEY_FILE:-}" ]] \
    || fail 'scheduled backups require signing and verification keys'
offsite_timeout="${KUMWE_BACKUP_OFFSITE_TIMEOUT_SECONDS:-3600}"
[[ "$offsite_timeout" =~ ^[1-9][0-9]{0,6}$ ]] || fail 'offsite timeout must be positive whole seconds'
command -v timeout >/dev/null || fail 'the offsite hook requires GNU timeout'
root="${KUMWE_BACKUP_DIR:?configure backup directory}"
[[ -d "$root" && ! -L "$root/.kumwe-cycle.lock" ]] || fail 'invalid backup root or cycle lock'
exec 8>>"$root/.kumwe-cycle.lock"
flock -n 8 || fail 'another scheduled backup cycle is running'
resume_writers() {
    "$KUMWE_BACKUP_RESUME_HOOK" || return 1
    recovery_log info 'Kumwe backup writers resumed.' outcome resumed \
        backup_quiesce_seconds "$((SECONDS - quiesce_started))"
}
resume() {
    local status=$?
    trap - EXIT
    resume_writers || status=1
    recovery_finish "$status"
    exit "$status"
}
quiesce_started=$SECONDS
trap resume EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
"$KUMWE_BACKUP_QUIESCE_HOOK"
export KUMWE_BACKUP_CONSISTENCY=quiesced
# Keep child diagnostics, but publishing its local success would reset the offsite freshness clock.
backup="$(KUMWE_OPERATIONS_STATUS_DIR='' bash "$script_directory/backup.sh")"
bash "$script_directory/restore-verify.sh" "$backup"
# The hook must copy AND verify the offsite copy, returning nonzero if either fails.
timeout --kill-after=30s "${offsite_timeout}s" "$KUMWE_BACKUP_OFFSITE_HOOK" "$backup"
resume_writers
trap 'recovery_finish $?' EXIT
bash "$script_directory/backup-retain.sh"
printf 'Backup cycle completed: %s\n' "$backup"
