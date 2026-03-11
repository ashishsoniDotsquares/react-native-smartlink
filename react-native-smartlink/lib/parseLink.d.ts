/**
 * Parse Link Module
 *
 * Parses deep link URLs and extracts structured data (path + params).
 * Supports both custom scheme URLs (myapp://product?id=10) and
 * universal link URLs (https://myapp.link/product?id=10).
 * Strips pathPrefix (e.g., /yakka) from universal links when configured.
 */
export interface ParsedLink {
    /** The path segment of the URL (e.g., "product") */
    path: string;
    /** Query parameters as key-value pairs */
    params: Record<string, string>;
}
/**
 * Parses a deep link URL and returns structured data.
 *
 * @param url - The deep link URL to parse (e.g., myapp://product?id=10 or https://myapp.link/product?id=10)
 * @returns Parsed link with path and params, or null if URL is invalid
 *
 * @example
 * parseLink('myapp://product?id=10') // { path: 'product', params: { id: '10' } }
 * parseLink('https://myapp.link/product?id=10') // { path: 'product', params: { id: '10' } }
 */
export declare function parseLink(url: string | null | undefined): ParsedLink | null;
//# sourceMappingURL=parseLink.d.ts.map