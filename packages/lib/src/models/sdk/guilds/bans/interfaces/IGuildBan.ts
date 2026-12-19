import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary GuildBan.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildBan {
    /**
     * @summary Reason supplied when banning.
     * @description Value for reason in this contract.
     */
    readonly reason: string | null

    /**
     * @summary Banned Discord user.
     * @description Value for user in this contract.
     */
    readonly user: Readonly<{ id: Snowflake; username?: string; global_name?: string | null; avatar?: string | null }>
}
export type { IGuildBan }
