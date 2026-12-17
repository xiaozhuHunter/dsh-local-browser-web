import { ensureBrowserRunning, probeCdp, } from "../browser/launcher.js";
/** The route the browser half posts to. */
export const BROWSER_CONTROL_PATH = '/local-browser-web/browser';
/** Bodies are one small JSON object; anything larger is hostile. */
const MAX_BODY_BYTES = 4 * 1024;
/** Handle one control request; exported for tests. */
export async function handleBrowserControl(request, response, deps) {
    if (request.method !== 'POST') {
        sendMethodNotAllowed(response, 'POST');
        return;
    }
    const essence = String(request.headers['content-type'] ?? '').split(';', 1)[0]?.trim().toLowerCase();
    if (essence !== 'application/json') {
        sendJson(response, 415, { ok: false, code: 'UNSUPPORTED_MEDIA_TYPE', message: 'content-type must be application/json' });
        return;
    }
    let action;
    try {
        const body = await readBoundedBody(request);
        const parsed = JSON.parse(body);
        if (parsed.action !== 'status' && parsed.action !== 'launch') {
            sendJson(response, 400, { ok: false, code: 'BAD_REQUEST', message: 'action must be "status" or "launch"' });
            return;
        }
        action = parsed.action;
    }
    catch (error) {
        sendJson(response, 400, {
            ok: false,
            code: 'BAD_REQUEST',
            message: error instanceof Error ? error.message : 'unreadable body',
        });
        return;
    }
    const settings = deps.settings();
    if (action === 'status') {
        const probe = await (deps.probe ?? probeCdp)(settings.endpoint);
        const status = {
            ok: probe.reachable,
            running: probe.reachable,
            endpoint: settings.endpoint,
            profileDir: settings.profileDir,
            launched: false,
            searched: [],
            ...probe.browser === undefined ? {} : { browser: probe.browser },
            ...probe.reachable ? {} : { code: 'CDP_UNREACHABLE', message: probe.error ?? 'CDP 端点无响应' },
        };
        sendJson(response, 200, status);
        return;
    }
    const status = await ensureBrowserRunning({
        endpoint: settings.endpoint,
        chromePath: settings.chromePath,
        profileDir: settings.profileDir,
        timeoutMs: settings.launchTimeoutMs,
    }, deps.io);
    sendJson(response, 200, status);
}
/**
 * Register the control route for as long as the plugin and the web server live.
 * @param ctx - the plugin's context.
 * @param deps - config snapshot and IO seam.
 */
export function registerBrowserControl(ctx, deps) {
    ctx.inject(['webServer'], scoped => {
        scoped.effect(() => scoped.webServer.register({
            kind: 'exact',
            path: BROWSER_CONTROL_PATH,
            handler: async (request, response) => {
                // `ctx.get`, not `ctx.connection`: the plugin does not declare
                // `connection` as a hard dependency (profiles without a browser host
                // must still load), and reading an undeclared service on the context
                // throws. `get` answers undefined instead.
                const fence = ctx.get('connection');
                const rejection = fence?.requestRejection?.({ headers: request.headers });
                if (rejection !== undefined) {
                    response.statusCode = rejection;
                    response.end();
                    return;
                }
                await handleBrowserControl(request, response, deps);
            },
        }), `local-browser-web: POST ${BROWSER_CONTROL_PATH}`);
    });
}
/** JSON response (no-store: browser state is a live fact). */
function sendJson(response, status, payload) {
    response.statusCode = status;
    response.setHeader('content-type', 'application/json; charset=utf-8');
    response.setHeader('cache-control', 'no-store');
    response.end(JSON.stringify(payload));
}
/** 405 with the route's one supported method. */
function sendMethodNotAllowed(response, allow) {
    response.statusCode = 405;
    response.setHeader('allow', allow);
    response.end();
}
/** Read the body, refusing anything over the cap rather than buffering it. */
async function readBoundedBody(request) {
    let size = 0;
    const chunks = [];
    for await (const chunk of request) {
        const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        size += buffer.length;
        if (size > MAX_BODY_BYTES)
            throw new Error('request body too large');
        chunks.push(buffer);
    }
    return Buffer.concat(chunks).toString('utf8');
}
//# sourceMappingURL=browser-control.js.map