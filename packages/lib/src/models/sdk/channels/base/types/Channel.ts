import type { DMChannel } from "../../../../../sdk/channels/dm/DMChannel"
import type { GroupDMChannel } from "../../../../../sdk/channels/dm/GroupDMChannel"
import type { TextChannel } from "../../../../../sdk/channels/text/TextChannel"
import type { AnnouncementChannel } from "../../../../../sdk/channels/text/AnnouncementChannel"
import type { CategoryChannel } from "../../../../../sdk/channels/guild/CategoryChannel"
import type { DirectoryChannel } from "../../../../../sdk/channels/guild/DirectoryChannel"
import type { VoiceChannel } from "../../../../../sdk/channels/voice/VoiceChannel"
import type { StageChannel } from "../../../../../sdk/channels/voice/StageChannel"
import type { ForumChannel } from "../../../../../sdk/channels/threadOnly/ForumChannel"
import type { MediaChannel } from "../../../../../sdk/channels/threadOnly/MediaChannel"
import type { ThreadChannel } from "../../../../../sdk/channels/threads/ThreadChannel"

/**
 * @summary Concrete channel snapshots.
 * @description The ChannelType discriminator narrows fetched snapshots to the supported channel class.
 */
type Channel =
    | DMChannel
    | GroupDMChannel
    | TextChannel
    | AnnouncementChannel
    | CategoryChannel
    | DirectoryChannel
    | VoiceChannel
    | StageChannel
    | ForumChannel
    | MediaChannel
    | ThreadChannel

export type { Channel }
