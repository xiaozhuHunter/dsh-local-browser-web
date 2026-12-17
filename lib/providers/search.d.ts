/**
 * The `local-browser-search` provider.
 *
 * Its `search()` is the composition of the other modules: registry → dispatch →
 * parser → quality ranking. Nothing here names a concrete engine, so adding one is
 * a config or registration change, never an edit to this file.
 *
 * @module dsh-local-browser-web/providers/search
 */
import type { WebSearchProvider, WebSearchRequest, WebSearchResult } from '@deepseek-ai/dsh-web';
import { type ResolvedConfig } from '../config.ts';
import type { RunnerContext } from '../engines/runners/context.ts';
import type { EngineRegistry } from '../engines/registry.ts';
import type { Diagnostics } from '../log.ts';
import type { ConflictNote } from '../quality/conflict.ts';
import { type ScorerRegistry } from '../search/scorers.ts';
import type { QualityVerdict, RawSearchSource } from '../types.ts';
/** What the provider reads per operation. */
export interface SearchProviderDeps {
    config: () => ResolvedConfig;
    registry: EngineRegistry;
    runner: RunnerContext;
    diagnostics: Diagnostics;
    scorers: ScorerRegistry;
}
/**
 * Build the reader-facing annotation for one source.
 *
 * This is the "备料" half of source vetting: the seam's source shape is closed, so
 * the evidence about *where* the text came from rides `summary`, which
 * `dsh-tool-web` renders in preference to the raw snippet. The model then sees
 * the publisher class, whether the page is first-hand, how old it is, and any
 * contradiction with a sibling source — without a second model, and without
 * spending a token to compute it.
 *
 * @param source - the source being annotated.
 * @param quality - its verdict, whose flags carry the primary/fresh labels.
 * @param conflict - a contradiction found against another source, when any.
 * @returns the annotation text, or `undefined` when there is nothing to say.
 */
export declare function annotationOf(source: RawSearchSource, quality: QualityVerdict, conflict: ConflictNote | undefined): string | undefined;
/** Attach the annotation to the snippet the model will read. */
export declare function withAnnotation(source: RawSearchSource, annotation: string | undefined): string | undefined;
/** Local-browser search over the extensible engine registry. */
export declare class LocalBrowserSearchProvider implements WebSearchProvider {
    private readonly deps;
    readonly id = "local-browser-search";
    /**
     * @param deps - live config, the engine registry, the runner context, and diagnostics.
     */
    constructor(deps: SearchProviderDeps);
    /**
     * Cheap, network-free usability check: this provider is selected and at least one
     * engine is enabled. Reachability of a browser-kind engine is discovered at call
     * time, where a failure can name the engine and the code.
     */
    available(): boolean;
    /**
     * Run the configured scorer, if one is selected.
     *
     * A scorer is an enrichment, never a gate: an unregistered id, an unreachable
     * endpoint, or a malformed answer all leave the quality ordering untouched and
     * the full result set intact. The failure goes to the diagnostics ring, where
     * `local_search_test recent:true` can show it without a log dive.
     *
     * @param config - one resolved config snapshot.
     * @param ranked - sources in quality order.
     * @param query - the query being answered.
     * @param signal - caller cancellation.
     * @param started - when the search began, for the diagnostic record.
     * @returns the final order plus any claims an evidence scorer extracted.
     */
    private applyScorer;
    /**
     * Run one query through the enabled engines.
     * @param request - the query (the seam applies `maxResults` to the result).
     * @param signal - cancellation forwarded to every engine.
     * @returns the merged sources, ranked best-quality first.
     */
    search(request: WebSearchRequest, signal?: AbortSignal): Promise<WebSearchResult>;
}
//# sourceMappingURL=search.d.ts.map