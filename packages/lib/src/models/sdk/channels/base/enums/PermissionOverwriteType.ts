/**
 * @summary Permission overwrite target type.
 * @description Distinguishes guild roles from individual guild members.
 */
enum PermissionOverwriteType {
    /**
     * @summary Role overwrite.
     * @description Applies to the specified role.
     */
    ROLE = 0,

    /**
     * @summary Member overwrite.
     * @description Applies to the specified user.
     */
    MEMBER = 1,
}

export { PermissionOverwriteType }
