/**
 * @summary Computed permission query.
 * @description Controls whether Discord applies implicit permission masking.
 */
interface IChannelPermissionOptions {
    /**
     * @summary Apply implicit masking.
     * @description Defaults to Discord's behavior when omitted.
     */
    readonly implicit?: boolean
}

export type { IChannelPermissionOptions }
