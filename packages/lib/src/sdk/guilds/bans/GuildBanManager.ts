import type { DiscordRestClient } from "../../client/DiscordRestClient"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import { Routes } from "../../globals/Routes"
import type { IResourceFetchOptions } from "../../../models/sdk/client/interfaces/IResourceFetchOptions"
import type { IGuildBan } from "../../../models/sdk/guilds/bans/interfaces/IGuildBan"
import type { IGuildBanListOptions } from "../../../models/sdk/guilds/client/interfaces/IGuildBanListOptions"
import type { IGuildBanCreateOptions } from "../../../models/sdk/guilds/client/interfaces/IGuildBanCreateOptions"

/**
 * @summary GuildBanManager.
 * @description Manages bans for one guild through a shared REST client.
 * @example
 * ```ts
 * const bans = guild.bans
 * ```
 */
class GuildBanManager {
    /**
     * @summary Creates the manager.
     * @description Uses the supplied client for authenticated requests and caching.
     * @param client - Shared REST client
     * @param guildId - Owning guild snowflake
     */
    public constructor(
        public readonly client: DiscordRestClient,
        public readonly guildId: Snowflake,
    ) {}

    /**
     * @summary Fetches one ban.
     * @description Caches existing bans only.
     * @param userId - Target user snowflake
     * @param options - Cache and refresh controls
     */
    public async fetch(userId: Snowflake, options: IResourceFetchOptions = {}): Promise<IGuildBan | null> {
        const url = Routes.getGuildResource(this.guildId, `bans/${Routes.guildResourceId(userId)}`)
        return this.client.fetchResource(
            url,
            async () => {
                const response = await this.client.get<IGuildBan>(url)
                return response.success ? (response.data ?? null) : null
            },
            options,
        )
    }

    /**
     * @summary Lists one ban page.
     * @description Supports a before or after cursor.
     * @param options - Page size and cursor
     */
    public async list(options: IGuildBanListOptions = {}): Promise<readonly IGuildBan[] | null> {
        const response = await this.client.get<readonly IGuildBan[]>(
            Routes.getGuildResource(this.guildId, "bans", {
                limit: options.limit ?? 1000,
                ...(options.before ? { before: options.before } : {}),
                ...(options.after ? { after: options.after } : {}),
            }),
        )
        return response.success ? (response.data ?? null) : null
    }

    /**
     * @summary Bans a user.
     * @description Handles the empty response and invalidates the removed member.
     * @param userId - Target user snowflake
     * @param options - Message history deletion and audit reason
     */
    public async create(userId: Snowflake, options: IGuildBanCreateOptions = {}): Promise<boolean> {
        const response = await this.client.put(
            Routes.getGuildResource(this.guildId, `bans/${Routes.guildResourceId(userId)}`),
            { delete_message_seconds: options.deleteMessageSeconds },
            options.reason,
        )
        if (!response.success) return false
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, `bans/${Routes.guildResourceId(userId)}`))
        this.client.invalidateResource(
            Routes.getGuildResource(this.guildId, `members/${Routes.guildResourceId(userId)}`),
        )
        this.client.invalidateResource(Routes.getGuild(this.guildId))
        return true
    }

    /**
     * @summary Removes a ban.
     * @description Invalidates the ban after Discord confirms removal.
     * @param userId - Target user snowflake
     * @param reason - Optional audit-log reason
     */
    public async remove(userId: Snowflake, reason?: string): Promise<boolean> {
        const response = await this.client.delete(
            Routes.getGuildResource(this.guildId, `bans/${Routes.guildResourceId(userId)}`),
            reason,
        )
        if (!response.success) return false
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, `bans/${Routes.guildResourceId(userId)}`))
        return true
    }
}
export { GuildBanManager }
