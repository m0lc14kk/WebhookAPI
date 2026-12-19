import type { ChannelType } from "../../base/enums/ChannelType"
import type { IGuildChannelEditOptions } from "../interfaces/IGuildChannelEditOptions"

/**
 * @summary Fields supported when editing a guild channel.
 * @description All ordinary guild channels share basic settings; the channel discriminator selects additional text, voice, or forum settings.
 */
type GuildChannelEditOptions<T extends ChannelType> = Pick<
    IGuildChannelEditOptions,
    | "name"
    | "position"
    | "permissionOverwrites"
    | "reason"
    | (T extends ChannelType.GUILD_CATEGORY ? never : "nsfw" | "parentId")
    | (T extends ChannelType.GUILD_TEXT | ChannelType.GUILD_ANNOUNCEMENT
          ? "type" | "topic" | "defaultAutoArchiveDuration" | "flags"
          : never)
    | (T extends ChannelType.GUILD_VOICE | ChannelType.GUILD_STAGE_VOICE
          ? "bitrate" | "userLimit" | "rtcRegion" | "videoQualityMode"
          : never)
    | (T extends
          | ChannelType.GUILD_TEXT
          | ChannelType.GUILD_VOICE
          | ChannelType.GUILD_STAGE_VOICE
          | ChannelType.GUILD_FORUM
          | ChannelType.GUILD_MEDIA
          ? "rateLimitPerUser"
          : never)
    | (T extends ChannelType.GUILD_TEXT | ChannelType.GUILD_FORUM | ChannelType.GUILD_MEDIA
          ? "defaultThreadRateLimitPerUser"
          : never)
    | (T extends ChannelType.GUILD_FORUM | ChannelType.GUILD_MEDIA
          ? | "topic"
            | "flags"
            | "defaultAutoArchiveDuration"
            | "availableTags"
            | "defaultReactionEmoji"
            | "defaultSortOrder"
          : never)
    | (T extends ChannelType.GUILD_FORUM ? "defaultForumLayout" : never)
    | (T extends ChannelType.GUILD_VOICE ? "flags" : never)
>

export type { GuildChannelEditOptions }
