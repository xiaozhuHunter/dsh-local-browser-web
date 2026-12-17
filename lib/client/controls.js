import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SegmentedControl, Switch } from '@deepseek-ai/dsh-client-ui-primitives';
/** Token-based styles shared by the wrappers. */
const labelStyle = { color: 'var(--dsw-alias-label-primary, inherit)', fontSize: 13, fontWeight: 500 };
const hintStyle = { color: 'var(--dsw-alias-label-tertiary, #8b8b8b)', fontSize: 12, lineHeight: 1.5, margin: '4px 0 0' };
const errorStyle = { color: 'var(--dsw-alias-label-error, #c0392b)', fontSize: 12, lineHeight: 1.5, margin: '4px 0 0' };
const badgeStyle = { color: 'var(--dsw-alias-label-secondary, #666)', fontSize: 11 };
const resetStyle = {
    background: 'none',
    border: 'none',
    color: 'var(--dsw-alias-state-business-primary, #3b82f6)',
    cursor: 'pointer',
    fontSize: 11,
    padding: 0,
};
const textareaStyle = {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: 88,
    padding: '6px 8px',
    borderRadius: 'var(--dsw-radius-sm, 4px)',
    border: '1px solid var(--dsw-alias-border-l2, #d0d0d0)',
    background: 'var(--dsw-alias-bg-layer-3, transparent)',
    color: 'var(--dsw-alias-label-primary, inherit)',
    fontFamily: 'inherit',
    fontSize: 12,
    resize: 'vertical',
};
/** The label / badge / hint frame every control in the panel sits in. */
export function FieldShell(props) {
    const overridden = props.overridden === true;
    return (_jsxs("div", { style: { display: 'flex', flexDirection: 'column', gap: 0, padding: '10px 0' }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, children: [_jsx("label", { htmlFor: props.id, style: labelStyle, children: props.label }), overridden
                        ? (_jsxs("span", { style: { display: 'inline-flex', alignItems: 'center', gap: 6 }, children: [_jsx("span", { style: badgeStyle, children: props.overriddenLabel }), props.onReset === undefined
                                    ? null
                                    : _jsx("button", { type: "button", style: resetStyle, disabled: props.disabled === true, onClick: props.onReset, children: props.resetLabel })] }))
                        : null] }), props.children, props.invalid === true
                ? _jsx("p", { style: errorStyle, children: props.invalidLabel })
                : props.hint.length > 0 ? _jsx("p", { style: hintStyle, children: props.hint }) : null] }));
}
/** A labelled `Switch`, staged through `edit`. */
export function ToggleField(props) {
    return (_jsx(FieldShell, { id: props.id, label: props.label, hint: props.hint, disabled: props.disabled, overridden: props.overridden, onReset: props.onReset, overriddenLabel: props.overriddenLabel ?? '', resetLabel: props.resetLabel ?? '', invalidLabel: "", children: _jsx("div", { style: { marginTop: 6 }, children: _jsx(Switch, { checked: props.text === 'true', label: props.label, disabled: props.disabled, onChange: (next) => { props.onEdit(next ? 'true' : 'false'); } }) }) }));
}
/** A labelled `SegmentedControl` over a fixed option list. */
export function SelectField(props) {
    const items = props.options.map(option => ({ value: option, label: option }));
    const [first, ...rest] = items;
    return (_jsx(FieldShell, { id: props.id, label: props.label, hint: props.hint, disabled: props.disabled, overridden: props.overridden, onReset: props.onReset, overriddenLabel: props.overriddenLabel ?? '', resetLabel: props.resetLabel ?? '', invalidLabel: "", children: _jsx("div", { style: { marginTop: 6 }, children: first === undefined
                ? null
                : (_jsx(SegmentedControl, { id: props.id, label: props.label, value: props.text, options: [first, ...rest], disabled: props.disabled, onChange: (value) => { props.onEdit(value); } })) }) }));
}
/** A labelled multi-line control, one entry per line (the domain lists). */
export function LinesField(props) {
    return (_jsx(FieldShell, { id: props.id, label: props.label, hint: props.hint, disabled: props.disabled, overridden: props.overridden, onReset: props.onReset, overriddenLabel: props.overriddenLabel ?? '', resetLabel: props.resetLabel ?? '', invalidLabel: "", children: _jsx("textarea", { id: props.id, style: { ...textareaStyle, ...props.invalid === true ? { borderColor: 'var(--dsw-alias-state-error-primary, #c0392b)' } : {} }, value: props.text, disabled: props.disabled, spellCheck: false, onChange: (event) => { props.onEdit(event.target.value); } }) }));
}
//# sourceMappingURL=controls.js.map