import type { ThreadChannel } from "../../../../../sdk/channels/threads/ThreadChannel"
import type { IThreadMember } from "../../base/interfaces/IThreadMember"

/**
 * @summary Page of archived thread snapshots.
 * @description Includes membership and pagination data returned by Discord.
 */
interface IArchivedThreadPage {
    /**
     * @summary Archived threads.
     * @description Hydrated snapshots in Discord's response order.
     */
    readonly threads: readonly ThreadChannel[]

    /**
     * @summary Current user's memberships.
     * @description Memberships for returned threads the caller has joined.
     */
    readonly members: readonly IThreadMember[]

    /**
     * @summary Pagination flag.
     * @description Indicates that Discord may have another page.
     */
    readonly hasMore: boolean
}

export type { IArchivedThreadPage }
