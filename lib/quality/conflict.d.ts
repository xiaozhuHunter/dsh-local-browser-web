/**
 * Cross-source numeric conflict detection — the "备料" half of source vetting.
 *
 * When several engines answer the same query, the useful thing a searcher can
 * hand a reader is not a verdict but a **contradiction**: one source says the
 * release was 2025-03, another says 2026-01. That is deterministic to compute
 * and it is exactly the material a model needs to judge for itself.
 *
 * The hard part is not finding numbers, it is knowing that two numbers talk about
 * the same thing. Linking entities properly needs a model, so this module uses a
 * cheap proxy: two titles are about the same subject when their token sets
 * overlap enough. Latin words contribute word tokens, CJK contributes character
 * bigrams (which behave like words without a segmenter). Below the threshold,
 * numbers are ignored — a quiet miss is much better than a false alarm.
 *
 * @module dsh-local-browser-web/quality/conflict
 */
import type { RawSearchSource } from '../types.ts';
/** One contradiction worth showing next to a source. */
export interface ConflictNote {
    /** The claim kind that disagreed (`版本`, `日期`, `比例`, `金额`). */
    kind: string;
    /** The host holding the other value. */
    otherHost: string;
    /** This source's value, as it appeared. */
    mine: string;
    /** The other source's value, as it appeared. */
    theirs: string;
}
/**
 * Find the single most informative contradiction per source.
 *
 * Only titles are compared (a snippet's numbers belong to a sentence, not to the
 * subject), and only sources whose titles overlap enough are treated as talking
 * about the same thing.
 *
 * @param sources - the merged sources for one query.
 * @returns per-source notes, keyed by URL; absent URLs have no contradiction.
 */
export declare function detectConflicts(sources: readonly RawSearchSource[]): Map<string, ConflictNote>;
//# sourceMappingURL=conflict.d.ts.map