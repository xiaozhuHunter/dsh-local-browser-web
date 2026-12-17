import type { ProfileMode } from '../types.ts';
/** One rendered page, as the plugin consumes it. */
export interface RenderedPage {
    /** Final URL after client-side redirects. */
    url: string;
    /** Main-document HTTP status (0 when the response was never observed). */
    statusCode: number;
    /** `document.documentElement.outerHTML` of the loaded page. */
    html: string;
}
/** Connection and rendering options, read from the live config per operation. */
export interface CdpOptions {
    endpoint: string;
    userAgent: string;
    profileMode: ProfileMode;
    /** Per-render budget. */
    timeoutMs: number;
    /**
     * Outbound proxy for the rendered page, as `scheme://host:port`.
     *
     * Chrome has no browser-wide proxy command, so this is applied by creating a
     * browser context and passing the proxy to `Target.createBrowserContext` — the
     * same mechanism Playwright uses. A proxied render therefore always runs in a
     * fresh context, even in `shared` mode.
     */
    proxy?: {
        server: string;
        bypass: string;
    };
}
/** The CDP backend the fetch provider and the `browser` engines both render through. */
export declare class CdpBrowser {
    private readonly options;
    /** Result of the last availability probe, so `available()` stays cheap. */
    private probe;
    /** @param options - the live connection/rendering options. */
    constructor(options: () => CdpOptions);
    /**
     * Cheap local usability check: probe `/json/version` with a short budget and
     * cache the answer, so a search call does not pay for it twice.
     * @returns whether a CDP endpoint answers.
     */
    reachable(): Promise<boolean>;
    /**
     * The last probe's verdict, without probing.
     *
     * The seam's `available()` must not make network calls, so it reads this cache
     * (optimistic until a probe has run and failed) while {@link reachable} warms
     * it in the background.
     * @returns the cached verdict, or undefined before the first probe.
     */
    cachedReachable(): boolean | undefined;
    private probeEndpoint;
    /**
     * Render one URL in the browser and read its DOM.
     * @param url - the page to load.
     * @param signal - caller cancellation.
     * @param waitFor - selectors a parser needs before the DOM is read (any match wins).
     * @returns final URL, main-document status, and rendered HTML.
     * @throws {LocalBrowserWebError} `BROWSER_UNAVAILABLE` / `WEB_FETCH_TIMEOUT`.
     */
    render(url: string, signal?: AbortSignal, waitFor?: readonly string[]): Promise<RenderedPage>;
    /**
     * Poll the live document until one of `selectors` matches.
     *
     * Waiting is best-effort: on timeout the caller reads whatever the DOM holds,
     * because a page that rendered slowly is still worth parsing.
     */
    private waitForSelectors;
    /** Resolve the browser-level WebSocket URL from `/json/version`. */
    private resolveVersion;
}
/** Ensure an endpoint URL has a trailing slash so `new URL('/json/version', …)` composes cleanly. */
export declare function ensureTrailingSlash(endpoint: string): string;
/** Derive a page-level WebSocket from the browser-level one. */
export declare function pageSocketUrl(browserSocket: string, targetId: string): string;
//# sourceMappingURL=cdp.d.ts.map