import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { PermissionOverwriteType } from "../enums/PermissionOverwriteType"

/**
 * @summary Channel permission overwrite.
 * @description A Discord overwrite contains decimal permission bitfields.
 */
interface IChannelPermissionOverwrite {
    /**
     * @summary Target identifier.
     * @description Identifies a guild role or user.
     */
    readonly id: Snowflake

    /**
     * @summary Target kind.
     * @description Determines which resource the target ID represents.
     */
    readonly type: PermissionOverwriteType

    /**
     * @summary Allowed permissions.
     * @description Decimal bitfield of explicitly granted permissions.
     */
    readonly allow: string

    /**
     * @summary Denied permissions.
     * @description Decimal bitfield of explicitly denied permissions.
     */
    readonly deny: string
}

export type { IChannelPermissionOverwrite }
