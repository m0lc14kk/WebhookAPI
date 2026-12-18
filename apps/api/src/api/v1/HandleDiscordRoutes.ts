import { json, Router } from "express"
import type { Request, Response } from "express"
import { EnvironmentVariables } from "../../globals/EnvironmentVariables"
import { RateLimitMiddleware } from "../middlewares/rate-limit/RateLimitMiddleware"

/**
 * @summary Routes HTTP requests forwarded by the Minecraft debugger.
 * @description Accepts the reconstructed world request envelope and forwards Discord REST calls.
 */
class HandleDiscordRoutes {
    /**
     * @summary Private constructor.
     * @description Prevents instantiation because the class exposes a shared static router.
     */
    private constructor() {}

    /**
     * @summary Express router for debugger requests.
     * @description Applies the configured rate limit before parsing JSON POST bodies up to 1 MB.
     */
    public static readonly ROUTER: Router = Router().post(
        "/",
        RateLimitMiddleware.middleware("discord-forward", {
            maxRequests: EnvironmentVariables.SECURITY_RATE_LIMIT_MAX_REQUESTS,
            windowMilliseconds: EnvironmentVariables.SECURITY_RATE_LIMIT_WINDOW_MILLISECONDS,
        }),
        json({ limit: "1mb" }),
        this.forwardRequest,
    )

    /**
     * @summary Forwards a debugger request to Discord.
     * @description Validates the debugger envelope, forwards selected headers, and relays the upstream status and body.
     * @param request - Incoming Express request containing the debugger envelope.
     * @param response - Express response used to relay Discord's reply or return a forwarding error.
     */
    private static async forwardRequest(request: Request, response: Response): Promise<void> {
        const { type, data } = request.body ?? {}
        const uri = typeof data?.uri === "string" ? URL.parse(data.uri) : null
        if (
            type !== "httpRequest" ||
            uri?.origin !== "https://discord.com" ||
            uri.username ||
            uri.password ||
            !/^\/api\/v\d+\//.test(uri.pathname)
        ) {
            response.status(400).json({ error: "Expected a debugger HTTP request for a versioned Discord API URL." })
            return
        }

        const { method = "GET", headers: requestHeaders, body } = data.init ?? {}
        if (
            !["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE"].includes(method) ||
            (body !== undefined && (typeof body !== "string" || method === "GET" || method === "HEAD")) ||
            (requestHeaders !== undefined &&
                (requestHeaders === null ||
                    typeof requestHeaders !== "object" ||
                    Array.isArray(requestHeaders) ||
                    Object.values(requestHeaders).some((value) => typeof value !== "string")))
        ) {
            response.status(400).json({ error: "Invalid debugger HTTP request options." })
            return
        }

        const headers = new Headers()
        try {
            for (const [name, value] of Object.entries<string>(requestHeaders ?? {})) {
                if (["authorization", "content-type", "x-audit-log-reason", "accept"].includes(name.toLowerCase())) {
                    headers.set(name, value)
                }
            }
        } catch {
            response.status(400).json({ error: "Invalid debugger HTTP request headers." })
            return
        }

        try {
            const upstream = await fetch(uri, {
                method,
                headers,
                body,
                redirect: "manual",
                signal: AbortSignal.timeout(10_000),
            })
            if ([301, 302, 303, 307, 308].includes(upstream.status)) {
                response.status(502).json({ error: "Discord returned an unexpected redirect." })
                return
            }
            for (const [name, value] of upstream.headers) {
                if (name === "content-type" || name === "retry-after" || name.startsWith("x-ratelimit-")) {
                    response.setHeader(name, value)
                }
            }
            response.status(upstream.status).end(Buffer.from(await upstream.arrayBuffer()))
        } catch {
            response.status(502).json({ error: "Could not complete the Discord API request." })
        }
    }
}

export { HandleDiscordRoutes }
