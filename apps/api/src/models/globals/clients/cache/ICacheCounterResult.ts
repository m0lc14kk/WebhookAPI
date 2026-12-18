/**
 * @summary Result of incrementing an expiring cache counter.
 * @description Contains the count and expiry reported by the same atomic operation.
 */
interface ICacheCounterResult {
    /**
     * @summary Updated counter value.
     * @description Includes the increment that produced this result.
     */
    readonly count: number

    /**
     * @summary Milliseconds until the counter expires.
     * @description Reflects the existing expiry when the counter already has one.
     */
    readonly remainingMilliseconds: number
}

export type { ICacheCounterResult }
