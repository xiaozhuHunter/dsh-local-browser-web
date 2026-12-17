/**
 * The four-stage fetch cleaning pipeline.
 *
 *   1. transport safety   — URL scheme + SSRF guard, bounded redirects, timeout, size caps, challenge detection
 *   2. render & extract   — render (or plain transport), then pull the main content out of the DOM
 *   3. Markdown           — HTML to Markdown, matching `dsh-tool-web`'s own conversion
 *   4. quality filter     — thin content, SEO spam, low-quality AIGC, domain reputation, authority
 *
 * Each stage is switchable from the settings panel. One exception is called out
 * deliberately: the **scheme check and SSRF guard are never disabled**. A toggle
 * that turns "don't probe the local network" off is not a debugging convenience,
 * it is a vulnerability switch, so stage one gates the *caps* (bytes, characters,
 * redirects) and challenge detection instead. See README "已知限制".
 *
 * @module dsh-local-browser-web/fetch/pipeline
 */
import type { ResolvedConfig } from '../config.ts';
import type { QualityVerdict } from '../types.ts';
import type { FetchBackendRegistry } from './backends.ts';
/** What the pipeline produced, in the seam's own vocabulary plus its own annotations. */
export interface FetchPipelineOutcome {
    /** Final URL after redirects. */
    url: string;
    /** Main-document status. */
    statusCode: number;
    /** The decoded body the seam's `WebFetchResult` carries. */
    body: {
        kind: 'html';
        content: string;
    } | {
        kind: 'text';
        content: string;
    };
    /** Whether any cap cut the content. */
    truncated: boolean;
    /** The backend that served the retrieval. */
    backend: string;
    /** Characters of content produced. */
    chars: number;
    /** The quality verdict, or a neutral one when the layer was bypassed. */
    quality: QualityVerdict;
}
/**
 * Character budget the *transport* gets when the extraction stage will run.
 *
 * Extraction scores containers over the whole document, so cutting the markup at
 * the document cap is not a smaller version of the same result — it can delete
 * the container that holds the article, and the scorer then falls back to a
 * fragment (measured: a 562 KB Wikipedia page cut to 100 k yielded 1 905
 * characters instead of 29 922). The user-facing cap is applied to the *output*
 * further down; this one only bounds what one page may cost in memory.
 */
export declare const EXTRACT_BODY_CHARS = 2000000;
/**
 * Run one retrieval through all four stages.
 *
 * @param url - the URL to retrieve.
 * @param config - one plain config snapshot.
 * @param backends - the backend registry.
 * @param signal - caller cancellation.
 * @returns the cleaned body plus its verdict.
 * @throws {LocalBrowserWebError} depending on the failing stage.
 */
export declare function runFetchPipeline(url: string, config: ResolvedConfig, backends: FetchBackendRegistry, signal?: AbortSignal): Promise<FetchPipelineOutcome>;
//# sourceMappingURL=pipeline.d.ts.map