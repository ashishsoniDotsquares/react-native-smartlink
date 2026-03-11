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

/** Default config when no config is provided */
const DEFAULT_CONFIG: SmartlinkConfig = {
  domain: 'https://app.link',
  scheme: 'myapp',
  universalLinks: false,
};

let cachedConfig: SmartlinkConfig = DEFAULT_CONFIG;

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
export function configure(config: Partial<SmartlinkConfig>): void {
  cachedConfig = {
    domain: config.domain ?? DEFAULT_CONFIG.domain,
    scheme: config.scheme ?? DEFAULT_CONFIG.scheme,
    universalLinks: config.universalLinks ?? DEFAULT_CONFIG.universalLinks,
    pathPrefix: config.pathPrefix,
  };
}

/**
 * Gets the current Smartlink configuration.
 * @returns The Smartlink configuration object
 */
export function getConfig(): SmartlinkConfig {
  return cachedConfig;
}

/**
 * Resets the cached configuration (useful for testing).
 */
export function resetConfig(): void {
  cachedConfig = DEFAULT_CONFIG;
}
