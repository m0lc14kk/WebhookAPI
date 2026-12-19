/**
 * @summary Group DM recipient details.
 * @description The recipient must have authorized this application.
 */
interface IGroupDMRecipientOptions {
    /**
     * @summary Recipient OAuth token.
     * @description Recipient's authorization token with the gdm.join scope.
     */
    readonly accessToken: string

    /**
     * @summary Recipient nickname.
     * @description Optional nickname to use in the group.
     */
    readonly nick?: string
}

export type { IGroupDMRecipientOptions }
