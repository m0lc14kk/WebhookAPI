import type { IChannel } from "../../../models/sdk/channels/base/interfaces/IChannel"
import { ChannelType } from "../../../models/sdk/channels/base/enums/ChannelType"
import { BaseChannel } from "../BaseChannel"
import type { ChannelManager } from "../managers/ChannelManager"

/**
 * @summary Base for direct-message channels.
 * @description Shares recipient data, typing indicators, and close behavior for DMs.
 * @example
 * ```ts
 * if (channel instanceof BaseDMChannel) await channel.close()
 * ```
 */
abstract class BaseDMChannel<T extends ChannelType.DM | ChannelType.GROUP_DM> extends BaseChannel<T> {
    /**
     * @summary Creates a channel base snapshot.
     * @description Stores the manager and data shared by direct-message channels.
     * @param manager - Owning channel manager.
     * @param data - Typed Discord channel payload.
     */
    protected constructor(manager: ChannelManager, data: IChannel<T>) {
        super(manager, data)
    }

    /**
     * @summary Direct message recipients.
     * @description Contains user payloads provided by Discord.
     */
    public get recipients(): readonly Readonly<Record<string, unknown>>[] | undefined {
        return this.data.recipients
    }

    /**
     * @summary Sends a typing indicator.
     * @description The indicator expires after a short time and does not change the snapshot.
     */
    public sendTyping(): Promise<boolean> {
        return this.triggerTyping()
    }

    /**
     * @summary Closes the direct message channel.
     * @description Calls the same resource operation as deleting a channel.
     */
    public close(): Promise<boolean> {
        return this.delete()
    }
}

export { BaseDMChannel }
