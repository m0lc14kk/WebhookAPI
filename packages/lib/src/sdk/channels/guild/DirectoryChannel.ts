import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { BaseChannel } from "../BaseChannel"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"

/**
 * @summary Guild hub directory channel.
 * @description Represents a directory payload with the common channel snapshot operations.
 * @example
 * ```ts
 * if (channel instanceof DirectoryChannel) console.log(channel.guildId)
 * ```
 */
class DirectoryChannel extends BaseChannel<ChannelType.GUILD_DIRECTORY> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_DIRECTORY>) {
        super(manager, data)
    }

    /**
     * @summary Owning guild.
     * @description Identifies the hub guild if supplied by Discord.
     */
    public get guildId(): Snowflake | undefined {
        return this.data.guild_id
    }
}

export { DirectoryChannel }
