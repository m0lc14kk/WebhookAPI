import type { ThreadAutoArchiveDuration } from "../types/ThreadAutoArchiveDuration"

/**
 * @summary Thread metadata returned by Discord.
 * @description Thread activity and archive settings are nested under thread_metadata.
 */
interface IThreadMetadata {
    /**
     * @summary Archive state.
     * @description Indicates whether the thread is archived.
     */
    readonly archived: boolean

    /**
     * @summary Archive interval.
     * @description Inactivity interval copied or chosen at creation time.
     */
    readonly auto_archive_duration: ThreadAutoArchiveDuration

    /**
     * @summary Archive timestamp.
     * @description ISO 8601 timestamp of the last archive state change.
     */
    readonly archive_timestamp: string

    /**
     * @summary Lock state.
     * @description A locked thread requires moderation permissions to unarchive.
     */
    readonly locked: boolean

    /**
     * @summary Invitation setting.
     * @description Present on private threads and permits invitations by non-moderators.
     */
    readonly invitable?: boolean

    /**
     * @summary Creation timestamp.
     * @description ISO 8601 creation time when Discord supplies it.
     */
    readonly create_timestamp?: string | null
}

export type { IThreadMetadata }
