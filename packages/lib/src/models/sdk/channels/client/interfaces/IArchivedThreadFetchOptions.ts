/**
 * @summary Archived thread pagination.
 * @description Use an ISO timestamp for public or private archives and a thread ID for joined private archives.
 */
interface IArchivedThreadFetchOptions<T extends string = string> {
    /**
     * @summary Archive cursor.
     * @description Only returns threads before this time or ID, depending on the route.
     */
    readonly before?: T

    /**
     * @summary Page size.
     * @description Upper bound on archived threads to request.
     */
    readonly limit?: number
}

export type { IArchivedThreadFetchOptions }
