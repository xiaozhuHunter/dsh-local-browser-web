/**
 * The plugin's settings page, browser half.
 *
 * Mounted at the `settings.section` slot so it gets its own entry in the DSH
 * Settings navigation (rather than living as a tab under the Plugins section).
 * Inside, six tabs keep the ~45 editable fields legible: search (with the engine
 * registry editor), fetch, proxy, cleaning, quality, and general.
 *
 * Every control stages a draft; the form's save is the single write.
 *
 * @module dsh-local-browser-web/client/Panel
 */
import { type JSX } from 'react';
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import { type PanelFace } from './controller.ts';
/**
 * Props the renderer binds for this page: the owner's share (the shell's `close`),
 * the locale seat, and the injected form face.
 */
export type PanelProps = PropsRuntime<'settings.section'> & PropsLocale<'settings.localBrowserWeb'> & InjectFace<PanelFace>;
/**
 * Render the plugin's settings page.
 * @param props - the page's locale seat, the form face, and the owner's `close`.
 * @returns the section body.
 */
export declare function Panel(props: PanelProps): JSX.Element;
//# sourceMappingURL=Panel.d.ts.map