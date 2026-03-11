"use strict";
/**
 * Parse Link Module
 *
 * Parses deep link URLs and extracts structured data (path + params).
 * Supports both custom scheme URLs (myapp://product?id=10) and
 * universal link URLs (https://myapp.link/product?id=10).
 * Strips pathPrefix (e.g., /yakka) from universal links when configured.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLink = parseLink;
const config_1 = require("./config");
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
function parseLink(url) {
    var _a;
    if (!url || typeof url !== 'string') {
        return null;
    }
    try {
        // Handle custom scheme URLs (myapp://product?id=10)
        let urlToParse = url;
        // Custom scheme URLs don't parse well with URL API, so we handle them manually
        if (url.includes('://')) {
            const [schemePart, rest] = url.split('://');
            if (rest) {
                // Reconstruct as https for URL parsing (path + query)
                const hasQuery = rest.includes('?');
                const [pathPart, queryPart] = rest.split('?');
                const path = (pathPart || '').replace(/^\/+|\/+$/g, '') || '';
                const params = parseQueryString(queryPart || '');
                return { path, params };
            }
        }
        // Fallback: use URL API for standard URLs (universal links)
        const parsed = new URL(url);
        let path = parsed.pathname.replace(/^\/+|\/+$/g, '') || '';
        const pathPrefix = (_a = (0, config_1.getConfig)().pathPrefix) === null || _a === void 0 ? void 0 : _a.replace(/^\/+|\/+$/g, '');
        if (pathPrefix && path.startsWith(pathPrefix + '/')) {
            path = path.slice(pathPrefix.length + 1);
        }
        else if (pathPrefix && path === pathPrefix) {
            path = '';
        }
        const params = {};
        parsed.searchParams.forEach((value, key) => {
            params[key] = value;
        });
        return { path, params };
    }
    catch (_b) {
        return null;
    }
}
/**
 * Parses a query string into an object.
 * @param queryString - The query string (e.g., "id=10&name=foo")
 */
function parseQueryString(queryString) {
    const params = {};
    if (!queryString)
        return params;
    const pairs = queryString.split('&');
    for (const pair of pairs) {
        const eqIndex = pair.indexOf('=');
        const key = eqIndex >= 0 ? decodeURIComponent(pair.slice(0, eqIndex)) : decodeURIComponent(pair);
        const value = eqIndex >= 0 ? decodeURIComponent(pair.slice(eqIndex + 1)) : '';
        if (key) {
            params[key] = value;
        }
    }
    return params;
}
