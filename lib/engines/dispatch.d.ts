import type { DispatchMode, EngineSpec, EngineKind, RawSearchSource } from '../types.ts';
import { type EngineRunner, type RunnerContext } from './runners/context.ts';
/** One engine's failure, kept for diagnostics. */
export interface EngineFailure {
    engine: string;
    code: string;
    message: string;
}
/** What one dispatch produced. */
export interface DispatchOutcome {
    /** Merged, deduplicated sources (not yet quality-ranked or result-capped). */
    sources: RawSearchSource[];
    /** Engines that contributed at least one source. */
    served: string[];
    /** Engines that failed, with the code the caller can act on. */
    failures: EngineFailure[];
}
/**
 * The runner for one engine kind, preferring a context-supplied override.
 * @param kind - the engine's execution route.
 * @param ctx - the runner context (its `runners` may replace a built-in).
 * @returns the runner to use.
 */
export declare function runnerFor(kind: EngineKind, ctx?: RunnerContext): EngineRunner;
/**
 * Query one engine and parse its results. Used by the settings panel's
 * "test connection" path and by `local_search_test`.
 *
 * @param engine - the engine to test.
 * @param query - the probe query.
 * @param ctx - runner dependencies.
 * @param signal - cancellation.
 * @returns sources on success.
 * @throws {LocalBrowserWebError} `ENGINE_TEST_FAILED`, carrying the failing engine.
 */
export declare function queryEngine(engine: EngineSpec, query: string, ctx: RunnerContext, signal?: AbortSignal): Promise<RawSearchSource[]>;
/** Merge engine result lists round-robin by rank, deduplicating by URL. */
export declare function mergeRoundRobin(perEngine: readonly (readonly RawSearchSource[])[]): RawSearchSource[];
/**
 * Run a search across the enabled engines.
 *
 * @param engines - the enabled engines, already in dispatch order.
 * @param query - the search terms.
 * @param mode - `bail` or `parallel`.
 * @param parallelMax - how many engines `parallel` uses.
 * @param ctx - runner dependencies.
 * @param signal - cancellation.
 * @returns merged sources plus per-engine outcomes.
 * @throws {LocalBrowserWebError} `NO_ENABLED_ENGINE` when nothing can run, or the first
 *   engine failure when every engine in the chain failed.
 */
export declare function dispatchSearch(engines: readonly EngineSpec[], query: string, mode: DispatchMode, parallelMax: number, ctx: RunnerContext, signal?: AbortSignal): Promise<DispatchOutcome>;
//# sourceMappingURL=dispatch.d.ts.map