import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary Default emoji on a forum or media post.
 * @description Discord accepts a custom emoji ID or a Unicode emoji name.
 */
type DefaultReaction =
    | { readonly emoji_id: Snowflake; readonly emoji_name?: null }
    | { readonly emoji_id?: null; readonly emoji_name: string }

export type { DefaultReaction }
