import { CacheClient } from "../../globals/clients/CacheClient"
import type { ICacheCounterResult } from "../../models/globals/clients/cache/ICacheCounterResult"
import { BaseCacheRepository } from "../base/cache/BaseCacheRepository"

/**
 * @summary Stores request counters for rate limiting.
 * @description Keeps fixed-window counters under a dedicated cache namespace.
 * @example
 * const repository = new RateLimitCacheRepository()
 * const counter = await repository.increment("discord:client-id", 60_000)
 */
class RateLimitCacheRepository extends BaseCacheRepository {
    /**
     * @summary Creates a rate-limit cache repository.
     * @description Assigns the namespace shared by rate-limit counters.
     */
    public constructor() {
        super("rate-limit")
    }

    /**
     * @summary Atomically records a request.
     * @description Starts an expiry for a new counter and preserves an existing expiry.
     * @param key - Counter key for the subject and policy.
     * @param windowMilliseconds - Positive window duration in milliseconds.
     * @returns The updated counter, or null when caching is disabled.
     */
    public async increment(key: string, windowMilliseconds: number): Promise<ICacheCounterResult | null> {
        return CacheClient.incrementWithExpiry(this.getCacheKey(key), windowMilliseconds)
    }
}

export { RateLimitCacheRepository }
