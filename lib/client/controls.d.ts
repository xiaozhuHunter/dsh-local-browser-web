/**
 * Small labelled-control wrappers the panel needs on top of the primitives.
 *
 * The primitives ship a text/number field, a secret field, a `Switch`, and a
 * `SegmentedControl`, but no labelled frame for the last two and no multi-line
 * control at all (the domain lists need one). These wrappers supply exactly that
 * frame — label, override badge, reset, hint — so every control in the panel reads
 * the same, without reaching for CSS the package does not publish.
 *
 * Styling uses the same `--dsw-*` design tokens the primitives' own stylesheets
 * consume, with fallbacks so a token-less host still renders legibly.
 *
 * @module dsh-local-browser-web/client/controls
 */
import type { ReactNode } from 'react';
/** The label / badge / hint frame every control in the panel sits in. */
export declare function FieldShell(props: {
    id: string;
    label: string;
    hint: string;
    /** Whether saving would leave a user-layer entry for this field. */
    overridden?: boolean;
    /** Whether the draft is not a value the field accepts. */
    invalid?: boolean;
    disabled?: boolean;
    overriddenLabel: string;
    resetLabel: string;
    invalidLabel: string;
    onReset?: () => void;
    children: ReactNode;
}): ReactNode;
/** A labelled `Switch`, staged through `edit`. */
export declare function ToggleField(props: {
    id: string;
    label: string;
    hint: string;
    /** Draft text: exactly `'true'` or `'false'`. */
    text: string;
    disabled: boolean;
    onEdit: (text: string) => void;
    overridden?: boolean;
    onReset?: () => void;
    overriddenLabel?: string;
    resetLabel?: string;
}): ReactNode;
/** A labelled `SegmentedControl` over a fixed option list. */
export declare function SelectField(props: {
    id: string;
    label: string;
    hint: string;
    text: string;
    options: readonly string[];
    disabled: boolean;
    onEdit: (text: string) => void;
    overridden?: boolean;
    onReset?: () => void;
    overriddenLabel?: string;
    resetLabel?: string;
}): ReactNode;
/** A labelled multi-line control, one entry per line (the domain lists). */
export declare function LinesField(props: {
    id: string;
    label: string;
    hint: string;
    text: string;
    disabled: boolean;
    invalid?: boolean;
    onEdit: (text: string) => void;
    overridden?: boolean;
    onReset?: () => void;
    overriddenLabel?: string;
    resetLabel?: string;
}): ReactNode;
//# sourceMappingURL=controls.d.ts.map