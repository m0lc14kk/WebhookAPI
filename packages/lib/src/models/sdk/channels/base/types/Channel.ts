import type { DMChannel } from "../../../../../sdk/channels/dm/DMChannel"

/**
 * @summary Concrete channel snapshots.
 * @description The ChannelType discriminator narrows fetched snapshots to the supported channel class.
 */
type Channel = DMChannel

export type { Channel }
