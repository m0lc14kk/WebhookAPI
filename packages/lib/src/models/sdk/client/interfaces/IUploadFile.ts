/**
 * @summary File for a Discord multipart upload.
 * @description Binary contents are delivered to the configured upload adapter without text conversion.
 */
interface IUploadFile {
    /**
     * @summary Filename.
     * @description Filename sent in the part disposition.
     */
    readonly filename: string

    /**
     * @summary MIME type.
     * @description Media type sent with the part.
     */
    readonly contentType: string

    /**
     * @summary File data.
     * @description Raw bytes of the file.
     */
    readonly data: Uint8Array | ArrayBuffer
}

export type { IUploadFile }
