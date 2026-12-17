/** Log verbosity ordering: a record is emitted when its level is at or above the configured one. */
const LEVELS = { silent: 0, error: 1, warn: 2, info: 3, debug: 4 };
/** How many records the ring retains. */
const RING_SIZE = 50;
/** Emits structured log lines and retains the recent operations. */
export class Diagnostics {
    logger;
    level;
    structured;
    ring = [];
    /**
     * @param logger - the Cordis logger (or undefined when the context has none).
     * @param level - reads the live configured level, so a save takes effect immediately.
     * @param structured - reads whether to emit one JSON line instead of prose.
     */
    constructor(logger, level, structured) {
        this.logger = logger;
        this.level = level;
        this.structured = structured;
    }
    /**
     * Retain and emit one record.
     * @param record - the completed operation.
     */
    record(record) {
        this.ring.push(record);
        if (this.ring.length > RING_SIZE)
            this.ring.shift();
        const configured = LEVELS[this.level()];
        const wanted = record.code === undefined ? LEVELS.info : LEVELS.warn;
        if (configured < wanted || configured === 0)
            return;
        if (this.structured()) {
            this.emitJson(record);
            return;
        }
        const where = record.engine ?? record.backend ?? '-';
        const bits = [`kind=${record.kind}`, `via=${where}`, `ms=${String(Math.round(record.elapsedMs))}`];
        if (record.chars !== undefined)
            bits.push(`chars=${String(record.chars)}`);
        if (record.quality !== undefined)
            bits.push(`score=${String(record.quality.score)}`, `flags=${record.quality.flags.join(',') || '-'}`);
        if (record.evidence !== undefined)
            bits.push(`evidence=${String(record.evidence.length)}`);
        if (record.code !== undefined)
            bits.push(`code=${record.code}`);
        const line = `local-browser-web ${bits.join(' ')} target=${record.target}`;
        if (record.code !== undefined)
            this.logger?.warn(`${line} ${record.message ?? ''}`);
        else
            this.logger?.info(line);
    }
    emitJson(record) {
        const line = JSON.stringify(record);
        if (record.code !== undefined)
            this.logger?.warn(line);
        else
            this.logger?.info(line);
    }
    /**
     * The most recent operations, newest first.
     * @param limit - how many to return (default all retained).
     * @param onlyFailures - keep only records that carry a failure code.
     * @returns a detached copy, safe to serialize into a tool result.
     */
    recent(limit = RING_SIZE, onlyFailures = false) {
        const filtered = onlyFailures ? this.ring.filter(record => record.code !== undefined) : [...this.ring];
        return filtered.slice(-limit).reverse();
    }
}
//# sourceMappingURL=log.js.map