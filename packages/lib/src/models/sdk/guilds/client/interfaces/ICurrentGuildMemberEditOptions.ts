/**
 * @summary CurrentGuildMemberEditOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface ICurrentGuildMemberEditOptions {
    /**
     * @summary Nickname or null to clear.
     * @description Value for nick in this contract.
     */
    readonly nick?: string | null

    /**
     * @summary Audit-log reason.
     * @description Value for reason in this contract.
     */
    readonly reason?: string
}
export type { ICurrentGuildMemberEditOptions }
