import { LocalBrowserWebError } from "../../errors.js";
import { looksLikeChallenge } from "../../http.js";
import { buildSearchUrl } from "./context.js";
/** Render and parse one engine's SERP. */
export const browserRunner = async (engine, query, ctx, signal) => {
    const config = ctx.config();
    const url = buildSearchUrl(engine, query);
    // The strategy knows what a ready document looks like; the runner only relays it.
    const waitFor = ctx.parsers.waiters(engine.resultParser);
    const browser = config.fetchBackend === 'playwright' ? ctx.playwright : ctx.cdp;
    const attempt = async () => {
        const page = await browser.render(url.toString(), signal, waitFor);
        if (looksLikeChallenge(page.statusCode, page.html)) {
            throw new LocalBrowserWebError(`local-browser-web: 引擎 "${engine.id}" 返回人机验证/拦截页（HTTP ${String(page.statusCode)}）`, 'WEB_FETCH_CHALLENGE');
        }
        return ctx.parsers.parse(engine.resultParser, {
            engine,
            query,
            body: page.html,
            contentType: 'text/html',
        });
    };
    const sources = await attempt();
    if (sources.length > 0 || waitFor.length === 0)
        return sources;
    // An engine that declared a readiness selector yet parsed nothing most likely
    // raced the injection or lost a script chunk on a slow egress. One retry costs
    // seconds; reporting "0 results" for a page that has ten costs the whole search.
    return await attempt();
};
//# sourceMappingURL=browser.js.map