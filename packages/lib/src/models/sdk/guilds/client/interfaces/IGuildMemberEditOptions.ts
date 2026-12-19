import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary GuildMemberEditOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildMemberEditOptions {
    /**
     * @summary Nickname or null to clear.
     * @description Value for nick in this contract.
     */
    readonly nick?: string | null

    /**
     * @summary Replacement role IDs.
     * @description Value for roles in this contract.
     */
    readonly roles?: readonly Snowflake[] | null

    /**
     * @summary Voice mute state.
     * @description Value for mute in this contract.
     */
    readonly mute?: boolean | null

    /**
     * @summary Voice deafen state.
     * @description Value for deaf in this contract.
     */
    readonly deaf?: boolean | null

    /**
     * @summary Destination voice channel or null to disconnect.
     * @description Value for channelId in this contract.
     */
    readonly channelId?: Snowflake | null

    /**
     * @summary Timeout expiry or null to clear.
     * @description Value for communicationDisabledUntil in this contract.
     */
    readonly communicationDisabledUntil?: string | null

    /**
     * @summary Member flags.
     * @description Value for flags in this contract.
     */
    readonly flags?: number | null

    /**
     * @summary Audit-log reason.
     * @description Value for reason in this contract.
     */
    readonly reason?: string
}
export type { IGuildMemberEditOptions }
