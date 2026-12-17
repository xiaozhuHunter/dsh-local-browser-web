/**
 * The `api` runner: call a credentialed JSON search API and map its fields.
 *
 * The credential is resolved from the engine's `credentialRef` through the
 * credentials domain and never enters the config, a log line, or a tool result.
 * Field mapping is the `json-generic` parser's job, driven by the engine's
 * `extraParams` paths.
 *
 * @module dsh-local-browser-web/engines/runners/api
 */
import { LocalBrowserWebError } from "../../errors.js";
import { httpGet } from "../../http.js";
import { httpProxyOf } from "../../proxy.js";
import { buildSearchUrl, searchLimits } from "./context.js";
/** Query one JSON search API. */
export const apiRunner = async (engine, query, ctx, signal) => {
    const config = ctx.config();
    const url = buildSearchUrl(engine, query);
    const headers = { accept: 'application/json' };
    if (engine.requiresKey) {
        const ref = engine.credentialRef;
        const secret = ref === undefined ? undefined : await ctx.resolveCredential(ref);
        if (secret === undefined || secret.length === 0) {
            throw new LocalBrowserWebError(`local-browser-web: 引擎 "${engine.id}" 需要凭据 "${ref ?? '(未配置 credentialRef)'}"，但凭据域中没有该值`, 'ENGINE_TEST_FAILED');
        }
        // Both bearer and header-style APIs are common; `x-api-key` is the widest default.
        headers['authorization'] = `Bearer ${secret}`;
        headers['x-api-key'] = secret;
    }
    const result = await httpGet({
        url: url.toString(),
        headers,
        limits: searchLimits(config),
        proxy: httpProxyOf(config.proxy),
        ...signal === undefined ? {} : { signal },
    });
    return ctx.parsers.parse(engine.resultParser, {
        engine,
        query,
        body: result.body,
        contentType: result.contentType,
    });
};
//# sourceMappingURL=api.js.map