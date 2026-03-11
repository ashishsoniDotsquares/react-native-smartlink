"use strict";
/**
 * Get Initial Link Module
 *
 * Returns the deep link URL that was used to open the app (cold start).
 * Uses React Native Linking.getInitialURL().
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInitialLink = getInitialLink;
const react_native_1 = require("react-native");
const parseLink_1 = require("./parseLink");
/**
 * Returns the deep link that was used to open the app.
 * Use this when the app is launched from a closed state via a deep link.
 *
 * @returns Promise resolving to parsed link data, or null if app wasn't opened via deep link
 *
 * @example
 * const initialLink = await getInitialLink();
 * if (initialLink) {
 *   console.log('App opened with:', initialLink); // { path: 'product', params: { id: '10' } }
 * }
 */
async function getInitialLink() {
    try {
        const url = await react_native_1.Linking.getInitialURL();
        return (0, parseLink_1.parseLink)(url);
    }
    catch (_a) {
        return null;
    }
}
