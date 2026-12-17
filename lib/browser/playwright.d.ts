import type { RenderedPage } from './cdp.ts';
import type { ProfileMode } from '../types.ts';
/** Options the Playwright backend needs, on top of the shared rendering options. */
export interface PlaywrightOptions {
    /** Explicit executable; empty lets Playwright pick its own bundled browser. */
    browserPath: string | undefined;
    profileMode: ProfileMode;
    userAgent: string;
    timeoutMs: number;
    /** Outbound proxy for the rendered page: `scheme://host:port` plus a bypass list. */
    proxy?: {
        server: string;
        bypass: string;
    };
}
/** Playwright rendering backend. Registered in the fetch-backend registry as `playwright`. */
export declare class PlaywrightBrowser {
    private readonly options;
    private loaded;
    private loadFailed;
    /** @param options - the live rendering options (browser path, profile mode, UA, timeout). */
    constructor(options: () => PlaywrightOptions);
    /**
     * Cheap usability check: whether Playwright can be imported at all.
     * Cached, because a failed import is not worth retrying on every operation.
     * @returns whether the module resolved.
     */
    available(): Promise<boolean>;
    private load;
    /**
     * Render one URL with Playwright.
     * @param url - the page to load.
     * @param signal - caller cancellation.
     * @returns final URL, HTTP status, and rendered HTML.
     * @throws {LocalBrowserWebError} `BROWSER_UNAVAILABLE` / `WEB_FETCH_TIMEOUT`.
     */
    render(url: string, signal?: AbortSignal, waitFor?: readonly string[]): Promise<RenderedPage>;
}
//# sourceMappingURL=playwright.d.ts.map