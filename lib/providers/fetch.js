import { LOCAL_FETCH_PROVIDER_ID } from "../config.js";
import { LocalBrowserWebError } from "../errors.js";
import { runFetchPipeline } from "../fetch/pipeline.js";
/** Local-browser fetch with the four-stage cleaning pipeline. */
export class LocalBrowserFetchProvider {
    deps;
    id = LOCAL_FETCH_PROVIDER_ID;
    /**
     * @param deps - live config, the backend registry, and diagnostics.
     */
    constructor(deps) {
        this.deps = deps;
    }
    /**
     * Cheap, network-free usability check: this provider is selected and its backend
     * is registered.
     */
    available() {
        const config = this.deps.config();
        return config.fetchProvider === LOCAL_FETCH_PROVIDER_ID && this.deps.backends.has(config.fetchBackend);
    }
    /**
     * Retrieve one URL through the cleaning pipeline.
     * @param request - the URL.
     * @param signal - cancellation.
     * @returns the seam's fetch result shape (a non-2xx status is a result, not a throw).
     */
    async fetch(request, signal) {
        const config = this.deps.config();
        const started = Date.now();
        try {
            const outcome = await runFetchPipeline(request.url, config, this.deps.backends, signal);
            this.deps.diagnostics.record({
                at: Date.now(),
                kind: 'fetch',
                backend: outcome.backend,
                target: outcome.url,
                elapsedMs: Date.now() - started,
                chars: outcome.chars,
                quality: outcome.quality,
            });
            return {
                url: outcome.url,
                statusCode: outcome.statusCode,
                body: outcome.body,
                truncated: outcome.truncated,
            };
        }
        catch (error) {
            this.deps.diagnostics.record({
                at: Date.now(),
                kind: 'fetch',
                backend: config.clean.render ? config.fetchBackend : 'http',
                target: request.url,
                elapsedMs: Date.now() - started,
                code: error instanceof LocalBrowserWebError ? error.code : 'EXTRACTION_FAILED',
                message: error instanceof Error ? error.message : String(error),
            });
            throw error;
        }
    }
}
//# sourceMappingURL=fetch.js.map