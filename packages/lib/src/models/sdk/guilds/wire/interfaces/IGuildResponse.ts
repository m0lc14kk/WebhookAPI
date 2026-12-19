import type { IGuild } from "../../base/interfaces/IGuild"
import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"

/**
 * @summary GuildResponse.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildResponse {
    /**
     * @summary iconHash payload.
     * @description Value for icon_hash in this contract.
     */
    readonly icon_hash?: IGuild["iconHash"]

    /**
     * @summary discoverySplash payload.
     * @description Value for discovery_splash in this contract.
     */
    readonly discovery_splash?: IGuild["discoverySplash"]

    /**
     * @summary owner payload.
     * @description Value for owner in this contract.
     */
    readonly owner?: IGuild["owner"]

    /**
     * @summary ownerId payload.
     * @description Value for owner_id in this contract.
     */
    readonly owner_id?: IGuild["ownerId"]

    /**
     * @summary permissions payload.
     * @description Value for permissions in this contract.
     */
    readonly permissions?: IGuild["permissions"]

    /**
     * @summary region payload.
     * @description Value for region in this contract.
     */
    readonly region?: IGuild["region"]

    /**
     * @summary afkChannelId payload.
     * @description Value for afk_channel_id in this contract.
     */
    readonly afk_channel_id?: IGuild["afkChannelId"]

    /**
     * @summary afkTimeout payload.
     * @description Value for afk_timeout in this contract.
     */
    readonly afk_timeout?: IGuild["afkTimeout"]

    /**
     * @summary widgetEnabled payload.
     * @description Value for widget_enabled in this contract.
     */
    readonly widget_enabled?: IGuild["widgetEnabled"]

    /**
     * @summary widgetChannelId payload.
     * @description Value for widget_channel_id in this contract.
     */
    readonly widget_channel_id?: IGuild["widgetChannelId"]

    /**
     * @summary verificationLevel payload.
     * @description Value for verification_level in this contract.
     */
    readonly verification_level?: IGuild["verificationLevel"]

    /**
     * @summary defaultMessageNotifications payload.
     * @description Value for default_message_notifications in this contract.
     */
    readonly default_message_notifications?: IGuild["defaultMessageNotifications"]

    /**
     * @summary explicitContentFilter payload.
     * @description Value for explicit_content_filter in this contract.
     */
    readonly explicit_content_filter?: IGuild["explicitContentFilter"]

    /**
     * @summary roles payload.
     * @description Value for roles in this contract.
     */
    readonly roles?: IGuild["roles"]

    /**
     * @summary emojis payload.
     * @description Value for emojis in this contract.
     */
    readonly emojis?: IGuild["emojis"]

    /**
     * @summary features payload.
     * @description Value for features in this contract.
     */
    readonly features?: IGuild["features"]

    /**
     * @summary mfaLevel payload.
     * @description Value for mfa_level in this contract.
     */
    readonly mfa_level?: IGuild["mfaLevel"]

    /**
     * @summary applicationId payload.
     * @description Value for application_id in this contract.
     */
    readonly application_id?: IGuild["applicationId"]

    /**
     * @summary systemChannelId payload.
     * @description Value for system_channel_id in this contract.
     */
    readonly system_channel_id?: IGuild["systemChannelId"]

    /**
     * @summary systemChannelFlags payload.
     * @description Value for system_channel_flags in this contract.
     */
    readonly system_channel_flags?: IGuild["systemChannelFlags"]

    /**
     * @summary rulesChannelId payload.
     * @description Value for rules_channel_id in this contract.
     */
    readonly rules_channel_id?: IGuild["rulesChannelId"]

    /**
     * @summary maxPresences payload.
     * @description Value for max_presences in this contract.
     */
    readonly max_presences?: IGuild["maxPresences"]

    /**
     * @summary maxMembers payload.
     * @description Value for max_members in this contract.
     */
    readonly max_members?: IGuild["maxMembers"]

    /**
     * @summary vanityUrlCode payload.
     * @description Value for vanity_url_code in this contract.
     */
    readonly vanity_url_code?: IGuild["vanityUrlCode"]

    /**
     * @summary description payload.
     * @description Value for description in this contract.
     */
    readonly description?: IGuild["description"]

    /**
     * @summary banner payload.
     * @description Value for banner in this contract.
     */
    readonly banner?: IGuild["banner"]

    /**
     * @summary premiumTier payload.
     * @description Value for premium_tier in this contract.
     */
    readonly premium_tier?: IGuild["premiumTier"]

    /**
     * @summary premiumSubscriptionCount payload.
     * @description Value for premium_subscription_count in this contract.
     */
    readonly premium_subscription_count?: IGuild["premiumSubscriptionCount"]

    /**
     * @summary preferredLocale payload.
     * @description Value for preferred_locale in this contract.
     */
    readonly preferred_locale?: IGuild["preferredLocale"]

    /**
     * @summary publicUpdatesChannelId payload.
     * @description Value for public_updates_channel_id in this contract.
     */
    readonly public_updates_channel_id?: IGuild["publicUpdatesChannelId"]

    /**
     * @summary maxVideoChannelUsers payload.
     * @description Value for max_video_channel_users in this contract.
     */
    readonly max_video_channel_users?: IGuild["maxVideoChannelUsers"]

    /**
     * @summary maxStageVideoChannelUsers payload.
     * @description Value for max_stage_video_channel_users in this contract.
     */
    readonly max_stage_video_channel_users?: IGuild["maxStageVideoChannelUsers"]

    /**
     * @summary approximateMemberCount payload.
     * @description Value for approximate_member_count in this contract.
     */
    readonly approximate_member_count?: IGuild["approximateMemberCount"]

    /**
     * @summary approximatePresenceCount payload.
     * @description Value for approximate_presence_count in this contract.
     */
    readonly approximate_presence_count?: IGuild["approximatePresenceCount"]

    /**
     * @summary nsfwLevel payload.
     * @description Value for nsfw_level in this contract.
     */
    readonly nsfw_level?: IGuild["nsfwLevel"]

    /**
     * @summary stickers payload.
     * @description Value for stickers in this contract.
     */
    readonly stickers?: IGuild["stickers"]

    /**
     * @summary premiumProgressBarEnabled payload.
     * @description Value for premium_progress_bar_enabled in this contract.
     */
    readonly premium_progress_bar_enabled?: IGuild["premiumProgressBarEnabled"]

    /**
     * @summary safetyAlertsChannelId payload.
     * @description Value for safety_alerts_channel_id in this contract.
     */
    readonly safety_alerts_channel_id?: IGuild["safetyAlertsChannelId"]

    /**
     * @summary id payload.
     * @description Value for id in this contract.
     */
    readonly id: IGuild["id"]

    /**
     * @summary name payload.
     * @description Value for name in this contract.
     */
    readonly name: IGuild["name"]

    /**
     * @summary icon payload.
     * @description Value for icon in this contract.
     */
    readonly icon?: IGuild["icon"]

    /**
     * @summary splash payload.
     * @description Value for splash in this contract.
     */
    readonly splash?: IGuild["splash"]

    /**
     * @summary Welcome screen payload.
     * @description Value for welcome_screen in this contract.
     */
    readonly welcome_screen?: {
        readonly description: string | null
        readonly welcome_channels: readonly {
            readonly channel_id: Snowflake
            readonly description: string
            readonly emoji_id: Snowflake | null
            readonly emoji_name: string | null
        }[]
    }

    /**
     * @summary Incident actions payload.
     * @description Value for incidents_data in this contract.
     */
    readonly incidents_data?: {
        readonly invites_disabled_until: string | null
        readonly dms_disabled_until: string | null
        readonly dm_spam_detected_at?: string | null
        readonly raid_detected_at?: string | null
    } | null
}
export type { IGuildResponse }
