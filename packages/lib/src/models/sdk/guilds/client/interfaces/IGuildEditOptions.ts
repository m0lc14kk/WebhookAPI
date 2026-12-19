import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { GuildFeature } from "../../base/enums/GuildFeature"
import type { GuildVerificationLevel } from "../../base/enums/GuildVerificationLevel"
import type { GuildDefaultMessageNotificationLevel } from "../../base/enums/GuildDefaultMessageNotificationLevel"
import type { GuildExplicitContentFilterLevel } from "../../base/enums/GuildExplicitContentFilterLevel"
import type { GuildSystemChannelFlags } from "../../base/enums/GuildSystemChannelFlags"

/**
 * @summary GuildEditOptions.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildEditOptions {
    /**
     * @summary Guild name.
     * @description Value for name in this contract.
     */
    readonly name?: string

    /**
     * @summary Guild description.
     * @description Value for description in this contract.
     */
    readonly description?: string | null

    /**
     * @summary Required verification level.
     * @description Value for verificationLevel in this contract.
     */
    readonly verificationLevel?: GuildVerificationLevel | null

    /**
     * @summary Default notifications.
     * @description Value for defaultMessageNotifications in this contract.
     */
    readonly defaultMessageNotifications?: GuildDefaultMessageNotificationLevel | null

    /**
     * @summary Explicit content filter.
     * @description Value for explicitContentFilter in this contract.
     */
    readonly explicitContentFilter?: GuildExplicitContentFilterLevel | null

    /**
     * @summary AFK voice channel.
     * @description Value for afkChannelId in this contract.
     */
    readonly afkChannelId?: Snowflake | null

    /**
     * @summary AFK timeout in seconds.
     * @description Value for afkTimeout in this contract.
     */
    readonly afkTimeout?: number | null

    /**
     * @summary Icon image data URI.
     * @description Value for icon in this contract.
     */
    readonly icon?: string | null

    /**
     * @summary New owner when authorized.
     * @description Value for ownerId in this contract.
     */
    readonly ownerId?: Snowflake

    /**
     * @summary Splash image data URI.
     * @description Value for splash in this contract.
     */
    readonly splash?: string | null

    /**
     * @summary Discovery splash image data URI.
     * @description Value for discoverySplash in this contract.
     */
    readonly discoverySplash?: string | null

    /**
     * @summary Banner image data URI.
     * @description Value for banner in this contract.
     */
    readonly banner?: string | null

    /**
     * @summary System message channel.
     * @description Value for systemChannelId in this contract.
     */
    readonly systemChannelId?: Snowflake | null

    /**
     * @summary System message flags.
     * @description Value for systemChannelFlags in this contract.
     */
    readonly systemChannelFlags?: GuildSystemChannelFlags

    /**
     * @summary Community rules channel.
     * @description Value for rulesChannelId in this contract.
     */
    readonly rulesChannelId?: Snowflake | null

    /**
     * @summary Community updates channel.
     * @description Value for publicUpdatesChannelId in this contract.
     */
    readonly publicUpdatesChannelId?: Snowflake | null

    /**
     * @summary Preferred Community locale.
     * @description Value for preferredLocale in this contract.
     */
    readonly preferredLocale?: string | null

    /**
     * @summary Guild features.
     * @description Value for features in this contract.
     */
    readonly features?: readonly GuildFeature[]

    /**
     * @summary Whether the boost progress bar is visible.
     * @description Value for premiumProgressBarEnabled in this contract.
     */
    readonly premiumProgressBarEnabled?: boolean

    /**
     * @summary Safety alerts channel.
     * @description Value for safetyAlertsChannelId in this contract.
     */
    readonly safetyAlertsChannelId?: Snowflake | null

    /**
     * @summary Audit log reason.
     * @description Value for reason in this contract.
     */
    readonly reason?: string
}
export type { IGuildEditOptions }
