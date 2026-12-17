import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
import { useState } from 'react';
import { Button, SettingsSecretField, SettingsValueField, Switch, writeClipboard } from '@deepseek-ai/dsh-client-ui-primitives';
import { FieldShell, SelectField } from "./controls.js";
/** Engine execution routes. */
const ENGINE_KINDS = ['http-html', 'browser', 'api'];
const cardStyle = {
    border: '1px solid var(--dsw-alias-border-l2, #d8d8d8)',
    borderRadius: 'var(--dsw-radius-md, 8px)',
    padding: '10px 12px',
    marginBottom: 10,
};
const rowHeadStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 6,
};
const sectionHintStyle = {
    color: 'var(--dsw-alias-label-tertiary, #8b8b8b)',
    fontSize: 12,
    lineHeight: 1.5,
    margin: '4px 0 10px',
};
const toolCallStyle = {
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    fontSize: 11,
    color: 'var(--dsw-alias-label-secondary, #666)',
    margin: '6px 0 0',
    wordBreak: 'break-all',
};
/** An empty engine template for the add form. */
function emptyEngine() {
    return {
        id: '',
        label: '',
        kind: 'http-html',
        endpoint: '',
        requiresKey: false,
        resultParser: 'html-bing',
        priority: 100,
        enabledByDefault: false,
        enabled: true,
    };
}
/** Render the engine registry as an editable list plus an add form. */
export function EnginesEditor(props) {
    const { t } = props;
    const [draft, setDraft] = useState(undefined);
    const [tested, setTested] = useState(undefined);
    const field = (engine, key, id, label, hint = '') => {
        const value = engine[key];
        return (_jsx(SettingsValueField, { id: id, label: label, hint: hint, text: typeof value === 'string' ? value : '', overridden: false, invalid: false, overriddenLabel: "", resetLabel: "", invalidLabel: "", disabled: props.disabled, onEdit: (text) => { props.onEdit(engine.id, { [key]: text }); }, onReset: () => undefined }));
    };
    return (_jsxs("div", { children: [_jsxs("div", { style: rowHeadStyle, children: [_jsx("strong", { children: t('enginesTitle') }), props.enginesDirty
                        ? _jsx(Button, { variant: "ghost", onClick: props.onResetEngines, children: t('reset') })
                        : null] }), _jsx("p", { style: sectionHintStyle, children: t('enginesHint') }), props.engines.length === 0 ? _jsx("p", { style: sectionHintStyle, children: t('noEngines') }) : null, props.engines.map((engine, index) => {
                const ref = engine.credentialRef ?? '';
                const credential = ref.length > 0 ? props.credentials[ref] : undefined;
                const toolCall = `local_search_test engine="${engine.id || '?'}"`;
                return (_jsxs("div", { style: cardStyle, children: [_jsxs("div", { style: rowHeadStyle, children: [_jsx("span", { style: { fontFamily: 'inherit', fontSize: 13, fontWeight: 600 }, children: engine.label.length > 0 ? engine.label : engine.id || '(未命名)' }), _jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: 6 }, children: [_jsx(Button, { variant: "ghost", disabled: props.disabled || index === 0, onClick: () => { props.onMove(engine.id, -1); }, children: t('engineMoveUp') }), _jsx(Button, { variant: "ghost", disabled: props.disabled || index === props.engines.length - 1, onClick: () => { props.onMove(engine.id, 1); }, children: t('engineMoveDown') }), _jsx(Button, { variant: "ghost", disabled: props.disabled, onClick: () => { setTested(tested === engine.id ? undefined : engine.id); }, title: t('engineTestHint'), children: t('engineTest') }), _jsx(Button, { variant: "ghost", disabled: props.disabled, onClick: () => { props.onRemove(engine.id); }, children: t('engineRemove') })] })] }), _jsx(FieldShell, { id: `engine-enabled-${engine.id}`, label: t('engineEnabled'), hint: "", disabled: props.disabled, overriddenLabel: "", resetLabel: "", invalidLabel: "", children: _jsx("div", { style: { marginTop: 4 }, children: _jsx(SwitchRow, { checked: engine.enabled, label: t('engineEnabled'), disabled: props.disabled, onChange: (next) => { props.onEdit(engine.id, { enabled: next }); } }) }) }), field(engine, 'id', `engine-id-${engine.id}`, t('engineId'), '唯一 id；改动相当于换一个引擎'), field(engine, 'label', `engine-label-${engine.id}`, t('engineLabel')), _jsx(SelectField, { id: `engine-kind-${engine.id}`, label: t('engineKind'), hint: "http-html \u8F7B\u91CF HTTP\uFF1Bbrowser \u6D4F\u89C8\u5668\u6E32\u67D3\uFF1Bapi \u5E26\u51ED\u636E JSON", text: ENGINE_KINDS.includes(engine.kind) ? engine.kind : '', options: ENGINE_KINDS, disabled: props.disabled, onEdit: (text) => { props.onEdit(engine.id, { kind: text }); } }), field(engine, 'endpoint', `engine-endpoint-${engine.id}`, t('engineEndpoint'), 'browser/api 可用 {query} 占位'), field(engine, 'resultParser', `engine-parser-${engine.id}`, t('engineParser'), `内置：${props.builtInParsers.join(' / ')}`), _jsx(FieldShell, { id: `engine-key-${engine.id}`, label: t('engineRequiresKey'), hint: "", disabled: props.disabled, overriddenLabel: "", resetLabel: "", invalidLabel: "", children: _jsx("div", { style: { marginTop: 4 }, children: _jsx(SwitchRow, { checked: engine.requiresKey, label: t('engineRequiresKey'), disabled: props.disabled, onChange: (next) => { props.onEdit(engine.id, { requiresKey: next }); } }) }) }), engine.requiresKey
                            ? (_jsxs(_Fragment, { children: [field(engine, 'credentialRef', `engine-ref-${engine.id}`, t('engineCredentialRef'), '凭据域中的引用名，如 MY_SEARCH_KEY'), ref.length > 0
                                        ? (_jsx(SettingsSecretField, { id: `engine-secret-${engine.id}`, label: t('engineSecretLabel'), hint: t('engineSecretHint'), text: props.secrets[ref] ?? '', configured: credential?.configured ?? false, stateLabel: credential?.configured ?? false ? t('engineSecretSet') : t('engineSecretUnset'), disabled: props.disabled || credential?.writable === false, onEdit: (text) => { props.onStageSecret(ref, text); } }))
                                        : null] }))
                            : null, tested === engine.id
                            ? (_jsxs("div", { children: [_jsx("p", { style: toolCallStyle, children: toolCall }), _jsx(Button, { variant: "ghost", onClick: () => { void writeClipboard(toolCall); }, children: "\u590D\u5236" })] }))
                            : null] }, `${engine.id}-${String(index)}`));
            }), _jsxs("div", { style: cardStyle, children: [_jsx("strong", { style: { fontSize: 13 }, children: t('engineAddTitle') }), draft === undefined
                        ? (_jsx("div", { style: { marginTop: 8 }, children: _jsx(Button, { variant: "ghost", disabled: props.disabled, onClick: () => { setDraft(emptyEngine()); }, children: t('engineAdd') }) }))
                        : (_jsxs("div", { style: { marginTop: 6 }, children: [field(draft, 'id', 'new-engine-id', t('engineId')), field(draft, 'label', 'new-engine-label', t('engineLabel')), _jsx(SelectField, { id: "new-engine-kind", label: t('engineKind'), hint: "", text: draft.kind, options: ENGINE_KINDS, disabled: props.disabled, onEdit: (text) => { setDraft({ ...draft, kind: text }); } }), field(draft, 'endpoint', 'new-engine-endpoint', t('engineEndpoint')), field(draft, 'resultParser', 'new-engine-parser', t('engineParser'), `内置：${props.builtInParsers.join(' / ')}`), _jsxs("div", { style: { display: 'flex', gap: 8, marginTop: 8 }, children: [_jsx(Button, { variant: "ghost", disabled: props.disabled || draft.id.trim().length === 0 || draft.endpoint.trim().length === 0, onClick: () => {
                                                props.onAdd({
                                                    ...draft,
                                                    priority: (props.engines.length + 1) * 10,
                                                    enabledByDefault: false,
                                                    enabled: true,
                                                });
                                                setDraft(undefined);
                                            }, children: t('engineAdd') }), _jsx(Button, { variant: "ghost", onClick: () => { setDraft(undefined); }, children: t('engineCancel') })] })] }))] })] }));
}
/** A bare `Switch` (engine rows edit a draft, so the staged `ToggleField` does not apply). */
function SwitchRow(props) {
    return _jsx(Switch, { checked: props.checked, label: props.label, disabled: props.disabled, onChange: props.onChange });
}
//# sourceMappingURL=EnginesEditor.js.map