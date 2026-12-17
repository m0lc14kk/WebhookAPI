/**
 * @summary Reports an occupied API port.
 * @description Identifies the TCP port that the API could not bind to.
 */
class PortInUseError extends Error {
    /**
     * @summary Creates a port binding error.
     * @description Reports the port selected for API startup.
     * @param port - Configured TCP port.
     */
    public constructor(public readonly port: number) {
        super(`Port ${port} is already in use.`)
        this.name = "PortInUseError"
    }
}

export { PortInUseError }
