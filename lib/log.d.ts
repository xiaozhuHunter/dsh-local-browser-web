/**
 * Structured logging and the diagnostics ring.
 *
 * Every search and fetch emits one record: which engine or backend served it, how
 * long it took, how many characters came back, which quality rules fired, and —
 * on failure — the machine code. Prose lines go to the Cordis logger; the same
 * records are retained in a bounded ring so `local_search_test` can report recent
 * failures without the caller having to read logs.
 *
 * The ring is bounded on purpose: a diagnostics buffer that grows without limit
 * is a leak, and only the recent past is actionable.
 *
 * @module dsh-local-browser-web/log
 */
import type { Context } from '@deepseek-ai/cordis';
import type { LogLevel } from './types.ts';
import type { QualityVerdict } from './types.ts';
import type { ScoreEvidence } from './search/scorers.ts';
/** One completed (or failed) web operation. */
export interface OperationRecord {
    /** When the operation finished. */
    at: number;
    /** Which capability ran. */
    kind: 'search' | 'fetch';
    /** Search engine id, when the operation was a search. */
    engine?: string;
    /** Fetch backend id, when the operation was a fetch. */
    backend?: string;
    /** Target URL (fetch) or query (search). */
    target: string;
    /** Wall-clock duration in milliseconds. */
    elapsedMs: number;
    /** Characters of content produced. */
    chars?: number;
    /** Quality verdict, when one was computed. */
    quality?: QualityVerdict;
    /** Failure code, when the operation did not succeed. */
    code?: string;
    /** Failure message. */
    message?: string;
    /** Claims extracted by a local evidence scorer (a 7B extractor), not verified. */
    evidence?: readonly ScoreEvidence[];
}
/** Emits structured log lines and retains the recent operations. */
export declare class Diagnostics {
    private readonly logger;
    private readonly level;
    private readonly structured;
    private readonly ring;
    /**
     * @param logger - the Cordis logger (or undefined when the context has none).
     * @param level - reads the live configured level, so a save takes effect immediately.
     * @param structured - reads whether to emit one JSON line instead of prose.
     */
    constructor(logger: Context['logger'] | undefined, level: () => LogLevel, structured: () => boolean);
    /**
     * Retain and emit one record.
     * @param record - the completed operation.
     */
    record(record: OperationRecord): void;
    private emitJson;
    /**
     * The most recent operations, newest first.
     * @param limit - how many to return (default all retained).
     * @param onlyFailures - keep only records that carry a failure code.
     * @returns a detached copy, safe to serialize into a tool result.
     */
    recent(limit?: number, onlyFailures?: boolean): OperationRecord[];
}
//# sourceMappingURL=log.d.ts.map