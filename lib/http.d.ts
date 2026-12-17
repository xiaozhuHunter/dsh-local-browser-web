import { type ProxySpec } from './proxy.ts';
/** Resource limits applied to one retrieval. */
export interface HttpLimits {
    /** Whole-request budget (connect + redirects + body). */
    timeoutMs: number;
    /** Response body byte cap; the body is cut and `truncated` set past it. */
    maxResponseBytes: number;
    /** Decoded character cap; the text is cut and `truncated` set past it. */
    maxBodyChars: number;
    /** Maximum same-scheme redirect hops. */
    maxRedirects: number;
    /** `User-Agent` header. */
    userAgent: string;
}
/** One retrieved body. */
export interface HttpResult {
    url: string;
    statusCode: number;
    body: string;
    /** Lowercased content type without parameters (`text/html`). */
    contentType: string;
    truncated: boolean;
    /** `Location` of an unfollowed redirect; present only with `followRedirects: false`. */
    location?: string;
}
/** How the pipeline classifies a content type. */
export type ContentKind = 'html' | 'text' | 'unsupported';
/**
 * Validate a fetch target before any connection is made.
 *
 * Anything that is not http(s), and anything resolving to a loopback, private,
 * link-local, or cloud-metadata host, is refused — the naive SSRF that turns a
 * "fetch this page" request into a probe of the local network.
 *
 * @param url - the candidate URL.
 * @returns the parsed URL.
 * @throws {LocalBrowserWebError} `UNSUPPORTED_CONTENT_TYPE` for a non-http(s) scheme; a blocked
 *   loopback/private/metadata target is refused as `WEB_FETCH_CHALLENGE`, because the request to
 *   retrieve it is what this guard is refusing.
 */
export declare function assertFetchableUrl(url: string): URL;
/** Classify a content type into the closed set the seam can represent. */
export declare function classifyContentType(contentType: string): ContentKind;
/**
 * Decode a response body with its declared charset.
 *
 * The header wins over the document, the document over UTF-8 — the same
 * precedence a browser uses. An unrecognised label falls back to UTF-8 rather
 * than failing the fetch: `fatal: false` never throws on real-world bytes.
 *
 * @param bytes - the capped response body.
 * @param rawContentType - the raw `Content-Type` header, parameters included.
 * @returns the decoded text.
 */
export declare function decodeBody(bytes: Uint8Array, rawContentType: string): string;
/**
 * Detect an anti-bot / challenge interstitial.
 *
 * A challenge is not "empty content": the host answered, but with a gate rather
 * than the resource. Naming it separately is what lets the panel's test-connection
 * report say *why* an engine failed instead of "0 results".
 *
 * @param status - the HTTP status.
 * @param body - the decoded body (a prefix is enough).
 * @returns whether the response looks like a challenge page.
 */
export declare function looksLikeChallenge(status: number, body: string): boolean;
/** One retrieval request. */
export interface HttpRequest {
    url: string;
    /** Extra request headers (accept-language, engine-specific). */
    headers?: Record<string, string>;
    limits: HttpLimits;
    signal?: AbortSignal;
    /**
     * Outbound proxy, when one is configured and this path uses it.
     *
     * Absent means a direct connection — which is also what a proxy bypass entry
     * resolves to, since {@link proxyFetch} re-checks the list per target.
     */
    proxy?: ProxySpec;
    /**
     * Whether a 3xx is followed to its destination (default true).
     *
     * Set `false` to read one hop's `Location` instead — which is how a click
     * tracker (`google.com/goto?url=…`) is turned back into a real URL without
     * downloading the page it points at.
     */
    followRedirects?: boolean;
}
/**
 * Retrieve one URL under the shared limits and guards.
 *
 * @param request - the target, headers, and limits.
 * @returns the decoded body plus its status and content type.
 * @throws {LocalBrowserWebError} `WEB_FETCH_TIMEOUT` / `CONTENT_TOO_LARGE` / `UNSUPPORTED_CONTENT_TYPE`.
 */
export declare function httpGet(request: HttpRequest): Promise<HttpResult>;
//# sourceMappingURL=http.d.ts.map