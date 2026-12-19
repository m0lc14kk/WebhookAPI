/**
 * @summary Thread member query options.
 * @description Controls inclusion of the guild member object.
 */
interface IThreadMemberFetchOptions {
    /**
     * @summary Include guild membership.
     * @description Requests the underlying guild member payload when true.
     */
    readonly withMember?: boolean
}

export type { IThreadMemberFetchOptions }
