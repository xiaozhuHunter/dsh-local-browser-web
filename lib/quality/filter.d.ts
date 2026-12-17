/**
 * The quality-filter layer: what separates this plugin from "just fetch the page".
 *
 * The score is built from evidence about the **publisher**, not from words that
 * happen to appear in the text:
 *
 *   tier base  +  primary/secondary  +  freshness  -  deception  -  content spam
 *
 * Why the redesign: the previous version counted English authority words
 * (`author`, `byline`, `citation`). Measured against a real SERP it produced two
 * distinct scores for ten results, awarded full marks to a keyword-stuffed
 * sentence (`source source source …`), and flagged every Chinese article as
 * low-authority because the hint list was English-only. See
 * `quality/source-tiers.ts` for the replacement.
 *
 * Three behaviours matter more than the rules themselves:
 *
 * - **Nothing is dropped silently.** The seam's `WebSearchSource` /
 *   `WebFetchResult` shapes are closed (`dsh-web` owns them), so a verdict cannot
 *   ride the result object. Verdicts go to the diagnostics ring (readable by
 *   `local_search_test`) and to the structured log line; ranking is the only
 *   thing the score changes. The reader-facing material is separate and lives in
 *   the `summary` annotation (see `providers/search.ts`).
 * - **Every rule is individually switchable**, and the whole layer has a master
 *   bypass, because debugging an extraction is impossible when the filter
 *   decides what you may see.
 * - **The context decides the thresholds.** A 120-character search snippet is a
 *   complete value, not thin content; a 120-character article is not.
 *
 * @module dsh-local-browser-web/quality/filter
 */
import type { ResolvedConfig } from '../config.ts';
import type { QualityVerdict, RawSearchSource } from '../types.ts';
/** The quality rule set, as resolved from config. */
export type QualityRules = ResolvedConfig['quality'];
/** Which surface is being judged — it selects the thin-content floor. */
export type QualityContext = 'search' | 'fetch';
/** One text to judge. */
export interface QualityInput {
    text: string;
    url: string;
    title?: string | undefined;
    /** Provider-supplied publication date, when the engine gave one. */
    publishedAt?: string | undefined;
    /** `search` for a snippet, `fetch` for an extracted article. Defaults to `fetch`. */
    context?: QualityContext;
}
/**
 * Judge one document.
 *
 * @param input - the text, its URL, title, publication date, and which surface asked.
 * @param rules - the resolved quality rules.
 * @returns score (0–100) and the flags that fired, in rule order.
 */
export declare function evaluateQuality(input: QualityInput, rules: QualityRules): QualityVerdict;
/** A source plus its verdict and rank order. */
export interface RankedSource {
    source: RawSearchSource;
    quality: QualityVerdict;
}
/**
 * Judge and order search sources.
 *
 * Sources are ordered by descending score (stable for ties, so engine ordering
 * still decides equal scores), and every source is kept: the score orders what
 * the reader sees, it never deletes a row they would never learn about.
 *
 * @param sources - the merged sources from dispatch.
 * @param rules - the resolved quality rules.
 * @param textOf - reads the text a source is judged on (its snippet, by default).
 * @returns the sources with their verdicts, best first.
 */
export declare function rankSources(sources: readonly RawSearchSource[], rules: QualityRules, textOf?: (source: RawSearchSource) => string): RankedSource[];
//# sourceMappingURL=filter.d.ts.map