<?php

declare(strict_types=1);

namespace Kumwe\App\Infrastructure\Redis;

use Closure;
use JsonException;
use Redis;
use RedisException;
use RuntimeException;

/**
 * Typed wrapper over the shared `Redis` client, exposing only the three jobs Kumwe gives Redis.
 *
 * Redis is used only for ephemeral cache, locks and limits; SQL remains the source of truth. Nothing
 * stored through here is authoritative: each kind of key gets its own prefix (`limit:`, `cache:`,
 * `lock:`) and its own expiry, so losing the server costs a rebuild rather than data. Keeping the
 * driver behind this class is what lets the collaborators above it — `RedisAuthenticationRateLimiter`,
 * `CachedSiteSettings`, `RedisLockedExtensionManager` — work in `int`, `array<string, mixed>` and
 * `RedisLease` instead of raw driver return values, and turns an unusable response into a
 * `RuntimeException` at this boundary rather than three call sites further in.
 *
 * A server that has gone away is converted here too, and for the same reason. `ext-redis` reports a
 * lost connection by raising its own `RedisException`, which is a driver type every caller above would
 * otherwise have to know about — and which none of their documented failures name. Each operation
 * therefore reports an outage as the same `RuntimeException` an unusable answer produces, so the
 * distinction callers actually act on stays *what failed*, not *which library raised it*. What an
 * outage must never become is a quiet success: no method answers a default in place of the server, and
 * the fail-closed rate limiter above depends on exactly that.
 *
 * @since  2.0.0
 */
final class RedisRuntime
{
    /**
     * Message every unreachable-server failure is reported with, whichever operation hit it.
     *
     * @var    string
     * @since  2.0.0
     */
    private const string UNREACHABLE = 'Redis is unreachable.';

    /** @var Redis|(Closure(): Redis)|RuntimeException */
    private Redis|Closure|RuntimeException $connection;

    /**
     * Bind a connected client or defer the shared connection until an operation actually needs it.
     *
     * @param  Redis|(Closure(): Redis)  $redis  Client or resolver for the configured deployment.
     *
     * @since  2.0.0
     */
    public function __construct(Redis|Closure $redis)
    {
        $this->connection = $redis;
    }

    /**
     * Connect once per runtime. Remember a failed handshake too, so each cache access and metric
     * emitted in a single request cannot incur another full connection timeout during an outage.
     * A fresh request or restarted worker gets its own connection attempt.
     */
    private function client(): Redis
    {
        $connection = $this->connection;
        if ($connection instanceof Closure) {
            try {
                $connection = $connection();
            } catch (RuntimeException $failure) {
                $connection = $failure;
            }
            $this->connection = $connection;
        }
        if ($connection instanceof RuntimeException) {
            throw new RuntimeException(self::UNREACHABLE, 0, $connection);
        }

        return $connection;
    }

    /**
     * Reports whether the server still answers a ping.
     *
     * `ReadinessProbe` calls this, so a deployment whose Redis has gone away is held out of rotation
     * instead of failing on the first lock or cache read. The three accepted answers cover the shapes
     * different ext-redis versions return for `PING`. An unreachable server is the answer this exists
     * to give rather than a failure to report, so a raised connection error reads as not-ready, which
     * is what lets a readiness check drain a node whose Redis died instead of erroring on the probe.
     *
     * @return  bool  True when the server replied with a pong; false for any other reply, and false
     *          when the server could not be reached at all.
     *
     * @since   2.0.0
     */
    public function ready(): bool
    {
        try {
            $response = $this->client()->ping();
        } catch (RuntimeException) {
            return false;
        }

        return $response === true || $response === '+PONG' || $response === 'PONG';
    }

    /**
     * Count one attempt against a rate-limit window and report the running total.
     *
     * The identifier is hashed before it becomes a key, so what is being limited — an account digest,
     * an origin digest — never reaches the Redis keyspace in a form an operator browsing the server
     * could read back. Only the attempt that opens a window sets its expiry, which makes it a fixed
     * window that closes a fixed time after the first attempt rather than one a steady stream of
     * attempts can hold open indefinitely.
     *
     * @param   string  $key      Identifier being limited; hashed before use, never stored as given.
     * @param   int     $seconds  Lifetime of the window, applied by the attempt that opens it.
     *
     * @return  int  Attempts recorded in the current window, this one included; the caller compares it
     *          against its own ceiling.
     *
     * @throws  RuntimeException  When the counter cannot be incremented, when a new window's expiry
     *          cannot be set, and when the server cannot be reached — never an answer that would let an
     *          uncounted attempt through.
     *
     * @since   2.0.0
     */
    public function incrementLimit(string $key, int $seconds): int
    {
        try {
            $count = $this->client()->incr('limit:' . hash('sha256', $key));
            if (!is_int($count)) {
                throw new RuntimeException('Redis could not update a rate limit.');
            }
            if ($count === 1 && !$this->client()->expire('limit:' . hash('sha256', $key), $seconds)) {
                throw new RuntimeException('Redis could not set the rate-limit expiry.');
            }
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }

        return $count;
    }

    /**
     * Drop a rate-limit window so the next attempt starts from zero.
     *
     * Called once an attempt has succeeded, so an operator's earlier typos do not keep counting
     * towards a lockout. Clearing a window that was never opened is a no-op.
     *
     * @param   string  $key  Identifier whose window is cleared; hashed exactly as when it was counted.
     *
     * @return  void
     *
     * @throws  RuntimeException  When the server cannot be reached. A sign-in that cannot clear its
     *          window is refused rather than completed, because the alternative is a caller deciding on
     *          its own how much of a limiter outage it is willing to ignore.
     *
     * @since   2.0.0
     */
    public function resetLimit(string $key): void
    {
        try {
            $this->client()->del('limit:' . hash('sha256', $key));
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
    }

    /**
     * Read a cached JSON document back as an associative array.
     *
     * A miss and a damaged entry are deliberately different outcomes: a miss answers null so the caller
     * recomputes from SQL, while a stored value that is not a JSON object is a fault worth raising
     * rather than quietly treating as absent, since it would otherwise be rewritten every read and
     * never noticed.
     *
     * @param   string  $key  Cache name, without the `cache:` prefix this method adds.
     *
     * @return  array<string, mixed>|null  The decoded document, or null when nothing is cached.
     *
     * @throws  JsonException  When the cached string is not valid JSON, or nests deeper than 64 levels.
     * @throws  RuntimeException  When Redis answers with a non-string value, when the decoded value is a
     *          list rather than a keyed document, and when the server cannot be reached.
     *
     * @since   2.0.0
     */
    public function cachedJson(string $key): ?array
    {
        try {
            $value = $this->client()->get('cache:' . $key);
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
        if ($value === false) {
            return null;
        }
        if (!is_string($value)) {
            throw new RuntimeException('Redis returned an invalid cached value.');
        }
        $decoded = json_decode($value, true, 64, JSON_THROW_ON_ERROR);
        if (!is_array($decoded) || array_is_list($decoded)) {
            throw new RuntimeException('A cached Kumwe value is invalid.');
        }
        /** @var array<string, mixed> $decoded */
        return $decoded;
    }

    /**
     * Store a JSON document under a cache name with a fixed lifetime.
     *
     * There is no way to write a cache entry that never expires, which is what keeps a stale document
     * from outliving the row it was derived from when an invalidation is missed.
     *
     * @param   string                $key      Cache name, without the `cache:` prefix this method adds.
     * @param   array<string, mixed>  $value    Document to encode and store.
     * @param   int                   $seconds  Lifetime after which the entry disappears on its own.
     *
     * @return  void
     *
     * @throws  JsonException  When the document contains a value JSON cannot represent.
     * @throws  RuntimeException  When Redis refuses to store the entry, or cannot be reached.
     *
     * @since   2.0.0
     */
    public function cacheJson(string $key, array $value, int $seconds): void
    {
        $encoded = json_encode($value, JSON_THROW_ON_ERROR);

        try {
            $stored = $this->client()->setex('cache:' . $key, $seconds, $encoded);
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
        if (!$stored) {
            throw new RuntimeException('Redis could not store the cached value.');
        }
    }

    /**
     * Drop a cached document immediately.
     *
     * Writers call this after their database change has committed rather than before, so a rejected
     * write cannot leave readers on a cache that disagrees with the table. Forgetting a name that was
     * never cached is a no-op.
     *
     * @param   string  $key  Cache name, without the `cache:` prefix this method adds.
     *
     * @return  void
     *
     * @throws  RuntimeException  When the server cannot be reached, so a writer learns that its
     *          invalidation did not happen instead of assuming it did.
     *
     * @since   2.0.0
     */
    public function forgetCache(string $key): void
    {
        try {
            $this->client()->del('cache:' . $key);
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
    }

    /**
     * Try to take a named cross-process lock, without waiting for it.
     *
     * The existence check and the write run inside one Lua script, so two contenders cannot both find
     * the lock free and both take it. The lock is stamped with a freshly generated 256-bit token that
     * every later renewal and the release are checked against. Contention answers null instead of
     * queueing, so a second registry operation fails fast rather than piling up behind a long install,
     * and the lock carries an expiry so a crashed holder cannot lock the deployment out for good.
     *
     * @param   string  $key      Lock name, without the `lock:` prefix this method adds.
     * @param   int     $seconds  Lifetime of the lock, re-armed by `RedisLease::renew()`.
     *
     * @return  ?RedisLease  A handle on the lock now held, or null when another holder already has it.
     *
     * @throws  RuntimeException  When the script answers with neither a refusal nor a success, and when
     *          the server cannot be reached — an outage is never reported as a lock taken.
     *
     * @since   2.0.0
     */
    public function acquireLease(string $key, int $seconds): ?RedisLease
    {
        $token = bin2hex(random_bytes(32));
        $script = "if redis.call('exists', KEYS[1]) == 1 then return false end "
            . "redis.call('set', KEYS[1], ARGV[1], 'EX', ARGV[2]); return 1";

        try {
            $result = $this->client()->eval(
                $script,
                ['lock:' . $key, $token, (string) $seconds],
                1,
            );
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
        if ($result === false || $result === null) {
            return null;
        }
        if ($result !== 1) {
            throw new RuntimeException('Redis returned an invalid extension registry lease result.');
        }

        return new RedisLease($this, $key, $token, $seconds);
    }

    /**
     * Re-arm a lock's expiry, but only for the holder whose token still matches.
     *
     * The comparison and the expiry run in one Lua script, so a lock that changed hands between the
     * two cannot be extended by its previous holder. The token is passed in rather than looked up
     * because the handle, not the runtime, is what remembers it; `RedisLease::renew()` is the only
     * caller, and the place where a refusal becomes an error.
     *
     * @param   string  $key      Lock name, without the `lock:` prefix this method adds.
     * @param   string  $token    Token minted when the lock was taken.
     * @param   int     $seconds  Lifetime to re-arm the lock with.
     *
     * @return  bool  True when the lock was still this holder's and its expiry moved; false when it
     *          had expired or now belongs to someone else.
     *
     * @throws  RuntimeException  When the server cannot be reached, so a holder that can no longer
     *          renew is told rather than left believing its lock is still armed.
     *
     * @since   2.0.0
     */
    public function renewLease(string $key, string $token, int $seconds): bool
    {
        $script = "if redis.call('get', KEYS[1]) == ARGV[1] then "
            . "return redis.call('expire', KEYS[1], ARGV[2]) else return 0 end";

        try {
            return $this->client()->eval(
                $script,
                ['lock:' . $key, $token, (string) $seconds],
                1,
            ) === 1;
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
    }

    /**
     * Delete a lock, but only while the caller's token still matches the stored one.
     *
     * The compare and the delete run in one Lua script, which is what makes releasing safe after an
     * expiry: a lease that lapsed and was re-taken elsewhere is left alone instead of being deleted out
     * from under its new holder.
     *
     * @param   string  $key    Lock name, without the `lock:` prefix this method adds.
     * @param   string  $token  Token minted when the lock was taken.
     *
     * @return  bool  True when this holder's lock was deleted; false when it had already expired or
     *          belongs to another holder.
     *
     * @throws  RuntimeException  When the server cannot be reached; the lock's expiry is what releases
     *          it in that case, which is the same outcome a crashed holder gets.
     *
     * @since   2.0.0
     */
    public function releaseLease(string $key, string $token): bool
    {
        $script = "if redis.call('get', KEYS[1]) == ARGV[1] then "
            . "return redis.call('del', KEYS[1]) else return 0 end";

        try {
            return $this->client()->eval(
                $script,
                ['lock:' . $key, $token],
                1,
            ) === 1;
        } catch (RedisException $failure) {
            throw new RuntimeException(self::UNREACHABLE, 0, $failure);
        }
    }

    /**
     * Add to several metric fields in one round trip.
     *
     * Metrics are the fourth kind of key this class owns, and the only one that is deliberately not
     * expired: a counter that reset itself every few minutes would report a rate of zero for a healthy
     * system. It is still not authoritative — losing the server loses the counts, and a scrape simply
     * starts again from a lower value, which is the reset semantics every Prometheus client already
     * has. The whole batch is pipelined because the caller is on a request path: a histogram observation
     * updates its bucket, its sum and its count in one round trip rather than three.
     *
     * @param   array<string, float>  $increments  Amount to add, keyed by metric field name.
     *
     * @return  void
     *
     * @throws  RuntimeException  When the server refuses the pipeline.
     *
     * @since   2.0.0
     */
    public function incrementMetrics(array $increments): void
    {
        if ($increments === []) {
            return;
        }
        $pipeline = $this->client()->multi(Redis::PIPELINE);
        foreach ($increments as $field => $value) {
            $pipeline->hIncrByFloat('metrics', $field, $value);
        }
        if ($pipeline->exec() === false) {
            throw new RuntimeException('Redis could not record metrics.');
        }
    }

    /**
     * Read every recorded metric field.
     *
     * @return  array<string, float>  Current value keyed by metric field name; empty when nothing is recorded.
     *
     * @throws  RuntimeException  When the server returns something other than a field map.
     *
     * @since   2.0.0
     */
    public function metrics(): array
    {
        $fields = $this->client()->hGetAll('metrics');
        if ($fields === false) {
            throw new RuntimeException('Redis could not read metrics.');
        }
        $values = [];
        foreach ($fields as $field => $value) {
            if (is_string($field) && (is_string($value) || is_int($value) || is_float($value))) {
                $values[$field] = (float) $value;
            }
        }

        return $values;
    }

    /**
     * Discard every recorded metric field.
     *
     * Only a test harness and an operator resetting a replaced deployment have any business calling
     * this; a counter an application resets on its own is not a counter.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function forgetMetrics(): void
    {
        $this->client()->del('metrics');
    }
}
