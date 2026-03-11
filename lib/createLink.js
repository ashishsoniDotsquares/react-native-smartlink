"use strict";
/**
 * Create Link Module
 *
 * Generates deep link URLs from path and params.
 * Uses the scheme from smartlink.config.json.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLink = createLink;
const config_1 = require("./config");
/**
 * Creates a deep link URL from a path and optional query parameters.
 *
 * @param path - The path segment (e.g., "product", "user/profile")
 * @param params - Optional query parameters as key-value pairs
 * @returns The full deep link URL (e.g., myapp://product?id=10)
 *
 * @example
 * createLink('product', { id: 10 }) // 'myapp://product?id=10'
 * createLink('user/profile', { userId: '123' }) // 'myapp://user/profile?userId=123'
 */
function createLink(path, params) {
    const config = (0, config_1.getConfig)();
    const scheme = config.scheme || 'myapp';
    // Normalize path - remove leading/trailing slashes
    const normalizedPath = (path || '').replace(/^\/+|\/+$/g, '');
    let url = `${scheme}://${normalizedPath}`;
    if (params && Object.keys(params).length > 0) {
        const searchParams = new URLSearchParams();
        for (const [key, value] of Object.entries(params)) {
            searchParams.append(key, String(value));
        }
        url += `?${searchParams.toString()}`;
    }
    return url;
}
