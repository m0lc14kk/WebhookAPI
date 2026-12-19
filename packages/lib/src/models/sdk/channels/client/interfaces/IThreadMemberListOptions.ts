import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { IThreadMemberFetchOptions } from "./IThreadMemberFetchOptions"

/**
 * @summary Thread member pagination.
 * @description Older API versions paginate when withMember is true.
 */
interface IThreadMemberListOptions extends IThreadMemberFetchOptions {
    /**
     * @summary User cursor.
     * @description Returns membership for users after this ID.
     */
    readonly after?: Snowflake

    /**
     * @summary Page size.
     * @description Requests between one and 100 members for a paginated call.
     */
    readonly limit?: number
}

export type { IThreadMemberListOptions }
