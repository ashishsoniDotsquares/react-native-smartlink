/**
 * Listen Link Module
 *
 * Subscribes to deep link events when the app is already open.
 * Uses React Native's native Linking.addEventListener("url", handler).
 */
import { ParsedLink } from './parseLink';
export type LinkListener = (data: ParsedLink) => void;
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
export declare function listenLink(callback: LinkListener): () => void;
//# sourceMappingURL=listenLink.d.ts.map