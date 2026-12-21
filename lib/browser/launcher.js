/**
 * Detect and, when asked, start the Chrome that serves the CDP endpoint.
 *
 * The plugin never pretends it can render without a browser: `cdp` fetches and
 * `browser` engines need a Chrome listening on the configured port. This module is
 * what turns that requirement into a one-click action instead of a manual
 * `--remote-debugging-port` command:
 *
 * 1. probe the endpoint (`GET /json/version`) — cheap, safe, idempotent;
 * 2. if absent, resolve a Chrome executable and spawn it detached with a
 *    plugin-owned `--user-data-dir`;
 * 3. poll until the port answers, so the caller gets a verdict rather than a
 *    "started, maybe".
 *
 * Chrome 136+ refuses remote debugging on the default data directory, so the
 * dedicated profile is not a preference — it is the only way the port opens.
 *
 * @module dsh-local-browser-web/browser/launcher
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { isAbsolute, posix, win32 } from 'node:path';
/** Default probe budget: a local port answers in milliseconds or not at all. */
const PROBE_TIMEOUT_MS = 4_000;
/** Poll interval while waiting for a freshly spawned Chrome. */
const POLL_INTERVAL_MS = 250;
/** The real IO: node child_process, fs, and fetch. */
export const defaultLauncherIo = {
    exists: path => existsSync(path),
    ensureDir: (path) => {
        mkdirSync(path, { recursive: true });
    },
    spawnDetached: (command, args) => {
        const child = spawn(command, [...args], { detached: true, stdio: 'ignore' });
        child.unref();
    },
    probe: (endpoint, timeoutMs) => probeCdp(endpoint, timeoutMs),
    sleep: ms => new Promise(resolve => { setTimeout(resolve, ms); }),
};
/** Probe `GET <endpoint>/json/version`. Never throws. */
export async function probeCdp(endpoint, timeoutMs = PROBE_TIMEOUT_MS, fetcher = fetch) {
    const started = Date.now();
    let versionUrl;
    try {
        versionUrl = new URL('/json/version', ensureTrailingSlash(endpoint)).toString();
    }
    catch {
        return { reachable: false, error: `CDP 端点不是合法 URL：${endpoint}`, elapsedMs: Date.now() - started };
    }
    const controller = new AbortController();
    const timer = setTimeout(() => { controller.abort(); }, timeoutMs);
    try {
        const response = await fetcher(versionUrl, { signal: controller.signal });
        if (!response.ok) {
            return { reachable: false, error: `HTTP ${String(response.status)}`, elapsedMs: Date.now() - started };
        }
        const body = await response.json();
        if (typeof body !== 'object' || body === null) {
            return { reachable: false, error: '响应不是 DevTools 版本对象', elapsedMs: Date.now() - started };
        }
        return {
            reachable: true,
            ...typeof body.Browser === 'string' ? { browser: body.Browser } : {},
            ...typeof body['Protocol-Version'] === 'string' ? { protocol: body['Protocol-Version'] } : {},
            elapsedMs: Date.now() - started,
        };
    }
    catch (error) {
        const aborted = error instanceof Error && error.name === 'AbortError';
        return {
            reachable: false,
            error: aborted ? `探测超时（${String(timeoutMs)}ms）` : error instanceof Error ? error.message : String(error),
            elapsedMs: Date.now() - started,
        };
    }
    finally {
        clearTimeout(timer);
    }
}
/** The port a CDP endpoint names; 9222 when the URL omits one. */
export function portOfEndpoint(endpoint) {
    const url = new URL(endpoint);
    if (url.port.length > 0)
        return Number(url.port);
    return url.protocol === 'https:' ? 443 : 80;
}
/**
 * Chrome executables to try, in order, for one platform.
 *
 * Only well-known install locations are listed. A user whose Chrome lives
 * elsewhere sets `chromePath` in the panel, which is tried before this list.
 */
export function chromeCandidates(platform = process.platform, env = process.env, home = homedir()) {
    if (platform === 'darwin') {
        return [
            '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
            posix.join(home, 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'),
        ];
    }
    if (platform === 'win32') {
        const roots = [env['PROGRAMFILES'], env['PROGRAMFILES(X86)'], env['LOCALAPPDATA']]
            .filter((root) => root !== undefined && root.length > 0);
        // `win32.join` keeps the separators right even when this runs on a POSIX host
        // (tests do exactly that); on Windows it is the same result as `join`.
        return roots.map(root => win32.join(root, 'Google', 'Chrome', 'Application', 'chrome.exe'));
    }
    return [
        '/usr/bin/google-chrome',
        '/usr/bin/google-chrome-stable',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/snap/bin/chromium',
    ];
}
/**
 * The profile directory the launched Chrome uses.
 *
 * Plugin-owned on purpose: Chrome 136+ ignores `--remote-debugging-port` on the
 * default profile, and reusing the everyday profile would also fight a running
 * Chrome for the same lock.
 */
export function defaultChromeProfileDir(platform = process.platform, env = process.env, home = homedir()) {
    const dshHome = env['DSH_HOME'] ?? posix.join(home, '.dsh');
    if (platform === 'win32') {
        const base = env['LOCALAPPDATA'] ?? win32.join(home, 'AppData', 'Local');
        return win32.join(base, 'dsh', 'local-browser-web', 'chrome-profile');
    }
    return posix.join(dshHome, 'local-browser-web', 'chrome-profile');
}
/** Arguments a one-click launch passes to Chrome. */
export function launchArgs(port, profileDir) {
    return [
        `--remote-debugging-port=${String(port)}`,
        `--user-data-dir=${profileDir}`,
        '--no-first-run',
        '--no-default-browser-check',
    ];
}
/**
 * Report the endpoint's state, and start Chrome when it is absent.
 *
 * @param options - endpoint, overrides, and the wait budget.
 * @param io - IO seam (real by default).
 * @returns the post-action status; never throws for an expected failure.
 */
export async function ensureBrowserRunning(options, io = defaultLauncherIo) {
    const platform = options.platform ?? process.platform;
    const env = options.env ?? process.env;
    const home = options.home ?? homedir();
    const profileDir = options.profileDir !== undefined && options.profileDir.trim().length > 0
        ? options.profileDir.trim()
        : defaultChromeProfileDir(platform, env, home);
    const base = { endpoint: options.endpoint, profileDir, launched: false, searched: [] };
    const first = await io.probe(options.endpoint, PROBE_TIMEOUT_MS);
    if (first.reachable) {
        return {
            ...base,
            ok: true,
            running: true,
            ...first.browser === undefined ? {} : { browser: first.browser },
            ...options.chromePath !== undefined && options.chromePath.trim().length > 0
                ? { chromePath: options.chromePath.trim() }
                : {},
        };
    }
    let port;
    try {
        port = portOfEndpoint(options.endpoint);
    }
    catch {
        return { ...base, ok: false, running: false, code: 'ENDPOINT_INVALID', message: `CDP 端点不是合法 URL：${options.endpoint}` };
    }
    const explicit = options.chromePath?.trim();
    const candidates = explicit !== undefined && explicit.length > 0
        ? [explicit, ...chromeCandidates(platform, env, home).filter(path => path !== explicit)]
        : chromeCandidates(platform, env, home);
    const found = candidates.find(path => io.exists(path));
    if (found === undefined) {
        return {
            ...base,
            ok: false,
            running: false,
            code: 'CHROME_NOT_FOUND',
            message: '未找到 Google Chrome；请在下方填写 Chrome 可执行文件路径，或自行启动带调试端口的 Chrome。',
            searched: candidates,
        };
    }
    try {
        io.ensureDir(profileDir);
        io.spawnDetached(found, launchArgs(port, profileDir));
    }
    catch (error) {
        return {
            ...base,
            ok: false,
            running: false,
            chromePath: found,
            code: 'LAUNCH_FAILED',
            message: `启动 Chrome 失败：${error instanceof Error ? error.message : String(error)}`,
            searched: candidates,
        };
    }
    const deadline = Date.now() + Math.max(options.timeoutMs, PROBE_TIMEOUT_MS);
    while (Date.now() < deadline) {
        await io.sleep(POLL_INTERVAL_MS);
        const probe = await io.probe(options.endpoint, PROBE_TIMEOUT_MS);
        if (probe.reachable) {
            return {
                ...base,
                ok: true,
                running: true,
                launched: true,
                chromePath: found,
                ...probe.browser === undefined ? {} : { browser: probe.browser },
            };
        }
    }
    return {
        ...base,
        ok: false,
        running: false,
        launched: true,
        chromePath: found,
        code: 'LAUNCH_FAILED',
        message: '已启动 Chrome，但调试端口未在预算时间内响应。若同一数据目录已有 Chrome 在运行，请先完全退出它再重试。',
        searched: candidates,
    };
}
/** Whether a configured path is usable as an absolute executable path. */
export function isAbsoluteExecutablePath(path) {
    return path.trim().length > 0 && isAbsolute(path.trim());
}
/** Append the separator `new URL('/json/version', base)` expects. */
function ensureTrailingSlash(endpoint) {
    return endpoint.endsWith('/') ? endpoint : `${endpoint}/`;
}
//# sourceMappingURL=launcher.js.map