/**
 * The engine-list editor.
 *
 * This is the piece a generic schema form cannot render: the engine registry is an
 * array of objects, and the primitives' form model stages single-segment paths only.
 * So the whole list is edited as one draft and written back as a single
 * `{ op: 'set', path: ['engines'], value: [...] }` operation, which is exactly what
 * the task's §6.3 allows for deep arrays.
 *
 * Rows can be enabled/disabled, renamed, re-ordered, repointed, re-parsed, keyed,
 * and removed; a new row is added through the inline form below the list.
 *
 * @module dsh-local-browser-web/client/EnginesEditor
 */
import { type JSX } from 'react';
import type { Translate } from '@deepseek-ai/dsh-client-ui-slots';
import type { CredentialState, EngineView } from './controller.ts';
import type { PanelLocaleKey } from './locales.ts';
/** What the list editor needs. */
export interface EnginesEditorProps {
    t: Translate<PanelLocaleKey>;
    disabled: boolean;
    engines: readonly EngineView[];
    enginesDirty: boolean;
    credentials: Record<string, CredentialState>;
    secrets: Record<string, string>;
    builtInParsers: readonly string[];
    onEdit: (id: string, patch: Partial<EngineView>) => void;
    onMove: (id: string, delta: number) => void;
    onRemove: (id: string) => void;
    onAdd: (engine: EngineView) => void;
    onStageSecret: (ref: string, text: string) => void;
    onResetEngines: () => void;
}
/** Render the engine registry as an editable list plus an add form. */
export declare function EnginesEditor(props: EnginesEditorProps): JSX.Element;
//# sourceMappingURL=EnginesEditor.d.ts.map