import type { EngineSpec } from '../types.ts';
/** Stable fallback order: lower `priority` first, then alphabetical by id. */
export declare function sortEngines(engines: readonly EngineSpec[]): EngineSpec[];
/**
 * Move one engine by `delta` positions inside a priority-ordered list, rewriting
 * `priority` so the array order and the priorities cannot disagree.
 *
 * @param engines - the current list.
 * @param id - the engine to move.
 * @param delta - negative moves up, positive down.
 * @returns a new list, or the input list when the move is impossible.
 */
export declare function moveEngine(engines: readonly EngineSpec[], id: string, delta: number): EngineSpec[];
/** Append an engine, or replace the entry with the same id. */
export declare function upsertEngine(engines: readonly EngineSpec[], spec: EngineSpec): EngineSpec[];
/** Remove an engine by id. */
export declare function removeEngine(engines: readonly EngineSpec[], id: string): EngineSpec[];
/** Flip one engine's `enabled` flag. */
export declare function setEngineEnabled(engines: readonly EngineSpec[], id: string, enabled: boolean): EngineSpec[];
/**
 * Read-only view over the config's engine list plus runtime registrations.
 *
 * Runtime additions are kept apart from the config list: they are contributed by
 * code (a third-party plugin's fiber), so they disappear with that fiber rather
 * than being written into the user's configuration. A config entry with the same
 * id wins, because the user's explicit entry is the one they can see and edit.
 */
export declare class EngineRegistry {
    private readonly read;
    private readonly parserIds;
    private readonly runtime;
    /**
     * @param read - reads the current config engine list (called per operation, so
     * a settings save is picked up immediately).
     * @param parserIds - ids the parser registry currently knows, used for validation.
     */
    constructor(read: () => EngineSpec[], parserIds: () => string[]);
    /**
     * Add a runtime engine.
     * @param spec - the engine to add.
     * @returns the disposer removing it again.
     * @throws {LocalBrowserWebError} `ENGINE_CONFIG_INVALID` when the entry is unusable.
     */
    register(spec: EngineSpec): () => void;
    /** Every configured engine plus runtime additions, in dispatch order. */
    list(): EngineSpec[];
    /** Only the engines dispatch may use, in dispatch order. */
    enabled(): EngineSpec[];
    /** One engine by id, configured or runtime. */
    get(id: string): EngineSpec | undefined;
    /** Ids of every runtime-registered engine, for diagnostics. */
    runtimeIds(): string[];
}
//# sourceMappingURL=registry.d.ts.map