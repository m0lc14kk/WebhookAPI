import { EnvironmentVariableError } from "@/oliverperzyk/models/builders/process-errors/EnvironmentVariableError"
import { NodeEnvironment } from "@/oliverperzyk/models/globals/environment/NodeEnvironment"
import { env } from "bun"

/**
 * @summary Manager class for environment variables data.
 * @description This class is used to get the data of the environment variables.
 */
class EnvironmentVariablesDataManager {
    /**
     * @summary Private constructor.
     * @description Prevents instanization & inheritance.
     */
    private constructor() {}

    /**
     * @summary Gets a string environment variable.
     * @param variableName - The name of the environment variable.
     * @param required - Whether the environment variable is required.
     * @returns The value of the environment variable.
     */
    public static getString<T extends boolean>(
        variableName: string,
        required: T,
    ): T extends true ? string : string | undefined {
        const value: string | undefined = env[variableName]
        if (!value && required) throw EnvironmentVariableError.fromMissingVariable(variableName)
        return value as T extends true ? string : string | undefined
    }

    /**
     * @summary Gets a number environment variable.
     * @param variableName - The name of the environment variable.
     * @param required - Whether the environment variable is required.
     * @returns The value of the environment variable.
     */
    public static getNumber<T extends boolean>(
        variableName: string,
        required: T,
    ): T extends true ? number : number | undefined {
        const value: string | undefined = env[variableName]
        if (!value) {
            if (required) throw EnvironmentVariableError.fromMissingVariable(variableName)
            return undefined as T extends true ? number : number | undefined
        }

        const parsedValue: number = Number.parseFloat(value)
        if (Number.isNaN(parsedValue)) throw EnvironmentVariableError.fromInvalidNumberValue(variableName)
        return parsedValue
    }

    /**
     * @summary Reads an optional positive integer setting.
     * @description Accepts decimal digits and rejects values outside the safe integer range.
     * @param variableName - The environment variable to read.
     * @param defaultValue - The value used when the setting is unset or blank.
     * @returns The configured integer or its default.
     */
    public static getPositiveInteger(variableName: string, defaultValue: number): number {
        const value = this.getString(variableName, false)?.trim()
        if (!value) return defaultValue

        const parsedValue = Number(value)
        if (!/^[0-9]+$/.test(value) || !Number.isSafeInteger(parsedValue) || parsedValue < 1) {
            throw new EnvironmentVariableError(`${variableName} must be a positive safe integer.`, variableName)
        }
        return parsedValue
    }

    /**
     * @summary Gets a port environment variable.
     * @param variableName - The name of the environment variable.
     * @param required - Whether the environment variable is required.
     * @returns The value of the environment variable.
     */
    public static getPort<T extends boolean>(
        variableName: string,
        required: T,
    ): T extends true ? number : number | undefined {
        const value: string | undefined = env[variableName]
        if (!value) {
            if (required) throw EnvironmentVariableError.fromMissingVariable(variableName)
            return undefined as T extends true ? number : number | undefined
        }

        if (!/^[0-9]{1,5}$/.test(value)) throw EnvironmentVariableError.fromInvalidPortValue(variableName)
        const parsedValue = Number(value)
        if (parsedValue < 1 || parsedValue > 65535) throw EnvironmentVariableError.fromInvalidPortValue(variableName)
        return parsedValue
    }

    /**
     * @summary Gets a boolean environment variable.
     * @param variableName - The name of the environment variable.
     * @param required - Whether the environment variable is required.
     * @returns The value of the environment variable.
     */
    public static getBoolean<T extends boolean>(
        variableName: string,
        required: T,
    ): T extends true ? boolean : boolean | undefined {
        const value: string | undefined = env[variableName]
        if (!value) {
            if (required) throw EnvironmentVariableError.fromMissingVariable(variableName)
            return undefined as T extends true ? boolean : boolean | undefined
        }

        switch (value.toLowerCase().trim()) {
            case "true":
                return true
            case "false":
                return false
            default:
                throw EnvironmentVariableError.fromInvalidBooleanValue(variableName)
        }
    }

    /**
     * @summary Gets the node environment.
     * @description Reads `NODE_ENV` and maps it to a {@link NodeEnvironment} value.
     * @returns The node environment the application is running in.
     */
    public static getNodeEnvironment(): NodeEnvironment {
        const value: string | undefined = env["NODE_ENV"]
        if (!value) throw EnvironmentVariableError.fromMissingVariable("NODE_ENV")

        switch (value.toLowerCase().trim()) {
            case NodeEnvironment.DEVELOPMENT:
                return NodeEnvironment.DEVELOPMENT
            case NodeEnvironment.PRODUCTION:
                return NodeEnvironment.PRODUCTION
            case NodeEnvironment.TEST:
                return NodeEnvironment.TEST
            default:
                throw EnvironmentVariableError.fromInvalidNodeEnvironmentValue()
        }
    }

    /**
     * @summary Reads the optional Redis connection URL.
     * @description Accepts Redis URLs with or without TLS and keeps credentials out of validation errors.
     * @returns The parsed URL, or undefined when caching is disabled.
     * @throws If the configured URL is invalid or uses an unsupported protocol.
     */
    public static getCacheUrl(): URL | undefined {
        const value = this.getString("CACHE_URL", false)?.trim()
        if (!value) return undefined

        const url = URL.parse(value)
        if (!url?.hostname || (url.protocol !== "redis:" && url.protocol !== "rediss:")) {
            throw new Error("CACHE_URL must be a valid redis:// or rediss:// URL.")
        }
        return url
    }
}

export { EnvironmentVariablesDataManager }
