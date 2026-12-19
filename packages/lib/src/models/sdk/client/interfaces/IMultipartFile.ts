import type { IUploadFile } from "./IUploadFile"

/**
 * @summary Named Discord form file.
 * @description The part name associates the file with the endpoint's form field.
 */
interface IMultipartFile extends IUploadFile {
    /**
     * @summary Multipart field name.
     * @description For example files[0] for the first message attachment.
     */
    readonly name: string
}

export type { IMultipartFile }
