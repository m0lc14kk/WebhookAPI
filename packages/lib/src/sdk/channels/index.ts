/**
 * @summary Shared channel API.
 * @description Channel resolution, common snapshots, and snowflake identifiers.
 */
export { ChannelManager } from "./managers/ChannelManager"
export { BaseChannel } from "./BaseChannel"
export type { Channel } from "../../models/sdk/channels/base/types/Channel"
export { ChannelType } from "../../models/sdk/channels/base/enums/ChannelType"
export type { IChannel } from "../../models/sdk/channels/base/interfaces/IChannel"
export type { IPartialChannel } from "../../models/sdk/channels/base/interfaces/IPartialChannel"
export type { Snowflake } from "../../models/sdk/data/snowflakes/types/Snowflake"
export { SnowflakeManager } from "../data/SnowflakeManager"

/**
 * @summary Direct messages.
 * @description Direct and group DM snapshots with recipient and edit options.
 */
export { BaseDMChannel } from "./dm/BaseDMChannel"
export { DMChannel } from "./dm/DMChannel"
export { GroupDMChannel } from "./dm/GroupDMChannel"
export type { IGroupDMChannelEditOptions } from "../../models/sdk/channels/client/interfaces/IGroupDMChannelEditOptions"
export type { IGroupDMRecipientOptions } from "../../models/sdk/channels/client/interfaces/IGroupDMRecipientOptions"

/**
 * @summary Guild channels.
 * @description Shared guild resources, permission overwrites, and channel invitations.
 */
export { GuildChannel } from "./guild/GuildChannel"
export { CategoryChannel } from "./guild/CategoryChannel"
export { DirectoryChannel } from "./guild/DirectoryChannel"
export type { GuildChannelEditOptions } from "../../models/sdk/channels/client/types/GuildChannelEditOptions"
export type { IGuildChannelEditOptions } from "../../models/sdk/channels/client/interfaces/IGuildChannelEditOptions"
export type { IChannelPermissionOptions } from "../../models/sdk/channels/client/interfaces/IChannelPermissionOptions"
export type { IChannelPermissionOverwrite } from "../../models/sdk/channels/base/interfaces/IChannelPermissionOverwrite"
export type { IChannelPermissionOverwriteOptions } from "../../models/sdk/channels/client/interfaces/IChannelPermissionOverwriteOptions"
export { PermissionOverwriteType } from "../../models/sdk/channels/base/enums/PermissionOverwriteType"
export type { IChannelInvite } from "../../models/sdk/invites/base/interfaces/IChannelInvite"
export type { IChannelInviteChannel } from "../../models/sdk/invites/base/interfaces/IChannelInviteChannel"
export type { IChannelInviteCreateOptions } from "../../models/sdk/channels/client/interfaces/IChannelInviteCreateOptions"

/**
 * @summary Text and announcement channels.
 * @description Channel snapshots, announcement follow results, and text thread creation.
 */
export { BaseGuildTextChannel } from "./text/BaseGuildTextChannel"
export { TextChannel } from "./text/TextChannel"
export { AnnouncementChannel } from "./text/AnnouncementChannel"
export type { IFollowedChannel } from "../../models/sdk/channels/base/interfaces/IFollowedChannel"
export type { IThreadFromMessageOptions } from "../../models/sdk/channels/client/interfaces/IThreadFromMessageOptions"
export type { ThreadCreateOptions } from "../../models/sdk/channels/client/types/ThreadCreateOptions"

/**
 * @summary Voice and stage channels.
 * @description Shared voice settings and concrete voice channel types.
 */
export { BaseGuildVoiceChannel } from "./voice/BaseGuildVoiceChannel"
export { VoiceChannel } from "./voice/VoiceChannel"
export { StageChannel } from "./voice/StageChannel"
export { VideoQualityMode } from "../../models/sdk/channels/base/enums/VideoQualityMode"

/**
 * @summary Forum and media channels.
 * @description Thread-only channels, post creation, and tag and display settings.
 */
export { ThreadOnlyChannel } from "./threadOnly/ThreadOnlyChannel"
export { ForumChannel } from "./threadOnly/ForumChannel"
export { MediaChannel } from "./threadOnly/MediaChannel"
export { ForumLayout } from "../../models/sdk/channels/base/enums/ForumLayout"
export { ForumSortOrder } from "../../models/sdk/channels/base/enums/ForumSortOrder"
export type { IForumTag } from "../../models/sdk/channels/base/interfaces/IForumTag"
export type { DefaultReaction } from "../../models/sdk/channels/base/types/DefaultReaction"
export type { IForumPostCreateOptions } from "../../models/sdk/channels/client/interfaces/IForumPostCreateOptions"
export type { IForumPostMessage } from "../../models/sdk/channels/client/interfaces/IForumPostMessage"

/**
 * @summary Threads and archives.
 * @description Thread snapshots, membership operations, and archive pagination.
 */
export { ThreadChannel } from "./threads/ThreadChannel"
export type { ThreadChannelType } from "../../models/sdk/channels/base/types/ThreadChannelType"
export { ThreadMemberManager } from "./managers/ThreadMemberManager"
export type { ThreadAutoArchiveDuration } from "../../models/sdk/channels/base/types/ThreadAutoArchiveDuration"
export type { IThreadMetadata } from "../../models/sdk/channels/base/interfaces/IThreadMetadata"
export type { IThreadMember } from "../../models/sdk/channels/base/interfaces/IThreadMember"
export type { IThreadEditOptions } from "../../models/sdk/channels/client/interfaces/IThreadEditOptions"
export type { IThreadMemberFetchOptions } from "../../models/sdk/channels/client/interfaces/IThreadMemberFetchOptions"
export type { IThreadMemberListOptions } from "../../models/sdk/channels/client/interfaces/IThreadMemberListOptions"
export type { IArchivedThreadFetchOptions } from "../../models/sdk/channels/client/interfaces/IArchivedThreadFetchOptions"
export type { IArchivedThreadPage } from "../../models/sdk/channels/client/interfaces/IArchivedThreadPage"

/**
 * @summary Multipart uploads.
 * @description Named file parts and adapter contracts for channel invites and forum or media posts.
 */
export type { IUploadFile } from "../../models/sdk/client/interfaces/IUploadFile"
export type { IMultipartFile } from "../../models/sdk/client/interfaces/IMultipartFile"
export type { IMultipartRequest } from "../../models/sdk/client/interfaces/IMultipartRequest"
export type { MultipartRequestUploader } from "../../models/sdk/client/types/MultipartRequestUploader"
