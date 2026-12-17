import type { Context as ClientContext } from '@deepseek-ai/cordis';
import { type PanelLocaleKey } from './locales.ts';
export type { BrowserStatusView, CredentialState, EngineView, FieldDef, PanelState } from './controller.ts';
export { BROWSER_CONTROL_PATH } from './browserControl.ts';
export { BrowserControl } from './browserControl.ts';
export { ENTRY_ID, NS } from './controller.ts';
export { Panel } from './Panel.tsx';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        /** This panel's copy. */
        'settings.localBrowserWeb': PanelLocaleKey;
    }
}
/** Required services: the slot registry, the dictionaries, the config forms, and the credentials domain. */
export declare const inject: string[];
/**
 * Mount the panel.
 * @param ctx - the browser plugin's context.
 */
export declare function apply(ctx: ClientContext): void;
//# sourceMappingURL=index.d.ts.map