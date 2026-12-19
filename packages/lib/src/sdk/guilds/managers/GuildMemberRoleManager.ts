import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import type { GuildMember } from "../GuildMember"
import type { GuildMemberManager } from "./GuildMemberManager"

/**
 * @summary Role assignments for a guild member.
 * @description Reads role IDs from the member snapshot and delegates single-role writes to the guild member manager.
 * @example
 * ```ts
 * const assigned = await member.roles.add(roleId)
 * const updated = assigned ? await member.refresh() : null
 * ```
 */
class GuildMemberRoleManager {
    /**
     * @summary Creates a role assignment manager.
     * @description Scopes assignment requests to one member.
     * @param member - Owning guild member snapshot
     * @param manager - Guild member manager that sends assignment requests
     */
    public constructor(
        public readonly member: GuildMember,
        private readonly manager: GuildMemberManager,
    ) {}
    /**
     * @summary Assigned role IDs.
     * @description Returns the IDs present when the owning member snapshot was loaded.
     */
    public get ids(): readonly Snowflake[] {
        return this.member.data.roles ?? []
    }
    /**
     * @summary Adds one role.
     * @description Sends a targeted assignment change without rewriting other roles.
     * @param roleId - Role snowflake
     * @param reason - Optional audit-log reason
     */
    public add(roleId: Snowflake, reason?: string): Promise<boolean> {
        return this.manager.addRole(this.member.id, roleId, reason)
    }
    /**
     * @summary Removes one role.
     * @description Sends a targeted assignment change without rewriting other roles.
     * @param roleId - Role snowflake
     * @param reason - Optional audit-log reason
     */
    public remove(roleId: Snowflake, reason?: string): Promise<boolean> {
        return this.manager.removeRole(this.member.id, roleId, reason)
    }
}

export { GuildMemberRoleManager }
