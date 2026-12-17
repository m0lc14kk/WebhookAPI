import type { Express } from "express"
import express from "express"
import cors from "cors"
import { HealthRoutes } from "@/oliverperzyk/api/v1/base/HealthRoutes"
import { HandleDiscordRoutes } from "@/oliverperzyk/api/v1/HandleDiscordRoutes"

/**
 * @summary Singleton manager for the Express application instance.
 * @description This manager is responsible for creating and managing the Express application instance.
 */
class ApplicationInstanceManager {
    /**
     * @summary Private constructor.
     * @description Prevents instanization & inheritance.
     */
    private constructor() {}

    /**
     * @summary Internal instance of the Express application.
     * @description Resolved later by getter method.
     */
    private static internalInstance: Express | null = null

    /**
     * @summary Getter method for the Express application instance.
     * @description Returns the internal instance of the Express application.
     */
    public static get instance(): Express {
        if (this.internalInstance === null) {
            this.internalInstance = express()
            this.internalInstance.use(
                cors({
                    optionsSuccessStatus: 204,
                    allowedHeaders: ["Content-Type", "Authorization"],
                    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
                    credentials: true,
                    origin: "*",
                }),
            )

            void this.initializeRoutes()
        }

        return this.internalInstance
    }

    private static async initializeRoutes(): Promise<void> {
        if (this.internalInstance === null) return
        this.internalInstance.use("/health", HealthRoutes.ROUTER)
        this.internalInstance.use("/api/v1/discord", HandleDiscordRoutes.ROUTER)
    }
}

export { ApplicationInstanceManager }
