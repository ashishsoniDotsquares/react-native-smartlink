/**
 * Smartlink Configuration Module
 *
 * Manages configuration from smartlink.config.json.
 * The config file is created by the CLI during `npx react-native-smartlink init`.
 * Call configure() with the config (or import from smartlink.config.json) at app startup.
 */
export interface SmartlinkConfig {
    /** App domain for universal links (e.g., https://myapp.link) */
    domain: string;
    /** Custom URL scheme (e.g., myapp) */
    scheme: string;
    /** Whether universal links are enabled */
    universalLinks?: boolean;
    /** Path prefix for universal links (e.g., /yakka for https://domain.com/yakka/*) */
    pathPrefix?: string;
}
/**
 * Configures Smartlink with your app's deep link settings.
 * Call this at app startup, typically in your root App component.
 *
 * @param config - Configuration from smartlink.config.json
 *
 * @example
 * import { configure } from 'react-native-smartlink';
 * import config from './smartlink.config.json';
 * configure(config);
 */
export declare function configure(config: Partial<SmartlinkConfig>): void;
/**
 * Gets the current Smartlink configuration.
 * @returns The Smartlink configuration object
 */
export declare function getConfig(): SmartlinkConfig;
/**
 * Resets the cached configuration (useful for testing).
 */
export declare function resetConfig(): void;
//# sourceMappingURL=config.d.ts.map