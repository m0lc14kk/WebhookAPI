/**
 * @summary Forum and media post ordering.
 * @description Sets the preferred ordering in thread-only channels.
 */
enum ForumSortOrder {
    /**
     * @summary Latest activity.
     * @description Most recently active posts appear first.
     */
    LATEST_ACTIVITY = 0,

    /**
     * @summary Creation time.
     * @description Most recently created posts appear first.
     */
    CREATION_DATE = 1,
}

export { ForumSortOrder }
