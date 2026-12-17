/**
 * Shared plumbing for the engine runners.
 *
 * A runner's whole job is: turn `(engine, query)` into a raw payload, then hand it
 * to the engine's registered parser. Which runner runs is decided by the engine's
 * `kind`, so a new engine never means a new code path — only new metadata.
 *
 * @module dsh-local-browser-web/engines/runners/context
 */
import type { CdpBrowser } from '../../browser/cdp.ts';
import type { PlaywrightBrowser } from '../../browser/playwright.ts';
import type { ResolvedConfig } from '../../config.ts';
import type { ParserRegistry } from '../parsers.ts';
import type { EngineKind, EngineSpec, RawSearchSource } from '../../types.ts';
/** Everything a runner needs, resolved per operation. */
export interface RunnerContext {
    /** The live config snapshot. */
    config: () => ResolvedConfig;
    /** The CDP browser (used by `browser`-kind engines). */
    cdp: CdpBrowser;
    /** The optional Playwright browser. */
    playwright: PlaywrightBrowser;
    /** The parser registry. */
    parsers: ParserRegistry;
    /** Resolve a credential reference to its literal value (never logged). */
    resolveCredential: (ref: string) => Promise<string | undefined>;
    /**
     * Per-kind runner overrides.
     *
     * Dispatch routes on `kind`; supplying a runner here replaces the built-in one
     * for that kind without registering a new engine. Tests use it to run dispatch
     * against deterministic engines, and a deployment with its own transport (an
     * internal proxy, a fixture recorder) can do the same.
     */
    runners?: Partial<Record<EngineKind, EngineRunner>>;
}
/** How a runner produces raw sources for one engine. */
export type EngineRunner = (engine: EngineSpec, query: string, ctx: RunnerContext, signal?: AbortSignal) => Promise<RawSearchSource[]>;
/**
 * Build the request URL for one search.
 *
 * `{query}` in the endpoint is substituted in place (needed by engines whose query
 * is part of the path); otherwise the query is appended under the engine's
 * `queryParam`. Region/language/safe-search hints use each engine's real parameter
 * names where they are known and generic names elsewhere.
 *
 * @param engine - the engine being queried.
 * @param query - the search terms.
 * @returns the absolute request URL.
 */
export declare function buildSearchUrl(engine: EngineSpec, query: string): URL;
/** The HTTP limits one search uses, derived from the live config. */
export declare function searchLimits(config: ResolvedConfig): {
    timeoutMs: number;
    maxResponseBytes: number;
    maxBodyChars: number;
    maxRedirects: number;
    userAgent: string;
};
//# sourceMappingURL=context.d.ts.map