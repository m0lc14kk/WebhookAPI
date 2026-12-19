import { GuildRole } from "../GuildRole"
import type { DiscordRestClient } from "../../client/DiscordRestClient"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import { Routes } from "../../globals/Routes"
import type { IResourceFetchOptions } from "../../../models/sdk/client/interfaces/IResourceFetchOptions"
import type { IRole } from "../../../models/sdk/roles/base/interfaces/IRole"
import type { IGuildRoleWriteOptions } from "../../../models/sdk/roles/client/interfaces/IGuildRoleWriteOptions"
import type { IGuildRolePosition } from "../../../models/sdk/roles/client/interfaces/IGuildRolePosition"

/**
 * @summary GuildRoleManager.
 * @description Manages roles for one guild through a shared REST client.
 * @example
 * ```ts
 * const roles = guild.roles
 * ```
 */
class GuildRoleManager {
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
     * @summary Fetches a role.
     * @description Caches the role by guild and role snowflake.
     * @param roleId - Target role snowflake
     * @param options - Cache and refresh controls
     */
    public async fetch(roleId: Snowflake, options: IResourceFetchOptions = {}): Promise<GuildRole | null> {
        const url = Routes.getGuildResource(this.guildId, `roles/${Routes.guildResourceId(roleId)}`)
        return this.client.fetchResource(
            url,
            async () => {
                const response = await this.client.get<IRole>(url)
                return response.success ? this.resolve(response.data) : null
            },
            options,
        )
    }

    /**
     * @summary Lists guild roles.
     * @description Fetches the complete role collection.
     * @param options - Cache controls for this collection
     */
    public async list(options: IResourceFetchOptions = {}): Promise<readonly GuildRole[] | null> {
        const url = Routes.getGuildResource(this.guildId, "roles")
        return this.client.fetchResource(
            url,
            async () => {
                const response = await this.client.get<readonly IRole[]>(url)
                return response.success
                    ? Array.isArray(response.data)
                        ? response.data.flatMap((data: IRole) => this.resolve(data) ?? [])
                        : null
                    : null
            },
            options,
        )
    }

    /**
     * @summary Fetches computed role permissions.
     * @description Returns the combined role and everyone permission bitfield.
     * @param roleId - Target role snowflake
     */
    public async fetchPermissions(roleId: Snowflake): Promise<string | null> {
        const response = await this.client.get<{ permissions: string }>(
            Routes.getGuildResource(this.guildId, `permissions/role/${Routes.guildResourceId(roleId)}`),
        )
        return response.success ? (response.data?.permissions ?? null) : null
    }

    /**
     * @summary Fetches role member counts.
     * @description Returns counts indexed by role ID without the everyone role.
     */
    public async fetchMemberCounts(): Promise<Readonly<Record<string, number>> | null> {
        const response = await this.client.get<Readonly<Record<string, number>>>(
            Routes.getGuildResource(this.guildId, "roles/member-counts"),
        )
        return response.success ? (response.data ?? null) : null
    }

    /**
     * @summary create guild role.
     * @description Returns the role from Discord and invalidates affected snapshots.
     * @param options - Role fields and audit reason
     */
    public async create(options: IGuildRoleWriteOptions = {}): Promise<GuildRole | null> {
        const response = await this.client.post<IRole>(
            Routes.getGuildResource(this.guildId, "roles"),
            {
                name: options.name,
                permissions: options.permissions,
                color: options.color,
                colors: options.colors,
                hoist: options.hoist,
                icon: options.icon,
                unicode_emoji: options.unicodeEmoji,
                mentionable: options.mentionable,
            },
            options.reason,
        )
        if (!response.success) return null
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, "roles"))
        this.client.invalidateCache(Routes.getGuildResource(this.guildId, "roles/"))
        this.client.invalidateResource(Routes.getGuild(this.guildId))
        return this.resolve(response.data)
    }

    /**
     * @summary edit guild role.
     * @description Returns the role from Discord and invalidates affected snapshots.
     * @param roleId - Target role snowflake
     * @param options - Role fields and audit reason
     */
    public async edit(roleId: Snowflake, options: IGuildRoleWriteOptions): Promise<GuildRole | null> {
        const response = await this.client.patch<IRole>(
            Routes.getGuildResource(this.guildId, `roles/${Routes.guildResourceId(roleId)}`),
            {
                name: options.name,
                permissions: options.permissions,
                color: options.color,
                colors: options.colors,
                hoist: options.hoist,
                icon: options.icon,
                unicode_emoji: options.unicodeEmoji,
                mentionable: options.mentionable,
            },
            options.reason,
        )
        if (!response.success) return null
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, "roles"))
        this.client.invalidateCache(Routes.getGuildResource(this.guildId, "roles/"))
        this.client.invalidateResource(Routes.getGuild(this.guildId))
        return this.resolve(response.data)
    }

    /**
     * @summary Reorders guild roles.
     * @description Returns all roles with updated hierarchy positions.
     * @param positions - Role position changes
     * @param reason - Optional audit-log reason
     */
    public async setPositions(
        positions: readonly IGuildRolePosition[],
        reason?: string,
    ): Promise<readonly GuildRole[] | null> {
        const response = await this.client.patch<readonly IRole[]>(
            Routes.getGuildResource(this.guildId, "roles"),
            positions,
            reason,
        )
        if (!response.success) return null
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, "roles"))
        this.client.invalidateCache(Routes.getGuildResource(this.guildId, "roles/"))
        this.client.invalidateResource(Routes.getGuild(this.guildId))
        return Array.isArray(response.data) ? response.data.flatMap((data: IRole) => this.resolve(data) ?? []) : null
    }

    /**
     * @summary Deletes a role.
     * @description Invalidates member snapshots that may reference the deleted role.
     * @param roleId - Target role snowflake
     * @param reason - Optional audit-log reason
     */
    public async delete(roleId: Snowflake, reason?: string): Promise<boolean> {
        const response = await this.client.delete(
            Routes.getGuildResource(this.guildId, `roles/${Routes.guildResourceId(roleId)}`),
            reason,
        )
        if (!response.success) return false
        this.client.invalidateResource(Routes.getGuildResource(this.guildId, "roles"))
        this.client.invalidateCache(Routes.getGuildResource(this.guildId, "roles/"))
        this.client.invalidateResource(Routes.getGuild(this.guildId))
        this.client.invalidateCache(Routes.getGuildResource(this.guildId, "members/"))
        return true
    }
    /**
     * @summary Hydrates a role snapshot.
     * @description Requires an ID so item methods can address the role.
     * @param data - Discord role payload
     */
    private resolve(data: IRole | undefined): GuildRole | null {
        if (!data || typeof data.id !== "string" || !/^\d+$/.test(data.id)) return null
        return new GuildRole(this, data)
    }
}
export { GuildRoleManager }
