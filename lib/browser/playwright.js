var __rewriteRelativeImportExtension = (this && this.__rewriteRelativeImportExtension) || function (path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
        });
    }
    return path;
};
/**
 * Optional Playwright rendering backend.
 *
 * Playwright is deliberately NOT a dependency: the plugin loads it lazily, so a
 * deployment that only uses the CDP backend installs nothing extra and the
 * missing module degrades to "backend unavailable" instead of failing startup.
 *
 * Mirror of the CDP backend's contract: same options in, same `RenderedPage` out,
 * so the fetch pipeline never learns which one rendered the page.
 *
 * @module dsh-local-browser-web/browser/playwright
 */
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { LocalBrowserWebError } from "../errors.js";
/** How long Playwright waits for a parser-declared selector before reading anyway. */
const PLAYWRIGHT_SELECTOR_MS = 8_000;
/** Derive the profile-dir name Playwright's persistent context reuses between runs. */
function profileDirOf(mode) {
    return join(tmpdir(), `dsh-local-browser-web-${mode}`);
}
/** Playwright rendering backend. Registered in the fetch-backend registry as `playwright`. */
export class PlaywrightBrowser {
    options;
    loaded;
    loadFailed = false;
    /** @param options - the live rendering options (browser path, profile mode, UA, timeout). */
    constructor(options) {
        this.options = options;
    }
    /**
     * Cheap usability check: whether Playwright can be imported at all.
     * Cached, because a failed import is not worth retrying on every operation.
     * @returns whether the module resolved.
     */
    async available() {
        if (this.loaded !== undefined)
            return true;
        if (this.loadFailed)
            return false;
        this.loaded = await this.load();
        return this.loaded !== undefined;
    }
    async load() {
        // The specifier is held in a variable so the compiler does not require the
        // module's types: Playwright is an optional peer, present only where used.
        const specifier = 'playwright';
        try {
            const module = await import(__rewriteRelativeImportExtension(specifier));
            if (module.chromium === undefined) {
                this.loadFailed = true;
                return undefined;
            }
            return module;
        }
        catch {
            this.loadFailed = true;
            return undefined;
        }
    }
    /**
     * Render one URL with Playwright.
     * @param url - the page to load.
     * @param signal - caller cancellation.
     * @returns final URL, HTTP status, and rendered HTML.
     * @throws {LocalBrowserWebError} `BROWSER_UNAVAILABLE` / `WEB_FETCH_TIMEOUT`.
     */
    async render(url, signal, waitFor) {
        const module = this.loaded ?? await this.load();
        if (module === undefined) {
            throw new LocalBrowserWebError('local-browser-web: Playwright 后端不可用（未安装 playwright；npm i playwright 或改用 cdp 后端）', 'BROWSER_UNAVAILABLE');
        }
        const options = this.options();
        const proxy = options.proxy === undefined
            ? undefined
            : { server: options.proxy.server, ...options.proxy.bypass.length === 0 ? {} : { bypass: options.proxy.bypass } };
        const launch = {
            headless: true,
            ...options.browserPath === undefined ? {} : { executablePath: options.browserPath },
            ...proxy === undefined ? {} : { proxy },
        };
        let context;
        let browser;
        let emitContext = false;
        try {
            if (options.profileMode === 'shared') {
                context = await module.chromium.launchPersistentContext(profileDirOf(options.profileMode), {
                    ...launch,
                    ...options.userAgent.length > 0 ? { userAgent: options.userAgent } : {},
                });
            }
            else {
                browser = await module.chromium.launch(launch);
                context = await browser.newContext({
                    ...options.userAgent.length > 0 ? { userAgent: options.userAgent } : {},
                    ...proxy === undefined ? {} : { proxy },
                });
                emitContext = true;
            }
            const page = await context.newPage();
            const abort = () => {
                void page.close();
                return Promise.reject(new LocalBrowserWebError(`local-browser-web: Playwright 渲染超时（${String(options.timeoutMs)}ms，${url}）`, 'WEB_FETCH_TIMEOUT'));
            };
            if (signal?.aborted === true)
                return await abort();
            const timer = setTimeout(() => { void abort(); }, options.timeoutMs);
            try {
                const response = await page.goto(url, { timeout: options.timeoutMs, waitUntil: 'domcontentloaded' });
                // `domcontentloaded` fires before a client-rendered SERP injects its list;
                // the parser's own selector is the only reliable readiness signal.
                if (waitFor !== undefined && waitFor.length > 0) {
                    await Promise.any(waitFor.map(selector => page.waitForSelector(selector, { timeout: PLAYWRIGHT_SELECTOR_MS, state: 'attached' })))
                        .catch(() => undefined);
                }
                const html = await page.content();
                return {
                    url: page.url(),
                    statusCode: response === null ? 0 : response.status(),
                    html,
                };
            }
            finally {
                clearTimeout(timer);
                await page.close().catch(() => undefined);
            }
        }
        catch (error) {
            if (error instanceof LocalBrowserWebError)
                throw error;
            throw new LocalBrowserWebError(`local-browser-web: Playwright 渲染失败（${url}）`, 'BROWSER_UNAVAILABLE', { cause: error });
        }
        finally {
            if (emitContext)
                await context?.close().catch(() => undefined);
            await browser?.close().catch(() => undefined);
        }
    }
}
//# sourceMappingURL=playwright.js.map