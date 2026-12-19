import type { IGuild } from "../interfaces/IGuild"

/**
 * @summary Guild snapshot data.
 * @description Keeps optional fields absent when Discord omits them.
 */
type GuildSnapshot = Readonly<Pick<IGuild, "id" | "name"> & Partial<IGuild>>
export type { GuildSnapshot }
