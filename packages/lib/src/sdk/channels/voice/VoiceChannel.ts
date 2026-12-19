import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { Routes } from "../../globals/Routes"
import { BaseGuildVoiceChannel } from "./BaseGuildVoiceChannel"

/**
 * @summary Guild voice channel.
 * @description Exposes a voice status in addition to shared voice settings.
 * @example
 * ```ts
 * if (channel instanceof VoiceChannel) await channel.setStatus("Building together")
 * ```
 */
class VoiceChannel extends BaseGuildVoiceChannel<ChannelType.GUILD_VOICE> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_VOICE>) {
        super(manager, data)
    }

    /**
     * @summary Sets or clears the voice status.
     * @description Sends a status to Discord and returns true for a successful empty response.
     * @param status - Voice status text, or null to clear it.
     * @param reason - Optional audit log reason.
     */
    public async setStatus(status: string | null, reason?: string): Promise<boolean> {
        const response = await this.manager.client.put(Routes.getChannelVoiceStatus(this.id), { status }, reason)
        if (response.success) this.invalidate()
        return response.success
    }
}

export { VoiceChannel }
