/**
 * Get Initial Link Module
 *
 * Returns the deep link URL that was used to open the app (cold start).
 * Uses React Native Linking.getInitialURL().
 */

import { Linking } from 'react-native';
import { parseLink, ParsedLink } from './parseLink';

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
export async function getInitialLink(): Promise<ParsedLink | null> {
  try {
    const url = await Linking.getInitialURL();
    return parseLink(url);
  } catch {
    return null;
  }
}
