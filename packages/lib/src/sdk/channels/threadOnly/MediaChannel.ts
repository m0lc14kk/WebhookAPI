import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { ThreadOnlyChannel } from "./ThreadOnlyChannel"

/**
 * @summary Guild media channel.
 * @description Exposes the documented post and archive operations of a thread-only channel.
 * @example
 * ```ts
 * if (channel instanceof MediaChannel) await channel.fetchPublicArchivedThreads()
 * ```
 */
class MediaChannel extends ThreadOnlyChannel<ChannelType.GUILD_MEDIA> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_MEDIA>) {
        super(manager, data)
    }
}

export { MediaChannel }
