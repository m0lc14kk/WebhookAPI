import type { IChannel } from "../../models/sdk/channels/base/interfaces/IChannel"
import type { IArchivedThreadFetchOptions } from "../../models/sdk/channels/client/interfaces/IArchivedThreadFetchOptions"
import type { IArchivedThreadPage } from "../../models/sdk/channels/client/interfaces/IArchivedThreadPage"
import type { IArchivedThreadsResponse } from "../../models/sdk/channels/client/interfaces/IArchivedThreadsResponse"
import type { IUploadFile } from "../../models/sdk/client/interfaces/IUploadFile"
import type { Snowflake } from "../../models/sdk/data/snowflakes/types/Snowflake"
import type { ChannelManager } from "../../sdk/channels/managers/ChannelManager"
import { ThreadChannel } from "../../sdk/channels/threads/ThreadChannel"
import { Routes } from "../../sdk/globals/Routes"

/**
 * @summary Shared requests for channels that can contain threads.
 * @description Keeps thread creation and archive decoding consistent across text, announcement, forum, and media channels.
 */
class ChannelThreads {
    /**
     * @summary Prevents instantiation.
     * @description Parent channels use the static request helpers.
     */
    private constructor() {}

    /**
     * @summary Creates a thread under a parent channel.
     * @description Sends JSON or named files, invalidates the parent and new thread cache entries, and hydrates the result.
     * @param manager - Manager that provides the client and hydrates the returned thread.
     * @param parentId - Channel being updated by thread creation.
     * @param url - Discord thread creation URL.
     * @param body - Serialized thread settings as Discord wire fields.
     * @param reason - Optional audit log reason.
     * @param files - Optional starter message files.
     */
    public static async create(
        manager: ChannelManager,
        parentId: Snowflake,
        url: string,
        body: Readonly<Record<string, unknown>>,
        reason?: string,
        files: readonly IUploadFile[] = [],
    ): Promise<ThreadChannel | null> {
        const { client } = manager
        const response =
            files.length === 0
                ? await client.post<IChannel>(url, body, reason)
                : await client.uploadMultipart<IChannel>(
                      url,
                      { payload_json: JSON.stringify(body) },
                      files.map((file, index) => ({ ...file, name: `files[${index}]` })),
                      reason,
                  )
        if (!response.success) return null
        client.invalidateCache(Routes.getChannel(parentId))
        const thread = manager.resolve(response.data)
        if (!(thread instanceof ThreadChannel)) return null
        client.invalidateCache(Routes.getChannel(thread.id))
        return thread
    }

    /**
     * @summary Fetches one archived thread page.
     * @description Preserves the response order, current-user memberships and pagination state.
     * @param manager - Manager that provides the client and hydrates each returned thread.
     * @param parentId - Channel containing the threads.
     * @param audience - Archive type and membership filter.
     * @param options - Query cursor and page size for the selected route.
     */
    public static async fetchArchived(
        manager: ChannelManager,
        parentId: Snowflake,
        audience: "public" | "private" | "joined",
        options: IArchivedThreadFetchOptions,
    ): Promise<IArchivedThreadPage | null> {
        const query: Record<string, string | number> = {}
        if (options.before !== undefined) query.before = options.before
        if (options.limit !== undefined) query.limit = options.limit
        const response = await manager.client.get<IArchivedThreadsResponse>(
            Routes.getChannelArchivedThreads(parentId, audience, query),
        )
        if (!response.success) return null
        const threads: ThreadChannel[] = []
        for (const data of response.data.threads) {
            const thread = manager.resolve(data)
            if (!(thread instanceof ThreadChannel)) return null
            threads.push(thread)
        }
        return { threads, members: response.data.members, hasMore: response.data.has_more }
    }
}

export { ChannelThreads }
