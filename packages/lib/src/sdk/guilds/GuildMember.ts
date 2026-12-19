import type { Snowflake } from "../../models/sdk/data/snowflakes/types/Snowflake"
import type { IResourceFetchOptions } from "../../models/sdk/client/interfaces/IResourceFetchOptions"
import type { IGuildMember } from "../../models/sdk/guilds/members/interfaces/IGuildMember"
import type { IGuildMemberEditOptions } from "../../models/sdk/guilds/client/interfaces/IGuildMemberEditOptions"
import type { GuildMemberManager } from "./managers/GuildMemberManager"
import { GuildMemberRoleManager } from "./managers/GuildMemberRoleManager"

/**
 * @summary A guild member snapshot.
 * @description Exposes data from one response and delegates REST operations to the owning guild manager.
 * @example
 * ```ts
 * const snapshot = await guild.members.fetch(id)
 * const updated = await snapshot?.refresh()
 * ```
 */
class GuildMember {
    /**
     * @summary Member role assignments.
     * @description Provides the snapshot role IDs and actions scoped to this member.
     */
    public readonly roles: GuildMemberRoleManager
    /**
     * @summary Creates a guild member snapshot.
     * @description Associates the payload with the guild manager that performs its requests.
     * @param manager - Manager that loaded this snapshot
     * @param data - Discord payload for this snapshot
     * @param id - User ID from the response or the member route
     */
    public constructor(
        private readonly manager: GuildMemberManager,
        public readonly data: IGuildMember,
        public readonly id: Snowflake,
    ) {
        this.roles = new GuildMemberRoleManager(this, manager)
    }
    /**
     * @summary Owning guild ID.
     * @description Identifies the guild used by all item operations.
     */
    public get guildId(): Snowflake {
        return this.manager.guildId
    }
    /**
     * @summary Snapshot user.
     * @description Exposes the user field from the loaded Discord payload.
     */
    public get user(): IGuildMember["user"] {
        return this.data.user
    }
    /**
     * @summary Snapshot nick.
     * @description Exposes the nick field from the loaded Discord payload.
     */
    public get nick(): IGuildMember["nick"] {
        return this.data.nick
    }
    /**
     * @summary Refreshes this snapshot.
     * @description Bypasses the cache by default and returns a separate snapshot.
     * @param options - Cache and refresh overrides
     */
    public refresh(options: IResourceFetchOptions = {}): Promise<GuildMember | null> {
        return this.manager.fetch(this.id, { force: true, ...options })
    }
    /**
     * @summary Edits this resource.
     * @description Returns the updated snapshot and invalidates affected cached reads.
     * @param options - Fields to update and optional audit reason
     */
    public edit(options: IGuildMemberEditOptions): Promise<GuildMember | null> {
        return this.manager.edit(this.id, options)
    }
    /**
     * @summary Kicks this member.
     * @description Reports whether Discord accepted the removal.
     * @param reason - Optional audit-log reason
     */
    public kick(reason?: string): Promise<boolean> {
        return this.manager.kick(this.id, reason)
    }
    /**
     * @summary Fetches guild permissions.
     * @description Returns the computed guild permission bitfield from Discord.
     */
    public fetchPermissions(): Promise<string | null> {
        return this.manager.fetchPermissions(this.id)
    }
}

export { GuildMember }
