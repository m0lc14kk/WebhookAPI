import { Router } from "express"
import type { Request, Response } from "express"

/**
 * @summary Exposes the World API health endpoint.
 * @description Gives Docker and monitoring clients a way to check whether the API is responding.
 */
class HealthRoutes {
    /**
     * @summary Private constructor.
     * @description Keeps route registration on the shared static router.
     */
    private constructor() {}

    /**
     * @summary Express router for health checks.
     * @description Handles GET requests at its mount point.
     */
    public static readonly ROUTER: Router = Router().get("/", this.getHealth)

    /**
     * @summary Reports that the API is responding.
     * @description Sends HTTP 200 without calling downstream services.
     * @param _request - Incoming health check request.
     * @param response - Express response used to report the result.
     */
    private static getHealth(_request: Request, response: Response): void {
        response.sendStatus(200)
    }
}

export { HealthRoutes }
