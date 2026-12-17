import { mock } from "bun:test"

/**
 * @summary Test environment for the library.
 * @description A class that initializes the test environment for the library.
 */
void class TestEnvironment {
    /**
     * @summary Private constructor.
     * @description Prevents instantiation & inheritance of the class.
     */
    private constructor() {}

    /**
     * @summary Static initializer.
     * @description Initializes the test environment.
     */
    static {
        void this.init()
    }

    /**
     * @summary Registers the Minecraft module mock.
     * @description Provides stubs for host APIs while resource tests intercept HTTP.
     */
    private static async init(): Promise<void> {
        mock.module("@minecraft/server", () => ({ system: {}, world: {} }))
    }
}
