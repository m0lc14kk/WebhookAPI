import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { DiscordRestClient } from "../../client/DiscordRestClient"
import { Routes } from "../../globals/Routes"
import type { IResourceFetchOptions } from "../../../models/sdk/client/interfaces/IResourceFetchOptions"
import type { Channel } from "../../../models/sdk/channels/base/types/Channel"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import { DMChannel } from "../dm/DMChannel"
import { GroupDMChannel } from "../dm/GroupDMChannel"
import { TextChannel } from "../text/TextChannel"
import { AnnouncementChannel } from "../text/AnnouncementChannel"
import { CategoryChannel } from "../guild/CategoryChannel"
import { DirectoryChannel } from "../guild/DirectoryChannel"
import { VoiceChannel } from "../voice/VoiceChannel"
import { StageChannel } from "../voice/StageChannel"
import { ForumChannel } from "../threadOnly/ForumChannel"
import { MediaChannel } from "../threadOnly/MediaChannel"
import { ThreadChannel } from "../threads/ThreadChannel"

/**
 * @summary Loads Discord channel snapshots.
 * @description Uses one REST client and its cache to fetch and hydrate every supported ChannelType.
 * @example
 * ```ts
 * const channels = new ChannelManager(client)
 * const id = "175928847299117063"
 * if (SnowflakeManager.isSnowflake(id)) {
 *     const channel = await channels.fetch(id)
 *     if (channel?.type === ChannelType.GUILD_TEXT) console.log(channel.topic)
 * }
 * ```
 */
class ChannelManager {
    /**
     * @summary Creates a channel manager.
     * @description All requests and resource caching use the supplied Discord REST client.
     * @param client - Shared authenticated REST client.
     */
    public constructor(public readonly client: DiscordRestClient) {}

    /**
     * @summary Fetches a channel by ID.
     * @description Reuses cached snapshots unless configured otherwise and returns null for failed or unsupported responses.
     * @param channelId - Discord channel snowflake.
     * @param options - Cache and refresh controls.
     */
    public fetch(channelId: Snowflake, options: IResourceFetchOptions = {}): Promise<Channel | null> {
        const url = Routes.getChannel(channelId)
        return this.client.fetchResource(
            url,
            async () => {
                const response = await this.client.get<IChannel>(url)
                return response.success ? this.resolve(response.data) : null
            },
            options,
        )
    }

    /**
     * @summary Hydrates a channel payload.
     * @description Dispatches by the Discord discriminator and returns null for unsupported channel types or malformed identifiers.
     * @param data - Discord channel wire payload.
     */
    public resolve(data: IChannel): Channel | null {
        if (!data || typeof data.id !== "string" || !/^\d+$/.test(data.id)) return null
        const { type } = data
        switch (type) {
            case ChannelType.DM:
                return new DMChannel(this, { ...data, type })
            case ChannelType.GROUP_DM:
                return new GroupDMChannel(this, { ...data, type })
            case ChannelType.GUILD_TEXT:
                return new TextChannel(this, { ...data, type })
            case ChannelType.GUILD_ANNOUNCEMENT:
                return new AnnouncementChannel(this, { ...data, type })
            case ChannelType.GUILD_CATEGORY:
                return new CategoryChannel(this, { ...data, type })
            case ChannelType.GUILD_DIRECTORY:
                return new DirectoryChannel(this, { ...data, type })
            case ChannelType.GUILD_VOICE:
                return new VoiceChannel(this, { ...data, type })
            case ChannelType.GUILD_STAGE_VOICE:
                return new StageChannel(this, { ...data, type })
            case ChannelType.GUILD_FORUM:
                return new ForumChannel(this, { ...data, type })
            case ChannelType.GUILD_MEDIA:
                return new MediaChannel(this, { ...data, type })
            case ChannelType.PUBLIC_THREAD:
            case ChannelType.PRIVATE_THREAD:
            case ChannelType.ANNOUNCEMENT_THREAD:
                return new ThreadChannel(this, { ...data, type })
            default:
                return null
        }
    }
}

export { ChannelManager }
