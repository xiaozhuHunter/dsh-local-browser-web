import type { Translate } from '@deepseek-ai/dsh-client-ui-slots';
import type { PanelLocaleKey } from './locales.ts';
/** What the import/export block needs. */
export interface ImportExportProps {
    t: Translate<PanelLocaleKey>;
    disabled: boolean;
    /** The stored section, deep-copied by the owner. */
    onExport: () => Record<string, unknown>;
    /** Stage an imported document. */
    onImport: (section: Record<string, unknown>) => void;
}
/** Render the export control and the import textarea. */
export declare function ImportExport(props: ImportExportProps): JSX.Element;
//# sourceMappingURL=ImportExport.d.ts.map