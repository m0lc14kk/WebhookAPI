import type { DMChannel } from "../../../../../sdk/channels/dm/DMChannel"
import type { GroupDMChannel } from "../../../../../sdk/channels/dm/GroupDMChannel"
import type { CategoryChannel } from "../../../../../sdk/channels/guild/CategoryChannel"

/**
 * @summary Concrete channel snapshots.
 * @description The ChannelType discriminator narrows fetched snapshots to the supported channel class.
 */
type Channel = DMChannel | GroupDMChannel | CategoryChannel

export type { Channel }
