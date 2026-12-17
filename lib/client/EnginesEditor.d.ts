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