import type { DiscordRestClient } from "../../client/DiscordRestClient"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import { Routes } from "../../globals/Routes"
import type { IResourceFetchOptions } from "../../../models/sdk/client/interfaces/IResourceFetchOptions"
import { ChannelManager } from "../../channels/managers/ChannelManager"
import type { Channel } from "../../../models/sdk/channels/base/types/Channel"
import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ThreadChannel } from "../../channels/threads/ThreadChannel"
import type { GuildChannelSnapshot } from "../../../models/sdk/channels/base/types/GuildChannelSnapshot"
import type { GuildChannelCreateOptions } from "../../../models/sdk/channels/client/types/GuildChannelCreateOptions"
import type { IGuildChannelPosition } from "../../../models/sdk/channels/client/interfaces/IGuildChannelPosition"
import type { IGuildActiveThreads } from "../../../models/sdk/channels/client/interfaces/IGuildActiveThreads"
import type { IGuildActiveThreadsResponse } from "../../../models/sdk/channels/client/interfaces/IGuildActiveThreadsResponse"

/**
 * @summary GuildChannelManager.
 * @description Manages channels for one guild through a shared REST client.
 * @example
 * ```ts
 * const channels = guild.channels
 * ```
 */
class GuildChannelManager {
    /**
     * @summary Creates the manager.
     * @description Uses the supplied client for authenticated requests and caching.
     * @param client - Shared REST client
     * @param guildId - Owning guild snowflake
     */
    public constructor(
        public readonly client: DiscordRestClient,
        public readonly guildId: Snowflake,
    ) {
        this.channels = new ChannelManager(client)
    }

    /**
     * @summary Channel hydrator.
     * @description Shares the client and channel item cache with the standalone SDK.
     */
    private readonly channels: ChannelManager

    /**
     * @summary Fetches a guild channel.
     * @description Uses the existing item cache and verifies guild ownership.
     * @param id - Channel snowflake
     * @param options - Cache and refresh controls
     */
    public async fetch(id: Snowflake, options: IResourceFetchOptions = {}): Promise<GuildChannelSnapshot | null> {
        const channel = await this.channels.fetch(id, options)
        return this.belongsToGuild(channel) ? channel : null
    }

    /**
     * @summary Lists visible guild channels.
     * @description Hydrates known channel types and omits threads.
     * @param options - Cache and refresh controls
     */
    public async list(options: IResourceFetchOptions = {}): Promise<readonly GuildChannelSnapshot[] | null> {
        const url = Routes.getGuildResource(this.guildId, "channels")
        return this.client.fetchResource(
            url,
            async () => {
                const response = await this.client.get<readonly IChannel[]>(url)
                if (!response.success || !Array.isArray(response.data)) return null
                return response.data.flatMap((data: IChannel) => {
                    const channel = this.channels.resolve({ ...data, guild_id: data.guild_id ?? this.guildId })
                    return this.belongsToGuild(channel) ? [channel] : []
                })
            },
            options,
        )
    }

    /**
     * @summary Creates a guild channel.
     * @description Sends channel-type-specific fields and hydrates the created snapshot.
     * @param options - Channel type, name, settings and reason
     */
    public async create(options: GuildChannelCreateOptions): Promise<GuildChannelSnapshot | null> {
        const body = {
            name: options.name,
            type: options.type,
            position: options.position,
            permission_overwrites: options.permissionOverwrites,
            ...("parentId" in options ? { parent_id: options.parentId } : {}),
            ...("topic" in options ? { topic: options.topic } : {}),
            ...("nsfw" in options ? { nsfw: options.nsfw } : {}),
            ...("rateLimitPerUser" in options ? { rate_limit_per_user: options.rateLimitPerUser } : {}),
            ...("bitrate" in options ? { bitrate: options.bitrate } : {}),
            ...("userLimit" in options ? { user_limit: options.userLimit } : {}),
            ...("rtcRegion" in options ? { rtc_region: options.rtcRegion } : {}),
            ...("videoQualityMode" in options ? { video_quality_mode: options.videoQualityMode } : {}),
            ...("flags" in options ? { flags: options.flags } : {}),
            ...("defaultAutoArchiveDuration" in options
                ? { default_auto_archive_duration: options.defaultAutoArchiveDuration }
                : {}),
            ...("availableTags" in options ? { available_tags: options.availableTags } : {}),
            ...("defaultReactionEmoji" in options ? { default_reaction_emoji: options.defaultReactionEmoji } : {}),
            ...("defaultSortOrder" in options ? { default_sort_order: options.defaultSortOrder } : {}),
            ...("defaultForumLayout" in options ? { default_forum_layout: options.defaultForumLayout } : {}),
            ...("defaultThreadRateLimitPerUser" in options
                ? { default_thread_rate_limit_per_user: options.defaultThreadRateLimitPerUser }
                : {}),
        }
        const response = await this.client.post<IChannel>(
            Routes.getGuildResource(this.guildId, "channels"),
            body,
            options.reason,
        )
        if (!response.success) return null
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, "channels"))
        if (!response.data) return null
        const channel = this.channels.resolve({ ...response.data, guild_id: response.data.guild_id ?? this.guildId })
        return this.belongsToGuild(channel) ? channel : null
    }

    /**
     * @summary Updates channel positions.
     * @description Invalidates channel snapshots because sibling positions can also change.
     * @param positions - Changes to channel positions and at most one parent
     * @param reason - Optional audit-log reason
     */
    public async setPositions(positions: readonly IGuildChannelPosition[], reason?: string): Promise<boolean> {
        if (positions.filter((position) => position.parentId !== undefined).length > 1) {
            throw new TypeError("Only one channel parent can change per request.")
        }
        const response = await this.client.patch(
            Routes.getGuildResource(this.guildId, "channels"),
            positions.map((position) => ({
                id: position.id,
                position: position.position,
                parent_id: position.parentId,
                lock_permissions: position.lockPermissions,
            })),
            reason,
        )
        if (!response.success) return false
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, "channels"))
        this.client.invalidateGuildChannelItems(this.guildId)
        return true
    }

    /**
     * @summary Fetches active guild threads.
     * @description Returns ordered thread snapshots and current-user memberships.
     */
    public async fetchActiveThreads(): Promise<IGuildActiveThreads | null> {
        const response = await this.client.get<IGuildActiveThreadsResponse>(
            Routes.getGuildResource(this.guildId, "threads/active"),
        )
        if (!response.success || !Array.isArray(response.data?.threads) || !Array.isArray(response.data.members))
            return null
        return {
            threads: response.data.threads.flatMap((data: IChannel) => {
                const thread = this.channels.resolve({ ...data, guild_id: data.guild_id ?? this.guildId })
                return thread instanceof ThreadChannel ? [thread] : []
            }),
            members: response.data.members,
        }
    }

    /**
     * @summary Checks guild channel ownership.
     * @description Accepts only non-thread channels belonging to this manager.
     * @param channel - Hydrated channel to check
     */
    private belongsToGuild(channel: Channel | null): channel is GuildChannelSnapshot {
        return (
            channel !== null &&
            !(channel instanceof ThreadChannel) &&
            "guildId" in channel &&
            channel.guildId === this.guildId
        )
    }
}
export { GuildChannelManager }
