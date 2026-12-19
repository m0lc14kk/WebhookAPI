import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { IUploadFile } from "../../../client/interfaces/IUploadFile"

/**
 * @summary Channel invite creation options.
 * @description Discord applies defaults for omitted values and requires a multipart adapter for a CSV target file.
 */
interface IChannelInviteCreateOptions {
    /**
     * @summary Maximum age.
     * @description Invite lifetime in seconds, or zero for no expiration.
     */
    readonly maxAge?: number

    /**
     * @summary Use limit.
     * @description Zero allows unlimited uses.
     */
    readonly maxUses?: number

    /**
     * @summary Temporary membership.
     * @description Grants temporary guild membership when enabled.
     */
    readonly temporary?: boolean

    /**
     * @summary Unique invite.
     * @description Creates a new invite instead of reusing a matching invite.
     */
    readonly unique?: boolean

    /**
     * @summary Voice invite target kind.
     * @description Selects a stream (1) or embedded application (2).
     */
    readonly targetType?: 1 | 2

    /**
     * @summary Stream participant.
     * @description ID of the user whose stream to open.
     */
    readonly targetUserId?: Snowflake

    /**
     * @summary Embedded application.
     * @description ID of the activity to open.
     */
    readonly targetApplicationId?: Snowflake

    /**
     * @summary Allowed users.
     * @description JSON list of users permitted to see and accept the invitation.
     */
    readonly targetUserIds?: readonly Snowflake[]

    /**
     * @summary Allowed users CSV.
     * @description File with one column of user IDs, mutually exclusive with targetUserIds.
     */
    readonly targetUsersFile?: IUploadFile

    /**
     * @summary Granted roles.
     * @description IDs of roles given when the invitation is accepted.
     */
    readonly roleIds?: readonly Snowflake[]

    /**
     * @summary Audit log reason.
     * @description Sent in the request header when supplied.
     */
    readonly reason?: string
}

export type { IChannelInviteCreateOptions }
