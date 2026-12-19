import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import type { ChannelManager } from "../managers/ChannelManager"
import { Routes } from "../../globals/Routes"
import { BaseDMChannel } from "./BaseDMChannel"
import type { Snowflake } from "../../../models/sdk/data/snowflakes/types/Snowflake"
import type { IGroupDMChannelEditOptions } from "../../../models/sdk/channels/client/interfaces/IGroupDMChannelEditOptions"
import type { IGroupDMRecipientOptions } from "../../../models/sdk/channels/client/interfaces/IGroupDMRecipientOptions"

/**
 * @summary Direct message with multiple Discord users.
 * @description Exposes group name, icon, and recipient changes.
 * @example
 * ```ts
 * if (channel instanceof GroupDMChannel) await channel.edit({ name: "Build team" })
 * ```
 */
class GroupDMChannel extends BaseDMChannel<ChannelType.GROUP_DM> {
    /**
     * @summary Creates a channel snapshot.
     * @description Binds Discord's response data to the manager that loaded the resource.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    public constructor(manager: ChannelManager, data: IChannel<ChannelType.GROUP_DM>) {
        super(manager, data)
    }

    /**
     * @summary Group DM icon.
     * @description Contains the Discord icon hash when available.
     */
    public get icon(): string | null | undefined {
        return this.data.icon
    }

    /**
     * @summary Group DM owner.
     * @description Identifies the group owner when Discord includes it.
     */
    public get ownerId(): Snowflake | undefined {
        return this.data.owner_id
    }

    /**
     * @summary Edits group DM settings.
     * @description Sends only name and icon as settings and returns a fresh group DM snapshot.
     * @param options - New name, icon data URI or null, and optional audit reason.
     */
    public async edit(options: IGroupDMChannelEditOptions): Promise<GroupDMChannel | null> {
        const { name, icon, reason } = options
        const channel = await this.update({ name, icon }, reason)
        return channel?.type === ChannelType.GROUP_DM ? channel : null
    }

    /**
     * @summary Adds a Group DM recipient.
     * @description Sends the recipient's OAuth token with the request and refreshes the group DM cache on success.
     * @param userId - Discord user to add.
     * @param options - Recipient authorization and optional nickname.
     */
    public async addRecipient(userId: Snowflake, options: IGroupDMRecipientOptions): Promise<boolean> {
        const { accessToken, nick } = options
        if (typeof accessToken !== "string" || !accessToken.trim())
            throw new TypeError("A recipient OAuth access token is required.")
        const response = await this.manager.client.put(Routes.getChannelRecipient(this.id, userId), {
            access_token: accessToken,
            nick,
        })
        if (response.success) this.invalidate()
        return response.success
    }

    /**
     * @summary Removes a Group DM recipient.
     * @description Clears the cached channel after Discord accepts the removal.
     * @param userId - Discord user to remove.
     */
    public async removeRecipient(userId: Snowflake): Promise<boolean> {
        const response = await this.manager.client.delete(Routes.getChannelRecipient(this.id, userId))
        if (response.success) this.invalidate()
        return response.success
    }
}

export { GroupDMChannel }
