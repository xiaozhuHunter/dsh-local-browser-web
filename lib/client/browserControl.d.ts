/**
 * The browser half's carrier for the host's browser-control route.
 *
 * The panel cannot call host code directly and a third-party plugin cannot add a
 * Typert remote namespace, so it posts to the named route the host half registers
 * on the web server. The connection service's fence runs on that route, which is
 * why a plain same-origin `fetch` with the session cookie is enough — no token is
 * invented here.
 *
 * @module dsh-local-browser-web/client/browserControl
 */
import type { BrowserStatusView } from './controller.ts';
/** The route the host half serves (spelled here; the halves never share code). */
export declare const BROWSER_CONTROL_PATH = "/local-browser-web/browser";
/** One request's outcome, including the unreachable case the panel must render. */
export type BrowserControlResult = BrowserStatusView;
/** Minimal fetch shape, injectable so a test never touches the network. */
export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;
/** Posts one control action and normalises every failure into a status view. */
export declare class BrowserControl {
    private readonly fetcher;
    /**
     * @param fetcher - same-origin carrier; defaults to the browser's `fetch`.
     */
    constructor(fetcher?: FetchLike);
    /** Probe the endpoint without spawning anything. */
    status(): Promise<BrowserControlResult>;
    /** Probe, and start Chrome when the endpoint is absent. */
    launch(): Promise<BrowserControlResult>;
    private post;
}
//# sourceMappingURL=browserControl.d.ts.map