import { BaseRepository } from "../BaseRepository"

/**
 * @summary Base class for cache-backed repositories.
 * @description Prefixes keys so repositories can share the same cache.
 */
abstract class BaseCacheRepository extends BaseRepository {
    /**
     * @summary Initializes a cache repository.
     * @description Retains the prefix used for all keys owned by the repository.
     * @param namespace - Prefix assigned to the repository.
     */
    protected constructor(private readonly namespace: string) {
        super()
    }

    /**
     * @summary Builds a namespaced cache key.
     * @description Separates the repository namespace and logical key with a colon.
     * @param key - Logical key within this repository.
     * @returns The key to send to the cache client.
     */
    protected getCacheKey(key: string): string {
        return `${this.namespace}:${key}`
    }
}

export { BaseCacheRepository }
