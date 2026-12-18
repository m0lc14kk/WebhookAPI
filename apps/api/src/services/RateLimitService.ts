import type { IRateLimitDecision } from "../models/services/rate-limit/interfaces/IRateLimitDecision"
import { RateLimitCacheRepository } from "../repositories/cache/RateLimitCacheRepository"

/**
 * @summary Evaluates fixed-window rate limits.
 * @description Uses a shared cache counter to track requests across API instances.
 * @example
 * const service = new RateLimitService()
 * const decision = await service.consume("discord:client-id", 10, 60_000)
 */
class RateLimitService {
    /**
     * @summary Creates a rate-limit service.
     * @description Uses the default cache repository when the caller omits one.
     * @param repository - Repository used to record requests.
     */
    public constructor(private readonly repository = new RateLimitCacheRepository()) {}

    /**
     * @summary Records a request and evaluates its limit.
     * @description Use a distinct key for each subject and policy. Cache errors propagate to the caller.
     * @param key - Counter key for the subject and policy.
     * @param limit - Maximum allowed requests within the window.
     * @param windowMilliseconds - Duration of a new window in milliseconds.
     * @returns The rate-limit decision, or null when caching is disabled.
     * @throws {RangeError} If the limit or window is not a positive safe integer.
     */
    public async consume(key: string, limit: number, windowMilliseconds: number): Promise<IRateLimitDecision | null> {
        if (!Number.isSafeInteger(limit) || limit <= 0) {
            throw new RangeError("The rate limit must be a positive integer.")
        }
        if (!Number.isSafeInteger(windowMilliseconds) || windowMilliseconds <= 0) {
            throw new RangeError("The rate-limit window must be a positive integer in milliseconds.")
        }

        const counter = await this.repository.increment(key, windowMilliseconds)
        if (counter === null) return null

        return {
            allowed: counter.count <= limit,
            remaining: Math.max(0, limit - counter.count),
            resetAfterMilliseconds: counter.remainingMilliseconds,
        }
    }
}

export { RateLimitService }
