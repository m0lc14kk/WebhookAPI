/**
 * @summary GuildMemberSearchOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildMemberSearchOptions {
    /**
     * @summary Maximum number of prefix matches from 1 to 1000.
     * @description Value for limit in this contract.
     */
    readonly limit?: number
}
export type { IGuildMemberSearchOptions }
