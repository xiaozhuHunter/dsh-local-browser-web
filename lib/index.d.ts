/**
 * Local-browser `web_search` + `web_fetch` for the DeepSeek Harness `ctx.web` seam.
 *
 * The plugin registers two providers on the seam and composes the pieces around
 * them: an extensible engine registry, a pluggable result-parser map, a
 * `bail`/`parallel` dispatcher, a four-stage fetch cleaning pipeline, a
 * quality-filter layer, and a graphical settings section (the `./client` half).
 *
 * Two design points are worth stating up front, because they are what make the
 * plugin extensible rather than merely configurable:
 *
 * 1. **Engines are data, not code paths.** Bing and DuckDuckGo are just the two
 *    entries a fresh install ships with. `ctx.localBrowserWeb.registerEngine()`
 *    adds more at runtime, and `registerResultParser()` lets a third party teach
 *    the plugin a new SERP or JSON shape without forking it.
 * 2. **Selection is honest about the seam.** `ctx.web` picks ONE provider per
 *    capability, and its selector lives on the `web` row's config — which is not a
 *    volatile schema and therefore not editable from any settings form. So the
 *    panel's provider switch is implemented as a real registration switch here,
 *    and the plugin logs the exact patch line to keep in sync.
 *
 * @module dsh-local-browser-web
 */
import type { Context } from '@deepseek-ai/cordis';
import { Config, LOCAL_FETCH_PROVIDER_ID, LOCAL_SEARCH_PROVIDER_ID } from './config.ts';
import { LocalBrowserWebService } from './service.ts';
export { Config, LOCAL_FETCH_PROVIDER_ID, LOCAL_SEARCH_PROVIDER_ID };
export type { Config as LocalBrowserWebConfig } from './config.ts';
export type { EngineSpec, FetchBackend, ResultParser } from './types.ts';
export type { OperationRecord } from './log.ts';
export { LocalBrowserWebService } from './service.ts';
export { LocalBrowserSearchProvider } from './providers/search.ts';
export { LocalBrowserFetchProvider } from './providers/fetch.ts';
export { EngineRegistry } from './engines/registry.ts';
export { FetchBackendRegistry } from './fetch/backends.ts';
export { ScorerRegistry, blendScores } from './search/scorers.ts';
export { HttpRerankScorer } from './search/rerank.ts';
export type { SearchScorer, ScoreCandidate, ScoreEvidence, ScoreRequest, ScoreResult, } from './search/scorers.ts';
declare module '@deepseek-ai/cordis' {
    interface Context {
        /** Third-party registration surface for engines, parsers, and fetch backends. */
        localBrowserWeb: LocalBrowserWebService;
    }
}
/** Cordis plugin name used by loader diagnostics. */
export declare const name = "local-browser-web";
/**
 * Services this plugin needs: the web seam it registers providers into, the tool
 * registry for `local_search_test`, and the system-prompt registry for its
 * guidance section.
 */
export declare const inject: string[];
/** The profile entry id, used by the settings panel as its config namespace. */
export declare const ENTRY_ID = "local-browser-web";
/**
 * Register the providers, tool, and public service.
 *
 * @param ctx - the plugin's context (its fiber owns every registration made here).
 * @param config - the live config: every editable field is a `Volatile` reference,
 *   read once per operation so a settings save applies to the next call.
 */
export declare function apply(ctx: Context, config: Config): void;
//# sourceMappingURL=index.d.ts.map