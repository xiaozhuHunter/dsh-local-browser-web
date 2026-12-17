import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
import { useEffect, useState } from 'react';
import { SettingsForm, SettingsValueField, SegmentedTabs } from '@deepseek-ai/dsh-client-ui-primitives';
import { FIELD_GROUPS } from "./controller.js";
import { FieldShell, LinesField, SelectField, ToggleField } from "./controls.js";
import { EnginesEditor } from "./EnginesEditor.js";
import { ImportExport } from "./ImportExport.js";
import { formLabels } from "./locales.js";
/** Result-parser ids that ship with the plugin (spelled here; the browser half cannot read host code). */
const BUILT_IN_PARSERS = ['html-bing', 'html-ddg', 'html-baidu', 'html-google', 'html-so360', 'json-generic'];
const hintStyle = {
    color: 'var(--dsw-alias-label-tertiary, #8b8b8b)',
    fontSize: 12,
    lineHeight: 1.5,
    margin: '4px 0 12px',
};
const noticeStyle = {
    color: 'var(--dsw-alias-label-error, #c0392b)',
    fontSize: 12,
    lineHeight: 1.5,
    margin: '0 0 10px',
};
/** Render one field by its declared kind. */
function Field(props) {
    const { field, state } = props;
    const shared = {
        id: field.id,
        label: props.t(field.labelKey),
        hint: props.t(field.hintKey),
        disabled: props.disabled,
        onReset: props.onReset,
        overriddenLabel: props.t('overridden'),
        resetLabel: props.t('reset'),
    };
    switch (field.kind) {
        case 'boolean':
            return _jsx(ToggleField, { ...shared, text: state.text, overridden: state.overridden, onEdit: props.onEdit });
        case 'select':
            return _jsx(SelectField, { ...shared, text: state.text, options: field.options ?? [], overridden: state.overridden, onEdit: props.onEdit });
        case 'lines':
            return _jsx(LinesField, { ...shared, text: state.text, invalid: state.invalid, overridden: state.overridden, onEdit: props.onEdit });
        default:
            return (_jsx(SettingsValueField, { ...shared, text: state.text, overridden: state.overridden, invalid: state.invalid, invalidLabel: props.t('invalidNumber'), numeric: field.kind === 'number', onEdit: props.onEdit }));
    }
}
/** Render one named group of fields. */
function Group(props) {
    return (_jsxs("div", { children: [_jsx("h3", { style: { fontSize: 13, margin: '0 0 4px' }, children: props.t(props.titleKey) }), props.fields.map((field) => {
                const key = field.path.join('.');
                const state = props.state.fields[key] ?? { text: '', overridden: false, invalid: false };
                return (_jsx(Field, { field: field, state: state, t: props.t, disabled: props.disabled, onEdit: (text) => { props.props.editPath(field.path, text); }, onReset: () => { props.props.resetPath(field.path); } }, key));
            })] }));
}
/**
 * The Chrome connection card: live state plus the two actions.
 *
 * Status is fetched once on mount (the panel should not lie about a port it has
 * not checked) and after every click. Nothing here touches the config form.
 */
function BrowserCard(props) {
    const [busy, setBusy] = useState('idle');
    const [status, setStatus] = useState(undefined);
    const run = async (mode) => {
        setBusy(mode);
        try {
            setStatus(mode === 'check' ? await props.onStatus() : await props.onLaunch());
        }
        finally {
            setBusy('idle');
        }
    };
    useEffect(() => {
        void run('check');
        // Mount-only: the endpoint can change on save, and the next click re-reads it.
    }, []);
    const stateText = status === undefined
        ? props.t('browserUnknown')
        : status.running ? props.t('browserRunning') : props.t('browserStopped');
    const stateColor = status === undefined
        ? 'var(--dsw-alias-label-tertiary, #8b8b8b)'
        : status.running ? 'var(--dsw-alias-label-success, #2e7d32)' : 'var(--dsw-alias-label-error, #c0392b)';
    return (_jsxs("div", { style: { marginBottom: 18 }, children: [_jsx("h3", { style: { fontSize: 13, margin: '0 0 4px' }, children: props.t('browserTitle') }), _jsx("p", { style: hintStyle, children: props.t('browserHint') }), _jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 10, margin: '0 0 8px' }, children: [_jsxs("span", { style: { color: stateColor, fontSize: 12, fontWeight: 600 }, children: ["\u25CF ", stateText] }), status?.running === true && status.browser !== undefined
                        ? _jsx("span", { style: { fontSize: 12, color: 'var(--dsw-alias-label-tertiary, #8b8b8b)' }, children: status.browser })
                        : null, status !== undefined && status.endpoint.length > 0
                        ? _jsx("span", { style: { fontSize: 12, color: 'var(--dsw-alias-label-tertiary, #8b8b8b)' }, children: status.endpoint })
                        : null] }), _jsxs("div", { style: { display: 'flex', gap: 8 }, children: [_jsx("button", { type: "button", disabled: props.disabled || busy !== 'idle', onClick: () => { void run('check'); }, children: busy === 'check' ? props.t('browserChecking') : props.t('browserCheck') }), _jsx("button", { type: "button", disabled: props.disabled || busy !== 'idle', onClick: () => { void run('launch'); }, children: busy === 'launch' ? props.t('browserLaunching') : props.t('browserLaunch') })] }), status !== undefined && !status.running && status.message !== undefined
                ? _jsx("p", { style: noticeStyle, children: status.message })
                : null, status !== undefined && !status.running && status.searched.length > 0
                ? (_jsxs("details", { style: { marginTop: 6 }, children: [_jsx("summary", { style: { fontSize: 12, cursor: 'pointer' }, children: props.t('browserSearched') }), _jsx("ul", { style: { fontSize: 12, margin: '6px 0 0', paddingLeft: 18 }, children: status.searched.map(path => _jsx("li", { children: _jsx("code", { children: path }) }, path)) })] }))
                : null, status?.running === true
                ? _jsx("p", { style: hintStyle, children: props.t('browserRunningNote') })
                : null] }));
}
/**
 * Render the plugin's settings page.
 * @param props - the page's locale seat, the form face, and the owner's `close`.
 * @returns the section body.
 */
export function Panel(props) {
    const { t } = props;
    const state = props.useLocalBrowserWeb(snapshot => snapshot);
    const [tab, setTab] = useState('search');
    const disabled = !state.writable;
    const group = (titleKey) => {
        const found = FIELD_GROUPS.find(candidate => candidate.titleKey === titleKey);
        if (found === undefined)
            return null;
        return (_jsx(Group, { titleKey: found.titleKey, fields: found.fields, state: state, t: t, disabled: disabled, props: props }));
    };
    return (_jsxs("section", { children: [_jsx("h2", { style: { fontSize: 15, margin: '0 0 4px' }, children: t('title') }), _jsx("p", { style: hintStyle, children: t('description') }), state.conflict ? _jsx("p", { style: noticeStyle, children: t('conflictWarning') }) : null, _jsxs(SettingsForm, { labels: formLabels(t), state: state, onSave: props.save, onDiscard: props.discard, children: [_jsx(SegmentedTabs, { label: t('title'), value: tab, onChange: setTab, items: [
                            { value: 'search', id: 'tab-search', label: t('tabSearch'), panelId: 'local-browser-web-panel' },
                            { value: 'fetch', id: 'tab-fetch', label: t('tabFetch'), panelId: 'local-browser-web-panel' },
                            { value: 'proxy', id: 'tab-proxy', label: t('tabProxy'), panelId: 'local-browser-web-panel' },
                            { value: 'clean', id: 'tab-clean', label: t('tabClean'), panelId: 'local-browser-web-panel' },
                            { value: 'quality', id: 'tab-quality', label: t('tabQuality'), panelId: 'local-browser-web-panel' },
                            { value: 'general', id: 'tab-general', label: t('tabGeneral'), panelId: 'local-browser-web-panel' },
                        ] }), _jsxs("div", { id: "local-browser-web-panel", style: { paddingTop: 12 }, children: [tab === 'search'
                                ? (_jsxs(_Fragment, { children: [group('groupSearch'), _jsx(EnginesEditor, { t: t, disabled: disabled, engines: state.engines, enginesDirty: state.enginesDirty, credentials: state.credentials, secrets: state.secrets, builtInParsers: BUILT_IN_PARSERS, onEdit: props.editEngine, onMove: props.moveEngine, onRemove: props.removeEngine, onAdd: props.addEngine, onStageSecret: props.stageSecret, onResetEngines: props.resetEngines }), _jsx(FieldShell, { id: "local-browser-web-test-note", label: t('testTitle'), hint: t('testHowTo'), disabled: disabled, overriddenLabel: "", resetLabel: "", invalidLabel: "", children: _jsx("span", {}) })] }))
                                : null, tab === 'fetch'
                                ? (_jsxs(_Fragment, { children: [_jsx(BrowserCard, { t: t, disabled: disabled, onStatus: props.browserStatus, onLaunch: props.launchBrowser }), group('groupFetch')] }))
                                : null, tab === 'proxy'
                                ? (_jsxs(_Fragment, { children: [group('groupProxy'), _jsx("p", { style: hintStyle, children: t('proxyNote') })] }))
                                : null, tab === 'clean' ? group('groupClean') : null, tab === 'quality' ? group('groupQuality') : null, tab === 'general'
                                ? (_jsxs(_Fragment, { children: [group('groupGeneral'), _jsx(ImportExport, { t: t, disabled: disabled, onExport: props.exportConfig, onImport: props.importConfig })] }))
                                : null] })] })] }));
}
//# sourceMappingURL=Panel.js.map