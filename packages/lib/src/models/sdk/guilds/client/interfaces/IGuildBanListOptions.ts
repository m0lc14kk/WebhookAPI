import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary Guild ban pagination.
 * @description Selects at most one cursor and an optional page size.
 */
type IGuildBanListOptions = {
    /**
     * @summary Page size.
     * @description Maximum number of bans to return.
     */
    readonly limit?: number
} & ({ readonly before?: Snowflake; readonly after?: never } | { readonly after?: Snowflake; readonly before?: never })
export type { IGuildBanListOptions }
