import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { BaseGuildVoiceChannel } from "./BaseGuildVoiceChannel"

/**
 * @summary Guild stage channel.
 * @description Represents the channel for a stage event and shares voice settings.
 * @example
 * ```ts
 * if (channel instanceof StageChannel) console.log(channel.rtcRegion)
 * ```
 */
class StageChannel extends BaseGuildVoiceChannel<ChannelType.GUILD_STAGE_VOICE> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_STAGE_VOICE>) {
        super(manager, data)
    }
}

export { StageChannel }
