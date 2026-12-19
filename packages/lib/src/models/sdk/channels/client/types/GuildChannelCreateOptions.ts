import type { ChannelType } from "../../base/enums/ChannelType"
import type { IGuildChannelEditOptions } from "../interfaces/IGuildChannelEditOptions"

/**
 * @summary Guild channel creation options.
 * @description Discriminates fields by creatable channel type and requires a name.
 */
type GuildChannelCreateOptions = Pick<IGuildChannelEditOptions, "position" | "permissionOverwrites" | "reason"> & {
    /**
     * @summary Channel name.
     * @description Name to send when creating the channel.
     */
    readonly name: string
} & (
        | ({ readonly type: ChannelType.GUILD_TEXT } & Pick<
              IGuildChannelEditOptions,
              | "parentId"
              | "topic"
              | "nsfw"
              | "rateLimitPerUser"
              | "defaultAutoArchiveDuration"
              | "defaultThreadRateLimitPerUser"
              | "flags"
          >)
        | ({ readonly type: ChannelType.GUILD_ANNOUNCEMENT } & Pick<
              IGuildChannelEditOptions,
              "parentId" | "topic" | "nsfw" | "defaultAutoArchiveDuration" | "defaultThreadRateLimitPerUser" | "flags"
          >)
        | ({ readonly type: ChannelType.GUILD_VOICE } & Pick<
              IGuildChannelEditOptions,
              "parentId" | "nsfw" | "bitrate" | "userLimit" | "rtcRegion" | "videoQualityMode" | "flags"
          >)
        | ({ readonly type: ChannelType.GUILD_STAGE_VOICE } & Pick<
              IGuildChannelEditOptions,
              "parentId" | "bitrate" | "userLimit" | "rtcRegion" | "videoQualityMode"
          >)
        | { readonly type: ChannelType.GUILD_CATEGORY }
        | ({ readonly type: ChannelType.GUILD_FORUM } & Pick<
              IGuildChannelEditOptions,
              | "parentId"
              | "topic"
              | "nsfw"
              | "rateLimitPerUser"
              | "defaultAutoArchiveDuration"
              | "availableTags"
              | "defaultReactionEmoji"
              | "defaultSortOrder"
              | "defaultForumLayout"
              | "defaultThreadRateLimitPerUser"
              | "flags"
          >)
        | ({ readonly type: ChannelType.GUILD_MEDIA } & Pick<
              IGuildChannelEditOptions,
              | "parentId"
              | "topic"
              | "nsfw"
              | "rateLimitPerUser"
              | "defaultAutoArchiveDuration"
              | "availableTags"
              | "defaultReactionEmoji"
              | "defaultSortOrder"
              | "defaultThreadRateLimitPerUser"
              | "flags"
          >)
    )
export type { GuildChannelCreateOptions }
