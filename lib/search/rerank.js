/** HTTP cross-encoder scorer. */
export class HttpRerankScorer {
    options;
    id = 'rerank-http';
    label = 'HTTP reranker (bge-reranker)';
    kind = 'rerank';
    /**
     * @param options - endpoint, model, and budget; a getter keeps them live so a
     *   settings save applies to the next search without reloading the plugin.
     */
    constructor(options) {
        this.options = options;
    }
    /** The options this call should use. */
    current() {
        return typeof this.options === 'function' ? this.options() : this.options;
    }
    /**
     * Score every candidate against the query.
     * @param request - query plus candidates.
     * @param signal - cancellation from the caller.
     * @returns one score per candidate, aligned by index.
     * @throws when the endpoint is unreachable or answers a shape we cannot read.
     */
    async score(request, signal) {
        const options = this.current();
        const documents = request.candidates.map(textOf);
        const controller = new AbortController();
        const timer = setTimeout(() => { controller.abort(); }, options.timeoutMs);
        const combined = signal === undefined ? controller.signal : AbortSignal.any([signal, controller.signal]);
        const started = Date.now();
        try {
            const response = await (options.fetchImpl ?? fetch)(options.endpoint, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({
                    model: options.model,
                    query: request.query,
                    documents,
                    top_n: documents.length,
                }),
                signal: combined,
            });
            if (!response.ok)
                throw new Error(`HTTP ${String(response.status)}`);
            const body = await response.json();
            const scores = align(scoresOf(body), documents.length);
            return {
                scores,
                detail: `${options.model} · ${String(documents.length)} 条 · ${String(Date.now() - started)}ms`,
            };
        }
        finally {
            clearTimeout(timer);
        }
    }
}
/** The text a cross-encoder reads for one candidate. */
function textOf(candidate) {
    const title = candidate.title?.trim() ?? '';
    const snippet = candidate.snippet?.trim() ?? '';
    if (title.length === 0)
        return snippet;
    return snippet.length === 0 ? title : `${title}\n${snippet}`;
}
/** Read either supported response shape. */
function scoresOf(body) {
    const rows = Array.isArray(body)
        ? body
        : body !== null && typeof body === 'object'
            ? body.results
            : undefined;
    if (!Array.isArray(rows))
        throw new Error('reranker 响应既不是数组，也没有 results 字段');
    const scores = [];
    for (const row of rows) {
        if (row === null || typeof row !== 'object')
            continue;
        const record = row;
        const index = typeof record['index'] === 'number' ? record['index'] : undefined;
        const score = typeof record['score'] === 'number'
            ? record['score']
            : typeof record['relevance_score'] === 'number' ? record['relevance_score'] : undefined;
        if (index === undefined || score === undefined || !Number.isFinite(score))
            continue;
        scores.push({ index, score });
    }
    if (scores.length === 0)
        throw new Error('reranker 响应里没有可用的分数');
    return scores;
}
/**
 * Project the server's sparse answer onto the candidate count.
 *
 * A server that honours `top_n` may omit rows entirely; omitted candidates get a
 * score below every returned one, so they sort last but are still delivered.
 */
function align(scores, count) {
    const floor = Math.min(...scores.map(row => row.score)) - 1;
    const aligned = Array.from({ length: count }, () => floor);
    for (const row of scores) {
        if (row.index >= 0 && row.index < count)
            aligned[row.index] = row.score;
    }
    return aligned;
}
//# sourceMappingURL=rerank.js.map