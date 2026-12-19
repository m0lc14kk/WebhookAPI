/**
 * @summary Voice video quality mode.
 * @description Settings supported by guild voice and stage channels.
 */
enum VideoQualityMode {
    /**
     * @summary Automatic.
     * @description Discord selects the quality.
     */
    AUTO = 1,

    /**
     * @summary Full quality.
     * @description Uses a 720p camera stream.
     */
    FULL = 2,
}

export { VideoQualityMode }
