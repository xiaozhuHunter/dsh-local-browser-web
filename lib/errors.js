/**
 * Typed failures for the local-browser web plugin.
 *
 * Every failure extends `WebError`, the seam's own error class, so the code is
 * surfaced in structured error metadata exactly as a first-party provider's is:
 * the `ctx.web` seam, `dsh-tool-web` and the session log all route on `code`.
 *
 * Codes are an OPEN set — consumers must tolerate provider-specific codes — so
 * the shared web codes are reused verbatim and the plugin-specific ones are
 * added alongside them.
 *
 * @module dsh-local-browser-web/errors
 */
import { WebError } from '@deepseek-ai/dsh-web';
/** One typed local-browser web failure. */
export class LocalBrowserWebError extends WebError {
    /**
     * @param message - human-readable description (never used for routing).
     * @param code - the machine-routable failure class.
     * @param options - optional `cause` chain.
     */
    constructor(message, code, options) {
        super(message, code, options);
    }
}
//# sourceMappingURL=errors.js.map