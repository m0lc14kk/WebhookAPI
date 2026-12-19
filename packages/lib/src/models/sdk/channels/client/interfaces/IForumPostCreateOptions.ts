import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { IUploadFile } from "../../../client/interfaces/IUploadFile"
import type { IForumPostMessage } from "./IForumPostMessage"
import type { IThreadFromMessageOptions } from "./IThreadFromMessageOptions"

/**
 * @summary Forum and media post creation settings.
 * @description Creates a public thread and its starter message in one operation.
 */
interface IForumPostCreateOptions extends IThreadFromMessageOptions {
    /**
     * @summary Starter message.
     * @description Discord requires message content, embeds, stickers, components or files.
     */
    readonly message: IForumPostMessage

    /**
     * @summary Applied tags.
     * @description IDs of tags from the parent forum or media channel.
     */
    readonly appliedTags?: readonly Snowflake[]

    /**
     * @summary Starter message files.
     * @description Binary files sent using the client's multipart adapter.
     */
    readonly files?: readonly IUploadFile[]
}

export type { IForumPostCreateOptions }
