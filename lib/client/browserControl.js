/** The route the host half serves (spelled here; the halves never share code). */
export const BROWSER_CONTROL_PATH = '/local-browser-web/browser';
/** Posts one control action and normalises every failure into a status view. */
export class BrowserControl {
    fetcher;
    /**
     * @param fetcher - same-origin carrier; defaults to the browser's `fetch`.
     */
    constructor(fetcher = (input, init) => fetch(input, init)) {
        this.fetcher = fetcher;
    }
    /** Probe the endpoint without spawning anything. */
    async status() {
        return await this.post('status');
    }
    /** Probe, and start Chrome when the endpoint is absent. */
    async launch() {
        return await this.post('launch');
    }
    async post(action) {
        try {
            const response = await this.fetcher(BROWSER_CONTROL_PATH, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ action }),
                credentials: 'same-origin',
            });
            if (!response.ok) {
                return unavailable(`HTTP ${String(response.status)}`);
            }
            const body = await response.json();
            if (typeof body.endpoint !== 'string' || typeof body.running !== 'boolean') {
                return unavailable('响应格式不正确');
            }
            return {
                ok: body.ok === true,
                running: body.running,
                endpoint: body.endpoint,
                profileDir: typeof body.profileDir === 'string' ? body.profileDir : '',
                launched: body.launched === true,
                searched: Array.isArray(body.searched) ? body.searched.filter((item) => typeof item === 'string') : [],
                ...typeof body.browser === 'string' ? { browser: body.browser } : {},
                ...typeof body.chromePath === 'string' ? { chromePath: body.chromePath } : {},
                ...typeof body.code === 'string' ? { code: body.code } : {},
                ...typeof body.message === 'string' ? { message: body.message } : {},
            };
        }
        catch (error) {
            return unavailable(error instanceof Error ? error.message : String(error));
        }
    }
}
/** A status for "the route itself is not answering" (old profile, no web server). */
function unavailable(message) {
    return {
        ok: false,
        running: false,
        endpoint: '',
        profileDir: '',
        launched: false,
        searched: [],
        code: 'UNAVAILABLE',
        message,
    };
}
//# sourceMappingURL=browserControl.js.map