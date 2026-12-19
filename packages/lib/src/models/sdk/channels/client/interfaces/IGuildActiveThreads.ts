import type { ThreadChannel } from "../../../../../sdk/channels/threads/ThreadChannel"
import type { IThreadMember } from "../../base/interfaces/IThreadMember"

/**
 * @summary GuildActiveThreads.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildActiveThreads {
    /**
     * @summary Hydrated active threads in response order.
     * @description Value for threads in this contract.
     */
    readonly threads: readonly ThreadChannel[]

    /**
     * @summary Current user thread memberships.
     * @description Value for members in this contract.
     */
    readonly members: readonly IThreadMember[]
}
export type { IGuildActiveThreads }
