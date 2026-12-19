import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary GuildRolePosition.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildRolePosition {
    /**
     * @summary Role to move.
     * @description Value for id in this contract.
     */
    readonly id: Snowflake

    /**
     * @summary Requested hierarchy position.
     * @description Value for position in this contract.
     */
    readonly position?: number | null
}
export type { IGuildRolePosition }
