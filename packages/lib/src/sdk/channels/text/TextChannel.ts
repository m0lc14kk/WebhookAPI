import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { Routes } from "../../globals/Routes"
import { BaseGuildTextChannel } from "./BaseGuildTextChannel"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import type { ThreadCreateOptions } from "../../../models/sdk/channels/client/types/ThreadCreateOptions"
import { ChannelThreads } from "../../../internal/channels/ChannelThreads"
import type { ThreadChannel } from "../threads/ThreadChannel"
import type { IArchivedThreadFetchOptions } from "../../../models/sdk/channels/client/interfaces/IArchivedThreadFetchOptions"
import type { IArchivedThreadPage } from "../../../models/sdk/channels/client/interfaces/IArchivedThreadPage"

/**
 * @summary Guild text channel.
 * @description Can start standalone threads and query private thread archives.
 * @example
 * ```ts
 * if (channel instanceof TextChannel) await channel.createThread({ name: "Planning", type: ChannelType.PRIVATE_THREAD })
 * ```
 */
class TextChannel extends BaseGuildTextChannel<ChannelType.GUILD_TEXT> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_TEXT>) {
        super(manager, data)
    }

    /**
     * @summary Creates a standalone thread.
     * @description Requires an explicit public or private thread type so the SDK does not rely on Discord's default.
     * @param options - Thread title, explicit type and optional thread settings.
     */
    public createThread(options: ThreadCreateOptions): Promise<ThreadChannel | null> {
        if (options.type !== ChannelType.PUBLIC_THREAD && options.type !== ChannelType.PRIVATE_THREAD)
            throw new TypeError("Standalone threads require a public or private thread type.")
        return ChannelThreads.create(
            this.manager,
            this.id,
            Routes.getChannelThreads(this.id),
            {
                name: options.name,
                type: options.type,
                invitable: options.type === ChannelType.PRIVATE_THREAD ? options.invitable : undefined,
                auto_archive_duration: options.autoArchiveDuration,
                rate_limit_per_user: options.rateLimitPerUser,
            },
            options.reason,
        )
    }

    /**
     * @summary Fetches private archived threads.
     * @description The cursor is an archive timestamp. Discord returns a page of threads and memberships.
     * @param options - Optional archive cursor and page size.
     */
    public fetchPrivateArchivedThreads(
        options: IArchivedThreadFetchOptions<string> = {},
    ): Promise<IArchivedThreadPage | null> {
        return ChannelThreads.fetchArchived(this.manager, this.id, "private", options)
    }

    /**
     * @summary Fetches joined private archived threads.
     * @description The cursor is a thread snowflake. Discord returns a page of threads and memberships.
     * @param options - Optional archive cursor and page size.
     */
    public fetchJoinedPrivateArchivedThreads(
        options: IArchivedThreadFetchOptions<Snowflake> = {},
    ): Promise<IArchivedThreadPage | null> {
        return ChannelThreads.fetchArchived(this.manager, this.id, "joined", options)
    }
}

export { TextChannel }
