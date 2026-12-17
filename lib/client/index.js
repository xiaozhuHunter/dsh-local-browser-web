import { Panel } from "./Panel.js";
import { BrowserControl } from "./browserControl.js";
import { ENTRY_ID, NS, PanelForm, panelFace } from "./controller.js";
import { en, zh } from "./locales.js";
export { BROWSER_CONTROL_PATH } from "./browserControl.js";
export { BrowserControl } from "./browserControl.js";
export { ENTRY_ID, NS } from "./controller.js";
export { Panel } from "./Panel.js";
/** Required services: the slot registry, the dictionaries, the config forms, and the credentials domain. */
export const inject = ['slots', 'locale', 'configForms', 'remote', 'remote.credentials'];
/**
 * Mount the panel.
 * @param ctx - the browser plugin's context.
 */
export function apply(ctx) {
    const t = ctx.locale.bind(NS);
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'local-browser-web: dictionaries');
    const form = new PanelForm(ctx.configForms.get(ENTRY_ID), ctx);
    ctx.effect(() => () => { form.dispose(); }, 'local-browser-web: form subscription');
    const browser = new BrowserControl();
    // A key can be written from another surface (the Models page addresses the same
    // reference) and the settings section does not change when it is, so the whole
    // panel would keep reporting a state the Host already replaced.
    ctx.effect(() => ctx.remote.$on('credentials/reference-updated', (ref) => { form.refreshCredential(ref); }), 'local-browser-web: credential invalidations');
    ctx.effect(() => ctx.configForms.whileServed([ENTRY_ID], () => ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: ENTRY_ID,
        order: 60,
        label: () => t('title'),
        locale: NS,
        inject: () => panelFace(form, browser),
    }, Panel))), 'local-browser-web: settings section');
}
//# sourceMappingURL=index.js.map