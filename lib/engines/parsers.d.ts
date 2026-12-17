import type { ParserInput, RawSearchSource, ResultParser } from '../types.ts';
/** Parse Bing's HTML SERP. */
export declare const htmlBingParser: ResultParser;
/** Parse DuckDuckGo: the HTML endpoint's `.result` blocks and the rendered page's test-id markup. */
export declare const htmlDdgParser: ResultParser;
/** Parse Baidu's SERP — the desktop `#content_left` blocks and the mobile `c-result` cards. */
export declare const htmlBaiduParser: ResultParser;
/** Parse a rendered Google SERP (`#rso` blocks, `h3` inside the title anchor). */
export declare const htmlGoogleParser: ResultParser;
/** Parse 360 Search's SERP (`ul.result > li.res-list`, real URL in `data-mdurl`). */
export declare const htmlSo360Parser: ResultParser;
/**
 * Map a JSON search API's payload onto sources using the engine's declared field
 * paths. Every path has a widely-used default, so a typical API needs no tuning.
 */
export declare const jsonGenericParser: ResultParser;
/**
 * The plugin's parser registry.
 *
 * Registration returns a disposer so a third-party plugin's parser disappears
 * with the fiber that added it, mirroring how `ctx.web` unregisters providers.
 */
export declare class ParserRegistry {
    private readonly parsers;
    constructor();
    /**
     * Add or replace a parser.
     * @param id - the strategy id engines reference from `resultParser`.
     * @param parser - the strategy.
     * @returns the disposer removing it again.
     */
    register(id: string, parser: ResultParser): () => void;
    /** Whether a strategy id is registered. */
    has(id: string): boolean;
    /**
     * Selectors a strategy needs before its document is worth reading.
     *
     * Runners relay this to the rendering backend; an unknown id yields `[]` so a
     * later `parse` call is what reports the missing strategy.
     * @param id - the strategy id.
     * @returns the declared selectors, empty when there are none.
     */
    waiters(id: string): readonly string[];
    /** Every registered strategy id, sorted for stable diagnostics. */
    ids(): string[];
    /**
     * Run one strategy.
     * @param id - the strategy id.
     * @param input - the raw payload and its engine.
     * @returns normalized sources.
     * @throws {LocalBrowserWebError} `ENGINE_CONFIG_INVALID` when the id is unknown.
     */
    parse(id: string, input: ParserInput): RawSearchSource[];
}
//# sourceMappingURL=parsers.d.ts.map