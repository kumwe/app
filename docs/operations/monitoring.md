# Monitoring and health

## Health contract

- `GET /health/live` reports HTTP-process liveness and does not query dependencies.
- `GET /health/ready` verifies the local runtime marker against the loaded generation. A missing or invalid
  marker returns 503, as does a marker older than 30 seconds. After database loss the last verified marker
  can remain fresh for that interval. A Redis outage alone can leave this endpoint green indefinitely.
- `php bin/kumwe app:health` checks the database, migration ledger, configured Redis connection,
  runtime authority and other configured readiness checks directly. A nonzero exit indicates failure.

On [native installations](install.md#native-services), supervise `extension:runtime:watch` on every web
replica. If liveness stays green while readiness fails shortly after startup, check that the watcher
is running and can update the web replica's local runtime cache. See the [runbook](runbooks.md).

Use readiness to admit traffic. Do not restart a healthy PHP process solely because a dependency is briefly unavailable; alert and investigate that dependency separately. Monitor Redis independently so authentication latency, memory pressure, eviction, and connection errors are visible before or alongside a readiness failure.

## Operator diagnostics

Administrators with the installation-wide `system.diagnostics.read` capability can open
`/administrator/diagnostics`, call `GET /api/v1/diagnostics?section=queues`, run
`php bin/kumwe app:diagnostics --site=default --token-file=/run/secrets/operator-token --section=queues`,
or use MCP tool `kumwe_operator_diagnostics_read`. Select `contention`, `queues`, `slow`, `backlog` or
`retention`; each uses the same authorization and bounded reader. The capability is never implied by
another one: ordinary site administration, automation or audit authority does not grant it.

Every answer declares its cost before it runs: `cost_class` (`engine_statistics` for contention and slow
queries, `bounded_probes` for the others), `statement_limit` (the most diagnostic SELECT statements the
section may run),
`statement_timeout_ms` (1,000 ms, enforced by the engine itself — MariaDB `max_statement_time`, MySQL
`MAX_EXECUTION_TIME`, PostgreSQL `statement_timeout`) and `statement_budget_ms`, their product. This is
the combined SELECT execution budget, not a wall-clock response deadline: connection setup, transaction
control, result transfer and PHP work add time outside it. Results are bounded too: at most 20 rows per
source (queues report three sources), 256 KiB per statement, sampled
queue and retention probes whose counts are lower bounds, the first 1,000 business definitions and the
100 most expensive statement digests. Unknown rates remain unknown, and retention drain uses the
configured duty cycle. Slow-query cost includes policy evaluation; it does not measure policy cost
separately. Rows carry only queue names, event types, consumer identifiers, table names, lock modes,
definition handles and ledger names; no raw SQL, identities or payloads are returned.

| Section | Statements (PostgreSQL / MariaDB / MySQL) | Engine source |
|---|---|---|
| `contention` | 1 / 1 / 2 | PostgreSQL `pg_locks` with row-lock waiters attributed to the tables they hold; MariaDB `information_schema.INNODB_LOCK_WAITS`; MySQL `performance_schema.data_lock_waits` |
| `queues` | 3 | Oldest pending or reserved `jobs`, `integration_outbox` and `integration_inbox` rows |
| `slow` | 3 / 4 / 4 | PostgreSQL `pg_stat_statements`; MariaDB and MySQL `performance_schema.events_statements_summary_by_digest` |
| `backlog`, `retention` | 1 + 5 per declared ledger | The bounded retention observer |

A source that cannot answer says why in `status_reason`, never as an empty healthy system:
`engine_unsupported` (no statistics branch for this engine; nothing runs), `statement_statistics_off`
(MySQL or MariaDB `performance_schema` is off, the `statements_digest` consumer is disabled, or PostgreSQL
has no `pg_stat_statements` extension), `source_unreadable` (the role lacks access — MariaDB lock views need
`PROCESS` — or the database is unreachable), or, with status `budget_exceeded`, `time` or `bytes`. Reads do
not change data, the console exits `1` unless the answer is available, and HTTP responses are not cached.

### An unavailable statistics source in Docker

The authenticated Diagnostics page remains usable when an optional engine source is unavailable.
Normal database reads and writes do not prove that the application account can read engine statistics.
`source_unreadable` also covers rejected queries and connection failures; the reader deliberately does
not return or log the original driver exception. Do not infer the cause from this status alone.

Investigate from the deployed application, using its configured database account:

1. Record the running `app` image ID/digest and release, and the database image and actual server version.
   Map the application digest to its verified release manifest for the source commit. A checkout's commit
   or a mutable image tag does not establish the revision running in the container.
2. Open Diagnostics with an authorized administrator, or run `app:diagnostics` inside the `app` container
   with an existing operator token. Record `engine`, `status` and `status_reason`. In production Compose,
   invoke PHP through `/usr/local/bin/kumwe-entrypoint`, as the health check does, so it reads the mounted
   secrets and drops to the runtime user. A successful database-root probe does not verify application access.
3. Use the same configured database credentials to check the source below and review the effective grants.
   Keep credentials, authentication hashes and raw statement text out of issue comments. If the source is
   readable but the bounded diagnostic still fails, retain only the SQLSTATE/error code for investigation.

| Engine | Contention access | Slow-query prerequisites |
|---|---|---|
| MariaDB | The `information_schema.INNODB_LOCK_WAITS` and `INNODB_LOCKS` sources require server-level `PROCESS`. The default Docker application user receives database-scoped grants, which do not include it. | Enable `performance_schema` at server startup, enable the `statements_digest` consumer and statement instrumentation, and permit `SELECT` on `performance_schema.setup_consumers` and `events_statements_summary_by_digest`. |
| MySQL 8.4 | Enable `performance_schema` and permit `SELECT` on `performance_schema.data_lock_waits` and `data_locks`. These sources do not require `PROCESS`. | Enable statement instrumentation and the `statements_digest` consumer, and permit `SELECT` on `performance_schema.setup_consumers` and `events_statements_summary_by_digest`. |
| PostgreSQL 17 | `pg_locks` and the general session/database properties used from `pg_stat_activity` are readable by an ordinary application role. | Preload `pg_stat_statements`, restart the server, and install the extension in the application database. Keep query identifiers and statement tracking enabled; other roles' statement text is restricted without `pg_read_all_stats`. |

Statistics privileges are optional deployment choices. MariaDB `PROCESS` and PostgreSQL
`pg_read_all_stats` expose information across the server; evaluate that scope before granting them.
Kumwe does not grant them automatically. When the deployment intentionally withholds access, an
unavailable contention or slow-query result is expected, while queues and retention can remain available.
Database users and grants persist in Docker volumes: changing initialization environment variables or
recreating a container does not update an existing account. Apply any approved grant/configuration change
to the existing database, then repeat the probe with the application account.

The database CI matrix exercises the reader with its configured application account on all three engines.
An unavailable result in those default service configurations verifies safe handling, not a reporter's
server, grants or optional statistics setup. Record inaccessible deployment verification as pending.

See the engine references for [MariaDB lock access](https://mariadb.com/docs/server/reference/system-tables/information-schema/information-schema-tables/information-schema-innodb-tables/information-schema-innodb_lock_waits-table),
[MariaDB Docker initialization](https://mariadb.com/docs/server/server-management/automated-mariadb-deployment-and-administration/docker-and-mariadb/mariadb-server-docker-official-image-environment-variables),
[MySQL lock access](https://dev.mysql.com/doc/refman/8.4/en/performance-schema-data-lock-waits-table.html),
and [PostgreSQL statement statistics](https://www.postgresql.org/docs/17/pgstatstatements.html).

## Minimum signals

Collect and alert on:

- external HTTP availability, latency, 4xx/5xx rate, and TLS expiry;
- PHP-FPM workers, saturation, memory, restarts, and request duration;
- database connections, locks, slow queries, storage, replication, and backup age;
- Redis availability, authentication failures, memory, eviction, persistence, and command latency;
- queue depth and oldest age, retries, failed jobs, expired leases, heartbeat freshness, and scheduler lag;
- integration outbox pending age, dispatch latency, retries, terminal failures, expired leases, replays, and
  retention backlog;
- integration inbox unavailable, reordered, duplicate, and poison outcomes, checkpoint gaps, pending age, and
  consumer handler/runtime generation;
- long-running process age and status, overdue timer/command/compensation work, and cancellation/version conflicts;
- projection lag, active/rebuild generation and checksum, report row-cap/authorization refusals, export queue age,
  artifact expiry, generation/download failures, and checksum mismatches;
- administrator authentication failures, token failures, permission denials, and rate-limit decisions;
- extension activation/reconciliation failures, runtime-map generation, and stale web/worker/scheduler exits;
- last successful backup verification and clean-target restore drill.

Define engine-specific database dashboards for MariaDB, MySQL, or PostgreSQL while keeping the application-level service objectives the same.

## Metrics

Kumwe exposes a Prometheus text exposition (`text/plain; version=0.0.4`) on `GET /metrics`. The format is
a pull format every mainstream collector already reads — Prometheus, the OpenTelemetry Collector's
`prometheus` receiver, Grafana Agent, Datadog's OpenMetrics check, VictoriaMetrics — so it costs Kumwe no
vendor dependency and costs you no adapter. Nothing is pushed: a scrape that does not happen is a gap in
your monitoring, never a stall in the application.

### Turning it on, and keeping it private

The endpoint ships **off**. `config/observability.php` declares `metrics.enabled` false and
`metrics.public` false, and those are the shipped defaults.

| State | What `/metrics` answers |
|---|---|
| `KUMWE_METRICS_ENABLED` unset or false | `404`, with no body. The surface is invisible. |
| Enabled, `metrics.public` false, no `KUMWE_METRICS_TOKEN` | `404`. A misconfigured deployment does not advertise that a metrics surface exists. |
| Enabled, token set, wrong or absent credential | `401` with `WWW-Authenticate: Bearer`, no body. |
| Enabled, token set, correct credential | `200` with the exposition. |

Set `KUMWE_METRICS_TOKEN` (or `KUMWE_METRICS_TOKEN_FILE`) to at least 32 random bytes and give it to the
scraper as `Authorization: Bearer …`. The comparison is constant-time and the token is never logged.

A shared token is the control the application can enforce; it is not a substitute for keeping the port off
the public internet. Do both. Network isolation alone was rejected as the only control because nothing in
the application can verify it, so a single misconfigured ingress would fail open. Reusing Kumwe's own
access tokens was rejected because it would put a database query and a capability check on the one path
that must keep answering while the database is what is going wrong.

### What is exposed

Counters and histograms, accumulated across requests in Redis:

- `kumwe_http_requests_total{method,status}` — the 5xx-rate source.
- `kumwe_http_request_duration_seconds{method}` — histogram; use `histogram_quantile` over `_bucket`.

Gauges, recomputed from the durable rows on each scrape:

- `kumwe_build_info{release,runtime}`, `kumwe_ready`;
- `kumwe_jobs_pending`, `kumwe_jobs_due`, `kumwe_jobs_oldest_due_age_seconds`, `kumwe_jobs_lease_expired`,
  `kumwe_jobs_dead`, `kumwe_jobs_dead_lettered`;
- `kumwe_workers_registered`, `kumwe_worker_heartbeat_age_seconds`;
- `kumwe_schedules_due`, `kumwe_scheduler_lag_seconds`;
- `kumwe_outbox_pending`, `kumwe_outbox_oldest_pending_age_seconds`, `kumwe_outbox_dead`;
- `kumwe_inbox_pending`, `kumwe_inbox_oldest_pending_age_seconds`, `kumwe_inbox_poison`;
- `kumwe_process_work_overdue`, `kumwe_process_work_oldest_overdue_age_seconds`;
- `kumwe_export_queue_depth`, `kumwe_export_artifacts_expired`;
- `kumwe_metrics_scrape_duration_seconds`, `kumwe_metrics_collection_failed`;
- per `store` (a closed enumeration of eleven hot ledgers): `kumwe_retention_ingest_rows_per_second`,
  `kumwe_retention_expiry_rows_per_second`, `kumwe_retention_drain_rows_per_second`,
  `kumwe_retention_backlog_rows`, `kumwe_retention_oldest_age_seconds`,
  `kumwe_retention_forecast_seconds_to_capacity`, the counter `kumwe_retention_drained_rows_total`, and the
  unlabelled `kumwe_retention_readiness`. See [Retention](retention.md).

Operational gauges, read on each scrape from the replica itself:

- `kumwe_recovery_last_success_timestamp_seconds{operation}` and
  `kumwe_recovery_last_failure_timestamp_seconds{operation}` for `backup`, `restore_verify` and `restore` — Unix
  time of each recorded outcome, or `0` if absent. Success time drives the backup age alert.
- `kumwe_recovery_last_attempt_failed{operation}` — `1` when the most recent completed attempt failed,
  otherwise `0`. The failure alerts use this [recorded outcome](#recovery-outcomes-on-the-metrics-endpoint)
  even when success and failure occurred in the same second.
- `kumwe_storage_free_bytes{volume}` and `kumwe_storage_capacity_bytes{volume}` for the `storage`, `media` and
  `private` volumes under the installation's `storage/` directory — the nearly-full and disk-forecast source.
- `kumwe_extension_runtime_trusted` — `1` when the replica serves a verified, signed extension runtime.
- `kumwe_extension_revocation_feed_stale` and `kumwe_extension_revocation_feed_failures` — whether the signing-key
  revocation feed is older than its window, and its consecutive fetch failures.

Security and consumer counters, accumulated in Redis like the HTTP ones:

- `kumwe_security_events_total{event}` — `authentication_failed`, `authentication_throttled`, `token_rejected`
  and `permission_denied`. They are counted where the decision is taken (the sign-in rate limiter, the access
  token verifier, the authorization gateway), never parsed back out of logs.
- `kumwe_consumer_settlements_total{outcome}` — inbox receipts `completed`, `retried` or `dead`, beside the
  queue's own `kumwe_queue_settlements_total{outcome}`. Business dashboards count completions; retries are
  transport cost and live on their own dashboard.

`kumwe_metrics_collection_failed` is the one to wire first. It reports that the endpoint answered but
could not read the durable gauges, which is the difference between "the queue is empty" and "I cannot see
the queue".

### Cardinality is a correctness property

Every label a Kumwe metric can carry is enumerated in `src/Infrastructure/Observability/MetricCatalog.php`,
and any value outside its enumeration folds into `other`. The whole exposition is bounded to fewer than 256
time series regardless of traffic, and a unit test re-checks that bound on every change. The alert rules and
dashboards are held to the same rule: `composer observability:rules` refuses any expression that selects,
groups by or matches a label outside its closed enumeration, and any alert whose expression could yield more
than 32 series.

There is deliberately **no** `path`, `route`, `site`, `user`, `record` or `tenant` label anywhere. A path
label on this application would publish every business record identifier ever requested and mint a
permanent time series for each. Correlation, event, process and artifact identifiers belong in structured
log fields, which expire; a metric label does not. `config/observability.php` records the forbidden-label
policy and the metric catalogue refuses at boot any metric that violates it.

Queue depth answers *whether* something is stuck. The durable rows and the integration operations surface
answer *which* one.

### Cost

Recording a response costs two pipelined Redis round trips: one for the counter, one covering the
histogram's bucket, sum and count together. Measured on a local Redis over TCP that is **≈0.19 ms per
response**, against **≈0.0001 ms** with metrics off, where the recorder is a no-op and the cost is one
method call into an empty body. Reading every stored series back for a scrape measured ≈0.15 ms. Treat
these as order-of-magnitude figures from a development machine, not a benchmark — the point is that the
enabled cost is a fraction of a millisecond and the disabled cost is nothing.

A scrape is a fixed number of bounded aggregates over indexes the claim path already maintains, so it does
not grow with table size — ≈2.7 ms for all twenty-four gauges against a local MariaDB. It publishes its own
duration as `kumwe_metrics_scrape_duration_seconds`; alert on that if you want to know when that
assumption stops holding.

The metrics recorder tolerates Redis failures. Monitor Redis separately and use `php bin/kumwe app:health`
to check connectivity from the application.

### Alerting rules

`deploy/observability/alerts.yaml` ships 45 loadable Prometheus rules, with concrete thresholds, for
availability, latency, errors, saturation, lock waits, deadlocks and transaction retries, queue, outbox and
inbox age, retention drain, backup age, restore failure, replica lag, the disk forecast, extension trust and
security events. Load it beside a scrape job named `kumwe` for `/metrics` and the synthetic probe's textfile.
Treat the thresholds as starting points and tune the `for` durations before the numbers.

Every rule carries exactly two labels, from closed vocabularies:

- `severity` — `page` (ten rules: someone must act now) or `ticket` (it will be worse tomorrow, not tonight);
- `component` — `availability`, `http`, `database`, `queue`, `integration`, `reporting`, `retention`,
  `recovery`, `storage`, `extension`, `security` or `observability`.

And four annotations: `summary`, `description`, `runbook` — a link to the alert's own section of
[the runbooks](runbooks.md) — and `caught`, the concrete failure the rule would have caught, because an alert
nobody can act on trains an on-call rotation to ignore the page that matters. Durable signals (queues,
outbox, inbox, retention, recovery) read the same database from every replica, so their rules aggregate with
`max()` and page once per installation; per-process signals (scrape, readiness, trust, storage) keep
`instance` so the page names the replica.

`deploy/observability/alertmanager.yaml` carries the nine inhibition rules to merge into your Alertmanager
configuration: a replica that cannot be scraped mutes its own readiness, trust and storage alerts; an untrusted
runtime mutes the readiness failure it causes on the same replica; a metrics collection failure mutes every
alert computed from the durable gauges it could not read; no live worker mutes the queue, export and retention
backlogs it explains; a critical error rate mutes the elevated one; a stale backup mutes the failing-backup
ticket; a nearly full volume mutes its own forecast; an authentication burst mutes the throttling it causes;
and a failing `liveness` probe check mutes the probe's other checks. Every `equal` label exists on both the
source and the target alert — a label absent from both compares equal and would mute unrelated alerts.

Three gates keep the rules honest:

- `composer observability:rules` (in `composer qa` and the CI quality job, offline) parses the rules with a
  strict YAML reader and a PromQL parser and refuses: an expression over a series Kumwe does not emit, a label
  outside its enumeration, a matcher value the label can never take, a counter function over a gauge or the
  reverse, more than 32 series per alert, an annotation template naming a label the expression drops, a
  runbook link that is not the alert's own section, an inhibition whose `equal` labels one side lacks, a
  dashboard query failing the same checks, a business panel counting retries, a page alert without exactly one
  drill, and a stale generated promtool file.
- `promtool test rules deploy/observability/tests/alerts.test.yaml` — generated from
  `deploy/observability/tests/scenarios.json` — proves every rule quiet on a healthy series, firing on the
  failure it names with its exact labels and annotations, and clear again after recovery.
- The [alert drills](#alert-drills) induce each page condition in the real application.

### Dashboards

`deploy/observability/dashboards/` holds three Grafana dashboards over the same metrics; each asks for its
Prometheus data source through a `datasource` template variable when imported:

- **Kumwe — business operations** — requests and successful responses, request latency, document and record
  commits, committed transactions, jobs completed, events delivered and sequenced, and delivery age. Only
  completed work is counted here, so a retry storm cannot make the business look busier.
- **Kumwe — transport and retries** — job attempts retried or buried and the retry ratio, outbox dispatches and
  inbox consumptions retried, dead or poisoned, dead letters waiting for an operator, expired leases, rolled-back
  transactions, deadlocks and lock timeouts, the oldest waiting work and backlog depth: the cost of getting the
  business work done.
- **Kumwe — platform health** — one row per page family, each panel titled with the alerts it explains:
  availability (readiness, the synthetic probe, the error ratio, release skew, worker liveness, scheduler lag),
  saturation (database connections, replica lag, scrape cost), recovery and storage (backup and restore age,
  free storage, retention age and forecast), and trust and security (extension runtime trust, security events).

The rule gate checks every panel query exactly like an alert expression, and refuses a retry or rollback
series on the business dashboard.

### Synthetic probes

Internal gauges answer "is the application healthy"; they cannot see an ingress serving an expired certificate
or a trusted-host list that rejects the public name. `tools/synthetic-probe.php` checks the deployment from
outside, read-only, the way a visitor and a scraper do:

```bash
php tools/synthetic-probe.php --base-url=https://www.example.org \
    --metrics-token-file=/run/secrets/kumwe-metrics-token --api-token-file=/run/secrets/kumwe-probe-token \
    --textfile=/var/lib/node_exporter/textfile/kumwe_probe.prom
```

| Check | Passes when |
|---|---|
| `liveness` | `GET /health/live` answers 200 |
| `readiness` | `GET /health/ready` answers 200 |
| `public_page` | the public page answers 200 with a body and echoes the probe's `X-Request-ID` and W3C `traceparent` |
| `metrics` | with `--metrics-token-file`, `/metrics` refuses an anonymous scrape (401 or 404) and serves the credentialed one |
| `api` | with `--api-token-file`, an authenticated read of `/api/v1/content` answers 200 with JSON |

Run it every minute from a host outside the deployment (a cron entry or a systemd timer beside node_exporter).
Each check prints one JSON line; the exit status is 0 when every check passed, 1 when one failed and 64 for a
usage error. `--textfile` writes `kumwe_probe_success{check}`, `kumwe_probe_duration_seconds{check}` and
`kumwe_probe_last_run_timestamp_seconds` atomically for node_exporter's textfile collector; the probe's
requests carry the `Kumwe-Synthetic-Probe/1` user agent so they are recognisable in access logs. The read token
should be a dedicated read-only token. `KumweSyntheticProbeFailing` pages on a failing check and
`KumweSyntheticProbeStale` tickets when the probe itself stops reporting.

### Recovery outcomes on the metrics endpoint

`tools/backup.sh`, `tools/backup-cycle.sh`, `tools/restore-verify.sh` and `tools/restore.sh` record the outcome
of every run as `<operation>.json` (`kumwe-operation-status/v1`) in `KUMWE_OPERATIONS_STATUS_DIR`. Point that
variable at the application's `storage/operations` directory — shared with the web containers when the tools
run in their own — and the metrics endpoint publishes the recovery gauges above on the next scrape. The status
file is written atomically, holds only timestamps, the outcome, the release and the run's correlation identifier,
and is refused if it is a symbolic link or larger than 64 KiB. Without it the gauges read `0` and
`KumweBackupStale` pages fifteen minutes after the rules are loaded: a backup that is not recorded is
indistinguishable from one that did not happen.

In a scheduled cycle only the parent writes `backup.json`. Local snapshot creation still emits diagnostic
logs. Failed offsite verification leaves the previous success time intact. A standalone `backup.sh` reports
a local snapshot when given a status directory. For ad hoc local copies, unset `KUMWE_OPERATIONS_STATUS_DIR`
or use a separate directory so a manual snapshot cannot clear an offsite alert.

### Alert drills

Every page-severity alert has an automated operator drill, `tools/alert-drill.php`, which the
**Observability drills** workflow (`.github/workflows/observability.yml`) runs on MariaDB and PostgreSQL for
every change. `bash tools/alert-drill.sh` runs the same thing locally: it fetches the pinned promtool and
amtool releases (verifying their SHA-256), runs the offline gate, `promtool check rules`, the promtool
scenarios and `amtool check-config`, then the drills. Point `DB_*` at a disposable database first; the
drills restore what they change but they do change it.

Each drill starts the real application (PHP's built-in server in front of the real front controller, the
runtime watcher, and a worker when it needs one), observes the healthy replica through real scrapes of the
protected `/metrics` endpoint, induces the condition, observes it for longer than the rule's `for:`, performs
the recovery the alert's runbook section prescribes, and observes again:

| Drill | Alert | Induced condition | Recovery |
|---|---|---|---|
| `scrape-target-down` | `KumweScrapeTargetDown` | the web server is stopped | start it |
| `readiness-failing` | `KumweReadinessFailing` | the runtime watcher stops until the readiness marker ages out | materialize, restart the watcher |
| `synthetic-probe-failing` | `KumweSyntheticProbeFailing` | `APP_TRUSTED_HOSTS` drops the public name the probe uses | restore the list |
| `server-error-rate-critical` | `KumweServerErrorRateCritical` | a second replica with a wrong `DB_TABLE_PREFIX` takes half the traffic | redeploy it correctly |
| `no-live-worker` | `KumweNoLiveWorker` | the only worker drains on `SIGTERM` | start `queue:work` |
| `extension-runtime-untrusted` | `KumweExtensionRuntimeUntrusted` | the signed runtime map is altered with the watcher stopped | `extension:runtime:materialize` |
| `authentication-failure-burst` | `KumweAuthenticationFailureBurst` | fifteen failed sign-ins a minute across distinct accounts | the burst stops |
| `backup-stale` | `KumweBackupStale` | a real backup, then one the database refuses, then three hours with none | a real `tools/backup.sh` |
| `restore-failed` | `KumweRestoreFailed` | `tools/restore-verify.sh` refuses a tampered real snapshot | verify the intact snapshot |
| `storage-nearly-full` | `KumweStorageNearlyFull` | the media volume (a 64 MiB tmpfs in CI) is filled to 2% free | delete the fill |

The drill cannot wait five minutes for every `for:` clause, so each scrape is placed one evaluation interval
apart on a synthetic clock and the whole timeline is replayed to `promtool test rules` against the committed
`alerts.yaml`: the alert must be quiet on the healthy scrapes, firing with its exact labels and its `runbook`
annotation after the induced ones, and quiet again after recovery. What is replayed is what was scraped —
a failed scrape becomes `up == 0`, a vanished series gets a staleness marker, and recorded timestamps keep
their real age. Only `backup-stale` lets synthetic time pass without new scrapes, holding the last real one
for three hours and twenty minutes, because that is the condition. The drill also requires the alert's
runbook section to name it and to prescribe, in its **Act** step, the recovery it performed, so a runbook
that drifts from what works fails the build as surely as a rule that stops firing.

Evidence is `build/observability/drills.json` (`kumwe-alert-drills/v1`: per drill the induced condition, the
recovery, the runbook section, the healthy, firing and cleared instants, the phases, promtool's verdict) plus
each drill's promtool fixture under `build/observability/drills/`, retained as the `alert-drills-<engine>`
workflow artifact.

## Logs

Kumwe writes one JSON object per line to `php://stderr` through Monolog. Collect container or process logs
off-host with retention, integrity controls, and restricted access.

`config/observability.php` is the contract *and* the runtime behaviour — it is loaded at boot by
`ObservabilityContract` and nothing else reads it, so changing the declaration changes what the process
writes, and a declaration the runtime cannot honour stops the boot. A line looks like this:

```json
{"message":"Integration event dispatch failed.","context":{"event_id":"0199…","correlation_id":"7f3c…",
"causation_id":"0199…","transport":"acme.queue","attempt":3,"classification":"transient",
"will_retry":true,"exception":{"class":"RuntimeException","message":"could not connect to
pgsql://[redacted]@db:5432/app","code":0,"file":"…/DoctrineConnectionFactory.php","line":61},
"request_id":"7f3c…","release":"2.4.1","runtime":"console","outcome":"failure"},"level":300,
"level_name":"WARNING","channel":"kumwe","datetime":"2026-08-14T09:31:02.114+00:00"}
```

Three things are guaranteed on every line and worth relying on when you build queries:

- **`correlation_id`** — the same value across the HTTP request, the jobs it queued, the outbox events it
  produced and the consumers that handled them, so one business operation is `grep`-able end to end.
  `causation_id` names the event or request that directly caused this one. Both come from the durable
  event envelope, not from a log-time guess.
- **`release`, `runtime`, `outcome`** — which build wrote it, which process role wrote it, and whether the
  thing succeeded. `runtime` is `http` for the front controller, `worker` for `queue:work`, `scheduler` for
  `schedule:run`, `integration` for `integration:work`, `mcp` for `mcp:serve` and `console` for every other
  command; the recovery tools write `backup` and `restore`. `outcome` is derived from severity when the caller
  did not state it, so `outcome=failure` is a complete filter over failures rather than a partial one.
- **redaction** — any context key naming `api_key`, `authorization`, `cookie`, `credential`, `passphrase`,
  `password`, `private_key`, `secret`, `session`, `set-cookie` or `token` loses its value at every nesting
  level; credentials in a URI's user-information part and `key=value` credential assignments are scrubbed from
  the message itself and from every string value; and an attached exception is reduced to class, scrubbed
  message, file and line with **no stack trace**. Traces carry frame arguments and frame arguments carry
  secrets; the class, message and line are what you actually grep for, and a full trace belongs in a
  debugger against a reproduction. The shell recovery tools apply the same key list and scrubbing with `jq`.

Work that runs outside a request logs under the identifiers of the operation that caused it. When a worker
claims a job, the scheduler dispatches an occurrence, the outbox dispatcher claims a message or a consumer
takes an inbox receipt, it opens a log frame for the lifetime of that claim carrying the originating
`correlation_id` and `trace_id`, a `causation_id`, and a bounded subject: `operation` plus `job_id`,
`job_type`, `queue` and `attempt`; or `event_id`, `event_type` and `consumer_id`; or `schedule_id`. The frame
closes when the claim settles, so a worker's next job never inherits the last one's identifiers. The
lifecycle lines to query are `Job claimed.`, `Job completed.`, `Job attempt failed; retry scheduled.`,
`Job dead-lettered.`, `Scheduler pass dispatched due schedules.`, `Schedule occurrence dispatched.`,
`Projection sources sequenced.`, `Projection source sequencing failed.`, `Retention drain run finished.`
and, from the recovery tools, `Kumwe backup started.` and `Kumwe backup completed.` (likewise for
`restore verification` and `restore`) or `… stopped before completing.`

Never log request or event bodies by default. Credentials, authorization headers, cookies, passwords,
secrets, session identifiers, plaintext tokens, extension signing material, report parameters, export
contents, and sensitive business fields must be redacted. Correlation, event, process, and artifact IDs
belong in structured fields, not high-cardinality metric labels.

Set `KUMWE_LOG_LEVEL` — not `APP_DEBUG` — to change verbosity. Debug also widens the detail a 500 response
discloses, so raising verbosity through it turns a logging decision into a disclosure decision.

### Trace context propagation (not distributed tracing)

Kumwe propagates W3C trace context; it does **not** do distributed tracing. It ships no tracer, no span
recorder, no sampler and no exporter, and nothing in the runtime reads the `tracing` block of
`config/observability.php` — `enabled: false`, `exporter: none` and `sample_ratio: 0.0` are the truthful
declaration of that, not switches that turn tracing on. Adopting a tracer and an exporter is a separately
reviewed dependency and configuration decision
([ADR 0022](../roadmap/decisions/0022-trace-propagation-without-an-exporter.md)), not a setting.

What Kumwe does today, exactly:

- A well-formed W3C `traceparent` on an inbound HTTP request is accepted. Its `trace_id` and `span_id` are
  stamped onto every log record that request writes, and the header is echoed back unchanged.
- A malformed value, or the reserved all-zero identifiers, is ignored entirely. Kumwe never invents a
  trace or span identifier and never starts a span of its own, so its log lines join an upstream trace
  or carry no trace identifier at all.
- Propagation crosses the durable asynchronous boundaries. A job, scheduled occurrence, outbox message or
  inbox receipt records the `correlation_id`, `causation_id` and `trace_id` of the operation that produced
  it, and the worker, scheduler, dispatcher and consumer that later claim it log under those identifiers.
  A job's execution context is issued with the recorded correlation. Rows written before this was recorded
  fall back to the claiming process's own correlation. Still no span is started for the asynchronous hop:
  the `trace_id` is carried so the lines join the upstream trace, not to build one.

What an operator can do today:

- Put a proxy, ingress or upstream service that already records traces in front of Kumwe. Its spans
  and Kumwe's JSON log lines then join on `trace_id`, in whatever backend receives both.
- Where nothing upstream emits `traceparent`, stitch requests and their asynchronous follow-up work on
  `correlation_id`, which every log line and every durable job, outbox and audit record carries.
- Measure latency and saturation from the protected `/metrics` endpoint rather than from spans.

Durable database rows and audit records are authoritative for event/job/process/export recovery. Redis is
coordination state. Do not report a queue as healthy merely because Redis responds, and do not mutate outbox,
inbox, checkpoints, process work, export metadata, or runtime generations from a monitoring tool. See
[Business integrations and extension SDK](../business-integrations.md#monitoring-and-failure-recovery).

## Dependency failure and recovery

What follows is observed behaviour, not intent: each statement is produced by a drill that kills a real process
or takes a real dependency away, listed at the end of the section.

**Redis is gone.** The two things Redis carries fail in opposite directions, on purpose. The sign-in attempt
budget fails *closed*: an unreachable server refuses the attempt rather than admitting one nobody counted, and the
refusal is deliberately not the throttling error that callers already absorb, so no handler can turn an outage
into an open door. The public settings cache degrades: reads are served from the authoritative table and each one
records a warning naming the operation that failed, because SQL is the source of truth and refusing would turn a
dead cache into a site-wide outage. Locks are never reported as taken. Monitor `php bin/kumwe app:health`
and Redis directly. The CLI returns 1 while Redis is unavailable, even if the runtime watcher can still
refresh the local marker. Use the CLI verdict to gate operations that require all dependencies.
A request-scoped container gets a new connection attempt on the next request. Recycle long-lived processes
after restoring Redis, including any that started while it was unavailable. A failed connection attempt
is remembered for that runtime to avoid repeatedly waiting for a timeout on every cache or metric call.

**The database is gone.** There is no reconnect wrapper, by design, but the behaviour is not uniform and the
difference matters when reading an incident. A *severed session* — a failover, an idle-session reaper, an
administrative `KILL` — is absorbed: the driver reports the loss, closes the connection, and the next statement
opens a new one, so the worker records its failed attempt on a fresh session and drains cleanly with the job left
retryable. A *server that is gone* cannot be absorbed: the worker dies inside its settlement without recording
anything, the job's lease is left standing exactly as it was, and no failure record is invented for an attempt
nobody could write. Recovery is the supervisor restarting the process and the lease expiring; the replacement
claims the job as its second attempt and completes it once. Expect one unsettled reserved job per killed worker
for the length of its lease, and alert on expired leases rather than on the crash itself.

**A worker is killed mid-job.** `SIGKILL` leaves no chance to release anything, which is the point: the fence,
not the process table, decides ownership. The job stays reserved and *unclaimable* for the rest of its lease even
though nothing is executing it, then a replacement claims it under a new token with the attempt count moved on.
The heartbeat is not load-bearing — a stale heartbeat row is a monitoring signal, never a recovery mechanism.

**A handler or an outbound endpoint wedges.** Both durable workers bound their work with a wall-clock alarm. A
job handler that overruns its runtime lease is aborted and settled as a failed attempt reading *The job exceeded
its maximum runtime lease.* in `failed_jobs`. An integration effect that overruns is aborted and recorded on the
outbox row as *The integration effect exceeded its dispatch deadline.*, with a retry scheduled; the bound is four
fifths of the dispatch lease, so the attempt is recorded while the fence is still that worker's rather than
racing a sibling's re-delivery. Alert on either message: it means an endpoint or a handler is not answering.

**Work that can never succeed.** A consumer that fails every delivery spends its attempt budget and is
quarantined as poison; it is not delivered again, and the receipt names the exception. Only a signed handler
revision frees it, and that is worth exactly one delivery, after which the receipt is settled and further
deliveries are duplicates. A job that fails every attempt is dead-lettered into `failed_jobs` and never handed
out again. Both are terminal states an operator must act on, not transient conditions that clear themselves.

**Storage refuses a write.** A missing volume, an unwritable root and a read-only filesystem each produce a typed
failure naming the step, publish nothing partial, and leave no temporary file behind.

Drills, all of which kill something real: `tests/Integration/Infrastructure/RedisOutageIntegrationTest.php`,
`tests/Integration/Automation/KilledWorkerRecoveryIntegrationTest.php`,
`tests/Integration/Automation/DatabaseLossRecoveryIntegrationTest.php`,
`tests/Integration/BusinessIntegration/HungEndpointDeadlineIntegrationTest.php`,
`tests/Integration/BusinessIntegration/PoisonAndDeadLetterIntegrationTest.php`,
`tests/Integration/Infrastructure/UnwritableStorageIntegrationTest.php` and the runtime-lease alarm cases in
`tests/Unit/Application/Automation/WorkerTest.php` all run in continuous integration. The restore-interruption
drill, `tools/restore-interruption-drill.sh`, is operator-run; see
[Backup and restore](backup-restore.md#knowing-a-restore-finished-and-re-running-one-that-did-not).

## Audit records

Application audit records are separate from diagnostic logs. They identify actor, action, target, outcome, time, and safe metadata for content, settings, access control, extensions, and automation. Restrict audit access, retain it according to site policy, and include it in incident preservation. Do not treat application logs as a substitute for audit history.

### Tamper evidence

Every `audit_events` row carries a canonical SHA-256 `digest` of its own fields, a `previous_digest` witness link
to the row that was head when it was written, and a database-allocated monotonic `position`. The scheduled
`audit.anchor.record` job seals settled position ranges into the chained `audit_anchors` ledger, which fixes each
range's row count and rolling digest so a later deletion, insertion, or reordering inside it is detectable. Bare
gaps in `position` are **not** evidence of tampering: a rolled-back transaction consumes an auto-increment value,
so gaps occur in an intact trail. The anchored row count is what settles the question.

Run `bin/kumwe audit:verify --site=<site> --token-file=<file>` to re-derive the whole chain on demand. The same
walk runs nightly as the `audit.trail.verify` job, which fails loudly on a divergence — it becomes a failed and
finally dead-lettered job, not a log line. Verification requires the `audit.manage` capability.

The host verifier exits `0` only when the evidence and required guards are intact:

| Exit | `append_only_enforcement` | Meaning |
| --- | --- | --- |
| `0` | `active` | The chain verified, it still reaches every retained checkpoint, the database is refusing rewrites, and the runtime principal holds no retention authority. This is the intended posture. |
| `2` | `active` | The evidence verified, but `retention_authority` is `not_separated`: the runtime database principal is itself the retention principal (or a PostgreSQL superuser), so prevention against it is void. Assign a separate retention login. |
| `1` | `not_installed` | Required guards are absent. Continuity cannot be proven, even when the remaining rows hash correctly. |
| `1` | either | Evidence diverged, the trail no longer reaches a retained checkpoint, an archive or receipt is unavailable, or verification could not run. The first finding identifies the affected evidence. |

The enforcement field is read from the server's catalog on every run, not from anything the migration recorded, so
it stays true after a restore onto a different server and after a DBA grants or revokes the privilege. The result
also carries `retention_authority` (`separated`, `unassigned`, `not_separated` or `not_installed`), the
`retained_checkpoint` it was checked against, and — only for a verdict that is intact and guarded — the
`checkpoint` it reached.

### Continuity checkpoints

Hashes, witness links and anchors all live in the same database as the trail. Something able to erase or roll back
the trail *together with* its anchor ledger — an account with schema authority, a restore of an older backup, or a
server without the guards — leaves a smaller trail that hashes correctly. Two checkpoints held outside the database
close that gap:

- **Retained checkpoint.** After every intact and guarded verification that is not inside a database transaction,
  the verifier publishes its high-water mark — the newest anchor-ledger sequence with its chained digest, and the
  highest audit position present or archived — as a new `0600` file under
  `storage/private/audit-archives/checkpoints/<installation>/`. Files are created exclusively and never rewritten
  or removed by the application, and the highest one is the mark. Every later verification must still reach it:
  a ledger that no longer holds that entry with that digest is `audit.checkpoint.ledger.regressed`, a trail below
  that position is `audit.checkpoint.head.regressed`, and an unreadable newest checkpoint is
  `audit.checkpoint.unreadable`. All three exit `1`.
- **Operator checkpoint.** Copy the `checkpoint` member of a clean `audit:verify` result off-host, into custody the
  application host cannot write (the same place as backup manifests). Supply it back with
  `bin/kumwe audit:verify --site=<site> --token-file=<file> --checkpoint-file=<file>`; the file must be an
  owner-only regular file holding either the checkpoint object or the whole saved result. A trail that no longer
  reaches it exits `1`. This is the control that survives loss or compromise of the application host itself.

Checkpoints detect; they do not prevent. A deliberate reinstall or an accepted restore to an earlier point is
exactly what they report. Preserve the evidence and investigate first; only when the rollback is the accepted
recovery, move that installation's checkpoint directory into the incident record and start a new operator
checkpoint series from the next clean verdict. Never recreate a ledger over missing evidence.

### Append-only enforcement, retention authority and least-privilege accounts

`UPDATE` on `audit_events` and both `UPDATE` and `DELETE` on `audit_anchors` are refused by database triggers.
PostgreSQL `TRUNCATE` is refused on both tables. Removing audit evidence additionally requires **retention
authority**, which a session variable cannot grant: the `audit_retention_authority` and `audit_prune_authority`
triggers refuse every `DELETE` on `audit_events` and every non-`anchor` row appended to `audit_anchors` unless the
session is authenticated as the assigned retention principal. The principal is named by the routine
`<prefix>audit_retention_principal()`, which only the schema owner can replace; the comparison uses the login the
server authenticated (PostgreSQL `session_user`, which `SET ROLE` does not change; the user part of MySQL/MariaDB
`USER()`), and reads no table a temporary table could shadow. A fresh installation names nobody, so **no session
can delete audit evidence and retention refuses** until an operator assigns a principal. Retention also refuses
while the runtime connection is itself the retention principal. Every deletion still needs an immutable prune mark
covering it, and every mark still needs its private archive and receipt.

Provision three database identities:

| Identity | Used by | Privileges on the audit objects |
| --- | --- | --- |
| Migration (schema owner) | `bin/kumwe database:migrate` only | Owns the tables, triggers and routines. MySQL/MariaDB: `TRIGGER`, `CREATE ROUTINE`, `ALTER ROUTINE`, and with binary logging `log_bin_trust_function_creators` or the provider's equivalent. PostgreSQL: table ownership and `CREATE` on the schema. |
| Runtime | web, worker and CLI processes | `SELECT, INSERT, UPDATE, DELETE` on the application tables including `audit_events` and `audit_anchors`; MySQL/MariaDB `EXECUTE` on the schema's routines (the verifier reads trigger state through the definer-rights `<prefix>audit_guard_catalog()`, because MySQL shows triggers only to accounts that could drop them). No `TRIGGER`, `CREATE ROUTINE`, `ALTER ROUTINE`, `DROP`, `ALTER`, `SUPER`, `CREATE TEMPORARY TABLES` or superuser. |
| Audit retention | the retention pass only | `SELECT, INSERT, DELETE` on `audit_events`; `SELECT, INSERT` on `audit_anchors`; MySQL/MariaDB `EXECUTE` on the schema's routines; PostgreSQL `USAGE` on the schema. Nothing else. |

Example for MySQL/MariaDB, run as an administrator (substitute the database, prefix, hosts and secrets):

```sql
CREATE USER 'kumwe_retention'@'app-host' IDENTIFIED BY '<secret>';
GRANT SELECT, INSERT, DELETE ON kumwe.kumwe_audit_events TO 'kumwe_retention'@'app-host';
GRANT SELECT, INSERT ON kumwe.kumwe_audit_anchors TO 'kumwe_retention'@'app-host';
GRANT EXECUTE ON kumwe.* TO 'kumwe_retention'@'app-host';
GRANT EXECUTE ON kumwe.* TO 'kumwe_runtime'@'app-host';
```

and for PostgreSQL:

```sql
CREATE ROLE kumwe_retention LOGIN PASSWORD '<secret>';
GRANT USAGE ON SCHEMA public TO kumwe_retention;
GRANT SELECT, INSERT, DELETE ON kumwe_audit_events TO kumwe_retention;
GRANT SELECT, INSERT ON kumwe_audit_anchors TO kumwe_retention;
```

Then set `DB_AUDIT_RETENTION_USER` and `DB_AUDIT_RETENTION_PASSWORD` (or `DB_AUDIT_RETENTION_PASSWORD_FILE`) for both
the migration run and the processes that run retention, and run `bin/kumwe database:migrate`: with the migration
identity it assigns the configured login as the principal (an unset variable leaves any existing assignment alone).
To assign or withdraw it by hand, replace the routine as the schema owner — for example on PostgreSQL
`CREATE OR REPLACE FUNCTION public.kumwe_audit_retention_principal() RETURNS text LANGUAGE sql STABLE SET search_path
= pg_catalog, pg_temp AS $$ SELECT 'kumwe_retention'::text $$;` — returning `NULL` withdraws retention from
everybody. Only the retention pass opens the retention login, and only when it has an aged anchored range to prune,
so a wrong retention credential fails retention alone. Confirm with `audit:verify` that `retention_authority` reads
`separated`.

This protects against a principal limited to the runtime grant above: setting `@kumwe_audit_prune` or
`kumwe_audit_prune.enabled` itself, forging a correctly hashed prune mark, or deleting or rewriting the ledger is
refused by the database. MySQL/MariaDB installations must not carry anonymous accounts, whose client-supplied name
`USER()` would echo. An administrator, the schema owner, a PostgreSQL superuser, or an account with trigger or
routine privileges, or with host or filesystem access, can remove these controls; the retained and operator
checkpoints make such removal detectable, not impossible. `compose.production.yaml` currently shares one database
identity between migration and runtime services; that identity retains schema privileges, so the prevention
boundary above requires the separate identities in this table.

The retention-evidence migration requires permission to install its guards and fails if that protection cannot be
installed. The retention-authority migration records a recognized privilege refusal instead; verification then
reports `audit.enforcement.unavailable` and `retention_authority: not_installed`, and retention refuses. Supply the
missing privileges to the migration identity, rerun the repeatable migration, and investigate before resuming
retention.

### Audit export and retention

`bin/kumwe audit:export --site=<site> --token-file=<file> [--from=N] [--to=N]` writes a checksummed, redacted
NDJSON archive into `storage/private/audit-archives` with `0600` permissions and prints its manifest — key,
SHA-256, byte size, position range, and the anchor sequence the range was sealed under. The archive bytes never
pass through the terminal. The export is gated on `audit.export` and is itself recorded as an
`audit.trail.exported` event. Use it for incident preservation rather than raw database access.

Retention is **off by default**: the `audit.retention.enforce` schedule ships disabled with `retention_days` of
zero, so an unconfigured installation keeps its trail unbounded. To enable it, set a positive `retention_days` on
that schedule and enable it. A pass then archives and prunes only whole anchored ranges older than the window: it
exports the range, chains a `prune` mark carrying the archive checksum and the range's rolling digest into the
anchor ledger, deletes the rows through the guarded window, and records an `audit.trail.pruned` event — all in one
transaction on the separate retention connection. Evidence is transformed into archived evidence, never silently
destroyed. Without an assigned and separated retention principal the pass refuses as soon as a range is due. Keep
the archives under the same custody as backups, including the `retention-proofs` and `checkpoints`
subdirectories. Before deleting, retention verifies the
existing trail, reads the archive back, and preserves a private receipt binding its checksum, file name and
size to the exact prune digest. Before deletion and on every later verification, the archived ordered event
digests must also reproduce the original immutable anchor ranges. A database-only forged prune, concurrent
insertion into a sealed range, lost archive, or altered receipt therefore fails closed.

Historical prune marks without receipts remain verifiable when a matching existing private archive proves
its checksum, range, count and rolling digest against the original anchor ranges. This read-only compatibility
search examines at most 1024 directory entries and streams at most 512 MiB of archive data; exceeding the bound
or losing the archive fails closed. Preserve receipts when backing up and restoring to avoid this fallback.
Retention remains disabled while verification fails. A rolled-back pass may leave an unreferenced archive or
receipt; it does not authorize any deletion.
