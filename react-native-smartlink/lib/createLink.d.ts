/**
 * Create Link Module
 *
 * Generates deep link URLs from path and params.
 * Uses the scheme from smartlink.config.json.
 */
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
export declare function createLink(path: string, params?: Record<string, string | number | boolean>): string;
//# sourceMappingURL=createLink.d.ts.map