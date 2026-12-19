import type { IChannel } from "../../base/interfaces/IChannel"
import type { IThreadMember } from "../../base/interfaces/IThreadMember"
import type { ThreadChannelType } from "../../base/types/ThreadChannelType"

/**
 * @summary Archived thread collection from Discord.
 * @description Carries the returned threads, the caller's memberships, and whether another page may exist.
 */
interface IArchivedThreadsResponse {
    /**
     * @summary Archived thread payloads.
     * @description Ordered by timestamp or ID, depending on the collection route.
     */
    readonly threads: readonly IChannel<ThreadChannelType>[]

    /**
     * @summary Thread memberships.
     * @description Includes the authenticated user's membership in returned threads when applicable.
     */
    readonly members: readonly IThreadMember[]

    /**
     * @summary Pagination flag.
     * @description Indicates that Discord may have additional archived threads.
     */
    readonly has_more: boolean
}

export type { IArchivedThreadsResponse }
