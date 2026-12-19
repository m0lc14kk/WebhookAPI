import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary Forum or media tag.
 * @description Contains the tag identifier and any associated emoji.
 */
interface IForumTag {
    /**
     * @summary Tag identifier.
     * @description Used to apply the tag to a thread.
     */
    readonly id: Snowflake

    /**
     * @summary Tag name.
     * @description Label displayed on the thread.
     */
    readonly name: string

    /**
     * @summary Moderator restriction.
     * @description Requires thread management permission to add or remove the tag.
     */
    readonly moderated: boolean

    /**
     * @summary Custom emoji.
     * @description References a guild emoji when used.
     */
    readonly emoji_id: Snowflake | null

    /**
     * @summary Unicode emoji.
     * @description Specifies the Unicode alternative to a custom emoji.
     */
    readonly emoji_name: string | null
}

export type { IForumTag }
