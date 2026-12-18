import type { NextFunction, Request, RequestHandler, Response } from "express"
import type { IRateLimitOptions } from "../../../models/api/middlewares/rate-limit/interfaces/IRateLimitOptions"
import { RateLimitService } from "../../../services/RateLimitService"

/**
 * @summary Creates middleware for fixed-window rate limits.
 * @description Tracks requests by policy key and client IP using the shared cache.
 * @example
 * router.post("/", RateLimitMiddleware.middleware("discord-forward", {
 *     maxRequests: 60,
 *     windowMilliseconds: 60_000,
 * }), forwardRequest)
 */
class RateLimitMiddleware {
    /**
     * @summary Service that records requests and evaluates limits.
     * @description Each middleware instance reuses its service across requests.
     */
    private readonly service = new RateLimitService()

    /**
     * @summary Initializes a rate-limit policy.
     * @description Stores the key and options for the bound request handler.
     * @param key - Cache key prefix that identifies this policy.
     * @param options - Limits to apply to each IP address.
     */
    private constructor(
        private readonly key: string,
        private readonly options: IRateLimitOptions,
    ) {}

    /**
     * @summary Creates an Express handler for a rate-limit policy.
     * @description Appends the client IP to the supplied key to keep counters separate.
     * @param key - Policy key. Reuse it only for routes that should share a counter.
     * @param options - Maximum requests and window duration for this policy.
     * @returns The configured Express middleware.
     */
    public static middleware(key: string, options: IRateLimitOptions): RequestHandler {
        const instance = new RateLimitMiddleware(key, { ...options })
        return instance.handle.bind(instance)
    }

    /**
     * @summary Checks the configured rate limit before continuing.
     * @description Passes through when caching is disabled and returns 503 when the configured cache fails.
     * @param request - Incoming Express request whose IP identifies the counter.
     * @param response - Express response used to report a denial or cache failure.
     * @param next - Continues to the next handler when the request can proceed.
     */
    private async handle(request: Request, response: Response, next: NextFunction): Promise<void> {
        const ip = request.ip ?? request.socket.remoteAddress ?? "unknown"
        const key = `${this.key}:${ip}`
        const decision = await this.service
            .consume(key, this.options.maxRequests, this.options.windowMilliseconds)
            .catch(() => undefined)

        if (decision === undefined) {
            response.status(503).json({ error: "Rate limiting is temporarily unavailable." })
            return
        }

        if (decision === null || decision.allowed) {
            next()
            return
        }

        const retryAfterSeconds = Math.ceil(decision.resetAfterMilliseconds / 1000)
        response.setHeader("Retry-After", String(retryAfterSeconds))
        response.status(429).json({ error: "Too many requests." })
    }
}

export { RateLimitMiddleware }
