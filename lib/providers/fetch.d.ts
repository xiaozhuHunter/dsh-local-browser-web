/**
 * The `local-browser-fetch` provider.
 *
 * It owns no cleaning logic itself — that is the pipeline's — so this file is the
 * seam adapter: read a config snapshot, run the four stages, project the outcome
 * into `WebFetchResult`, and record what happened.
 *
 * @module dsh-local-browser-web/providers/fetch
 */
import type { WebFetchProvider, WebFetchRequest, WebFetchResult } from '@deepseek-ai/dsh-web';
import { type ResolvedConfig } from '../config.ts';
import type { FetchBackendRegistry } from '../fetch/backends.ts';
import type { Diagnostics } from '../log.ts';
/** What the provider reads per operation. */
export interface FetchProviderDeps {
    config: () => ResolvedConfig;
    backends: FetchBackendRegistry;
    diagnostics: Diagnostics;
}
/** Local-browser fetch with the four-stage cleaning pipeline. */
export declare class LocalBrowserFetchProvider implements WebFetchProvider {
    private readonly deps;
    readonly id = "local-browser-fetch";
    /**
     * @param deps - live config, the backend registry, and diagnostics.
     */
    constructor(deps: FetchProviderDeps);
    /**
     * Cheap, network-free usability check: this provider is selected and its backend
     * is registered.
     */
    available(): boolean;
    /**
     * Retrieve one URL through the cleaning pipeline.
     * @param request - the URL.
     * @param signal - cancellation.
     * @returns the seam's fetch result shape (a non-2xx status is a result, not a throw).
     */
    fetch(request: WebFetchRequest, signal?: AbortSignal): Promise<WebFetchResult>;
}
//# sourceMappingURL=fetch.d.ts.map