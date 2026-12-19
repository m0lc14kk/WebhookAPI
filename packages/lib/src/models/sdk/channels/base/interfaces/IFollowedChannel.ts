import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary Announcement follow result.
 * @description Discord identifies the source channel and the webhook created in the target channel.
 */
interface IFollowedChannel {
    /**
     * @summary Source channel ID.
     * @description Identifies the announcement channel being followed.
     */
    readonly channel_id: Snowflake

    /**
     * @summary Target webhook ID.
     * @description Identifies the webhook created to relay announcements.
     */
    readonly webhook_id: Snowflake
}

export type { IFollowedChannel }
