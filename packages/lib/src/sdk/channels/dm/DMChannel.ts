import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { BaseDMChannel } from "./BaseDMChannel"

/**
 * @summary Direct message with one Discord user.
 * @description Shares typing and close operations with other direct-message channels.
 * @example
 * ```ts
 * if (channel instanceof DMChannel) await channel.sendTyping()
 * ```
 */
class DMChannel extends BaseDMChannel<ChannelType.DM> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.DM>) {
        super(manager, data)
    }
}

export { DMChannel }
