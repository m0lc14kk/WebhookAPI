import type { NodeEnvironment } from "@/oliverperzyk/models/globals/environment/NodeEnvironment"
import { EnvironmentVariablesDataManager } from "./managers/security/EnvironmentVariablesDataManager"

/**
 * @summary Class for environment variables.
 * @description This class is used to get the environment variables.
 */
class EnvironmentVariables {
    /**
     * @summary Private constructor.
     * @description Prevents instanization & inheritance.
     */
    private constructor() {}

    /**
     * @summary The port of the application.
     * @description Port that application will run on.
     */
    public static readonly APP_PORT: number = EnvironmentVariablesDataManager.getPort("APP_PORT", true)

    /**
     * @summary The node environment.
     * @description Environment that node is running in.
     */
    public static readonly NODE_ENV: NodeEnvironment = EnvironmentVariablesDataManager.getNodeEnvironment()

    /**
     * @summary Optional Redis-compatible cache connection.
     * @description An empty value disables the shared cache.
     */
    public static readonly CACHE_URL: URL | undefined = EnvironmentVariablesDataManager.getCacheUrl()

    /**
     * @summary Maximum Discord forwarding requests per IP in one window.
     * @description Defaults to 60 when the setting is omitted.
     */
    public static readonly SECURITY_RATE_LIMIT_MAX_REQUESTS: number =
        EnvironmentVariablesDataManager.getPositiveInteger("SECURITY_RATE_LIMIT_MAX_REQUESTS", 60)

    /**
     * @summary Duration of a Discord forwarding rate-limit window in milliseconds.
     * @description Defaults to one minute when the setting is omitted.
     */
    public static readonly SECURITY_RATE_LIMIT_WINDOW_MILLISECONDS: number =
        EnvironmentVariablesDataManager.getPositiveInteger("SECURITY_RATE_LIMIT_WINDOW_MILLISECONDS", 60_000)

    /**
     * @summary Initializes variable validation.
     */
    static {
        void this.validateOtherVariables()
    }

    /**
     * @summary Validates settings managed outside the API.
     * @description Checks Docker cache engine settings without storing them on the class.
     */
    private static validateOtherVariables(): void {
        EnvironmentVariablesDataManager.getPort("CACHE_ENGINE_PORT", false)
        const database: string = EnvironmentVariablesDataManager.getString("CACHE_ENGINE_NAME", false) || "1"
        const username: string =
            EnvironmentVariablesDataManager.getString("CACHE_ENGINE_USERNAME", false) || "bedrock-discord"
        const password: string =
            EnvironmentVariablesDataManager.getString("CACHE_ENGINE_PASSWORD", false) || "bedrock-discord"

        if (!/^(?:[0-9]|1[0-5])$/.test(database)) {
            throw new Error("CACHE_ENGINE_NAME must be a database index from 0 to 15.")
        }
        if (username === "default" || !/^[a-zA-Z0-9_-]+$/.test(username)) {
            throw new Error(
                "CACHE_ENGINE_USERNAME must use letters, digits, hyphens, or underscores and cannot be default.",
            )
        }
        if (!password.trim()) {
            throw new Error("CACHE_ENGINE_PASSWORD must contain a non-whitespace character.")
        }
    }
}

export { EnvironmentVariables }
