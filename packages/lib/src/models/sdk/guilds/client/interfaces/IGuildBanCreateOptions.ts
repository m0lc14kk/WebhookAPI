/**
 * @summary GuildBanCreateOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildBanCreateOptions {
    /**
     * @summary Prior message deletion window in seconds.
     * @description Value for deleteMessageSeconds in this contract.
     */
    readonly deleteMessageSeconds?: number

    /**
     * @summary Audit-log reason.
     * @description Value for reason in this contract.
     */
    readonly reason?: string
}
export type { IGuildBanCreateOptions }
