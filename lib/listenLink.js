"use strict";
/**
 * Listen Link Module
 *
 * Subscribes to deep link events when the app is already open.
 * Uses React Native's native Linking.addEventListener("url", handler).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.listenLink = listenLink;
const react_native_1 = require("react-native");
const parseLink_1 = require("./parseLink");
/**
 * Listens for deep links when the app is open.
 * Uses React Native Linking.addEventListener("url", handler).
 *
 * @param callback - Called when a deep link is received, with parsed { path, params }
 * @returns Unsubscribe function to remove the listener
 *
 * @example
 * const unsubscribe = listenLink((data) => {
 *   console.log('Deep link received:', data); // { path: 'product', params: { id: '10' } }
 * });
 * // Later: unsubscribe();
 */
function listenLink(callback) {
    const handler = (event) => {
        const parsed = (0, parseLink_1.parseLink)(event.url);
        if (parsed) {
            callback(parsed);
        }
    };
    const subscription = react_native_1.Linking.addEventListener('url', handler);
    return () => {
        subscription.remove();
    };
}
