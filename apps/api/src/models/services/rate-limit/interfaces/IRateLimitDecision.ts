/**
 * @summary Result of evaluating a request against its rate limit.
 * @description Reports the decision and the window state after recording the request.
 */
interface IRateLimitDecision {
    /**
     * @summary Whether the request may proceed.
     * @description The request that reaches the configured limit is still allowed.
     */
    readonly allowed: boolean

    /**
     * @summary Number of additional requests allowed.
     * @description The value stays at zero after the limit is reached.
     */
    readonly remaining: number

    /**
     * @summary Milliseconds until the current window expires.
     * @description Applies to both allowed and denied requests.
     */
    readonly resetAfterMilliseconds: number
}

export type { IRateLimitDecision }
