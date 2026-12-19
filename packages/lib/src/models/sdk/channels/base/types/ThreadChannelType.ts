import type { ChannelType } from "../enums/ChannelType"

/**
 * @summary Thread channel discriminator.
 * @description Identifies the three thread variants returned by Discord.
 */
type ThreadChannelType = ChannelType.PUBLIC_THREAD | ChannelType.PRIVATE_THREAD

export type { ThreadChannelType }
