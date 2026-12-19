import type { IChannel } from "../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "./managers/ChannelManager"
import { Routes } from "../globals/Routes"
import type { IChannelPermissionOptions } from "../../models/sdk/channels/client/interfaces/IChannelPermissionOptions"
import type { Channel } from "../../models/sdk/channels/base/types/Channel"
import type { IResourceFetchOptions } from "../../models/sdk/client/interfaces/IResourceFetchOptions"
import type { Snowflake } from "../../models/sdk/data/snowflakes/types/Snowflake"

/**
 * @summary Base snapshot for Discord channels.
 * @description Holds the shared Discord payload and item operations for all channel types.
 * @example
 * ```ts
 * const channel: BaseChannel | null = await channels.fetch(channelId)
 * if (channel) console.log(channel.id, channel.type)
 * ```
 */
abstract class BaseChannel<T extends ChannelType = ChannelType> {
    /**
     * @summary Creates a base channel snapshot.
     * @description Keeps the channel item URL and REST client associated with the source manager.
     * @param manager - Channel manager used to load and hydrate resources.
     * @param data - Discord channel response.
     */
    protected constructor(
        protected readonly manager: ChannelManager,
        protected readonly data: IChannel<T>,
    ) {}

    /**
     * @summary Channel identifier.
     * @description Used for Discord channel REST routes.
     */
    public get id(): Snowflake {
        return this.data.id
    }

    /**
     * @summary Channel type.
     * @description Discriminator for the snapshot's supported operations.
     */
    public get type(): T {
        return this.data.type
    }

    /**
     * @summary Channel name.
     * @description May be null or omitted on direct messages or partial objects.
     */
    public get name(): string | null | undefined {
        return this.data.name
    }

    /**
     * @summary Channel flags.
     * @description Bitfield is available when Discord includes flags.
     */
    public get flags(): number | undefined {
        return this.data.flags
    }

    /**
     * @summary Channel REST route.
     * @description Also serves as the canonical cache key.
     */
    protected get url(): string {
        return Routes.getChannel(this.id)
    }

    /**
     * @summary Fetches the channel by ID.
     * @description Uses the same manager and cache as the original fetch and resolves the current channel type.
     * @param options - Resource cache controls.
     */
    public fetch(options: IResourceFetchOptions = {}): Promise<Channel | null> {
        return this.manager.fetch(this.id, options)
    }

    /**
     * @summary Deletes the channel or closes a DM.
     * @description Returns true for a successful deletion and clears affected cached snapshots.
     * @param reason - Optional audit log reason.
     */
    public async delete(reason?: string): Promise<boolean> {
        const response = await this.manager.client.delete(this.url, reason)
        if (!response.success) return false
        this.invalidate()
        if (
            (this.type === ChannelType.PUBLIC_THREAD ||
                this.type === ChannelType.PRIVATE_THREAD ||
                this.type === ChannelType.ANNOUNCEMENT_THREAD) &&
            this.data.parent_id != null
        )
            this.manager.client.invalidateCache(Routes.getChannel(this.data.parent_id))
        return true
    }

    /**
     * @summary Serializes the channel snapshot.
     * @description Returns the properties using Discord's wire field names.
     */
    public toJSON(): IChannel<T> {
        return { ...this.data }
    }

    /**
     * @summary Sends updated channel settings.
     * @description Rehydrates the response because editing can change the channel's concrete type.
     * @param body - Serialized Discord settings to update.
     * @param reason - Optional audit log reason.
     */
    protected async update(body: unknown, reason?: string): Promise<Channel | null> {
        const response = await this.manager.client.patch<IChannel>(this.url, body, reason)
        if (!response.success) return null
        this.invalidate()
        return this.manager.resolve(response.data)
    }

    /**
     * @summary Sends a channel typing indicator.
     * @description Subclasses expose this operation when they have a message surface.
     */
    protected async triggerTyping(): Promise<boolean> {
        const response = await this.manager.client.post(Routes.getChannelTyping(this.id), undefined)
        return response.success
    }

    /**
     * @summary Queries Discord for computed permissions.
     * @description Returns the decimal bitfield as a string to preserve its precision.
     * @param kind - Whether Discord should resolve a member or role.
     * @param id - Member or role snowflake.
     * @param options - Whether Discord should mask implicitly denied permissions.
     */
    protected async fetchPermissions(
        kind: "member" | "role",
        id: Snowflake,
        options: IChannelPermissionOptions,
    ): Promise<string | null> {
        const query: Record<string, boolean> = {}
        if (options.implicit !== undefined) query.implicit = options.implicit
        const response = await this.manager.client.get<{ readonly permissions: string }>(
            Routes.getChannelPermissions(this.id, kind, id, query),
        )
        return response.success ? response.data.permissions : null
    }

    /**
     * @summary Invalidates the channel snapshot.
     * @description Category changes can affect cached children and guild channel listings.
     */
    protected invalidate(): void {
        if (this.data.guild_id) {
            this.manager.client.invalidateResource(Routes.getGuildResource(this.data.guild_id, "channels"))
        } else {
            this.manager.client.invalidateGuildChannelLists()
        }
        this.manager.client.invalidateCache(
            this.type === ChannelType.GUILD_CATEGORY ? Routes.resolveUrl("/channels/") : this.url,
        )
    }
}

export { BaseChannel }
