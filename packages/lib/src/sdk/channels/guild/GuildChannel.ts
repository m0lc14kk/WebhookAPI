import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { Routes } from "../../globals/Routes"
import { BaseChannel } from "../BaseChannel"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import type { IChannelPermissionOptions } from "../../../models/sdk/channels/client/interfaces/IChannelPermissionOptions"
import type { IChannelPermissionOverwriteOptions } from "../../../models/sdk/channels/client/interfaces/IChannelPermissionOverwriteOptions"
import type { IChannelPermissionOverwrite } from "../../../models/sdk/channels/base/interfaces/IChannelPermissionOverwrite"
import type { IChannelInviteCreateOptions } from "../../../models/sdk/channels/client/interfaces/IChannelInviteCreateOptions"
import type { IGuildChannelEditOptions } from "../../../models/sdk/channels/client/interfaces/IGuildChannelEditOptions"
import type { GuildChannelEditOptions } from "../../../models/sdk/channels/client/types/GuildChannelEditOptions"
import type { Channel } from "../../../models/sdk/channels/base/types/Channel"
import type { IChannelInvite } from "../../../models/sdk/invites/base/interfaces/IChannelInvite"

/**
 * @summary Base for ordinary guild channels.
 * @description Shares channel settings, invitation routes, and permissions for guild channels.
 * @example
 * ```ts
 * if (channel instanceof GuildChannel) console.log(await channel.fetchInvites())
 * ```
 */
abstract class GuildChannel<T extends ChannelType = ChannelType> extends BaseChannel<T> {
    /**
     * @summary Creates a channel base snapshot.
     * @description Stores the manager and data shared by ordinary guild channels.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    protected constructor(manager: ChannelManager, data: IChannel<T>) {
        super(manager, data)
    }

    /**
     * @summary Owning guild.
     * @description Some Discord payloads omit this identifier.
     */
    public get guildId(): Snowflake | undefined {
        return this.data.guild_id
    }

    /**
     * @summary Parent category.
     * @description Null indicates Discord sent the channel without a category.
     */
    public get parentId(): Snowflake | null | undefined {
        return this.data.parent_id
    }

    /**
     * @summary Guild channel position.
     * @description Orders channels relative to other channels in the guild.
     */
    public get position(): number | undefined {
        return this.data.position
    }

    /**
     * @summary Permission overwrites.
     * @description Channel-specific role and member settings when included.
     */
    public get permissionOverwrites(): readonly IChannelPermissionOverwrite[] | undefined {
        return this.data.permission_overwrites
    }

    /**
     * @summary Edits a guild channel.
     * @description Serializes settings for this channel type and returns the resulting snapshot, including after a channel type conversion.
     * @param options - Channel-type-specific settings and optional audit reason.
     */
    public async edit(options: GuildChannelEditOptions<T>): Promise<Extract<Channel, GuildChannel> | null> {
        const settings: IGuildChannelEditOptions = options
        const channel = await this.update(
            {
                name: settings.name,
                type: settings.type,
                position: settings.position,
                topic: settings.topic,
                nsfw: settings.nsfw,
                rate_limit_per_user: settings.rateLimitPerUser,
                bitrate: settings.bitrate,
                user_limit: settings.userLimit,
                permission_overwrites: settings.permissionOverwrites,
                parent_id: settings.parentId,
                rtc_region: settings.rtcRegion,
                video_quality_mode: settings.videoQualityMode,
                default_auto_archive_duration: settings.defaultAutoArchiveDuration,
                flags: settings.flags,
                available_tags: settings.availableTags,
                default_reaction_emoji: settings.defaultReactionEmoji,
                default_thread_rate_limit_per_user: settings.defaultThreadRateLimitPerUser,
                default_sort_order: settings.defaultSortOrder,
                default_forum_layout: settings.defaultForumLayout,
            },
            settings.reason,
        )
        return channel instanceof GuildChannel ? channel : null
    }

    /**
     * @summary Fetches a guild member's computed permissions.
     * @description Discord combines roles and channel overwrites and optionally applies implicit masking.
     * @param userId - Guild member's user snowflake.
     * @param options - Controls implicit permission masking.
     */
    public fetchMemberPermissions(userId: Snowflake, options: IChannelPermissionOptions = {}): Promise<string | null> {
        return this.fetchPermissions("member", userId, options)
    }

    /**
     * @summary Fetches a role's computed permissions.
     * @description Discord includes the default role and the relevant channel overwrites.
     * @param roleId - Guild role snowflake.
     * @param options - Controls implicit permission masking.
     */
    public fetchRolePermissions(roleId: Snowflake, options: IChannelPermissionOptions = {}): Promise<string | null> {
        return this.fetchPermissions("role", roleId, options)
    }

    /**
     * @summary Updates a member or role permission overwrite.
     * @description Sends decimal bitfields to Discord and invalidates affected channel snapshots.
     * @param targetId - Role or guild member snowflake.
     * @param options - Overwrite type, allowed and denied bits, and optional audit reason.
     */
    public async editPermissionOverwrite(
        targetId: Snowflake,
        options: IChannelPermissionOverwriteOptions,
    ): Promise<boolean> {
        const { type, allow, deny, reason } = options
        const response = await this.manager.client.put(
            Routes.getChannelPermissionOverwrite(this.id, targetId),
            {
                type,
                allow,
                deny,
            },
            reason,
        )
        if (response.success) this.invalidate()
        return response.success
    }

    /**
     * @summary Deletes a member or role permission overwrite.
     * @description Invalidates channel snapshots after Discord accepts the removal.
     * @param targetId - Role or guild member snowflake.
     * @param reason - Optional audit log reason.
     */
    public async deletePermissionOverwrite(targetId: Snowflake, reason?: string): Promise<boolean> {
        const response = await this.manager.client.delete(
            Routes.getChannelPermissionOverwrite(this.id, targetId),
            reason,
        )
        if (response.success) this.invalidate()
        return response.success
    }

    /**
     * @summary Lists the channel's invitations.
     * @description Returns Discord's invite payloads with metadata when available.
     */
    public async fetchInvites(): Promise<readonly IChannelInvite[] | null> {
        const response = await this.manager.client.get<readonly IChannelInvite[]>(Routes.getChannelInvites(this.id))
        return response.success ? response.data : null
    }

    /**
     * @summary Creates a channel invitation.
     * @description Uses JSON by default or sends a multipart request for the CSV allowed-users option.
     * @param options - Invite lifetime, targets, limits, and optional audit reason.
     */
    public async createInvite(options: IChannelInviteCreateOptions = {}): Promise<IChannelInvite | null> {
        const { reason, targetUsersFile, targetUserIds } = options
        if (targetUsersFile !== undefined && targetUserIds !== undefined)
            throw new TypeError("Use either targetUsersFile or targetUserIds when creating an invite.")
        const url = Routes.getChannelInvites(this.id)
        const body = {
            max_age: options.maxAge,
            max_uses: options.maxUses,
            temporary: options.temporary,
            unique: options.unique,
            target_type: options.targetType,
            target_user_id: options.targetUserId,
            target_application_id: options.targetApplicationId,
            target_user_ids: targetUserIds,
            role_ids: options.roleIds,
        }
        const response =
            targetUsersFile === undefined
                ? await this.manager.client.post<IChannelInvite>(url, body, reason)
                : await this.manager.client.uploadMultipart<IChannelInvite>(
                      url,
                      { payload_json: JSON.stringify(body) },
                      [{ ...targetUsersFile, name: "target_users_file" }],
                      reason,
                  )
        return response.success ? response.data : null
    }
}

export { GuildChannel }
