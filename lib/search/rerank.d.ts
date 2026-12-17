/**
 * The built-in reranker: a cross-encoder behind an HTTP endpoint.
 *
 * A dedicated reranker (bge-reranker-v2-m3 is the usual choice) is the cheap half
 * of "judge the results": it is ~0.6B parameters, scores query/candidate pairs in
 * milliseconds on Apple silicon, and is far better at relevance than asking a 7B
 * chat model to reason about it. It does **not** judge truth — that stays with
 * the cloud model, which sees the evidence annotations this plugin attaches.
 *
 * Two response shapes are accepted because the popular servers disagree:
 *
 * - Text Embeddings Inference (`/rerank`): `[{ index, score }]`
 * - Cohere / Jina / Infinity: `{ results: [{ index, relevance_score }] }`
 *
 * A missing `top_n` is treated as "score everything", which is what this stage
 * needs: dropping candidates is the caller's job, and it never does.
 *
 * @module dsh-local-browser-web/search/rerank
 */
import type { ScoreRequest, ScoreResult, SearchScorer } from './scorers.ts';
/** Configuration one reranker instance needs. */
export interface RerankOptions {
    /** Absolute URL of the rerank endpoint, e.g. `http://127.0.0.1:8080/rerank`. */
    endpoint: string;
    /** Model id the server knows, e.g. `BAAI/bge-reranker-v2-m3`. */
    model: string;
    /** Request budget. */
    timeoutMs: number;
    /** Injectable transport for tests. */
    fetchImpl?: typeof fetch;
}
/** HTTP cross-encoder scorer. */
export declare class HttpRerankScorer implements SearchScorer {
    private readonly options;
    readonly id = "rerank-http";
    readonly label = "HTTP reranker (bge-reranker)";
    readonly kind: "rerank";
    /**
     * @param options - endpoint, model, and budget; a getter keeps them live so a
     *   settings save applies to the next search without reloading the plugin.
     */
    constructor(options: RerankOptions | (() => RerankOptions));
    /** The options this call should use. */
    private current;
    /**
     * Score every candidate against the query.
     * @param request - query plus candidates.
     * @param signal - cancellation from the caller.
     * @returns one score per candidate, aligned by index.
     * @throws when the endpoint is unreachable or answers a shape we cannot read.
     */
    score(request: ScoreRequest, signal?: AbortSignal): Promise<ScoreResult>;
}
//# sourceMappingURL=rerank.d.ts.map