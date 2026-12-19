import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { GuildChannel } from "./GuildChannel"

/**
 * @summary Guild channel category.
 * @description Organizes other channels and shares guild channel management operations.
 * @example
 * ```ts
 * if (channel instanceof CategoryChannel) await channel.edit({ name: "Projects" })
 * ```
 */
class CategoryChannel extends GuildChannel<ChannelType.GUILD_CATEGORY> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_CATEGORY>) {
        super(manager, data)
    }
}

export { CategoryChannel }
