import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary GuildChannelPosition.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildChannelPosition {
    /**
     * @summary Channel to move.
     * @description Value for id in this contract.
     */
    readonly id: Snowflake

    /**
     * @summary Requested position.
     * @description Value for position in this contract.
     */
    readonly position?: number | null

    /**
     * @summary Destination category or null to detach.
     * @description Value for parentId in this contract.
     */
    readonly parentId?: Snowflake | null

    /**
     * @summary Whether to synchronize overwrites with the new parent.
     * @description Value for lockPermissions in this contract.
     */
    readonly lockPermissions?: boolean
}
export type { IGuildChannelPosition }
