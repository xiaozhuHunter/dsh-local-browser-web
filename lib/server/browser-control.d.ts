/**
 * The settings panel's browser-control endpoint.
 *
 * A third-party plugin cannot add a Typert Remote namespace: `api-remotes` mounts
 * an explicit, build-time list of contributions, so a new namespace would require
 * editing DSH itself. A named route on the composition's own `webServer` is the
 * supported third-party path — the same one `open-in-app` uses for its launch
 * endpoint.
 *
 * Security is delegated, not reimplemented: every request first asks the
 * composition's `connection` service for a rejection (Host/Origin fence plus the
 * login-token cookie), then this module validates method, media type, and body
 * size. The only side effect is spawning Chrome with a plugin-owned data
 * directory; no file, no shell, no user-supplied argument reaches the process
 * command line.
 *
 * @module dsh-local-browser-web/server/browser-control
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Context } from '@deepseek-ai/cordis';
import { type CdpProbeResult, type LauncherIo } from '../browser/launcher.ts';
/** The route the browser half posts to. */
export declare const BROWSER_CONTROL_PATH = "/local-browser-web/browser";
/** Settings the endpoint reads from the live config, per request. */
export interface BrowserControlSettings {
    endpoint: string;
    chromePath: string;
    profileDir: string;
    launchTimeoutMs: number;
}
/** Collaborators the route needs. */
export interface BrowserControlDeps {
    /** One plain config snapshot, taken per request. */
    settings(): BrowserControlSettings;
    /** IO seam; tests pass fakes. */
    io?: LauncherIo;
    /** Probe seam for the status action; defaults to the real CDP probe. */
    probe?: (endpoint: string, timeoutMs?: number) => Promise<CdpProbeResult>;
}
/** Handle one control request; exported for tests. */
export declare function handleBrowserControl(request: IncomingMessage, response: ServerResponse, deps: BrowserControlDeps): Promise<void>;
/**
 * Register the control route for as long as the plugin and the web server live.
 * @param ctx - the plugin's context.
 * @param deps - config snapshot and IO seam.
 */
export declare function registerBrowserControl(ctx: Context, deps: BrowserControlDeps): void;
//# sourceMappingURL=browser-control.d.ts.map