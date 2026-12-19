import type { PermissionOverwriteType } from "../../base/enums/PermissionOverwriteType"

/**
 * @summary Permission overwrite update.
 * @description Zero or null can clear allowed or denied permission bits.
 */
interface IChannelPermissionOverwriteOptions {
    /**
     * @summary Target kind.
     * @description Determines whether the ID identifies a role or member.
     */
    readonly type: PermissionOverwriteType

    /**
     * @summary Allowed permission bits.
     * @description Decimal permissions bitfield when supplied.
     */
    readonly allow?: string | null

    /**
     * @summary Denied permission bits.
     * @description Decimal permissions bitfield when supplied.
     */
    readonly deny?: string | null

    /**
     * @summary Audit log reason.
     * @description Sent in the request header when supplied.
     */
    readonly reason?: string
}

export type { IChannelPermissionOverwriteOptions }
