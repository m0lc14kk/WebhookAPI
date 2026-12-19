import type { Channel } from "./Channel"
import type { DMChannel } from "../../../../../sdk/channels/dm/DMChannel"
import type { GroupDMChannel } from "../../../../../sdk/channels/dm/GroupDMChannel"
import type { ThreadChannel } from "../../../../../sdk/channels/threads/ThreadChannel"

/**
 * @summary Supported guild channel snapshots.
 * @description Represents the concrete non-thread guild channel classes.
 */
type GuildChannelSnapshot = Exclude<Channel, DMChannel | GroupDMChannel | ThreadChannel>
export type { GuildChannelSnapshot }
