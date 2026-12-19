import type { IChannel } from "../../base/interfaces/IChannel"
import type { IThreadMember } from "../../base/interfaces/IThreadMember"

/**
 * @summary GuildActiveThreadsResponse.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildActiveThreadsResponse {
    /**
     * @summary Discord active thread payloads.
     * @description Value for threads in this contract.
     */
    readonly threads: readonly IChannel[]

    /**
     * @summary Current user thread memberships.
     * @description Value for members in this contract.
     */
    readonly members: readonly IThreadMember[]
}
export type { IGuildActiveThreadsResponse }
