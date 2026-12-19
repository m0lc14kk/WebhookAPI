import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { ChannelType } from "../../base/enums/ChannelType"
import type { ThreadAutoArchiveDuration } from "../../base/types/ThreadAutoArchiveDuration"
import type { ForumLayout } from "../../base/enums/ForumLayout"
import type { ForumSortOrder } from "../../base/enums/ForumSortOrder"
import type { VideoQualityMode } from "../../base/enums/VideoQualityMode"
import type { IChannelPermissionOverwrite } from "../../base/interfaces/IChannelPermissionOverwrite"
import type { IForumTag } from "../../base/interfaces/IForumTag"
import type { DefaultReaction } from "../../base/types/DefaultReaction"

/**
 * @summary Guild channel edit fields.
 * @description GuildChannelEditOptions selects valid fields for each channel type.
 */
interface IGuildChannelEditOptions {
    /**
     * @summary Channel name.
     * @description New display name.
     */
    readonly name?: string

    /**
     * @summary Channel conversion.
     * @description Only text and announcement channels can be converted.
     */
    readonly type?: ChannelType.GUILD_TEXT | ChannelType.GUILD_ANNOUNCEMENT

    /**
     * @summary Channel list position.
     * @description New ordering relative to other guild channels.
     */
    readonly position?: number | null

    /**
     * @summary Channel topic.
     * @description Channel description, supporting longer text on forum and media channels.
     */
    readonly topic?: string | null

    /**
     * @summary Age restriction.
     * @description Controls whether the guild channel is age-restricted.
     */
    readonly nsfw?: boolean | null

    /**
     * @summary Slowmode interval.
     * @description Seconds a user waits between messages or thread creation, where supported.
     */
    readonly rateLimitPerUser?: number | null

    /**
     * @summary Voice bitrate.
     * @description Audio bitrate in bits per second.
     */
    readonly bitrate?: number | null

    /**
     * @summary Voice user limit.
     * @description Zero means no limit where supported.
     */
    readonly userLimit?: number | null

    /**
     * @summary Permission overwrites.
     * @description Replacement list of guild role and member overwrites.
     */
    readonly permissionOverwrites?:
        | readonly (Partial<IChannelPermissionOverwrite> & Pick<IChannelPermissionOverwrite, "id">)[]
        | null

    /**
     * @summary Parent category.
     * @description Null removes the channel from its category.
     */
    readonly parentId?: Snowflake | null

    /**
     * @summary Voice region.
     * @description Null returns region selection to Discord.
     */
    readonly rtcRegion?: string | null

    /**
     * @summary Voice camera quality.
     * @description Selects automatic or full video quality.
     */
    readonly videoQualityMode?: VideoQualityMode | null

    /**
     * @summary Default archive interval.
     * @description Default duration used for new thread creation in Discord clients.
     */
    readonly defaultAutoArchiveDuration?: ThreadAutoArchiveDuration | null

    /**
     * @summary Channel flags.
     * @description New combined flags supported by the channel type.
     */
    readonly flags?: number

    /**
     * @summary Available forum tags.
     * @description A new tag requires a name and can include an emoji.
     */
    readonly availableTags?: readonly (Partial<IForumTag> & Pick<IForumTag, "name">)[]

    /**
     * @summary Default post reaction.
     * @description Null removes the default emoji.
     */
    readonly defaultReactionEmoji?: DefaultReaction | null

    /**
     * @summary Default thread slowmode.
     * @description Copied to threads created after the edit.
     */
    readonly defaultThreadRateLimitPerUser?: number

    /**
     * @summary Default post order.
     * @description Null clears the preferred sort order.
     */
    readonly defaultSortOrder?: ForumSortOrder | null

    /**
     * @summary Default forum layout.
     * @description Configures the forum view.
     */
    readonly defaultForumLayout?: ForumLayout

    /**
     * @summary Audit log reason.
     * @description Sent in the request header when supplied.
     */
    readonly reason?: string
}

export type { IGuildChannelEditOptions }
