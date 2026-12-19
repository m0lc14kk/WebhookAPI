import type { ChannelType } from "../../base/enums/ChannelType"
import type { IThreadFromMessageOptions } from "../interfaces/IThreadFromMessageOptions"

/**
 * @summary Standalone thread creation settings.
 * @description Requires an explicit type and only permits invitable on private threads.
 */
type ThreadCreateOptions = IThreadFromMessageOptions &
    (
        | { readonly type: ChannelType.PUBLIC_THREAD; readonly invitable?: never }
        | { readonly type: ChannelType.PRIVATE_THREAD; readonly invitable?: boolean }
    )

export type { ThreadCreateOptions }
