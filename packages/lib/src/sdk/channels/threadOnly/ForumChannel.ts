import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { ThreadOnlyChannel } from "./ThreadOnlyChannel"
import type { ForumLayout } from "../../../models/sdk/channels/base/enums/ForumLayout"

/**
 * @summary Guild forum channel.
 * @description A thread-only channel with a configurable post layout.
 * @example
 * ```ts
 * if (channel instanceof ForumChannel) console.log(channel.defaultForumLayout)
 * ```
 */
class ForumChannel extends ThreadOnlyChannel<ChannelType.GUILD_FORUM> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GUILD_FORUM>) {
        super(manager, data)
    }

    /**
     * @summary Default forum layout.
     * @description Controls how the forum presents its posts.
     */
    public get defaultForumLayout(): ForumLayout | undefined {
        return this.data.default_forum_layout
    }
}

export { ForumChannel }
