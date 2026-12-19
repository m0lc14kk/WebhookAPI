import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { IPartialChannel } from "../../../channels/base/interfaces/IPartialChannel"

/**
 * @summary Reduced Discord invite channel.
 * @description The invite endpoint returns Discord wire field names for channel data.
 */
interface IChannelInviteChannel extends Pick<IPartialChannel, "id" | "type" | "name" | "icon"> {
    /**
     * @summary Owning guild.
     * @description Guild identifier when included on the partial channel.
     */
    readonly guild_id?: Snowflake

    /**
     * @summary Parent channel.
     * @description Category or channel identifier when included.
     */
    readonly parent_id?: Snowflake | null
}

export type { IChannelInviteChannel }
