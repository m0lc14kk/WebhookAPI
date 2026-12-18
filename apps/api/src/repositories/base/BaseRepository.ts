/**
 * @summary Base class for API repositories.
 * @description Provides a common parent for repositories backed by different storage systems.
 */
abstract class BaseRepository {
    /**
     * @summary Initializes a repository.
     * @description Called by subclasses when constructing a concrete repository.
     */
    protected constructor() {}
}

export { BaseRepository }
