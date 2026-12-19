import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { ThreadAutoArchiveDuration } from "../../base/types/ThreadAutoArchiveDuration"

/**
 * @summary Editable thread settings.
 * @description Only private threads accept invitable updates; tags are specific to posts under forum and media channels.
 */
interface IThreadEditOptions {
    /**
     * @summary Thread name.
     * @description New title for the thread.
     */
    readonly name?: string

    /**
     * @summary Archive state.
     * @description Use false to unarchive the thread.
     */
    readonly archived?: boolean

    /**
     * @summary Archive interval.
     * @description Minutes of inactivity before automatic archival.
     */
    readonly autoArchiveDuration?: ThreadAutoArchiveDuration

    /**
     * @summary Lock state.
     * @description Sets whether thread moderation permissions are needed to unarchive.
     */
    readonly locked?: boolean

    /**
     * @summary Invitation setting.
     * @description Only valid on private threads.
     */
    readonly invitable?: boolean

    /**
     * @summary Slowmode interval.
     * @description Seconds a user waits between messages or thread creation, where supported.
     */
    readonly rateLimitPerUser?: number | null

    /**
     * @summary Thread flags.
     * @description Discord restricts post pinning to forum and media threads.
     */
    readonly flags?: number

    /**
     * @summary Applied tags.
     * @description IDs of up to five tags for a forum or media post.
     */
    readonly appliedTags?: readonly Snowflake[]

    /**
     * @summary Audit log reason.
     * @description Sent in the request header when supplied.
     */
    readonly reason?: string
}

export type { IThreadEditOptions }
