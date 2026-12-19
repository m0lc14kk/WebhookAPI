/**
 * @summary Group DM settings.
 * @description Only the name and icon are sent to the Group DM modification route.
 */
interface IGroupDMChannelEditOptions {
    /**
     * @summary Channel name.
     * @description New display name of the group DM.
     */
    readonly name?: string

    /**
     * @summary Channel icon.
     * @description Image data URI or null to clear the icon.
     */
    readonly icon?: string | null

    /**
     * @summary Audit log reason.
     * @description Sent in the request header when supplied.
     */
    readonly reason?: string
}

export type { IGroupDMChannelEditOptions }
