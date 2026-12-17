/**
 * The `local_search_test` tool.
 *
 * The settings panel's "test connection" button needs a real search, and so does
 * anyone debugging a fallback chain from a session. Rather than keeping that logic
 * in the UI, the plugin exposes it as a tool, so the agent can batch-test every
 * enabled engine and report *why* each one failed — with the failing stage
 * (DNS / HTTP / parse / credential) named, instead of "0 results".
 *
 * It also bridges the diagnostics ring: `recent: true` returns the last operations
 * (optionally only the failures) without issuing any network request, which is how
 * "what broke a minute ago" gets answered without leaving the session.
 *
 * @module dsh-local-browser-web/tools/local-search-test
 */
import type { Context } from '@deepseek-ai/cordis';
import type { RunnerContext } from '../engines/runners/context.ts';
import type { EngineRegistry } from '../engines/registry.ts';
import type { Diagnostics } from '../log.ts';
/** What the tool needs from the plugin instance. */
export interface SearchTestToolDeps {
    registry: EngineRegistry;
    runner: RunnerContext;
    diagnostics: Diagnostics;
}
/** Which stage a failure stopped at, so the panel can say more than "failed". */
export declare function classifyStage(error: unknown): string;
/**
 * Register the `local_search_test` tool.
 *
 * @param ctx - context whose `tools` and `systemPrompt` registries receive the tool.
 * @param deps - the engine registry, runner context, and diagnostics ring.
 */
export declare function applyLocalSearchTestTool(ctx: Context, deps: SearchTestToolDeps): void;
//# sourceMappingURL=local-search-test.d.ts.map