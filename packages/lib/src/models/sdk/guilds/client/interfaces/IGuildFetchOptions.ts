import type { IResourceFetchOptions } from "../../../client/interfaces/IResourceFetchOptions"

/**
 * @summary GuildFetchOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildFetchOptions extends IResourceFetchOptions {
    /**
     * @summary Requests approximate membership and presence counts.
     * @description Value for withCounts in this contract.
     */
    readonly withCounts?: boolean
}
export type { IGuildFetchOptions }
