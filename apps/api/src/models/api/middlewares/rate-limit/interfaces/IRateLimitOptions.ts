/**
 * @summary Configures a fixed-window rate limit.
 * @description The policy applies independently to each client IP.
 */
interface IRateLimitOptions {
    /**
     * @summary Maximum requests allowed in a window.
     * @description Must be a positive safe integer.
     */
    readonly maxRequests: number

    /**
     * @summary Duration of a window in milliseconds.
     * @description Must be a positive safe integer.
     */
    readonly windowMilliseconds: number
}

export type { IRateLimitOptions }
