/** Proxy schemes the config accepts. `socks5h` and `socks` normalise to `socks5`. */
export type ProxyProtocol = 'http' | 'https' | 'socks5';
/** The `proxy` config group, as a plain snapshot. */
export interface ProxyConfig {
    /** Master switch. Off means every transport connects directly. */
    enabled: boolean;
    /** Proxy address: `http://127.0.0.1:7890`, `socks5://127.0.0.1:7891`, or bare `127.0.0.1:7890`. */
    url: string;
    /** Comma/space separated hosts that must still connect directly. */
    bypass: string;
    /** Apply the proxy to HTTP-kind engines and the `http` fetch backend. */
    http: boolean;
    /** Apply the proxy to browser renders (CDP / Playwright). */
    browser: boolean;
}
/** One parsed proxy endpoint. */
export interface ProxySpec {
    protocol: ProxyProtocol;
    hostname: string;
    port: number;
    username?: string;
    password?: string;
    /** Lowercased bypass entries, in config order. */
    bypass: string[];
}
/** Split a bypass string into its entries. */
export declare function parseBypass(bypass: string): string[];
/**
 * Parse one configured proxy address.
 *
 * A bare `host:port` is accepted and read as HTTP — that is how proxy clients
 * display their address, so requiring a scheme would reject the common input.
 *
 * @param raw - the configured address.
 * @param bypass - the configured bypass list.
 * @returns the parsed endpoint.
 * @throws {LocalBrowserWebError} `ENGINE_CONFIG_INVALID` when the address cannot be used.
 */
export declare function parseProxyUrl(raw: string, bypass?: string): ProxySpec;
/**
 * Whether a host must bypass the proxy.
 *
 * Matching is suffix-based so `example.com` covers `www.example.com`, which is how
 * every proxy client's no-proxy list behaves. `*` bypasses everything, and the
 * loopback names the plugin itself talks to (CDP, local relays) are matched
 * literally.
 *
 * @param hostname - the target host.
 * @param bypass - bypass entries from {@link parseBypass}.
 * @returns whether to connect directly.
 */
export declare function shouldBypass(hostname: string, bypass: readonly string[]): boolean;
/** The proxy an HTTP request uses, or undefined when the `http` flag is off. */
export declare function httpProxyOf(config: ProxyConfig): ProxySpec | undefined;
/**
 * The proxy a browser context uses, or undefined when the `browser` flag is off.
 *
 * Credentials are deliberately dropped: Chrome's per-context proxy takes a bare
 * `scheme://host:port`, and passing userinfo in it is silently ignored rather than
 * authenticated. The panel and README say so instead of pretending otherwise.
 *
 * @param config - the proxy config group.
 * @returns the `proxyServer` / `proxyBypassList` pair, or undefined.
 */
export declare function browserProxyOf(config: ProxyConfig): {
    server: string;
    bypass: string;
} | undefined;
/** What {@link proxyFetch} needs from the caller. */
export interface ProxyFetchInit {
    /** The parsed proxy endpoint. */
    spec: ProxySpec;
    /** Request headers; `host` is set by this module. */
    headers?: Record<string, string>;
    /** Caller cancellation plus the caller's own timeout. */
    signal?: AbortSignal;
}
/**
 * Run one GET through the proxy.
 *
 * @param target - the absolute target URL (already SSRF-checked by the caller).
 * @param init - proxy endpoint, extra headers, and cancellation.
 * @returns a `Response` whose body is the proxied origin's body.
 * @throws {LocalBrowserWebError} `WEB_FETCH_CHALLENGE` when the proxy refuses or is unreachable.
 */
export declare function proxyFetch(target: URL, init: ProxyFetchInit): Promise<Response>;
//# sourceMappingURL=proxy.d.ts.map