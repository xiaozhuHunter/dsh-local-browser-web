import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
import { useState } from 'react';
import { Button, writeClipboard } from '@deepseek-ai/dsh-client-ui-primitives';
const textareaStyle = {
    width: '100%',
    boxSizing: 'border-box',
    minHeight: 120,
    padding: '6px 8px',
    borderRadius: 'var(--dsw-radius-sm, 4px)',
    border: '1px solid var(--dsw-alias-border-l2, #d0d0d0)',
    background: 'var(--dsw-alias-bg-layer-3, transparent)',
    color: 'var(--dsw-alias-label-primary, inherit)',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    fontSize: 11,
    resize: 'vertical',
};
const hintStyle = {
    color: 'var(--dsw-alias-label-tertiary, #8b8b8b)',
    fontSize: 12,
    lineHeight: 1.5,
    margin: '4px 0 8px',
};
const errorStyle = {
    color: 'var(--dsw-alias-label-error, #c0392b)',
    fontSize: 12,
    margin: '6px 0 0',
};
/** Render the export control and the import textarea. */
export function ImportExport(props) {
    const { t } = props;
    const [text, setText] = useState('');
    const [failed, setFailed] = useState(false);
    return (_jsxs("div", { children: [_jsx("strong", { style: { fontSize: 13 }, children: t('importExportTitle') }), _jsx("p", { style: hintStyle, children: t('importExportHint') }), _jsx("div", { style: { display: 'flex', gap: 8, marginBottom: 8 }, children: _jsx(Button, { variant: "ghost", disabled: props.disabled, onClick: () => { void writeClipboard(JSON.stringify(props.onExport(), null, 2)); }, children: t('exportConfig') }) }), _jsx("label", { htmlFor: "local-browser-web-import", style: { fontSize: 12 }, children: t('importConfig') }), _jsx("textarea", { id: "local-browser-web-import", style: { ...textareaStyle, marginTop: 6 }, value: text, spellCheck: false, placeholder: t('importPlaceholder'), disabled: props.disabled, onChange: (event) => { setText(event.target.value); setFailed(false); } }), failed ? _jsx("p", { style: errorStyle, children: t('importInvalid') }) : null, _jsx("div", { style: { marginTop: 8 }, children: _jsx(Button, { variant: "ghost", disabled: props.disabled || text.trim().length === 0, onClick: () => {
                        try {
                            const parsed = JSON.parse(text);
                            if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
                                setFailed(true);
                                return;
                            }
                            props.onImport(parsed);
                            setText('');
                        }
                        catch {
                            setFailed(true);
                        }
                    }, children: t('importApply') }) })] }));
}
//# sourceMappingURL=ImportExport.js.map