/**
 * Config export / import.
 *
 * Export copies the stored section as JSON so a working setup can be backed up or
 * moved between machines. Import stages the document through the SAME field
 * staging a hand edit uses, so an imported value passes the identical Host
 * validation and revision fence — it is a convenience, never a bypass.
 *
 * @module dsh-local-browser-web/client/ImportExport
 */
import { type JSX } from 'react';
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