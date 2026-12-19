import type { ThreadAutoArchiveDuration } from "../../base/types/ThreadAutoArchiveDuration"

/**
 * @summary Message thread creation settings.
 * @description The parent channel determines the created thread type.
 */
interface IThreadFromMessageOptions {
    /**
     * @summary Thread name.
     * @description Title of the new thread.
     */
    readonly name: string

    /**
     * @summary Archive interval.
     * @description Minutes of inactivity before automatic archival.
     */
    readonly autoArchiveDuration?: ThreadAutoArchiveDuration

    /**
     * @summary Slowmode interval.
     * @description Seconds a user waits between messages or thread creation, where supported.
     */
    readonly rateLimitPerUser?: number | null

    /**
     * @summary Audit log reason.
     * @description Sent in the request header when supplied.
     */
    readonly reason?: string
}

export type { IThreadFromMessageOptions }
