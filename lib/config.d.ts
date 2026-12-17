/**
 * Plugin configuration: the Schemastery schema, its defaults, and the structural
 * validation the schema type system cannot express.
 *
 * Every field the settings section edits is declared `.volatile()`, which is what
 * lets DSH's `SettingsForms` project it into a live form and hot-apply edits
 * without remounting the plugin. Fields outside this schema stay ordinary
 * configuration and are NOT editable from a form — that is a platform rule, not
 * a choice (see README "已知限制").
 *
 * @module dsh-local-browser-web/config
 */
import type { Context, Volatile } from '@deepseek-ai/cordis';
import z from '@deepseek-ai/schemastery';
import { type ProxyConfig } from './proxy.ts';
import type { DispatchMode, EngineSpec, FetchBackendId, LogLevel, ProfileMode } from './types.ts';
/** The search provider id this plugin registers on the `ctx.web` seam. */
export declare const LOCAL_SEARCH_PROVIDER_ID = "local-browser-search";
/** The fetch provider id this plugin registers on the `ctx.web` seam. */
export declare const LOCAL_FETCH_PROVIDER_ID = "local-browser-fetch";
/** The built-in remote search provider a fallback selects. */
export declare const UPSTREAM_SEARCH_PROVIDER_ID = "deepseek-official";
/** The built-in plain-transport fetch provider a fallback selects. */
export declare const UPSTREAM_FETCH_PROVIDER_ID = "http";
/** Default CDP endpoint: the local Chrome's remote-debugging port. */
export declare const DEFAULT_CDP_ENDPOINT = "http://127.0.0.1:9222";
/**
 * An explicit product agent, never a browser disguise. Engines that ask for a
 * browser-like UA override this per engine through `extraParams`, but the plugin
 * never pretends to be Chrome by default.
 */
/**
 * User-Agent the HTTP backend falls back to when the setting is empty.
 *
 * It must look like a real browser: engines answer a self-identifying crawler UA
 * with a degraded, script-less page (Google's "enable JavaScript" shell among
 * them), which then parses to zero results. The browser transports do not use this
 * constant at all — they keep the UA of the Chrome they drive, which is always the
 * right version.
 */
export declare const DEFAULT_USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36";
/** Built-in search engines. Bing is the light HTTP path; DuckDuckGo needs a real render. */
export declare const DEFAULT_ENGINES: EngineSpec[];
/** Result-parser ids that ship with the plugin. */
export declare const BUILT_IN_PARSERS: readonly ["html-bing", "html-ddg", "html-baidu", "html-google", "html-so360", "json-generic"];
/** Plugin config interface: every field the settings section edits, as a `Volatile` reference. */
export interface Config {
    /** Which search provider the plugin registers: its own, or none (fallback to the upstream provider). */
    searchProvider: Volatile<string>;
    /** `bail` (sequential fallback) or `parallel` (concurrent merge). */
    dispatchMode: Volatile<DispatchMode>;
    /** Upper bound on engines queried concurrently in `parallel` mode. */
    parallelMaxEngines: Volatile<number>;
    /** The engine registry's contents. */
    engines: Volatile<EngineSpec[]>;
    /** Per-engine search budget. */
    searchTimeoutMs: Volatile<number>;
    /** Id of the result scorer to run after quality ranking; empty = none. */
    searchScorer: Volatile<string>;
    /** Endpoint of the built-in HTTP reranker. */
    rerankEndpoint: Volatile<string>;
    /** Model id the reranker server knows. */
    rerankModel: Volatile<string>;
    /** Reranker request budget. */
    rerankTimeoutMs: Volatile<number>;
    /** Which fetch provider the plugin registers: its own, or none (fallback to the upstream provider). */
    fetchProvider: Volatile<string>;
    /** Which retrieval backend the fetch provider uses. */
    fetchBackend: Volatile<FetchBackendId>;
    /** Explicit browser executable path (Playwright backend); empty = Playwright's own resolution. */
    browserPath: Volatile<string | undefined>;
    /** CDP endpoint the default backend connects to. */
    cdpEndpoint: Volatile<string>;
    /** Whether rendered pages run headless. */
    headless: Volatile<boolean>;
    /** Reuse one browser profile (cookies, logins) or isolate each request. */
    profileMode: Volatile<ProfileMode>;
    /** Per-fetch budget. */
    fetchTimeoutMs: Volatile<number>;
    /** Explicit Chrome executable for the panel's launch action; empty = auto-detect. */
    chromePath: Volatile<string>;
    /** Data directory the panel's launch action uses; empty = plugin-owned default. */
    chromeProfileDir: Volatile<string>;
    /** How long a launch waits for the CDP port to answer. */
    launchTimeoutMs: Volatile<number>;
    /** Upper bound on concurrent fetches. */
    maxConcurrency: Volatile<number>;
    /** Response size cap, in bytes. */
    maxResponseBytes: Volatile<number>;
    /** Decoded body length cap, in characters. */
    maxBodyChars: Volatile<number>;
    /** `User-Agent` sent by the HTTP backend and by HTTP-kind engines. */
    userAgent: Volatile<string>;
    /** Outbound proxy for the HTTP and browser transports. */
    proxy: {
        enabled: Volatile<boolean>;
        url: Volatile<string>;
        bypass: Volatile<string>;
        http: Volatile<boolean>;
        browser: Volatile<boolean>;
    };
    /** Four-stage cleaning pipeline switches. */
    clean: {
        transport: {
            enabled: Volatile<boolean>;
        };
        render: {
            enabled: Volatile<boolean>;
        };
        extract: {
            enabled: Volatile<boolean>;
            fallback: Volatile<boolean>;
        };
        markdown: {
            enabled: Volatile<boolean>;
        };
        quality: {
            enabled: Volatile<boolean>;
        };
    };
    /** Quality-filter rules, thresholds, and domain lists. */
    quality: {
        enabled: Volatile<boolean>;
        thinContent: {
            enabled: Volatile<boolean>;
            minChars: Volatile<number>;
        };
        snippetMinChars: Volatile<number>;
        seoSpam: {
            enabled: Volatile<boolean>;
            maxKeywordDensity: Volatile<number>;
            maxDuplicateRatio: Volatile<number>;
        };
        lowQualityAigc: {
            enabled: Volatile<boolean>;
            maxAigcMarkerRatio: Volatile<number>;
        };
        domainReputation: {
            enabled: Volatile<boolean>;
            blocklist: Volatile<string[]>;
            allowlist: Volatile<string[]>;
        };
        authority: {
            enabled: Volatile<boolean>;
            minScore: Volatile<number>;
        };
        freshness: {
            enabled: Volatile<boolean>;
            staleDays: Volatile<number>;
        };
        conflict: {
            enabled: Volatile<boolean>;
        };
        annotate: {
            enabled: Volatile<boolean>;
        };
    };
    /** Structured-log verbosity. */
    logLevel: Volatile<LogLevel>;
    /** Emit one structured JSON log line per search/fetch instead of prose. */
    structuredLog: Volatile<boolean>;
}
/** Loader configuration schema. Every editable field is `.volatile()`. */
export declare const Config: z<Schemastery.ObjectS<NoInfer<{
    searchProvider: z<string, string, "volatile-defined">;
    dispatchMode: z<"bail" | "parallel", "bail" | "parallel", "volatile-defined">;
    parallelMaxEngines: z<number, number, "volatile-defined">;
    engines: z<NoInfer<({
        id?: string | null | undefined;
        label?: string | null | undefined;
        kind?: "http-html" | "browser" | "api" | null | undefined;
        endpoint?: string | null | undefined;
        requiresKey?: boolean | null | undefined;
        credentialRef?: string | null | undefined;
        resultParser?: string | null | undefined;
        priority?: number | null | undefined;
        enabledByDefault?: boolean | null | undefined;
        enabled?: boolean | null | undefined;
        unwrapRedirect?: string | null | undefined;
        extraParams?: ({
            queryParam?: string | null | undefined;
            region?: string | null | undefined;
            language?: string | null | undefined;
            safeSearch?: "off" | "moderate" | "strict" | null | undefined;
            itemsPath?: string | null | undefined;
            urlPath?: string | null | undefined;
            titlePath?: string | null | undefined;
            snippetPath?: string | null | undefined;
            publishedAtPath?: string | null | undefined;
        } & import("@deepseek-ai/cosmokit").Dict) | null | undefined;
    } & import("@deepseek-ai/cosmokit").Dict)[]>, NoInfer<Schemastery.ObjectT<NoInfer<{
        id: z<string, string, "defined">;
        label: z<string, string, "defined">;
        kind: z<"http-html" | "browser" | "api", "http-html" | "browser" | "api", "defined">;
        endpoint: z<string, string, "defined">;
        requiresKey: z<boolean, boolean, "defined">;
        credentialRef: z<string, string, "plain">;
        resultParser: z<string, string, "defined">;
        priority: z<number, number, "defined">;
        enabledByDefault: z<boolean, boolean, "defined">;
        enabled: z<boolean, boolean, "defined">;
        unwrapRedirect: z<string, string, "plain">;
        extraParams: z<Schemastery.ObjectS<NoInfer<{
            queryParam: z<string, string, "plain">;
            region: z<string, string, "plain">;
            language: z<string, string, "plain">;
            safeSearch: z<"off" | "moderate" | "strict", "off" | "moderate" | "strict", "plain">;
            itemsPath: z<string, string, "plain">;
            urlPath: z<string, string, "plain">;
            titlePath: z<string, string, "plain">;
            snippetPath: z<string, string, "plain">;
            publishedAtPath: z<string, string, "plain">;
        }>>, Schemastery.ObjectT<NoInfer<{
            queryParam: z<string, string, "plain">;
            region: z<string, string, "plain">;
            language: z<string, string, "plain">;
            safeSearch: z<"off" | "moderate" | "strict", "off" | "moderate" | "strict", "plain">;
            itemsPath: z<string, string, "plain">;
            urlPath: z<string, string, "plain">;
            titlePath: z<string, string, "plain">;
            snippetPath: z<string, string, "plain">;
            publishedAtPath: z<string, string, "plain">;
        }>>, "plain">;
    }>>[]>, "volatile-defined">;
    searchTimeoutMs: z<number, number, "volatile-defined">;
    searchScorer: z<string, string, "volatile-defined">;
    rerankEndpoint: z<string, string, "volatile-defined">;
    rerankModel: z<string, string, "volatile-defined">;
    rerankTimeoutMs: z<number, number, "volatile-defined">;
    fetchProvider: z<string, string, "volatile-defined">;
    fetchBackend: z<"http" | "cdp" | "playwright", "http" | "cdp" | "playwright", "volatile-defined">;
    browserPath: z<string, string, "volatile">;
    cdpEndpoint: z<string, string, "volatile-defined">;
    headless: z<boolean, boolean, "volatile-defined">;
    profileMode: z<"isolated" | "shared", "isolated" | "shared", "volatile-defined">;
    fetchTimeoutMs: z<number, number, "volatile-defined">;
    chromePath: z<string, string, "volatile-defined">;
    chromeProfileDir: z<string, string, "volatile-defined">;
    launchTimeoutMs: z<number, number, "volatile-defined">;
    maxConcurrency: z<number, number, "volatile-defined">;
    maxResponseBytes: z<number, number, "volatile-defined">;
    maxBodyChars: z<number, number, "volatile-defined">;
    userAgent: z<string, string, "volatile-defined">;
    proxy: z<Schemastery.ObjectS<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        url: z<string, string, "volatile-defined">;
        bypass: z<string, string, "volatile-defined">;
        http: z<boolean, boolean, "volatile-defined">;
        browser: z<boolean, boolean, "volatile-defined">;
    }>>, Schemastery.ObjectT<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        url: z<string, string, "volatile-defined">;
        bypass: z<string, string, "volatile-defined">;
        http: z<boolean, boolean, "volatile-defined">;
        browser: z<boolean, boolean, "volatile-defined">;
    }>>, "plain">;
    clean: z<Schemastery.ObjectS<NoInfer<{
        transport: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        render: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        extract: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        markdown: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        quality: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, Schemastery.ObjectT<NoInfer<{
        transport: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        render: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        extract: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        markdown: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        quality: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, "plain">;
    quality: z<Schemastery.ObjectS<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        thinContent: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, "plain">;
        snippetMinChars: z<number, number, "volatile-defined">;
        seoSpam: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        lowQualityAigc: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        domainReputation: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, "plain">;
        authority: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, "plain">;
        freshness: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, "plain">;
        conflict: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        annotate: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, Schemastery.ObjectT<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        thinContent: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, "plain">;
        snippetMinChars: z<number, number, "volatile-defined">;
        seoSpam: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        lowQualityAigc: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        domainReputation: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, "plain">;
        authority: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, "plain">;
        freshness: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, "plain">;
        conflict: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        annotate: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, "plain">;
    logLevel: z<"error" | "silent" | "warn" | "info" | "debug", "error" | "silent" | "warn" | "info" | "debug", "volatile-defined">;
    structuredLog: z<boolean, boolean, "volatile-defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    searchProvider: z<string, string, "volatile-defined">;
    dispatchMode: z<"bail" | "parallel", "bail" | "parallel", "volatile-defined">;
    parallelMaxEngines: z<number, number, "volatile-defined">;
    engines: z<NoInfer<({
        id?: string | null | undefined;
        label?: string | null | undefined;
        kind?: "http-html" | "browser" | "api" | null | undefined;
        endpoint?: string | null | undefined;
        requiresKey?: boolean | null | undefined;
        credentialRef?: string | null | undefined;
        resultParser?: string | null | undefined;
        priority?: number | null | undefined;
        enabledByDefault?: boolean | null | undefined;
        enabled?: boolean | null | undefined;
        unwrapRedirect?: string | null | undefined;
        extraParams?: ({
            queryParam?: string | null | undefined;
            region?: string | null | undefined;
            language?: string | null | undefined;
            safeSearch?: "off" | "moderate" | "strict" | null | undefined;
            itemsPath?: string | null | undefined;
            urlPath?: string | null | undefined;
            titlePath?: string | null | undefined;
            snippetPath?: string | null | undefined;
            publishedAtPath?: string | null | undefined;
        } & import("@deepseek-ai/cosmokit").Dict) | null | undefined;
    } & import("@deepseek-ai/cosmokit").Dict)[]>, NoInfer<Schemastery.ObjectT<NoInfer<{
        id: z<string, string, "defined">;
        label: z<string, string, "defined">;
        kind: z<"http-html" | "browser" | "api", "http-html" | "browser" | "api", "defined">;
        endpoint: z<string, string, "defined">;
        requiresKey: z<boolean, boolean, "defined">;
        credentialRef: z<string, string, "plain">;
        resultParser: z<string, string, "defined">;
        priority: z<number, number, "defined">;
        enabledByDefault: z<boolean, boolean, "defined">;
        enabled: z<boolean, boolean, "defined">;
        unwrapRedirect: z<string, string, "plain">;
        extraParams: z<Schemastery.ObjectS<NoInfer<{
            queryParam: z<string, string, "plain">;
            region: z<string, string, "plain">;
            language: z<string, string, "plain">;
            safeSearch: z<"off" | "moderate" | "strict", "off" | "moderate" | "strict", "plain">;
            itemsPath: z<string, string, "plain">;
            urlPath: z<string, string, "plain">;
            titlePath: z<string, string, "plain">;
            snippetPath: z<string, string, "plain">;
            publishedAtPath: z<string, string, "plain">;
        }>>, Schemastery.ObjectT<NoInfer<{
            queryParam: z<string, string, "plain">;
            region: z<string, string, "plain">;
            language: z<string, string, "plain">;
            safeSearch: z<"off" | "moderate" | "strict", "off" | "moderate" | "strict", "plain">;
            itemsPath: z<string, string, "plain">;
            urlPath: z<string, string, "plain">;
            titlePath: z<string, string, "plain">;
            snippetPath: z<string, string, "plain">;
            publishedAtPath: z<string, string, "plain">;
        }>>, "plain">;
    }>>[]>, "volatile-defined">;
    searchTimeoutMs: z<number, number, "volatile-defined">;
    searchScorer: z<string, string, "volatile-defined">;
    rerankEndpoint: z<string, string, "volatile-defined">;
    rerankModel: z<string, string, "volatile-defined">;
    rerankTimeoutMs: z<number, number, "volatile-defined">;
    fetchProvider: z<string, string, "volatile-defined">;
    fetchBackend: z<"http" | "cdp" | "playwright", "http" | "cdp" | "playwright", "volatile-defined">;
    browserPath: z<string, string, "volatile">;
    cdpEndpoint: z<string, string, "volatile-defined">;
    headless: z<boolean, boolean, "volatile-defined">;
    profileMode: z<"isolated" | "shared", "isolated" | "shared", "volatile-defined">;
    fetchTimeoutMs: z<number, number, "volatile-defined">;
    chromePath: z<string, string, "volatile-defined">;
    chromeProfileDir: z<string, string, "volatile-defined">;
    launchTimeoutMs: z<number, number, "volatile-defined">;
    maxConcurrency: z<number, number, "volatile-defined">;
    maxResponseBytes: z<number, number, "volatile-defined">;
    maxBodyChars: z<number, number, "volatile-defined">;
    userAgent: z<string, string, "volatile-defined">;
    proxy: z<Schemastery.ObjectS<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        url: z<string, string, "volatile-defined">;
        bypass: z<string, string, "volatile-defined">;
        http: z<boolean, boolean, "volatile-defined">;
        browser: z<boolean, boolean, "volatile-defined">;
    }>>, Schemastery.ObjectT<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        url: z<string, string, "volatile-defined">;
        bypass: z<string, string, "volatile-defined">;
        http: z<boolean, boolean, "volatile-defined">;
        browser: z<boolean, boolean, "volatile-defined">;
    }>>, "plain">;
    clean: z<Schemastery.ObjectS<NoInfer<{
        transport: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        render: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        extract: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        markdown: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        quality: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, Schemastery.ObjectT<NoInfer<{
        transport: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        render: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        extract: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            fallback: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        markdown: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        quality: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, "plain">;
    quality: z<Schemastery.ObjectS<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        thinContent: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, "plain">;
        snippetMinChars: z<number, number, "volatile-defined">;
        seoSpam: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        lowQualityAigc: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        domainReputation: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, "plain">;
        authority: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, "plain">;
        freshness: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, "plain">;
        conflict: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        annotate: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, Schemastery.ObjectT<NoInfer<{
        enabled: z<boolean, boolean, "volatile-defined">;
        thinContent: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minChars: z<number, number, "volatile-defined">;
        }>>, "plain">;
        snippetMinChars: z<number, number, "volatile-defined">;
        seoSpam: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxKeywordDensity: z<number, number, "volatile-defined">;
            maxDuplicateRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        lowQualityAigc: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            maxAigcMarkerRatio: z<number, number, "volatile-defined">;
        }>>, "plain">;
        domainReputation: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            blocklist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
            allowlist: z<NoInfer<string[]>, NoInfer<string[]>, "volatile-defined">;
        }>>, "plain">;
        authority: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            minScore: z<number, number, "volatile-defined">;
        }>>, "plain">;
        freshness: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
            staleDays: z<number, number, "volatile-defined">;
        }>>, "plain">;
        conflict: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
        annotate: z<Schemastery.ObjectS<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, Schemastery.ObjectT<NoInfer<{
            enabled: z<boolean, boolean, "volatile-defined">;
        }>>, "plain">;
    }>>, "plain">;
    logLevel: z<"error" | "silent" | "warn" | "info" | "debug", "error" | "silent" | "warn" | "info" | "debug", "volatile-defined">;
    structuredLog: z<boolean, boolean, "volatile-defined">;
}>>, "plain">;
/** Plain, fully-resolved configuration: one volatile-free snapshot per read. */
export interface ResolvedConfig {
    searchProvider: string;
    dispatchMode: DispatchMode;
    parallelMaxEngines: number;
    engines: EngineSpec[];
    searchTimeoutMs: number;
    searchScorer: string;
    rerankEndpoint: string;
    rerankModel: string;
    rerankTimeoutMs: number;
    fetchProvider: string;
    fetchBackend: FetchBackendId;
    browserPath: string | undefined;
    cdpEndpoint: string;
    headless: boolean;
    profileMode: ProfileMode;
    fetchTimeoutMs: number;
    chromePath: string;
    chromeProfileDir: string;
    launchTimeoutMs: number;
    maxConcurrency: number;
    maxResponseBytes: number;
    maxBodyChars: number;
    userAgent: string;
    proxy: ProxyConfig;
    clean: {
        transport: boolean;
        render: boolean;
        extract: boolean;
        extractFallback: boolean;
        markdown: boolean;
        quality: boolean;
    };
    quality: {
        enabled: boolean;
        thinContent: {
            enabled: boolean;
            minChars: number;
        };
        snippetMinChars: number;
        seoSpam: {
            enabled: boolean;
            maxKeywordDensity: number;
            maxDuplicateRatio: number;
        };
        lowQualityAigc: {
            enabled: boolean;
            maxAigcMarkerRatio: number;
        };
        domainReputation: {
            enabled: boolean;
            blocklist: string[];
            allowlist: string[];
        };
        authority: {
            enabled: boolean;
            minScore: number;
        };
        freshness: {
            enabled: boolean;
            staleDays: number;
        };
        conflict: {
            enabled: boolean;
        };
        annotate: {
            enabled: boolean;
        };
    };
    logLevel: LogLevel;
    structuredLog: boolean;
}
/**
 * Read every volatile reference once, producing the plain snapshot an operation
 * works from.
 *
 * Each operation takes its own snapshot, so a save from the settings panel is
 * picked up by the very next search or fetch. Fields are read here rather than
 * stored, because a stored copy would freeze at the values the plugin mounted
 * with.
 *
 * @param config - the plugin's live config.
 * @returns one consistent plain snapshot.
 */
export declare function readConfig(config: Config): ResolvedConfig;
/** Whether one engine entry is structurally usable. */
export declare function engineProblems(engine: EngineSpec, parsedIds: readonly string[]): string[];
/**
 * Structural configuration validation.
 *
 * DSH's Schemastery build has no `.check()`, so cross-field rules are enforced
 * here, at `apply()` time — the same place the first-party providers validate
 * (`as ResolvedConfig` plus explicit asserts). The settings panel mirrors these
 * rules for immediate feedback, but the Host remains the authority.
 *
 * @param resolved - one plain config snapshot.
 * @param parsedIds - ids of the result parsers currently registered.
 * @throws {LocalBrowserWebError} `ENGINE_CONFIG_INVALID` on the first violation.
 */
export declare function validateConfig(resolved: ResolvedConfig, parsedIds: readonly string[]): void;
/** Additional helpers used by `apply` for engine params. */
/** Resolve one engine's effective query parameter name. */
export declare function queryParamOf(engine: EngineSpec): string;
/** Build the fully-resolved engine list the registry consumes. */
export declare function resolvedEngines(config: Config): EngineSpec[];
/** Context type re-export so consumers of this module need not import cordis directly. */
export type { Context };
//# sourceMappingURL=config.d.ts.map