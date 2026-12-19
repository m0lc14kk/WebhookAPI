import type { DiscordRestClient } from "../../client/DiscordRestClient"
import { Routes } from "../../globals/Routes"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import type { IThreadMemberFetchOptions } from "../../../models/sdk/channels/client/interfaces/IThreadMemberFetchOptions"
import type { IThreadMemberListOptions } from "../../../models/sdk/channels/client/interfaces/IThreadMemberListOptions"
import type { IThreadMember } from "../../../models/sdk/channels/base/interfaces/IThreadMember"

/**
 * @summary Manages the membership of a Discord thread.
 * @description Lists, fetches, adds, and removes members through the channel's thread-member routes.
 * @example
 * ```ts
 * const member = await thread.members.fetch(userId, { withMember: true })
 * console.log(member?.join_timestamp)
 * ```
 */
class ThreadMemberManager {
    /**
     * @summary Creates a thread member manager.
     * @description Scopes membership operations to one thread and the supplied client.
     * @param client - Authenticated client used for membership requests.
     * @param threadId - Thread channel snowflake.
     */
    public constructor(
        private readonly client: DiscordRestClient,
        public readonly threadId: Snowflake,
    ) {}

    /**
     * @summary Fetches a user's thread membership.
     * @description Returns null when Discord cannot find or provide the membership.
     * @param userId - Thread member's user snowflake.
     * @param options - Whether Discord should include guild member data.
     */
    public async fetch(userId: Snowflake, options: IThreadMemberFetchOptions = {}): Promise<IThreadMember | null> {
        const query: Record<string, boolean> = {}
        if (options.withMember !== undefined) query.with_member = options.withMember
        const response = await this.client.get<IThreadMember>(
            Routes.getChannelThreadMember(this.threadId, userId, query),
        )
        return response.success ? response.data : null
    }

    /**
     * @summary Lists the thread's members.
     * @description On API v10, requesting a cursor or page size enables guild member data by default to paginate results.
     * @param options - Pagination and optional guild member details.
     */
    public async list(options: IThreadMemberListOptions = {}): Promise<readonly IThreadMember[] | null> {
        const query: Record<string, string | number | boolean> = {}
        if (options.after !== undefined) query.after = options.after
        if (options.limit !== undefined) query.limit = options.limit
        if (options.withMember !== undefined) query.with_member = options.withMember
        else if (this.client.version < 11 && (options.after !== undefined || options.limit !== undefined))
            query.with_member = true
        const response = await this.client.get<readonly IThreadMember[]>(
            Routes.getChannelThreadMembers(this.threadId, query),
        )
        return response.success ? response.data : null
    }

    /**
     * @summary Adds a user to the thread.
     * @description Inserts thread membership and invalidates the thread snapshot after success.
     * @param userId - Discord user snowflake to add.
     */
    public async add(userId: Snowflake): Promise<boolean> {
        const response = await this.client.put(Routes.getChannelThreadMember(this.threadId, userId))
        if (response.success) this.client.invalidateCache(Routes.getChannel(this.threadId))
        return response.success
    }

    /**
     * @summary Removes a user from the thread.
     * @description Deletes thread membership and invalidates the thread snapshot after success.
     * @param userId - Discord user snowflake to remove.
     */
    public async remove(userId: Snowflake): Promise<boolean> {
        const response = await this.client.delete(Routes.getChannelThreadMember(this.threadId, userId))
        if (response.success) this.client.invalidateCache(Routes.getChannel(this.threadId))
        return response.success
    }
}

export { ThreadMemberManager }
