import { once } from "node:events"
import { createServer } from "node:http"
import { createServer as createPortProbe } from "node:net"
import { ApplicationInstanceManager } from "./globals/managers/ApplicationInstanceManager"
import { PortInUseError } from "./models/builders/process-errors/app/PortInUseError"

/**
 * @summary Starts the Bedrock Discord World API.
 * @description Configures the routes and waits for the server to bind to the configured port.
 */
void class Main {
    /** @summary Binds to all IPv4 interfaces so Docker can forward requests. */
    private static readonly host = "0.0.0.0"

    /** @summary Keeps startup on the class itself. */
    private constructor() {}

    /** @summary Starts the server when this module is executed directly. */
    static {
        if (import.meta.main) {
            void this.init().catch((error: unknown) => {
                console.error(
                    "Could not start Bedrock Discord World API:",
                    error instanceof Error ? error.message : error,
                )
                process.exitCode = 1
            })
        }
    }

    /**
     * @summary Probes the configured address by briefly binding to it.
     * @param port - TCP port to probe.
     * @returns Whether another process already holds the address.
     * @throws Other socket errors encountered while binding or closing the probe.
     */
    private static async isPortInUse(port: number): Promise<boolean> {
        const probe = createPortProbe()
        try {
            await once(probe.listen(port, this.host), "listening")
        } catch (error: unknown) {
            if (error instanceof Error && "code" in error && error.code === "EADDRINUSE") return true
            throw error
        }

        await once(probe.close(), "close")
        return false
    }

    /**
     * @summary Checks the port and waits until the API is listening.
     * @throws {PortInUseError} If the port probe detects an existing listener.
     */
    private static async init(): Promise<void> {
        const { EnvironmentVariables } = await import("./globals/EnvironmentVariables")
        const port = EnvironmentVariables.APP_PORT
        if (await this.isPortInUse(port)) {
            throw new PortInUseError(port)
        }

        const app = ApplicationInstanceManager.instance

        const server = createServer(app)
        await once(server.listen(port, this.host), "listening")
        console.log(`Bedrock Discord World API listening on http://${this.host}:${port}`)
    }
}
