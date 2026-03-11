"use strict";
/**
 * Smartlink Configuration Module
 *
 * Manages configuration from smartlink.config.json.
 * The config file is created by the CLI during `npx react-native-smartlink init`.
 * Call configure() with the config (or import from smartlink.config.json) at app startup.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.configure = configure;
exports.getConfig = getConfig;
exports.resetConfig = resetConfig;
/** Default config when no config is provided */
const DEFAULT_CONFIG = {
    domain: 'https://app.link',
    scheme: 'myapp',
    universalLinks: false,
};
let cachedConfig = DEFAULT_CONFIG;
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
function configure(config) {
    var _a, _b, _c;
    cachedConfig = {
        domain: (_a = config.domain) !== null && _a !== void 0 ? _a : DEFAULT_CONFIG.domain,
        scheme: (_b = config.scheme) !== null && _b !== void 0 ? _b : DEFAULT_CONFIG.scheme,
        universalLinks: (_c = config.universalLinks) !== null && _c !== void 0 ? _c : DEFAULT_CONFIG.universalLinks,
        pathPrefix: config.pathPrefix,
    };
}
/**
 * Gets the current Smartlink configuration.
 * @returns The Smartlink configuration object
 */
function getConfig() {
    return cachedConfig;
}
/**
 * Resets the cached configuration (useful for testing).
 */
function resetConfig() {
    cachedConfig = DEFAULT_CONFIG;
}
