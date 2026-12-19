import { RedisClient } from "bun"
import type { ICacheCounterResult } from "../../models/globals/clients/cache/ICacheCounterResult"
import { ClientStatus } from "../../models/globals/clients/general/enums/ClientStatus"
import { EnvironmentVariables } from "../EnvironmentVariables"

/**
 * @summary Shared Redis-compatible cache for JSON values and counters.
 * @description Opens a connection on demand when CACHE_URL is configured.
 */
class CacheClient {
    /**
     * @summary Increments a counter and starts its expiry only when needed.
     */
    private static readonly INCREMENT_WITH_EXPIRY_SCRIPT = `
        local count = redis.call("INCR", KEYS[1])
        local ttl = redis.call("PTTL", KEYS[1])
        if ttl == -1 then
            redis.call("PEXPIRE", KEYS[1], ARGV[1])
            ttl = redis.call("PTTL", KEYS[1])
        end
        return { count, ttl }
    `

    /**
     * @summary Connection shared by cache operations once configured.
     */
    private static internalInstance: RedisClient | null = null

    /**
     * @summary Keeps cache operations on the class itself.
     */
    private constructor() {}

    /**
     * @summary Gets the configured connection and throws if caching is disabled.
     * @returns The lazily initialized Redis connection.
     * @throws If CACHE_URL is unset.
     */
    public static get instance(): RedisClient {
        const url: URL | undefined = EnvironmentVariables.CACHE_URL
        if (!url) throw new Error("CACHE_URL is required to open a cache connection.")

        this.internalInstance ??= new RedisClient(url.href)
        return this.internalInstance
    }

    /**
     * @summary Reads a JSON value, with null for missing keys or a disabled cache.
     * @param key - Cache key to read.
     */
    public static async getValue<T>(key: string): Promise<T | null>

    /**
     * @summary Reads a JSON value or returns the supplied fallback.
     * @param key - Cache key to read.
     * @param defaultValue - Fallback for missing keys or a disabled cache.
     */
    public static async getValue<T>(key: string, defaultValue: T): Promise<T>
    public static async getValue<T>(key: string, defaultValue: T | null = null): Promise<T | null> {
        if (!EnvironmentVariables.CACHE_URL) return defaultValue

        const value = await this.instance.get(key)
        return value === null ? defaultValue : JSON.parse(value)
    }

    /**
     * @summary Lists distinct keys matching Redis glob patterns, or all keys if omitted.
     * @param patterns - Redis glob patterns to scan.
     * @returns Matching keys, or an empty array when caching is disabled.
     */
    public static async getKeys(...patterns: readonly string[]): Promise<string[]> {
        if (!EnvironmentVariables.CACHE_URL) return []

        const keys = new Set<string>()
        for (const pattern of patterns.length === 0 ? ["*"] : patterns) {
            let cursor = "0"
            do {
                const [nextCursor, matches] = await this.instance.scan(cursor, "MATCH", pattern)
                cursor = nextCursor
                for (const key of matches) keys.add(key)
            } while (cursor !== "0")
        }

        return [...keys]
    }

    /**
     * @summary Reads a key's remaining lifetime in seconds.
     * @param key - Cache key to inspect.
     * @returns Null for a missing key or disabled cache, or -1 for a persistent key.
     */
    public static async getTimeToLive(key: string): Promise<number | null> {
        if (!EnvironmentVariables.CACHE_URL) return null

        const ttl = await this.instance.ttl(key)
        return ttl === -2 ? null : ttl
    }

    /**
     * @summary Stores a JSON value, optionally with an expiry in seconds.
     * @param key - Cache key to write.
     * @param value - JSON-serializable value to store.
     * @param timeToLive - Expiry in seconds or null for a persistent key.
     * @returns Whether the write was performed.
     */
    public static async setValue(key: string, value: unknown, timeToLive: number | null = null): Promise<boolean> {
        if (!EnvironmentVariables.CACHE_URL) return false

        const serialized = JSON.stringify(value)
        if (serialized === undefined) throw new TypeError("Cache values must be JSON serializable.")

        if (timeToLive === null) {
            await this.instance.set(key, serialized)
        } else {
            await this.instance.set(key, serialized, "EX", timeToLive)
        }

        return true
    }

    /**
     * @summary Updates a key's expiry in seconds, or removes it when given -1.
     * @param key - Cache key to update.
     * @param timeToLive - Expiry in seconds, or -1 to remove the expiry.
     * @returns Whether Redis changed the expiry.
     */
    public static async setTimeToLive(key: string, timeToLive: number): Promise<boolean> {
        if (!EnvironmentVariables.CACHE_URL) return false

        const changed =
            timeToLive === -1 ? await this.instance.persist(key) : await this.instance.expire(key, timeToLive)
        return changed === 1
    }

    /**
     * @summary Increments an integer counter and returns its new value, or zero when disabled.
     * @param key - Counter key.
     * @param by - Amount to add.
     */
    public static async increment(key: string, by = 1): Promise<number> {
        if (!EnvironmentVariables.CACHE_URL) return 0
        return this.instance.incrby(key, by)
    }

    /**
     * @summary Atomically increments an expiring counter.
     * @description Sets the expiry when the key has none and preserves any existing expiry.
     * @param key - Cache key used exclusively as a counter.
     * @param windowMilliseconds - Positive expiry in milliseconds for a counter without one.
     * @returns The count and remaining time, or null if caching is disabled.
     */
    public static async incrementWithExpiry(
        key: string,
        windowMilliseconds: number,
    ): Promise<ICacheCounterResult | null> {
        if (!EnvironmentVariables.CACHE_URL) return null

        if (!Number.isSafeInteger(windowMilliseconds) || windowMilliseconds <= 0) {
            throw new RangeError("The cache window must be a positive integer in milliseconds.")
        }

        const [count, remainingMilliseconds]: [number, number] = await this.instance.send("EVAL", [
            this.INCREMENT_WITH_EXPIRY_SCRIPT,
            "1",
            key,
            String(windowMilliseconds),
        ])
        return { count, remainingMilliseconds }
    }

    /**
     * @summary Decrements an integer counter and returns its new value, or zero when disabled.
     * @param key - Counter key.
     * @param by - Amount to subtract.
     */
    public static async decrement(key: string, by = 1): Promise<number> {
        if (!EnvironmentVariables.CACHE_URL) return 0
        return this.instance.decrby(key, by)
    }

    /**
     * @summary Deletes the supplied exact keys in bounded batches.
     * @param keys - Literal cache keys to delete.
     */
    public static async deleteValues(...keys: readonly string[]): Promise<void> {
        await this.deleteKeys(keys)
    }

    /**
     * @summary Deletes exact keys and keys matching Redis glob patterns.
     * @param keysOrPatterns - Literal cache keys or Redis glob patterns.
     */
    public static async deleteValuesByPattern(...keysOrPatterns: readonly string[]): Promise<void> {
        const keys: string[] = []
        const patterns: string[] = []
        for (const keyOrPattern of keysOrPatterns) {
            if (/[*?[]/.test(keyOrPattern)) {
                patterns.push(keyOrPattern)
            } else {
                keys.push(keyOrPattern)
            }
        }

        const matches = patterns.length > 0 ? await this.getKeys(...patterns) : []
        await this.deleteKeys(keys.concat(matches))
    }

    /**
     * @summary Deletes keys from the selected cache database using the cache user's ACL.
     */
    public static async clear(): Promise<void> {
        await this.deleteKeys(await this.getKeys())
    }

    /**
     * @summary Deletes an array of keys in bounded batches.
     * @param keys - Cache keys to delete.
     */
    private static async deleteKeys(keys: readonly string[]): Promise<void> {
        if (!EnvironmentVariables.CACHE_URL) return

        const batchSize = 100
        for (let offset = 0; offset < keys.length; offset += batchSize) {
            await this.instance.del(...keys.slice(offset, offset + batchSize))
        }
    }

    /**
     * @summary Reports whether the cache is reachable, down, or disabled.
     * @returns The availability status of the cache client.
     */
    public static async ping(): Promise<ClientStatus> {
        if (!EnvironmentVariables.CACHE_URL) return ClientStatus.DISABLED

        try {
            await this.instance.ping()
            return ClientStatus.RUNNING
        } catch {
            return ClientStatus.DOWN
        }
    }
}

export { CacheClient }
