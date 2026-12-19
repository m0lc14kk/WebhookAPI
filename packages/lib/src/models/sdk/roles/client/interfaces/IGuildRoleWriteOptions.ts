/**
 * @summary GuildRoleWriteOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildRoleWriteOptions {
    /**
     * @summary Role name.
     * @description Value for name in this contract.
     */
    readonly name?: string | null

    /**
     * @summary Decimal permissions bitfield.
     * @description Value for permissions in this contract.
     */
    readonly permissions?: string | null

    /**
     * @summary Role palette.
     * @description Value for colors in this contract.
     */
    readonly colors?: {
        readonly primary_color: number
        readonly secondary_color?: number | null
        readonly tertiary_color?: number | null
    } | null

    /**
     * @summary Legacy role color.
     * @description Value for color in this contract.
     */
    readonly color?: number | null

    /**
     * @summary Whether members appear separately.
     * @description Value for hoist in this contract.
     */
    readonly hoist?: boolean | null

    /**
     * @summary Role icon data URI.
     * @description Value for icon in this contract.
     */
    readonly icon?: string | null

    /**
     * @summary Unicode emoji.
     * @description Value for unicodeEmoji in this contract.
     */
    readonly unicodeEmoji?: string | null

    /**
     * @summary Whether users can mention the role.
     * @description Value for mentionable in this contract.
     */
    readonly mentionable?: boolean | null

    /**
     * @summary Audit-log reason.
     * @description Value for reason in this contract.
     */
    readonly reason?: string
}
export type { IGuildRoleWriteOptions }
