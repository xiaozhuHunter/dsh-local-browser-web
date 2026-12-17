/**
 * The fetch-backend registry.
 *
 * Retrieval is split from cleaning: a backend's only job is "give me the bytes
 * (possibly after running the page's JavaScript)". The four-stage pipeline then
 * cleans whatever it gets, so a new transport — a different browser, a remote
 * renderer, an authenticated intranet proxy — is a registration, not an edit.
 *
 * Three backends ship:
 * - `cdp`       — connects to an already-running Chrome (default; no download).
 * - `playwright`— optional, lazily imported; unusable unless installed.
 * - `http`      — plain transport, no JavaScript; also the fallback when the
 *                 rendering stage is switched off.
 *
 * @module dsh-local-browser-web/fetch/backends
 */
import { CdpBrowser } from '../browser/cdp.ts';
import { PlaywrightBrowser } from '../browser/playwright.ts';
import type { HttpLimits } from '../http.ts';
import type { ProxySpec } from '../proxy.ts';
import type { FetchBackend } from '../types.ts';
/** Holds the backends `fetchBackend` may select, and any third-party additions. */
export declare class FetchBackendRegistry {
    private readonly backends;
    /**
     * Add or replace a backend.
     * @param id - the id `fetchBackend` selects.
     * @param backend - the backend.
     * @returns the disposer removing it again.
     */
    register(id: string, backend: FetchBackend): () => void;
    /** Whether a backend id is registered. */
    has(id: string): boolean;
    /** Every registered backend id, sorted. */
    ids(): string[];
    /**
     * Resolve one backend.
     * @param id - the backend id.
     * @returns the backend.
     * @throws {LocalBrowserWebError} `ENGINE_CONFIG_INVALID` when the id is unknown.
     */
    get(id: string): FetchBackend;
}
/** The plain-transport backend. Never runs JavaScript, so `render` is ignored. */
export declare function httpBackend(limits: () => HttpLimits, proxy?: () => ProxySpec | undefined): FetchBackend;
/** The CDP backend: renders through the user's own Chrome. */
export declare function cdpBackend(browser: CdpBrowser): FetchBackend;
/** The Playwright backend: renders through an optional local browser. */
export declare function playwrightBackend(browser: PlaywrightBrowser): FetchBackend;
//# sourceMappingURL=backends.d.ts.map