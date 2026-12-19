import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary A Discord role.
 * @description Identifies a role in a guild; remaining fields come from the permissions role object.
 */
interface IRole {
    /**
     * @summary Role id.
     * @description Snowflake of the role.
     */
    readonly id: Snowflake

    /**
     * @summary Role name.
     * @description Provided when Discord includes the field.
     */
    readonly name?: string

    /**
     * @summary Legacy primary color.
     * @description Provided when Discord includes the field.
     */
    readonly color?: number

    /**
     * @summary Role colors.
     * @description Provided when Discord includes the field.
     */
    readonly colors?: {
        readonly primary_color: number
        readonly secondary_color: number | null
        readonly tertiary_color: number | null
    }

    /**
     * @summary Whether members are listed separately.
     * @description Provided when Discord includes the field.
     */
    readonly hoist?: boolean

    /**
     * @summary Role hierarchy position.
     * @description Provided when Discord includes the field.
     */
    readonly position?: number

    /**
     * @summary Role permissions bitfield.
     * @description Provided when Discord includes the field.
     */
    readonly permissions?: string

    /**
     * @summary Whether an integration manages the role.
     * @description Provided when Discord includes the field.
     */
    readonly managed?: boolean

    /**
     * @summary Whether the role can be mentioned.
     * @description Provided when Discord includes the field.
     */
    readonly mentionable?: boolean

    /**
     * @summary Role icon hash.
     * @description Provided when Discord includes the field.
     */
    readonly icon?: string | null

    /**
     * @summary Role emoji.
     * @description Provided when Discord includes the field.
     */
    readonly unicode_emoji?: string | null

    /**
     * @summary Role associations.
     * @description Provided when Discord includes the field.
     */
    readonly tags?: Readonly<Record<string, Snowflake | null>>

    /**
     * @summary Role flags.
     * @description Provided when Discord includes the field.
     */
    readonly flags?: number
}

export type { IRole }
