/**
 * The settings panel's staged form model.
 *
 * Why this exists rather than reusing `SettingsFormModel`: the official model
 * stages **single-segment** field paths only (`plan()` emits `path: [field]`), and
 * this plugin's form is mostly nested (`clean.transport.enabled`,
 * `quality.seoSpam.maxKeywordDensity`) plus one array (`engines`). So the same
 * staged-write contract is reimplemented here with path arrays — the browser half
 * cannot import the host's modules, and the primitives' model cannot express the
 * shape.
 *
 * Everything still goes through one `ConfigForm.mutate(ops, revision)` call, so the
 * Host keeps its single revision fence, its volatility check, and its recovery
 * read. Nothing here writes as the user types.
 *
 * @module dsh-local-browser-web/client/controller
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis';
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client';
import { type SnapshotStore } from '@deepseek-ai/dsh-client-store';
import type { SettingsFieldState, SettingsFormShell } from '@deepseek-ai/dsh-client-ui-primitives';
import type { PanelLocaleKey } from './locales.ts';
/**
 * The Host profile entry id this panel edits.
 *
 * Spelled here rather than imported from the host half: a client package must not
 * depend on a Host package (the client bundle purity gate forbids it), and the id
 * is deliberately the plugin row's id in `cordis.patch.yml`.
 */
export declare const ENTRY_ID = "local-browser-web";
/** The panel's locale namespace. */
export declare const NS = "settings.localBrowserWeb";
/** Which control a field projects to. */
export type FieldKind = 'text' | 'number' | 'boolean' | 'select' | 'lines';
/** One editable field, addressed by its path inside the config section. */
export interface FieldDef {
    /** Path inside the config section. */
    readonly path: readonly string[];
    /** The control to render. */
    readonly kind: FieldKind;
    /** Allowed values for `select`, in display order. */
    readonly options?: readonly string[];
    /** Stable DOM id base. */
    readonly id: string;
    /** Locale key of the label. */
    readonly labelKey: PanelLocaleKey;
    /** Locale key of the one-line hint. */
    readonly hintKey: PanelLocaleKey;
}
/**
 * Every field the panel edits, grouped by the tab that renders it.
 *
 * This table *is* the coverage guarantee: a field absent here is a field the user
 * cannot reach, so it is kept in step with `src/config.ts` deliberately rather
 * than derived (the browser half cannot read the Host schema).
 */
export declare const FIELD_GROUPS: readonly {
    readonly titleKey: PanelLocaleKey;
    readonly fields: readonly FieldDef[];
}[];
/** One engine entry as the browser half sees it. */
export interface EngineView {
    id: string;
    label: string;
    kind: string;
    endpoint: string;
    requiresKey: boolean;
    credentialRef?: string;
    resultParser: string;
    priority: number;
    enabledByDefault: boolean;
    enabled: boolean;
    extraParams?: Record<string, unknown>;
}
/** What the Host reports about one credential reference (never the value). */
export interface CredentialState {
    configured: boolean;
    writable: boolean;
}
/** One browser-control verdict, mirrored from the host route's response. */
export interface BrowserStatusView {
    /** Whether the endpoint answered. */
    ok: boolean;
    /** Whether Chrome is reachable on the configured port. */
    running: boolean;
    /** The endpoint that was probed. */
    endpoint: string;
    /** Browser string reported by CDP. */
    browser?: string;
    /** Executable the launch resolved. */
    chromePath?: string;
    /** Profile directory the launch used (or would use). */
    profileDir: string;
    /** Whether this call spawned Chrome. */
    launched: boolean;
    /** Machine-readable failure code. */
    code?: string;
    /** Human-readable failure detail. */
    message?: string;
    /** Candidate executables that were checked. */
    searched: string[];
}
/** The whole panel's render state. */
export interface PanelState extends SettingsFormShell {
    /** Field states keyed by `path.join('.')`. */
    fields: Record<string, SettingsFieldState>;
    /** The engine list as it stands (draft applied). */
    engines: EngineView[];
    /** Whether the engine list differs from the stored section. */
    enginesDirty: boolean;
    /** Credential availability per reference. */
    credentials: Record<string, CredentialState>;
    /** Staged credential drafts per reference (blank until typed; never seeded from a response). */
    secrets: Record<string, string>;
    /** Whether the last refusal was (or may have been) a revision conflict. */
    conflict: boolean;
}
/** Render a stored value as draft text. */
export declare function formatValue(kind: FieldKind, value: unknown): string;
/** The write a draft text asks for, or undefined when the draft is not accepted. */
export declare function parseValue(kind: FieldKind, text: string): {
    value: unknown;
} | 'clear' | undefined;
/** Move one engine by `delta`, rewriting priorities so order and priority agree. */
export declare function moveEngineIn(list: readonly EngineView[], id: string, delta: number): EngineView[];
/** Stages edits over one Host entry and writes them on save. */
export declare class PanelForm {
    private readonly scope;
    private readonly ctx;
    private readonly store;
    private readonly specs;
    private readonly staged;
    private readonly stagedSecrets;
    private readonly credentials;
    private enginesDraft;
    private baselineRevision;
    private saving;
    private failed;
    private conflict;
    private readonly unsubscribe;
    /**
     * @param scope - the shared config form for this plugin's Host entry.
     * @param ctx - the panel plugin's context, whose `remote.credentials` answers for engine keys.
     */
    constructor(scope: ConfigForm<Record<string, unknown>>, ctx: ClientContext);
    /** The snapshot store the panel's slot injects as a hook. */
    get snapshot(): SnapshotStore<PanelState>;
    /** Release the config subscription. */
    dispose(): void;
    /** Stage draft text for one field. */
    editPath(path: readonly string[], text: string): void;
    /** Stage a clear so the field re-inherits the composition layer. */
    resetPath(path: readonly string[]): void;
    /** Stage one credential literal, written through the credentials domain on save. */
    stageSecret(ref: string, text: string): void;
    /** Replace the engine list draft (add / remove / reorder / edit). */
    setEngines(next: EngineView[]): void;
    /** Apply a partial edit to one engine, staging the whole list. */
    editEngine(id: string, patch: Partial<EngineView>): void;
    /** Drop a staged engine edit, returning the list to the stored section. */
    resetEngines(): void;
    /** Append one engine to the staged list. */
    addEngine(engine: EngineView): void;
    /** Remove one engine from the staged list. */
    removeEngine(id: string): void;
    /** Move one engine up or down inside the staged list. */
    moveEngine(id: string, delta: number): void;
    /**
     * A deep copy of the stored config section, for the export control.
     * @returns the section as stored, or an empty object before the first read.
     */
    exportSection(): Record<string, unknown>;
    /**
     * Stage an imported document as ordinary field edits.
     *
     * Import deliberately reuses the same staging path as typing, so an imported
     * value goes through the identical Host validation and revision fence as a
     * hand-edited one — an import is a convenience, not a bypass.
     *
     * @param section - a document shaped like the plugin's config section.
     */
    stageImport(section: Record<string, unknown>): void;
    /** Write every staged edit in one revision-fenced mutation. */
    save(): Promise<void>;
    /** Drop every staged edit. */
    discard(): void;
    /** Re-ask the credentials domain after the Host reports a change to one reference. */
    refreshCredential(ref: string): void;
    private section;
    private userLayer;
    /** The engine list the panel shows: the draft when one is staged, else the section. */
    engines(): EngineView[];
    private knownRefs;
    private readCredentials;
    private writeCredential;
    /** Build the whole render state from the scope snapshot and the drafts. */
    private project;
    private publish;
}
/** The write actions the panel's slot entry injects as props. */
export interface PanelActions {
    /** Stage draft text for one field path. */
    editPath(path: readonly string[], text: string): void;
    /** Stage a clear so the field re-inherits the composition layer. */
    resetPath(path: readonly string[]): void;
    /** Write every staged edit. */
    save(): void;
    /** Drop every staged edit. */
    discard(): void;
    /** Apply a partial edit to one engine of the staged list. */
    editEngine(id: string, patch: Partial<EngineView>): void;
    /** Move one engine up (-1) or down (+1). */
    moveEngine(id: string, delta: number): void;
    /** Remove one engine. */
    removeEngine(id: string): void;
    /** Append one engine. */
    addEngine(engine: EngineView): void;
    /** Drop the staged engine-list edit. */
    resetEngines(): void;
    /** Stage one engine credential literal. */
    stageSecret(ref: string, text: string): void;
    /** The stored config section, for the export control. */
    exportConfig(): Record<string, unknown>;
    /** Stage an imported document as ordinary field edits. */
    importConfig(section: Record<string, unknown>): void;
    /** Probe the CDP endpoint without starting anything. */
    browserStatus(): Promise<BrowserStatusView>;
    /** Probe, and start Chrome when the endpoint is absent. */
    launchBrowser(): Promise<BrowserStatusView>;
}
/**
 * The business face a slot entry injects.
 *
 * `hooks` is the reserved compartment: the renderer binds `localBrowserWeb` as a
 * `useLocalBrowserWeb(selector)` prop. Every other member arrives verbatim.
 */
export interface PanelFace extends PanelActions {
    hooks: {
        /** Bound by the renderer as `useLocalBrowserWeb`. */
        localBrowserWeb: SnapshotStore<PanelState>;
    };
}
/**
 * The carrier the panel uses for the host's browser-control route.
 *
 * Declared structurally so this module does not import the HTTP carrier: the
 * panel only needs the two actions, and a test can pass a plain stub.
 */
export interface BrowserControlFace {
    /** Probe the endpoint. */
    status(): Promise<BrowserStatusView>;
    /** Probe, and start Chrome when absent. */
    launch(): Promise<BrowserStatusView>;
}
/**
 * Bind one form instance onto the face a slot registration injects.
 * @param form - the panel's staged form model.
 * @param browser - the browser-control carrier.
 * @returns the face: snapshot hook plus every write action.
 */
export declare function panelFace(form: PanelForm, browser: BrowserControlFace): PanelFace;
//# sourceMappingURL=controller.d.ts.map