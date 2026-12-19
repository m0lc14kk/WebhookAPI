import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import type { IResourceFetchOptions } from "../../../models/sdk/client/interfaces/IResourceFetchOptions"
import type { IRole } from "../../../models/sdk/roles/base/interfaces/IRole"
import type { IGuildRoleWriteOptions } from "../../../models/sdk/roles/client/interfaces/IGuildRoleWriteOptions"
import type { GuildRoleManager } from "./GuildRoleManager"

/**
 * @summary A guild role snapshot.
 * @description Exposes data from one response and delegates REST operations to the owning guild manager.
 * @example
 * ```ts
 * const snapshot = await guild.roles.fetch(id)
 * const updated = await snapshot?.refresh()
 * ```
 */
class GuildRole {
    /**
     * @summary Creates a guild role snapshot.
     * @description Associates the payload with the guild manager that performs its requests.
     * @param manager - Manager that loaded this snapshot
     * @param data - Discord payload for this snapshot
     */
    public constructor(
        private readonly manager: GuildRoleManager,
        public readonly data: IRole,
    ) {}
    /**
     * @summary Owning guild ID.
     * @description Identifies the guild used by all item operations.
     */
    public get guildId(): Snowflake {
        return this.manager.guildId
    }
    /**
     * @summary Snapshot id.
     * @description Exposes the id field from the loaded Discord payload.
     */
    public get id(): IRole["id"] {
        return this.data.id
    }
    /**
     * @summary Snapshot name.
     * @description Exposes the name field from the loaded Discord payload.
     */
    public get name(): IRole["name"] {
        return this.data.name
    }
    /**
     * @summary Snapshot position.
     * @description Exposes the position field from the loaded Discord payload.
     */
    public get position(): IRole["position"] {
        return this.data.position
    }
    /**
     * @summary Snapshot permissions.
     * @description Exposes the permissions field from the loaded Discord payload.
     */
    public get permissions(): IRole["permissions"] {
        return this.data.permissions
    }
    /**
     * @summary Refreshes this snapshot.
     * @description Bypasses the cache by default and returns a separate snapshot.
     * @param options - Cache and refresh overrides
     */
    public refresh(options: IResourceFetchOptions = {}): Promise<GuildRole | null> {
        return this.manager.fetch(this.id, { force: true, ...options })
    }
    /**
     * @summary Edits this resource.
     * @description Returns the updated snapshot and invalidates affected cached reads.
     * @param options - Fields to update and optional audit reason
     */
    public edit(options: IGuildRoleWriteOptions): Promise<GuildRole | null> {
        return this.manager.edit(this.id, options)
    }
    /**
     * @summary Deletes this role.
     * @description Reports whether Discord accepted the removal.
     * @param reason - Optional audit-log reason
     */
    public delete(reason?: string): Promise<boolean> {
        return this.manager.delete(this.id, reason)
    }
    /**
     * @summary Fetches guild permissions.
     * @description Returns the computed guild permission bitfield from Discord.
     */
    public fetchPermissions(): Promise<string | null> {
        return this.manager.fetchPermissions(this.id)
    }
}

export { GuildRole }
