/**
 * @summary Forum post layout.
 * @description Controls how a forum displays posts.
 */
enum ForumLayout {
    /**
     * @summary Unspecified.
     * @description The channel has no default forum layout.
     */
    NOT_SET = 0,

    /**
     * @summary List.
     * @description Displays posts in a list.
     */
    LIST_VIEW = 1,

    /**
     * @summary Gallery.
     * @description Displays posts as tiles.
     */
    GALLERY_VIEW = 2,
}

export { ForumLayout }
