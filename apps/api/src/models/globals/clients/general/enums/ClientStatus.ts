/**
 * @summary Availability of a service client.
 * @description Separates a failed connectivity check from an unconfigured service.
 */
enum ClientStatus {
    /**
     * @summary The client can reach its service.
     */
    RUNNING = "RUNNING",

    /**
     * @summary The configured service failed its availability check.
     */
    DOWN = "DOWN",

    /**
     * @summary The client has no service configured.
     */
    DISABLED = "DISABLED",
}

export { ClientStatus }
