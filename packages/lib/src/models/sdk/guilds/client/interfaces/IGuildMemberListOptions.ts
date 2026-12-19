import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary GuildMemberListOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildMemberListOptions {
    /**
     * @summary Maximum page size from 1 to 1000.
     * @description Value for limit in this contract.
     */
    readonly limit?: number

    /**
     * @summary Highest user ID from the previous page.
     * @description Value for after in this contract.
     */
    readonly after?: Snowflake
}
export type { IGuildMemberListOptions }
