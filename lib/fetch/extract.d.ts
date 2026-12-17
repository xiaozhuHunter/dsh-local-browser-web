/** What the extraction produced. */
export interface ExtractedArticle {
    /** Document title, when present. */
    title: string | undefined;
    /** Plain text of the extracted content. */
    text: string;
    /** Cleaned HTML of the extracted content (the Markdown stage's input). */
    html: string;
}
/** Extraction switches, from the pipeline's stage config. */
export interface ExtractOptions {
    /** Run the DOM scorer. */
    readability: boolean;
    /** Run the paragraph heuristic when the scorer finds too little. */
    fallback: boolean;
}
/**
 * Extract the main content of a rendered page.
 *
 * @param html - the rendered document.
 * @param _url - the document URL (kept for parity with the seam's request and future base-URL use).
 * @param options - which extraction strategies may run.
 * @returns title, plain text, and a cleaned HTML fragment.
 */
export declare function extractArticle(html: string, _url: string, options: ExtractOptions): ExtractedArticle;
//# sourceMappingURL=extract.d.ts.map