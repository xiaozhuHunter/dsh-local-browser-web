/**
 * Resolve click-tracker result URLs back to their destinations.
 *
 * Some engines stop publishing the destination in the DOM. Google's SERP now
 * ships `/goto?url=<opaque token>` anchors whose token only the server can
 * decrypt, so the single reliable way back is to ask the tracker and read the
 * `Location` of the 302 it answers with. That costs one header-only request per
 * result — no page is downloaded, because the hop is not followed.
 *
 * Which URLs need this is declared per engine (`unwrapRedirect`), so no engine
 * pays for it unless it says so.
 *
 * @module dsh-local-browser-web/engines/unwrap
 */
import type { HttpLimits } from '../http.ts';
import type { ProxySpec } from '../proxy.ts';
import type { RawSearchSource } from '../types.ts';
/**
 * Rewrite tracker URLs in place, preserving order and every other field.
 *
 * @param sources - parsed results, possibly carrying tracker URLs.
 * @param options - the engine's tracker pattern plus the HTTP budget and egress.
 * @returns the same list with resolvable trackers replaced by their destination.
 */
export declare function unwrapRedirects(sources: readonly RawSearchSource[], options: {
    /** Regex source, supplied by the engine that knows its own tracker shape. */
    pattern: string;
    limits: HttpLimits;
    proxy?: ProxySpec;
    signal?: AbortSignal;
}): Promise<RawSearchSource[]>;
//# sourceMappingURL=unwrap.d.ts.map