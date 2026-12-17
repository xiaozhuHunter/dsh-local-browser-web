/** Outcome of one CDP probe. */
export interface CdpProbeResult {
    /** Whether `/json/version` answered with a JSON document. */
    reachable: boolean;
    /** Reported browser string, e.g. `Chrome/156.0.8078.48`. */
    browser?: string;
    /** Reported DevTools protocol version, e.g. `1.3`. */
    protocol?: string;
    /** Why the probe failed, when it did. */
    error?: string;
    /** Wall time the probe took. */
    elapsedMs: number;
}
/** What the settings panel renders after a check or a launch. */
export interface BrowserStatus {
    /** Whether the endpoint is reachable now. */
    ok: boolean;
    /** Same as `ok`, spelled for the panel's status pill. */
    running: boolean;
    /** The endpoint that was probed. */
    endpoint: string;
    /** Browser string reported by CDP, when reachable. */
    browser?: string;
    /** Executable the launch resolved, when one was found. */
    chromePath?: string;
    /** Profile directory the launch would use (or the running one used). */
    profileDir: string;
    /** Whether this call spawned a process. */
    launched: boolean;
    /** Machine-readable failure, when `ok` is false. */
    code?: 'CDP_UNREACHABLE' | 'CHROME_NOT_FOUND' | 'LAUNCH_FAILED' | 'ENDPOINT_INVALID';
    /** Human-readable failure detail, already prefixed for display. */
    message?: string;
    /** Candidate executables that were checked, so a miss is diagnosable. */
    searched: string[];
}
/** IO the launcher needs, injected so tests never spawn or touch the network. */
export interface LauncherIo {
    /** Whether a path exists. */
    exists(path: string): boolean;
    /** Create a directory tree (the profile dir). */
    ensureDir(path: string): void;
    /** Start a detached process whose lifetime outlives this plugin. */
    spawnDetached(command: string, args: readonly string[]): void;
    /** Probe one endpoint. */
    probe(endpoint: string, timeoutMs: number): Promise<CdpProbeResult>;
    /** Wait between probes. */
    sleep(ms: number): Promise<void>;
}
/** The real IO: node child_process, fs, and fetch. */
export declare const defaultLauncherIo: LauncherIo;
/** Probe `GET <endpoint>/json/version`. Never throws. */
export declare function probeCdp(endpoint: string, timeoutMs?: number, fetcher?: typeof fetch): Promise<CdpProbeResult>;
/** The port a CDP endpoint names; 9222 when the URL omits one. */
export declare function portOfEndpoint(endpoint: string): number;
/**
 * Chrome executables to try, in order, for one platform.
 *
 * Only well-known install locations are listed. A user whose Chrome lives
 * elsewhere sets `chromePath` in the panel, which is tried before this list.
 */
export declare function chromeCandidates(platform?: NodeJS.Platform, env?: NodeJS.ProcessEnv, home?: string): string[];
/**
 * The profile directory the launched Chrome uses.
 *
 * Plugin-owned on purpose: Chrome 136+ ignores `--remote-debugging-port` on the
 * default profile, and reusing the everyday profile would also fight a running
 * Chrome for the same lock.
 */
export declare function defaultChromeProfileDir(platform?: NodeJS.Platform, env?: NodeJS.ProcessEnv, home?: string): string;
/** Arguments a one-click launch passes to Chrome. */
export declare function launchArgs(port: number, profileDir: string): string[];
/** Inputs one ensure call needs. */
export interface EnsureOptions {
    /** The configured CDP endpoint. */
    endpoint: string;
    /** Explicit executable from the panel; empty means "detect". */
    chromePath?: string;
    /** Explicit profile dir from the panel; empty means "plugin-owned default". */
    profileDir?: string;
    /** How long to wait for a spawned Chrome to answer. */
    timeoutMs: number;
    /** Platform, environment, and home for detection (overridable in tests). */
    platform?: NodeJS.Platform;
    env?: NodeJS.ProcessEnv;
    home?: string;
}
/**
 * Report the endpoint's state, and start Chrome when it is absent.
 *
 * @param options - endpoint, overrides, and the wait budget.
 * @param io - IO seam (real by default).
 * @returns the post-action status; never throws for an expected failure.
 */
export declare function ensureBrowserRunning(options: EnsureOptions, io?: LauncherIo): Promise<BrowserStatus>;
/** Whether a configured path is usable as an absolute executable path. */
export declare function isAbsoluteExecutablePath(path: string): boolean;
//# sourceMappingURL=launcher.d.ts.map