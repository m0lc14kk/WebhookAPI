import type { IRequestResponse } from "../../../internal/clients/http/interfaces/IRequestResponse"
import type { IMultipartRequest } from "../interfaces/IMultipartRequest"

/**
 * @summary Transport for authenticated Discord multipart requests.
 * @description Encodes named form parts and returns Discord's decoded response envelope.
 */
type MultipartRequestUploader = (request: IMultipartRequest) => Promise<IRequestResponse>

export type { MultipartRequestUploader }
