import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary Thread member payload.
 * @description Discord can omit identifiers in the current-user membership embedded in gateway payloads.
 */
interface IThreadMember {
    /**
     * @summary Thread identifier.
     * @description Identifies the thread when included by the endpoint.
     */
    readonly id?: Snowflake

    /**
     * @summary User identifier.
     * @description Identifies the member when included by the endpoint.
     */
    readonly user_id?: Snowflake

    /**
     * @summary Join timestamp.
     * @description ISO 8601 timestamp of the member's most recent join.
     */
    readonly join_timestamp: string

    /**
     * @summary Membership flags.
     * @description Combined flags for this user's thread settings.
     */
    readonly flags: number

    /**
     * @summary Guild member data.
     * @description Raw guild member payload included when requested and available.
     */
    readonly member?: Readonly<Record<string, unknown>>
}

export type { IThreadMember }
