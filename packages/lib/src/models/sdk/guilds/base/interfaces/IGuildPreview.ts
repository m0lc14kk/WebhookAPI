import type { Snowflake } from "../../../data/snowflakes/types/Snowflake"
import type { GuildFeature } from "../enums/GuildFeature"
import type { IEmoji } from "../../../emojis/base/interfaces/IEmoji"
import type { ISticker } from "../../../stickers/base/interfaces/ISticker"

/**
 * @summary GuildPreview.
 * @description Typed Discord guild resource data or request parameters.
 */
interface IGuildPreview {
    /**
     * @summary Guild identifier.
     * @description Value for id in this contract.
     */
    readonly id: Snowflake

    /**
     * @summary Guild name.
     * @description Value for name in this contract.
     */
    readonly name: string

    /**
     * @summary Icon hash.
     * @description Value for icon in this contract.
     */
    readonly icon: string | null

    /**
     * @summary Splash hash.
     * @description Value for splash in this contract.
     */
    readonly splash: string | null

    /**
     * @summary Discovery splash hash.
     * @description Value for discovery_splash in this contract.
     */
    readonly discovery_splash: string | null

    /**
     * @summary Guild description.
     * @description Value for description in this contract.
     */
    readonly description: string | null

    /**
     * @summary Guild features.
     * @description Value for features in this contract.
     */
    readonly features: readonly GuildFeature[]

    /**
     * @summary Custom emojis.
     * @description Value for emojis in this contract.
     */
    readonly emojis: readonly IEmoji[]

    /**
     * @summary Custom stickers.
     * @description Value for stickers in this contract.
     */
    readonly stickers: readonly ISticker[]

    /**
     * @summary Approximate member count.
     * @description Value for approximate_member_count in this contract.
     */
    readonly approximate_member_count: number

    /**
     * @summary Approximate presence count.
     * @description Value for approximate_presence_count in this contract.
     */
    readonly approximate_presence_count: number
}
export type { IGuildPreview }
