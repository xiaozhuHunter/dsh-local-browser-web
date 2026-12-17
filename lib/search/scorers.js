/** Id-keyed registry; registration is an addition, never an edit. */
export class ScorerRegistry {
    scorers = new Map();
    /**
     * Register a scorer.
     * @param scorer - the strategy.
     * @returns the disposer removing it.
     */
    register(scorer) {
        this.scorers.set(scorer.id, scorer);
        return () => {
            if (this.scorers.get(scorer.id) === scorer)
                this.scorers.delete(scorer.id);
        };
    }
    /** Look one up by id. */
    get(id) {
        return this.scorers.get(id);
    }
    /** Every registered id, sorted for stable display. */
    ids() {
        return [...this.scorers.keys()].sort();
    }
}
/** How much the reranker outranks the built-in quality score when blending. */
export const RERANK_WEIGHT = 0.6;
/**
 * Reorder ranked sources by a blend of the scorer's relevance and the quality
 * score, keeping every source.
 *
 * Both inputs are min-max normalised over this batch, because a cross-encoder
 * emits raw logits whose absolute scale is model-specific; blending raw logits
 * with a 0–100 quality score would let whichever happens to have larger units
 * decide the order. When a batch has no spread the two contribute equally
 * neutral values (0.5), which leaves the quality order intact.
 *
 * @param ranked - sources in quality order.
 * @param scores - one relevance score per source, in the same order.
 * @param weight - weight of the relevance score, 0–1.
 * @returns a new array, ordered by the blend; ties keep quality order.
 */
export function blendScores(ranked, scores, weight = RERANK_WEIGHT) {
    if (ranked.length === 0)
        return [];
    const usable = scores.length === ranked.length && scores.every(score => Number.isFinite(score));
    if (!usable)
        return [...ranked];
    const relevance = normalise(scores);
    const quality = ranked.map(({ quality: verdict }) => verdict.score / 100);
    return ranked
        .map((entry, index) => ({
        entry,
        index,
        combined: weight * (relevance[index] ?? 0.5) + (1 - weight) * (quality[index] ?? 0.5),
    }))
        .sort((left, right) => right.combined - left.combined || left.index - right.index)
        .map(({ entry }) => entry);
}
/** Min-max to 0–1; a flat batch becomes a neutral 0.5 for every member. */
function normalise(values) {
    const min = Math.min(...values);
    const max = Math.max(...values);
    if (max - min < 1e-9)
        return values.map(() => 0.5);
    return values.map(value => (value - min) / (max - min));
}
/** Project sources into the candidate shape a scorer reads. */
export function candidatesOf(ranked) {
    return ranked.map(({ source }) => ({
        url: source.url,
        ...source.title === undefined ? {} : { title: source.title },
        ...source.snippet === undefined ? {} : { snippet: source.snippet },
    }));
}
//# sourceMappingURL=scorers.js.map