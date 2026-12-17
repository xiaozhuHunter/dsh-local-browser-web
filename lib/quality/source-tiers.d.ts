/**
 * Source tiers: the deterministic backbone of "is this source worth believing".
 *
 * The previous authority signal counted English words (`author`, `date`,
 * `citation`) inside the text. Measured on a real SERP that approach was noise:
 * `candidate` contains `date`, a keyword-stuffed page scored full marks, and no
 * Chinese page could ever reach the floor because every hint was English. So
 * authority is now a property of **where the text came from**, not of which words
 * happen to appear in it:
 *
 *   tier base score  +  primary/secondary adjustment  -  deception penalties
 *
 * Every rule here is a readable domain suffix, ordered most specific first, so a
 * surprising verdict can always be traced to one line. There is no scoring model,
 * no word list, and no network call.
 *
 * @module dsh-local-browser-web/quality/source-tiers
 */
/** What kind of publisher a host is. */
export type SourceTier = 
/** Government bodies, international organisations, standards bodies. */
'official'
/** Universities and academic publishers. */
 | 'academic'
/** Open-source projects and vendor documentation. */
 | 'project'
/** Wire services and established newsrooms. */
 | 'press'
/** Encyclopedias and technical Q&A that cite their sources. */
 | 'reference'
/** User-generated platforms: forums, blogs, video, social. */
 | 'community'
/** Aggregators, content farms, and throwaway bulk domains. */
 | 'aggregator'
/** No rule matched. Neutral by design, never rewarded. */
 | 'unknown';
/**
 * Base scores per tier. The spread is deliberately wide: the point of the layer
 * is to separate a ministry's original notice from a reposted summary, and a
 * narrow spread cannot do that.
 */
export declare const TIER_BASE: Readonly<Record<SourceTier, number>>;
/** Short labels used in the annotation the model reads. */
export declare const TIER_LABELS: Readonly<Record<SourceTier, string>>;
/** The hostname of a URL, or empty when it does not parse. */
export declare function hostOf(url: string): string;
/**
 * The registrable domain of a host: the part a publisher actually owns.
 * @param host - a lowercase hostname.
 * @returns the registrable domain (`stats.gov.cn`, `github.com`), or the input when too short.
 */
export declare function registeredDomainOf(host: string): string;
/**
 * Classify a URL's publisher.
 * @param url - the result URL.
 * @returns the tier and its base score.
 */
export declare function tierOf(url: string): {
    tier: SourceTier;
    base: number;
};
/** Whether a URL hides its destination behind a short-link redirect. */
export declare function isShortLink(url: string): boolean;
/**
 * Whether a host borrows a brand it does not own — `paypal.com.evil.cn` has the
 * brand in a label but the registrable domain belongs to someone else.
 * @param url - the result URL.
 * @returns true when the host looks like a brand impersonation.
 */
export declare function looksLikeSpoof(url: string): boolean;
/**
 * Whether the text presents itself as relaying another publisher's work.
 * @param text - the snippet or article body.
 */
export declare function looksSecondary(text: string): boolean;
/**
 * Parse a provider-supplied date into a UTC day count.
 *
 * SERPs hand back wildly different formats (`Aug 12, 2025`, `2025-08-12`,
 * `2025年8月12日`, `2 days ago`), so this accepts the common shapes and returns
 * `undefined` for anything else rather than guessing.
 *
 * @param value - the raw `publishedAt` string.
 * @param now - the reference instant, for relative phrasings.
 * @returns whole days since publication, or `undefined` when unparseable.
 */
export declare function daysSince(value: string | undefined, now?: number): number | undefined;
//# sourceMappingURL=source-tiers.d.ts.map