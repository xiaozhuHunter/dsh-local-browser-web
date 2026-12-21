/**
 * Link this plugin's `node_modules` at the DSH checkout and the installed DSH
 * profile, so `@deepseek-ai/*` resolves to the SAME module instances the host
 * runs (one schemastery, one cordis) and the build tooling is reachable.
 *
 * Nothing here writes to the DSH checkout or to the live profile: symlinks are
 * created inside THIS package only. Re-runnable; existing links are replaced.
 *
 *   node scripts/setup-links.mjs
 */
import { existsSync, lstatSync, mkdirSync, readdirSync, readlinkSync, rmSync, symlinkSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/**
 * DSH source checkout (host packages + vendored cordis framework + tooling) and
 * the installed DSH profile dependency store. Both are machine-specific, so:
 *
 *   1. explicit env overrides  — DSH_REPO / DSH_PROFILE
 *   2. auto-detect known local checkouts
 *   3. fall back to the original author's paths
 *
 * Re-run `node scripts/setup-links.mjs` after switching machines or upgrading DSH.
 */
const exists = (p) => p !== undefined && existsSync(p)
const REPO = exists(process.env.DSH_REPO)
  ? process.env.DSH_REPO
  : [
      'E:/deepseek-harness',
      'C:/deepseek-harness',
      `${process.env.HOME}/VscodeProject/deepseek-harness`,
      '/Users/wangshuai/VscodeProject/deepseek-harness',
    ].find(exists) ?? '/Users/wangshuai/VscodeProject/deepseek-harness'
const PROFILE = exists(process.env.DSH_PROFILE)
  ? process.env.DSH_PROFILE
  : [
      'C:/Users/admin/.dsh/profiles/node_modules',
      `${process.env.HOME}/.dsh/profiles/node_modules`,
      '/Users/wangshuai/.dsh/profiles/node_modules',
    ].find(exists) ?? '/Users/wangshuai/.dsh/profiles/node_modules'

/**
 * Resolve a package from the DSH checkout's pnpm store by name + major version.
 * `storePkg('@types/react', 19)` finds e.g. `@types+react@19.3.2/.../@types/react`.
 */
const storePkg = (name, major) => {
  const base = join(REPO, 'node_modules/.pnpm')
  if (!existsSync(base)) return undefined
  // pnpm store dir: @types+react@19.3.2  /  react@19.3.1  /  @types+node@22.x
  const scope = name.startsWith('@') ? '@' + name.split('/')[0].slice(1) + '+' : ''
  const short = name.startsWith('@') ? name.split('/')[1] : name
  const prefix = `${scope}${short}@${major}.`
  const hit = readdirSync(base).find(
    (d) => d.startsWith(prefix) && existsSync(join(base, d, 'node_modules', name)),
  )
  return hit === undefined ? undefined : join(base, hit, 'node_modules', name)
}

/** specifier → absolute directory to link it to. */
const LINKS = {
  // ── cordis framework (vendored in the DSH checkout) ──────────────────────
  '@deepseek-ai/cordis': join(REPO, 'vendor/cordis'),
  '@deepseek-ai/cosmokit': join(REPO, 'vendor/cosmokit'),
  '@deepseek-ai/schemastery': join(REPO, 'vendor/schemastery'),

  // ── host seam and services ───────────────────────────────────────────────
  '@deepseek-ai/dsh-web': join(REPO, 'packages/web/web'),
  '@deepseek-ai/dsh-tools': join(REPO, 'packages/core/tools'),
  '@deepseek-ai/dsh-llm': join(REPO, 'packages/llm/llm'),
  '@deepseek-ai/dsh-credentials': join(REPO, 'packages/credentials/credentials'),
  '@deepseek-ai/dsh-launch-environment': join(REPO, 'packages/util/launch-environment'),
  '@deepseek-ai/dsh-util-values': join(REPO, 'packages/util/values'),
  '@deepseek-ai/dsh-host-webserver': join(REPO, 'packages/host/webserver'),
  '@deepseek-ai/dsh-system-prompt': join(REPO, 'packages/core/system-prompt'),

  // ── browser halves and their type faces ──────────────────────────────────
  '@deepseek-ai/dsh-client-ui-settings': join(REPO, 'packages/client/ui-settings'),
  '@deepseek-ai/dsh-client-ui-primitives': join(REPO, 'packages/client/ui-primitives'),
  '@deepseek-ai/dsh-client-ui-slots': join(REPO, 'packages/client/ui-slots'),
  '@deepseek-ai/dsh-client-store': join(REPO, 'packages/client/store'),
  '@deepseek-ai/dsh-client-locale': join(REPO, 'packages/client/locale'),
  '@deepseek-ai/dsh-client-ui-renderer': join(REPO, 'packages/client/ui-renderer'),
  '@deepseek-ai/dsh-api-remotes': join(REPO, 'packages/api/remotes'),

  // ── third-party runtime libraries ────────────────────────────────────────
  jsdom: join(REPO, 'node_modules/jsdom'),
  turndown: join(PROFILE, 'turndown'),
  // DSH 0.3 runs React 19; pin runtime + types to the store copies that match.
  react: storePkg('react', 19) ?? storePkg('react', 18),
  'react-dom': storePkg('react-dom', 19) ?? join(PROFILE, 'react-dom'),
  '@types/react': storePkg('@types/react', 19) ?? storePkg('@types/react', 18),
  '@types/react-dom': storePkg('@types/react-dom', 19) ?? storePkg('@types/react-dom', 18),
  '@types/jsdom': storePkg('@types/jsdom', 28) ?? join(REPO, 'node_modules/.pnpm/@types+jsdom@28.0.3/node_modules/@types/jsdom'),
  '@types/turndown': storePkg('@types/turndown', 5) ?? join(REPO, 'node_modules/.pnpm/@types+turndown@5.0.6/node_modules/@types/turndown'),
  '@types/node': storePkg('@types/node', 22) ?? join(REPO, 'node_modules/.pnpm/@types+node@22.20.4/node_modules/@types/node'),

  // ── build tooling ────────────────────────────────────────────────────────
  typescript: join(REPO, 'node_modules/typescript'),
  tsdown: join(REPO, 'node_modules/tsdown'),
}

let created = 0
let skipped = 0
for (const [specifier, target] of Object.entries(LINKS)) {
  if (!existsSync(target)) {
    console.warn(`skip  ${specifier} — target missing: ${target}`)
    skipped += 1
    continue
  }
  const dest = join(root, 'node_modules', ...specifier.split('/'))
  mkdirSync(dirname(dest), { recursive: true })
  const current = lstatSync(dest, { throwIfNoEntry: false })
  if (current !== undefined) {
    if (current.isSymbolicLink() && readlinkSync(dest) === target) continue
    rmSync(dest, { recursive: true, force: true })
  }
  // Windows: 'junction' works without Developer Mode / admin; POSIX ignores it.
  symlinkSync(target, dest, process.platform === 'win32' ? 'junction' : 'dir')
  created += 1
}
console.log(`setup-links: ${String(created)} link(s) created, ${String(skipped)} skipped`)
