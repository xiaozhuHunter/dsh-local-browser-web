window.__ModuleLoader__.load({
	id: "dsh-local-browser-web",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		let _deepseek_ai_dsh_client_store = require("@deepseek-ai/dsh-client-store");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/controller.ts
		/**
		* The Host profile entry id this panel edits.
		*
		* Spelled here rather than imported from the host half: a client package must not
		* depend on a Host package (the client bundle purity gate forbids it), and the id
		* is deliberately the plugin row's id in `cordis.patch.yml`.
		*/
		const ENTRY_ID = "local-browser-web";
		/** The panel's locale namespace. */
		const NS = "settings.localBrowserWeb";
		/**
		* Every field the panel edits, grouped by the tab that renders it.
		*
		* This table *is* the coverage guarantee: a field absent here is a field the user
		* cannot reach, so it is kept in step with `src/config.ts` deliberately rather
		* than derived (the browser half cannot read the Host schema).
		*/
		const FIELD_GROUPS = [
			{
				titleKey: "groupSearch",
				fields: [
					{
						path: ["searchProvider"],
						kind: "select",
						options: ["local-browser-search", "deepseek-official"],
						id: "searchProvider",
						labelKey: "searchProvider",
						hintKey: "searchProviderHint"
					},
					{
						path: ["dispatchMode"],
						kind: "select",
						options: ["bail", "parallel"],
						id: "dispatchMode",
						labelKey: "dispatchMode",
						hintKey: "dispatchModeHint"
					},
					{
						path: ["parallelMaxEngines"],
						kind: "number",
						id: "parallelMaxEngines",
						labelKey: "parallelMaxEngines",
						hintKey: "parallelMaxEnginesHint"
					},
					{
						path: ["searchTimeoutMs"],
						kind: "number",
						id: "searchTimeoutMs",
						labelKey: "searchTimeoutMs",
						hintKey: "searchTimeoutMsHint"
					},
					{
						path: ["searchScorer"],
						kind: "text",
						id: "searchScorer",
						labelKey: "searchScorer",
						hintKey: "searchScorerHint"
					},
					{
						path: ["rerankEndpoint"],
						kind: "text",
						id: "rerankEndpoint",
						labelKey: "rerankEndpoint",
						hintKey: "rerankEndpointHint"
					},
					{
						path: ["rerankModel"],
						kind: "text",
						id: "rerankModel",
						labelKey: "rerankModel",
						hintKey: "rerankModelHint"
					},
					{
						path: ["rerankTimeoutMs"],
						kind: "number",
						id: "rerankTimeoutMs",
						labelKey: "rerankTimeoutMs",
						hintKey: "rerankTimeoutMsHint"
					}
				]
			},
			{
				titleKey: "groupFetch",
				fields: [
					{
						path: ["fetchProvider"],
						kind: "select",
						options: ["local-browser-fetch", "http"],
						id: "fetchProvider",
						labelKey: "fetchProvider",
						hintKey: "fetchProviderHint"
					},
					{
						path: ["fetchBackend"],
						kind: "select",
						options: [
							"cdp",
							"playwright",
							"http"
						],
						id: "fetchBackend",
						labelKey: "fetchBackend",
						hintKey: "fetchBackendHint"
					},
					{
						path: ["cdpEndpoint"],
						kind: "text",
						id: "cdpEndpoint",
						labelKey: "cdpEndpoint",
						hintKey: "cdpEndpointHint"
					},
					{
						path: ["browserPath"],
						kind: "text",
						id: "browserPath",
						labelKey: "browserPath",
						hintKey: "browserPathHint"
					},
					{
						path: ["headless"],
						kind: "boolean",
						id: "headless",
						labelKey: "headless",
						hintKey: "headlessHint"
					},
					{
						path: ["profileMode"],
						kind: "select",
						options: ["shared", "isolated"],
						id: "profileMode",
						labelKey: "profileMode",
						hintKey: "profileModeHint"
					},
					{
						path: ["fetchTimeoutMs"],
						kind: "number",
						id: "fetchTimeoutMs",
						labelKey: "fetchTimeoutMs",
						hintKey: "fetchTimeoutMsHint"
					},
					{
						path: ["chromePath"],
						kind: "text",
						id: "chromePath",
						labelKey: "chromePath",
						hintKey: "chromePathHint"
					},
					{
						path: ["chromeProfileDir"],
						kind: "text",
						id: "chromeProfileDir",
						labelKey: "chromeProfileDir",
						hintKey: "chromeProfileDirHint"
					},
					{
						path: ["launchTimeoutMs"],
						kind: "number",
						id: "launchTimeoutMs",
						labelKey: "launchTimeoutMs",
						hintKey: "launchTimeoutMsHint"
					},
					{
						path: ["maxConcurrency"],
						kind: "number",
						id: "maxConcurrency",
						labelKey: "maxConcurrency",
						hintKey: "maxConcurrencyHint"
					},
					{
						path: ["maxResponseBytes"],
						kind: "number",
						id: "maxResponseBytes",
						labelKey: "maxResponseBytes",
						hintKey: "maxResponseBytesHint"
					},
					{
						path: ["maxBodyChars"],
						kind: "number",
						id: "maxBodyChars",
						labelKey: "maxBodyChars",
						hintKey: "maxBodyCharsHint"
					},
					{
						path: ["userAgent"],
						kind: "text",
						id: "userAgent",
						labelKey: "userAgent",
						hintKey: "userAgentHint"
					}
				]
			},
			{
				titleKey: "groupProxy",
				fields: [
					{
						path: ["proxy", "enabled"],
						kind: "boolean",
						id: "proxyEnabled",
						labelKey: "proxyEnabled",
						hintKey: "proxyEnabledHint"
					},
					{
						path: ["proxy", "url"],
						kind: "text",
						id: "proxyUrl",
						labelKey: "proxyUrl",
						hintKey: "proxyUrlHint"
					},
					{
						path: ["proxy", "bypass"],
						kind: "text",
						id: "proxyBypass",
						labelKey: "proxyBypass",
						hintKey: "proxyBypassHint"
					},
					{
						path: ["proxy", "http"],
						kind: "boolean",
						id: "proxyHttp",
						labelKey: "proxyHttp",
						hintKey: "proxyHttpHint"
					},
					{
						path: ["proxy", "browser"],
						kind: "boolean",
						id: "proxyBrowser",
						labelKey: "proxyBrowser",
						hintKey: "proxyBrowserHint"
					}
				]
			},
			{
				titleKey: "groupClean",
				fields: [
					{
						path: [
							"clean",
							"transport",
							"enabled"
						],
						kind: "boolean",
						id: "cleanTransport",
						labelKey: "cleanTransport",
						hintKey: "cleanTransportHint"
					},
					{
						path: [
							"clean",
							"render",
							"enabled"
						],
						kind: "boolean",
						id: "cleanRender",
						labelKey: "cleanRender",
						hintKey: "cleanRenderHint"
					},
					{
						path: [
							"clean",
							"extract",
							"enabled"
						],
						kind: "boolean",
						id: "cleanExtract",
						labelKey: "cleanExtract",
						hintKey: "cleanExtractHint"
					},
					{
						path: [
							"clean",
							"extract",
							"fallback"
						],
						kind: "boolean",
						id: "cleanExtractFallback",
						labelKey: "cleanExtractFallback",
						hintKey: "cleanExtractFallbackHint"
					},
					{
						path: [
							"clean",
							"markdown",
							"enabled"
						],
						kind: "boolean",
						id: "cleanMarkdown",
						labelKey: "cleanMarkdown",
						hintKey: "cleanMarkdownHint"
					},
					{
						path: [
							"clean",
							"quality",
							"enabled"
						],
						kind: "boolean",
						id: "cleanQuality",
						labelKey: "cleanQuality",
						hintKey: "cleanQualityHint"
					}
				]
			},
			{
				titleKey: "groupQuality",
				fields: [
					{
						path: ["quality", "enabled"],
						kind: "boolean",
						id: "qualityEnabled",
						labelKey: "qualityEnabled",
						hintKey: "qualityEnabledHint"
					},
					{
						path: [
							"quality",
							"thinContent",
							"enabled"
						],
						kind: "boolean",
						id: "qThinEnabled",
						labelKey: "qualityThin",
						hintKey: "qualityThinHint"
					},
					{
						path: [
							"quality",
							"thinContent",
							"minChars"
						],
						kind: "number",
						id: "qThinMinChars",
						labelKey: "qualityThinMinChars",
						hintKey: "qualityThinMinCharsHint"
					},
					{
						path: ["quality", "snippetMinChars"],
						kind: "number",
						id: "qSnippetMinChars",
						labelKey: "qualitySnippetMinChars",
						hintKey: "qualitySnippetMinCharsHint"
					},
					{
						path: [
							"quality",
							"seoSpam",
							"enabled"
						],
						kind: "boolean",
						id: "qSeoEnabled",
						labelKey: "qualitySeo",
						hintKey: "qualitySeoHint"
					},
					{
						path: [
							"quality",
							"seoSpam",
							"maxKeywordDensity"
						],
						kind: "number",
						id: "qSeoDensity",
						labelKey: "qualitySeoDensity",
						hintKey: "qualitySeoDensityHint"
					},
					{
						path: [
							"quality",
							"seoSpam",
							"maxDuplicateRatio"
						],
						kind: "number",
						id: "qSeoDuplicate",
						labelKey: "qualitySeoDuplicate",
						hintKey: "qualitySeoDuplicateHint"
					},
					{
						path: [
							"quality",
							"lowQualityAigc",
							"enabled"
						],
						kind: "boolean",
						id: "qAigcEnabled",
						labelKey: "qualityAigc",
						hintKey: "qualityAigcHint"
					},
					{
						path: [
							"quality",
							"lowQualityAigc",
							"maxAigcMarkerRatio"
						],
						kind: "number",
						id: "qAigcRatio",
						labelKey: "qualityAigcRatio",
						hintKey: "qualityAigcRatioHint"
					},
					{
						path: [
							"quality",
							"domainReputation",
							"enabled"
						],
						kind: "boolean",
						id: "qDomainEnabled",
						labelKey: "qualityDomain",
						hintKey: "qualityDomainHint"
					},
					{
						path: [
							"quality",
							"domainReputation",
							"blocklist"
						],
						kind: "lines",
						id: "qBlocklist",
						labelKey: "qualityBlocklist",
						hintKey: "qualityBlocklistHint"
					},
					{
						path: [
							"quality",
							"domainReputation",
							"allowlist"
						],
						kind: "lines",
						id: "qAllowlist",
						labelKey: "qualityAllowlist",
						hintKey: "qualityAllowlistHint"
					},
					{
						path: [
							"quality",
							"authority",
							"enabled"
						],
						kind: "boolean",
						id: "qAuthorityEnabled",
						labelKey: "qualityAuthority",
						hintKey: "qualityAuthorityHint"
					},
					{
						path: [
							"quality",
							"authority",
							"minScore"
						],
						kind: "number",
						id: "qAuthorityMin",
						labelKey: "qualityAuthorityMin",
						hintKey: "qualityAuthorityMinHint"
					},
					{
						path: [
							"quality",
							"freshness",
							"enabled"
						],
						kind: "boolean",
						id: "qFreshEnabled",
						labelKey: "qualityFreshness",
						hintKey: "qualityFreshnessHint"
					},
					{
						path: [
							"quality",
							"freshness",
							"staleDays"
						],
						kind: "number",
						id: "qFreshStaleDays",
						labelKey: "qualityStaleDays",
						hintKey: "qualityStaleDaysHint"
					},
					{
						path: [
							"quality",
							"conflict",
							"enabled"
						],
						kind: "boolean",
						id: "qConflictEnabled",
						labelKey: "qualityConflict",
						hintKey: "qualityConflictHint"
					},
					{
						path: [
							"quality",
							"annotate",
							"enabled"
						],
						kind: "boolean",
						id: "qAnnotateEnabled",
						labelKey: "qualityAnnotate",
						hintKey: "qualityAnnotateHint"
					}
				]
			},
			{
				titleKey: "groupGeneral",
				fields: [{
					path: ["logLevel"],
					kind: "select",
					options: [
						"silent",
						"error",
						"warn",
						"info",
						"debug"
					],
					id: "logLevel",
					labelKey: "logLevel",
					hintKey: "logLevelHint"
				}, {
					path: ["structuredLog"],
					kind: "boolean",
					id: "structuredLog",
					labelKey: "structuredLog",
					hintKey: "structuredLogHint"
				}]
			}
		];
		/** Read one member of a nested path. */
		function atPath(value, path) {
			let cursor = value;
			for (const segment of path) {
				if (cursor === null || typeof cursor !== "object") return void 0;
				cursor = Reflect.get(cursor, segment);
			}
			return cursor;
		}
		/** Render a stored value as draft text. */
		function formatValue(kind, value) {
			switch (kind) {
				case "boolean": return value === true ? "true" : "false";
				case "number": return typeof value === "number" ? String(value) : "";
				case "lines": return Array.isArray(value) ? value.filter((line) => typeof line === "string").join("\n") : "";
				default: return typeof value === "string" ? value : "";
			}
		}
		/** The write a draft text asks for, or undefined when the draft is not accepted. */
		function parseValue(kind, text) {
			const trimmed = text.trim();
			switch (kind) {
				case "boolean":
					if (text === "true") return { value: true };
					if (text === "false") return { value: false };
					return;
				case "number": {
					if (trimmed === "") return "clear";
					const parsed = Number(trimmed);
					return Number.isFinite(parsed) ? { value: parsed } : void 0;
				}
				case "lines": return { value: trimmed === "" ? [] : trimmed.split("\n").map((line) => line.trim()).filter((line) => line.length > 0) };
				default: return trimmed === "" ? "clear" : { value: trimmed };
			}
		}
		/** Move one engine by `delta`, rewriting priorities so order and priority agree. */
		function moveEngineIn(list, id, delta) {
			const ordered = [...list];
			const index = ordered.findIndex((engine) => engine.id === id);
			if (index < 0) return ordered;
			const target = Math.min(Math.max(index + delta, 0), ordered.length - 1);
			if (target === index) return ordered;
			const [moved] = ordered.splice(index, 1);
			if (moved === void 0) return ordered;
			ordered.splice(target, 0, moved);
			return ordered.map((engine, position) => ({
				...engine,
				priority: (position + 1) * 10
			}));
		}
		/** Stages edits over one Host entry and writes them on save. */
		var PanelForm = class {
			scope;
			ctx;
			store;
			specs = /* @__PURE__ */ new Map();
			staged = /* @__PURE__ */ new Map();
			stagedSecrets = /* @__PURE__ */ new Map();
			credentials = /* @__PURE__ */ new Map();
			enginesDraft;
			baselineRevision;
			saving = false;
			failed = false;
			conflict = false;
			unsubscribe;
			/**
			* @param scope - the shared config form for this plugin's Host entry.
			* @param ctx - the panel plugin's context, whose `remote.credentials` answers for engine keys.
			*/
			constructor(scope, ctx) {
				this.scope = scope;
				this.ctx = ctx;
				for (const group of FIELD_GROUPS) for (const field of group.fields) this.specs.set(field.path.join("."), field);
				this.store = (0, _deepseek_ai_dsh_client_store.createSnapshotStore)(this.project());
				this.unsubscribe = this.scope.subscribe(() => {
					this.store.set(this.project());
					this.readCredentials();
				});
				this.readCredentials();
			}
			/** The snapshot store the panel's slot injects as a hook. */
			get snapshot() {
				return this.store;
			}
			/** Release the config subscription. */
			dispose() {
				this.unsubscribe();
			}
			/** Stage draft text for one field. */
			editPath(path, text) {
				const key = path.join(".");
				if (this.specs.get(key) === void 0) return;
				this.baselineRevision ??= this.scope.getSnapshot().revision;
				this.staged.set(key, {
					text,
					clear: false
				});
				this.failed = false;
				this.conflict = false;
				this.publish();
			}
			/** Stage a clear so the field re-inherits the composition layer. */
			resetPath(path) {
				const key = path.join(".");
				const spec = this.specs.get(key);
				if (spec === void 0) return;
				this.baselineRevision ??= this.scope.getSnapshot().revision;
				this.staged.set(key, {
					text: formatValue(spec.kind, atPath(this.section(), path)),
					clear: true
				});
				this.failed = false;
				this.conflict = false;
				this.publish();
			}
			/** Stage one credential literal, written through the credentials domain on save. */
			stageSecret(ref, text) {
				this.baselineRevision ??= this.scope.getSnapshot().revision;
				this.stagedSecrets.set(ref, text);
				this.failed = false;
				this.conflict = false;
				this.publish();
			}
			/** Replace the engine list draft (add / remove / reorder / edit). */
			setEngines(next) {
				this.baselineRevision ??= this.scope.getSnapshot().revision;
				this.enginesDraft = next;
				this.failed = false;
				this.conflict = false;
				this.publish();
			}
			/** Apply a partial edit to one engine, staging the whole list. */
			editEngine(id, patch) {
				const current = this.engines();
				this.setEngines(current.map((engine) => engine.id === id ? {
					...engine,
					...patch
				} : engine));
			}
			/** Drop a staged engine edit, returning the list to the stored section. */
			resetEngines() {
				this.enginesDraft = void 0;
				this.failed = false;
				this.publish();
			}
			/** Append one engine to the staged list. */
			addEngine(engine) {
				this.setEngines([...this.engines(), engine]);
			}
			/** Remove one engine from the staged list. */
			removeEngine(id) {
				this.setEngines(this.engines().filter((engine) => engine.id !== id));
			}
			/** Move one engine up or down inside the staged list. */
			moveEngine(id, delta) {
				this.setEngines(moveEngineIn(this.engines(), id, delta));
			}
			/**
			* A deep copy of the stored config section, for the export control.
			* @returns the section as stored, or an empty object before the first read.
			*/
			exportSection() {
				const section = this.section();
				return section === void 0 ? {} : structuredClone(section);
			}
			/**
			* Stage an imported document as ordinary field edits.
			*
			* Import deliberately reuses the same staging path as typing, so an imported
			* value goes through the identical Host validation and revision fence as a
			* hand-edited one — an import is a convenience, not a bypass.
			*
			* @param section - a document shaped like the plugin's config section.
			*/
			stageImport(section) {
				for (const [key, spec] of this.specs) {
					const value = atPath(section, spec.path);
					if (value === void 0) continue;
					this.staged.set(key, {
						text: formatValue(spec.kind, value),
						clear: false
					});
				}
				const engines = atPath(section, ["engines"]);
				if (Array.isArray(engines)) this.enginesDraft = engines.filter(isEngineView).map((engine) => ({ ...engine }));
				this.baselineRevision ??= this.scope.getSnapshot().revision;
				this.failed = false;
				this.conflict = false;
				this.publish();
			}
			/** Write every staged edit in one revision-fenced mutation. */
			async save() {
				const snapshot = this.scope.getSnapshot();
				if (this.saving || !snapshot.writable) return;
				const ops = [];
				let invalid = false;
				for (const [key, staged] of this.staged) {
					const spec = this.specs.get(key);
					if (spec === void 0) continue;
					if (staged.clear) {
						ops.push({
							op: "unset",
							path: [...spec.path]
						});
						continue;
					}
					const write = parseValue(spec.kind, staged.text);
					if (write === void 0) {
						invalid = true;
						continue;
					}
					if (write === "clear") ops.push({
						op: "unset",
						path: [...spec.path]
					});
					else ops.push({
						op: "set",
						path: [...spec.path],
						value: write.value
					});
				}
				if (this.enginesDraft !== void 0) ops.push({
					op: "set",
					path: ["engines"],
					value: this.enginesDraft
				});
				const secrets = [...this.stagedSecrets.entries()].filter(([, text]) => text.trim().length > 0);
				if (invalid || ops.length === 0 && secrets.length === 0) return;
				this.saving = true;
				this.failed = false;
				this.conflict = false;
				this.publish();
				try {
					let landed = ops.length === 0 || await this.scope.mutate(ops, this.baselineRevision);
					if (!landed) {
						this.failed = true;
						this.conflict = ops.length > 0;
						return;
					}
					for (const [ref, text] of secrets) landed = await this.writeCredential(ref, text) && landed;
					if (landed) {
						this.staged.clear();
						this.stagedSecrets.clear();
						this.enginesDraft = void 0;
						this.baselineRevision = void 0;
						await this.readCredentials();
					}
					this.failed = !landed;
				} catch {
					this.failed = true;
				} finally {
					this.saving = false;
					this.publish();
				}
			}
			/** Drop every staged edit. */
			discard() {
				if (this.staged.size === 0 && this.stagedSecrets.size === 0 && this.enginesDraft === void 0 && !this.failed) return;
				this.staged.clear();
				this.stagedSecrets.clear();
				this.enginesDraft = void 0;
				this.baselineRevision = void 0;
				this.failed = false;
				this.conflict = false;
				this.publish();
			}
			/** Re-ask the credentials domain after the Host reports a change to one reference. */
			refreshCredential(ref) {
				if (!this.credentials.has(ref) && !this.knownRefs().includes(ref)) return;
				this.readCredentials();
			}
			section() {
				return this.scope.getSnapshot().value;
			}
			userLayer() {
				const user = this.scope.getSnapshot().user;
				return user !== null && typeof user === "object" && !Array.isArray(user) ? user : void 0;
			}
			/** The engine list the panel shows: the draft when one is staged, else the section. */
			engines() {
				if (this.enginesDraft !== void 0) return this.enginesDraft;
				const stored = this.section()?.["engines"];
				if (!Array.isArray(stored)) return [];
				return stored.filter(isEngineView).map((engine) => ({ ...engine }));
			}
			knownRefs() {
				return this.engines().filter((engine) => engine.requiresKey && (engine.credentialRef ?? "").length > 0).map((engine) => engine.credentialRef);
			}
			async readCredentials() {
				const refs = [...new Set(this.knownRefs())];
				if (refs.length === 0) return;
				try {
					const response = await this.ctx.remote.credentials.describe(refs);
					if (!response.ok) return;
					const value = response.value;
					for (const ref of refs) {
						const view = value[ref];
						this.credentials.set(ref, {
							configured: view?.configured ?? false,
							writable: view?.writable ?? true
						});
					}
					this.publish();
				} catch {}
			}
			async writeCredential(ref, value) {
				try {
					await this.ctx.remote.credentials.set(ref, value);
					await this.readCredentials();
					return this.credentials.get(ref)?.configured ?? false;
				} catch {
					return false;
				}
			}
			/** Build the whole render state from the scope snapshot and the drafts. */
			project() {
				const snapshot = this.scope.getSnapshot();
				const fields = {};
				for (const [key, spec] of this.specs) {
					const stored = atPath(snapshot.value, spec.path);
					const staged = this.staged.get(key);
					if (staged === void 0) {
						fields[key] = {
							text: formatValue(spec.kind, stored),
							overridden: atPath(this.userLayer(), spec.path) !== void 0,
							invalid: false
						};
						continue;
					}
					const write = staged.clear ? "clear" : parseValue(spec.kind, staged.text);
					fields[key] = {
						text: staged.text,
						overridden: write !== "clear" && write !== void 0,
						invalid: write === void 0
					};
				}
				const credentials = {};
				for (const [ref, state] of this.credentials) credentials[ref] = state;
				const secrets = {};
				for (const [ref, text] of this.stagedSecrets) secrets[ref] = text;
				const dirty = this.staged.size > 0 || this.enginesDraft !== void 0 || [...this.stagedSecrets.values()].some((text) => text.trim().length > 0);
				return {
					available: snapshot.status === "ready",
					writable: snapshot.writable,
					dirty,
					invalid: Object.values(fields).some((field) => field.invalid),
					saving: this.saving,
					failed: this.failed,
					conflict: this.conflict,
					fields,
					engines: this.engines(),
					enginesDirty: this.enginesDraft !== void 0,
					credentials,
					secrets
				};
			}
			publish() {
				this.store.set(this.project());
			}
		};
		/** Narrow one stored engine entry to the panel's view. */
		function isEngineView(value) {
			if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
			const record = value;
			return typeof record["id"] === "string" && typeof record["endpoint"] === "string";
		}
		/**
		* Bind one form instance onto the face a slot registration injects.
		* @param form - the panel's staged form model.
		* @param browser - the browser-control carrier.
		* @returns the face: snapshot hook plus every write action.
		*/
		function panelFace(form, browser) {
			return {
				hooks: { localBrowserWeb: form.snapshot },
				editPath: (path, text) => {
					form.editPath(path, text);
				},
				resetPath: (path) => {
					form.resetPath(path);
				},
				save: () => {
					form.save();
				},
				discard: () => {
					form.discard();
				},
				editEngine: (id, patch) => {
					form.editEngine(id, patch);
				},
				moveEngine: (id, delta) => {
					form.moveEngine(id, delta);
				},
				removeEngine: (id) => {
					form.removeEngine(id);
				},
				addEngine: (engine) => {
					form.addEngine(engine);
				},
				resetEngines: () => {
					form.resetEngines();
				},
				stageSecret: (ref, text) => {
					form.stageSecret(ref, text);
				},
				exportConfig: () => form.exportSection(),
				importConfig: (section) => {
					form.stageImport(section);
				},
				browserStatus: async () => await browser.status(),
				launchBrowser: async () => await browser.launch()
			};
		}
		//#endregion
		//#region src/client/controls.tsx
		/** Token-based styles shared by the wrappers. */
		const labelStyle = {
			color: "var(--dsw-alias-label-primary, inherit)",
			fontSize: 13,
			fontWeight: 500
		};
		const hintStyle$2 = {
			color: "var(--dsw-alias-label-tertiary, #8b8b8b)",
			fontSize: 12,
			lineHeight: 1.5,
			margin: "4px 0 0"
		};
		const errorStyle$1 = {
			color: "var(--dsw-alias-label-error, #c0392b)",
			fontSize: 12,
			lineHeight: 1.5,
			margin: "4px 0 0"
		};
		const badgeStyle = {
			color: "var(--dsw-alias-label-secondary, #666)",
			fontSize: 11
		};
		const resetStyle = {
			background: "none",
			border: "none",
			color: "var(--dsw-alias-state-business-primary, #3b82f6)",
			cursor: "pointer",
			fontSize: 11,
			padding: 0
		};
		const textareaStyle$1 = {
			width: "100%",
			boxSizing: "border-box",
			minHeight: 88,
			padding: "6px 8px",
			borderRadius: "var(--dsw-radius-sm, 4px)",
			border: "1px solid var(--dsw-alias-border-l2, #d0d0d0)",
			background: "var(--dsw-alias-bg-layer-3, transparent)",
			color: "var(--dsw-alias-label-primary, inherit)",
			fontFamily: "inherit",
			fontSize: 12,
			resize: "vertical"
		};
		/** The label / badge / hint frame every control in the panel sits in. */
		function FieldShell(props) {
			const overridden = props.overridden === true;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					flexDirection: "column",
					gap: 0,
					padding: "10px 0"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							gap: 8
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
							htmlFor: props.id,
							style: labelStyle,
							children: props.label
						}), overridden ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: {
								display: "inline-flex",
								alignItems: "center",
								gap: 6
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: badgeStyle,
								children: props.overriddenLabel
							}), props.onReset === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: resetStyle,
								disabled: props.disabled === true,
								onClick: props.onReset,
								children: props.resetLabel
							})]
						}) : null]
					}),
					props.children,
					props.invalid === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: errorStyle$1,
						children: props.invalidLabel
					}) : props.hint.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$2,
						children: props.hint
					}) : null
				]
			});
		}
		/** A labelled `Switch`, staged through `edit`. */
		function ToggleField(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FieldShell, {
				id: props.id,
				label: props.label,
				hint: props.hint,
				disabled: props.disabled,
				overridden: props.overridden,
				onReset: props.onReset,
				overriddenLabel: props.overriddenLabel ?? "",
				resetLabel: props.resetLabel ?? "",
				invalidLabel: "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: { marginTop: 6 },
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
						checked: props.text === "true",
						label: props.label,
						disabled: props.disabled,
						onChange: (next) => {
							props.onEdit(next ? "true" : "false");
						}
					})
				})
			});
		}
		/** A labelled `SegmentedControl` over a fixed option list. */
		function SelectField(props) {
			const [first, ...rest] = props.options.map((option) => ({
				value: option,
				label: option
			}));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FieldShell, {
				id: props.id,
				label: props.label,
				hint: props.hint,
				disabled: props.disabled,
				overridden: props.overridden,
				onReset: props.onReset,
				overriddenLabel: props.overriddenLabel ?? "",
				resetLabel: props.resetLabel ?? "",
				invalidLabel: "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: { marginTop: 6 },
					children: first === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.SegmentedControl, {
						id: props.id,
						label: props.label,
						value: props.text,
						options: [first, ...rest],
						disabled: props.disabled,
						onChange: (value) => {
							props.onEdit(value);
						}
					})
				})
			});
		}
		/** A labelled multi-line control, one entry per line (the domain lists). */
		function LinesField(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FieldShell, {
				id: props.id,
				label: props.label,
				hint: props.hint,
				disabled: props.disabled,
				overridden: props.overridden,
				onReset: props.onReset,
				overriddenLabel: props.overriddenLabel ?? "",
				resetLabel: props.resetLabel ?? "",
				invalidLabel: "",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
					id: props.id,
					style: {
						...textareaStyle$1,
						...props.invalid === true ? { borderColor: "var(--dsw-alias-state-error-primary, #c0392b)" } : {}
					},
					value: props.text,
					disabled: props.disabled,
					spellCheck: false,
					onChange: (event) => {
						props.onEdit(event.target.value);
					}
				})
			});
		}
		//#endregion
		//#region src/client/EnginesEditor.tsx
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
		/** Engine execution routes. */
		const ENGINE_KINDS = [
			"http-html",
			"browser",
			"api"
		];
		const cardStyle = {
			border: "1px solid var(--dsw-alias-border-l2, #d8d8d8)",
			borderRadius: "var(--dsw-radius-md, 8px)",
			padding: "10px 12px",
			marginBottom: 10
		};
		const rowHeadStyle = {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: 8,
			marginBottom: 6
		};
		const sectionHintStyle = {
			color: "var(--dsw-alias-label-tertiary, #8b8b8b)",
			fontSize: 12,
			lineHeight: 1.5,
			margin: "4px 0 10px"
		};
		const toolCallStyle = {
			fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
			fontSize: 11,
			color: "var(--dsw-alias-label-secondary, #666)",
			margin: "6px 0 0",
			wordBreak: "break-all"
		};
		/** An empty engine template for the add form. */
		function emptyEngine() {
			return {
				id: "",
				label: "",
				kind: "http-html",
				endpoint: "",
				requiresKey: false,
				resultParser: "html-bing",
				priority: 100,
				enabledByDefault: false,
				enabled: true
			};
		}
		/** Render the engine registry as an editable list plus an add form. */
		function EnginesEditor(props) {
			const { t } = props;
			const [draft, setDraft] = (0, react.useState)(void 0);
			const [tested, setTested] = (0, react.useState)(void 0);
			const field = (engine, key, id, label, hint = "") => {
				const value = engine[key];
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.SettingsValueField, {
					id,
					label,
					hint,
					text: typeof value === "string" ? value : "",
					overridden: false,
					invalid: false,
					overriddenLabel: "",
					resetLabel: "",
					invalidLabel: "",
					disabled: props.disabled,
					onEdit: (text) => {
						props.onEdit(engine.id, { [key]: text });
					},
					onReset: () => void 0
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: rowHeadStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("enginesTitle") }), props.enginesDirty ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "ghost",
						onClick: props.onResetEngines,
						children: t("reset")
					}) : null]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: sectionHintStyle,
					children: t("enginesHint")
				}),
				props.engines.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: sectionHintStyle,
					children: t("noEngines")
				}) : null,
				props.engines.map((engine, index) => {
					const ref = engine.credentialRef ?? "";
					const credential = ref.length > 0 ? props.credentials[ref] : void 0;
					const toolCall = `local_search_test engine="${engine.id || "?"}"`;
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: cardStyle,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: rowHeadStyle,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: {
										fontFamily: "inherit",
										fontSize: 13,
										fontWeight: 600
									},
									children: engine.label.length > 0 ? engine.label : engine.id || "(未命名)"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									style: {
										display: "inline-flex",
										alignItems: "center",
										gap: 6
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "ghost",
											disabled: props.disabled || index === 0,
											onClick: () => {
												props.onMove(engine.id, -1);
											},
											children: t("engineMoveUp")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "ghost",
											disabled: props.disabled || index === props.engines.length - 1,
											onClick: () => {
												props.onMove(engine.id, 1);
											},
											children: t("engineMoveDown")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "ghost",
											disabled: props.disabled,
											onClick: () => {
												setTested(tested === engine.id ? void 0 : engine.id);
											},
											title: t("engineTestHint"),
											children: t("engineTest")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
											variant: "ghost",
											disabled: props.disabled,
											onClick: () => {
												props.onRemove(engine.id);
											},
											children: t("engineRemove")
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FieldShell, {
								id: `engine-enabled-${engine.id}`,
								label: t("engineEnabled"),
								hint: "",
								disabled: props.disabled,
								overriddenLabel: "",
								resetLabel: "",
								invalidLabel: "",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									style: { marginTop: 4 },
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
										checked: engine.enabled,
										label: t("engineEnabled"),
										disabled: props.disabled,
										onChange: (next) => {
											props.onEdit(engine.id, { enabled: next });
										}
									})
								})
							}),
							field(engine, "id", `engine-id-${engine.id}`, t("engineId"), "唯一 id；改动相当于换一个引擎"),
							field(engine, "label", `engine-label-${engine.id}`, t("engineLabel")),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
								id: `engine-kind-${engine.id}`,
								label: t("engineKind"),
								hint: "http-html 轻量 HTTP；browser 浏览器渲染；api 带凭据 JSON",
								text: ENGINE_KINDS.includes(engine.kind) ? engine.kind : "",
								options: ENGINE_KINDS,
								disabled: props.disabled,
								onEdit: (text) => {
									props.onEdit(engine.id, { kind: text });
								}
							}),
							field(engine, "endpoint", `engine-endpoint-${engine.id}`, t("engineEndpoint"), "browser/api 可用 {query} 占位"),
							field(engine, "resultParser", `engine-parser-${engine.id}`, t("engineParser"), `内置：${props.builtInParsers.join(" / ")}`),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FieldShell, {
								id: `engine-key-${engine.id}`,
								label: t("engineRequiresKey"),
								hint: "",
								disabled: props.disabled,
								overriddenLabel: "",
								resetLabel: "",
								invalidLabel: "",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									style: { marginTop: 4 },
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
										checked: engine.requiresKey,
										label: t("engineRequiresKey"),
										disabled: props.disabled,
										onChange: (next) => {
											props.onEdit(engine.id, { requiresKey: next });
										}
									})
								})
							}),
							engine.requiresKey ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [field(engine, "credentialRef", `engine-ref-${engine.id}`, t("engineCredentialRef"), "凭据域中的引用名，如 MY_SEARCH_KEY"), ref.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.SettingsSecretField, {
								id: `engine-secret-${engine.id}`,
								label: t("engineSecretLabel"),
								hint: t("engineSecretHint"),
								text: props.secrets[ref] ?? "",
								configured: credential?.configured ?? false,
								stateLabel: credential?.configured ?? false ? t("engineSecretSet") : t("engineSecretUnset"),
								disabled: props.disabled || credential?.writable === false,
								onEdit: (text) => {
									props.onStageSecret(ref, text);
								}
							}) : null] }) : null,
							tested === engine.id ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								style: toolCallStyle,
								children: toolCall
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
								variant: "ghost",
								onClick: () => {
									(0, _deepseek_ai_dsh_client_ui_primitives.writeClipboard)(toolCall);
								},
								children: "复制"
							})] }) : null
						]
					}, `${engine.id}-${String(index)}`);
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: cardStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
						style: { fontSize: 13 },
						children: t("engineAddTitle")
					}), draft === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: { marginTop: 8 },
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
							variant: "ghost",
							disabled: props.disabled,
							onClick: () => {
								setDraft(emptyEngine());
							},
							children: t("engineAdd")
						})
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: { marginTop: 6 },
						children: [
							field(draft, "id", "new-engine-id", t("engineId")),
							field(draft, "label", "new-engine-label", t("engineLabel")),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
								id: "new-engine-kind",
								label: t("engineKind"),
								hint: "",
								text: draft.kind,
								options: ENGINE_KINDS,
								disabled: props.disabled,
								onEdit: (text) => {
									setDraft({
										...draft,
										kind: text
									});
								}
							}),
							field(draft, "endpoint", "new-engine-endpoint", t("engineEndpoint")),
							field(draft, "resultParser", "new-engine-parser", t("engineParser"), `内置：${props.builtInParsers.join(" / ")}`),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									gap: 8,
									marginTop: 8
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "ghost",
									disabled: props.disabled || draft.id.trim().length === 0 || draft.endpoint.trim().length === 0,
									onClick: () => {
										props.onAdd({
											...draft,
											priority: (props.engines.length + 1) * 10,
											enabledByDefault: false,
											enabled: true
										});
										setDraft(void 0);
									},
									children: t("engineAdd")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
									variant: "ghost",
									onClick: () => {
										setDraft(void 0);
									},
									children: t("engineCancel")
								})]
							})
						]
					})]
				})
			] });
		}
		/** A bare `Switch` (engine rows edit a draft, so the staged `ToggleField` does not apply). */
		function SwitchRow(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
				checked: props.checked,
				label: props.label,
				disabled: props.disabled,
				onChange: props.onChange
			});
		}
		//#endregion
		//#region src/client/ImportExport.tsx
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
		const textareaStyle = {
			width: "100%",
			boxSizing: "border-box",
			minHeight: 120,
			padding: "6px 8px",
			borderRadius: "var(--dsw-radius-sm, 4px)",
			border: "1px solid var(--dsw-alias-border-l2, #d0d0d0)",
			background: "var(--dsw-alias-bg-layer-3, transparent)",
			color: "var(--dsw-alias-label-primary, inherit)",
			fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
			fontSize: 11,
			resize: "vertical"
		};
		const hintStyle$1 = {
			color: "var(--dsw-alias-label-tertiary, #8b8b8b)",
			fontSize: 12,
			lineHeight: 1.5,
			margin: "4px 0 8px"
		};
		const errorStyle = {
			color: "var(--dsw-alias-label-error, #c0392b)",
			fontSize: 12,
			margin: "6px 0 0"
		};
		/** Render the export control and the import textarea. */
		function ImportExport(props) {
			const { t } = props;
			const [text, setText] = (0, react.useState)("");
			const [failed, setFailed] = (0, react.useState)(false);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
					style: { fontSize: 13 },
					children: t("importExportTitle")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: hintStyle$1,
					children: t("importExportHint")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						display: "flex",
						gap: 8,
						marginBottom: 8
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "ghost",
						disabled: props.disabled,
						onClick: () => {
							(0, _deepseek_ai_dsh_client_ui_primitives.writeClipboard)(JSON.stringify(props.onExport(), null, 2));
						},
						children: t("exportConfig")
					})
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
					htmlFor: "local-browser-web-import",
					style: { fontSize: 12 },
					children: t("importConfig")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
					id: "local-browser-web-import",
					style: {
						...textareaStyle,
						marginTop: 6
					},
					value: text,
					spellCheck: false,
					placeholder: t("importPlaceholder"),
					disabled: props.disabled,
					onChange: (event) => {
						setText(event.target.value);
						setFailed(false);
					}
				}),
				failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: errorStyle,
					children: t("importInvalid")
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: { marginTop: 8 },
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Button, {
						variant: "ghost",
						disabled: props.disabled || text.trim().length === 0,
						onClick: () => {
							try {
								const parsed = JSON.parse(text);
								if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
									setFailed(true);
									return;
								}
								props.onImport(parsed);
								setText("");
							} catch {
								setFailed(true);
							}
						},
						children: t("importApply")
					})
				})
			] });
		}
		//#endregion
		//#region src/client/locales.ts
		/** Chinese copy: the source of truth for the key union. */
		const zh = {
			title: "本地浏览器 Web",
			description: "用本机浏览器（CDP / Playwright）提供 web_search 与 web_fetch，含可扩展搜索引擎注册表、四阶段清洗管线与质量过滤。",
			tabSearch: "搜索",
			tabFetch: "抓取",
			tabProxy: "代理",
			tabClean: "清洗",
			tabQuality: "质量过滤",
			tabGeneral: "通用",
			save: "保存",
			saving: "保存中…",
			saveFailed: "保存未被 Host 接受；草稿已保留。",
			unavailable: "该命名空间当前未被 Host 服务，无法编辑。",
			readOnly: "当前配置文档为只读，无法写入。",
			overridden: "已覆盖",
			reset: "重置",
			invalidNumber: "不是合法数值",
			conflictWarning: "保存被拒绝。若配置已在其他界面被修改，会命中版本冲突（FORM_REVISION_CONFLICT）；草稿已保留，请重试。",
			groupSearch: "搜索设置",
			groupFetch: "抓取设置",
			groupProxy: "代理服务",
			groupClean: "清洗管线开关",
			groupQuality: "质量过滤规则与阈值",
			groupGeneral: "通用",
			proxyEnabled: "启用代理",
			proxyEnabledHint: "开启后可在下方选择让 HTTP 通道、浏览器渲染分别走代理；关闭则全部直连。",
			proxyUrl: "代理地址",
			proxyUrlHint: "http://127.0.0.1:7890、https://…、socks5://127.0.0.1:7891，或省略协议的 127.0.0.1:7890（按 HTTP 处理）；支持 http://user:pass@host:port。",
			proxyBypass: "直连名单",
			proxyBypassHint: "逗号分隔；example.com 会覆盖其子域，* 表示全部直连。CDP 端点与本地回环默认已在名单里。",
			proxyHttp: "HTTP 通道走代理",
			proxyHttpHint: "作用于 http-html / api 类引擎与 http 抓取后端（Bing、360 等走这条）。",
			proxyBrowser: "浏览器渲染走代理",
			proxyBrowserHint: "作用于 CDP / Playwright 抓取与 browser 类引擎（百度、Google 等）。注意：代理按浏览器上下文生效，开启后每次渲染都是新上下文，不复用默认 profile 的登录态；带用户名密码的代理在浏览器侧不生效。",
			proxyNote: "代理校验由 Host 在保存时执行：地址无法解析、协议不支持、端口非法都会拒绝保存。改动立即对下一次搜索/抓取生效，无需重载插件。",
			searchProvider: "默认搜索 Provider",
			searchProviderHint: "local-browser-search 注册本插件；deepseek-official 不注册，回退到内置远程搜索。改动需重载插件生效。",
			dispatchMode: "调度模式",
			dispatchModeHint: "bail：按优先级顺序回退，首个有结果的引擎胜出；parallel：并发查询前 N 个引擎并合并去重。",
			parallelMaxEngines: "并发引擎数上限",
			parallelMaxEnginesHint: "仅 parallel 模式生效，不得超过已启用引擎数。",
			searchTimeoutMs: "单引擎搜索超时（毫秒）",
			searchTimeoutMsHint: "一个引擎一次搜索的时间预算。",
			searchScorer: "结果评分器",
			searchScorerHint: "留空 = 只按质量规则排序；填 rerank-http = 用内置 HTTP 重排器（相关性 60% + 质量分 40% 混合）；填其他 id = 第三方通过 registerScorer 注册的评分器。评分器只重排，不丢弃结果，失败时自动退回原排序。",
			rerankEndpoint: "重排端点",
			rerankEndpointHint: "内置重排器的 HTTP 地址；兼容 TEI 的 /rerank（返回数组）与 Cohere/Jina/Infinity 风格（返回 results）。",
			rerankModel: "重排模型",
			rerankModelHint: "该端点识别的模型 id，例如 BAAI/bge-reranker-v2-m3。",
			rerankTimeoutMs: "重排超时（毫秒）",
			rerankTimeoutMsHint: "超时即放弃重排并保留原排序，搜索结果仍然返回。",
			fetchProvider: "默认抓取 Provider",
			fetchProviderHint: "local-browser-fetch 注册本插件；http 不注册，回退到内置纯传输抓取。改动需重载插件生效。",
			fetchBackend: "抓取后端",
			fetchBackendHint: "cdp：连接本机已运行的 Chrome（默认，无需下载）；playwright：可选本地浏览器；http：纯传输不执行 JS。",
			cdpEndpoint: "CDP 端点",
			cdpEndpointHint: "默认 http://127.0.0.1:9222，需以 --remote-debugging-port=9222 启动 Chrome。",
			browserTitle: "Chrome 调试端口",
			browserHint: "browser 类引擎（百度、Google）与 cdp 抓取后端都需要一台开了调试端口的 Chrome。Chrome 136+ 不接受默认数据目录，因此「检测并启动」会使用插件自有的数据目录。",
			browserUnknown: "未检测",
			browserRunning: "已连接",
			browserStopped: "未连接",
			browserCheck: "检测",
			browserLaunch: "检测并启动",
			browserChecking: "检测中…",
			browserLaunching: "启动中…",
			browserSearched: "已尝试的 Chrome 路径",
			browserRunningNote: "这个 Chrome 使用独立数据目录：在其中登录一次 Google / 百度，可显著降低 browser 类引擎遇到验证码的概率。",
			chromePath: "Chrome 可执行文件（一键启动）",
			chromePathHint: "留空则自动检测常见安装位置（macOS：/Applications/Google Chrome.app/…；Windows：Program Files 下的 chrome.exe）。",
			chromeProfileDir: "Chrome 数据目录（一键启动）",
			chromeProfileDirHint: "留空使用插件自有目录；Chrome 136+ 不允许在默认数据目录上开调试端口。",
			launchTimeoutMs: "启动等待预算（毫秒）",
			launchTimeoutMsHint: "启动后等待 /json/version 响应的最长时间。",
			browserPath: "浏览器可执行文件路径",
			browserPathHint: "仅 Playwright 后端使用；留空由 Playwright 自行解析。",
			headless: "无头模式",
			headlessHint: "Playwright 后端的无头开关；CDP 后端沿用你那台 Chrome 的启动方式。",
			profileMode: "浏览器 profile",
			profileModeHint: "shared：复用同一 profile（可带登录态）；isolated：每次请求新建隔离上下文。",
			fetchTimeoutMs: "单次抓取超时（毫秒）",
			fetchTimeoutMsHint: "一次抓取（含渲染）的时间预算。",
			maxConcurrency: "并发抓取上限",
			maxConcurrencyHint: "同时进行的抓取数量上限。",
			maxResponseBytes: "响应体字节上限",
			maxResponseBytesHint: "超过该字节数直接报 CONTENT_TOO_LARGE，不做部分读取。",
			maxBodyChars: "正文解码后字符上限",
			maxBodyCharsHint: "解码文本超过该长度会被截断并标记 truncated。",
			userAgent: "User-Agent",
			userAgentHint: "HTTP 后端与 http-html 引擎发送的 UA；默认是产品标识而非浏览器伪装。",
			cleanTransport: "阶段一：传输层安全",
			cleanTransportHint: "SSRF 守卫与协议校验始终生效；此开关控制体积/字符/重定向上限与人机验证识别。",
			cleanRender: "阶段二：浏览器渲染",
			cleanRenderHint: "关闭后改用纯传输读取（不经浏览器执行 JS）。",
			cleanExtract: "阶段二：正文提取",
			cleanExtractHint: "用 Readability 式 DOM 打分提取正文。",
			cleanExtractFallback: "阶段二：提取失败回退",
			cleanExtractFallbackHint: "打分失败时启用 Trafilatura 式段落启发式。",
			cleanMarkdown: "阶段三：转 Markdown",
			cleanMarkdownHint: "用 turndown 转 Markdown；关闭则把 HTML 交给工具层自行转换。",
			cleanQuality: "阶段四：质量过滤",
			cleanQualityHint: "关闭后跳过整层质量过滤（调试用）。",
			qualityEnabled: "质量过滤总开关",
			qualityEnabledHint: "一键旁路全部质量规则，便于调试提取效果。",
			qualityThin: "薄内容检测",
			qualityThinHint: "正文字符数低于阈值即判为薄内容。",
			qualityThinMinChars: "薄内容字符下限",
			qualityThinMinCharsHint: "低于该字符数命中 thin-content。",
			qualitySnippetMinChars: "摘要字符下限",
			qualitySnippetMinCharsHint: "搜索结果摘要天然比正文短，用独立下限；低于该字符数才算薄内容。",
			qualitySeo: "SEO 垃圾特征",
			qualitySeoHint: "关键词密度与重复段落比例两类特征。",
			qualitySeoDensity: "关键词密度上限",
			qualitySeoDensityHint: "0–1；最高频词占比超过该值命中 seo-keyword-stuffing。",
			qualitySeoDuplicate: "重复段落比例上限",
			qualitySeoDuplicateHint: "0–1；重复段落占比超过该值命中 seo-duplicate-boilerplate。",
			qualityAigc: "低质 AIGC 特征",
			qualityAigcHint: "检测机器写作套话标记。",
			qualityAigcRatio: "AIGC 标记占比上限",
			qualityAigcRatioHint: "0–1；含套话标记的句子占比超过该值命中 low-quality-aigc。",
			qualityDomain: "域名信誉",
			qualityDomainHint: "黑名单命中即降权；白名单命中豁免黑名单与部分规则。",
			qualityBlocklist: "域名黑名单",
			qualityBlocklistHint: "每行一个域名；子域自动匹配（example.com 命中 www.example.com）。",
			qualityAllowlist: "域名白名单",
			qualityAllowlistHint: "每行一个域名；命中即豁免。",
			qualityAuthority: "权威度评估",
			qualityAuthorityHint: "按来源分层（政府/学术/官方项目/媒体/社区/聚合站）与一手性评估，不再统计文内关键词。",
			qualityAuthorityMin: "权威度得分下限",
			qualityAuthorityMinHint: "0–100；低于该值命中 low-authority。",
			qualityFreshness: "时效性评估",
			qualityFreshnessHint: "30 天内加权、超期降权；抓取到的文章缺日期也扣分（摘要缺日期不扣）。",
			qualityStaleDays: "陈旧判定天数",
			qualityStaleDaysHint: "发布日超过该天数命中 stale。",
			qualityConflict: "跨源冲突检测",
			qualityConflictHint: "同一话题的不同来源给出不同数值/日期时并排标注，交给模型自行判断。",
			qualityAnnotate: "来源标注",
			qualityAnnotateHint: "把来源性质、一手/二手、日期与冲突写进结果摘要，让模型直接看到。",
			logLevel: "日志级别",
			logLevelHint: "每次搜索/抓取都会产出结构化日志行。",
			structuredLog: "结构化日志",
			structuredLogHint: "开启后每行输出一条 JSON 记录。",
			enginesTitle: "搜索引擎注册表",
			enginesHint: "每行的启用开关、显示名、顺序、endpoint、解析策略都可编辑；新增引擎会立即进入回退链。",
			noEngines: "暂无引擎。至少启用一个引擎，否则本地搜索无可用引擎。",
			enginesInvalid: "引擎列表中存在问题项（缺 id/endpoint 或解析策略未注册），Host 会拒绝保存。",
			engineEnabled: "启用",
			engineId: "引擎 id",
			engineLabel: "显示名称",
			engineKind: "执行方式",
			engineEndpoint: "搜索端点",
			engineParser: "结果解析策略",
			engineRequiresKey: "需要凭据",
			engineCredentialRef: "凭据引用名",
			engineCredential: "凭据值",
			enginePriority: "顺序",
			engineMoveUp: "上移",
			engineMoveDown: "下移",
			engineRemove: "删除",
			engineAddTitle: "添加自定义引擎",
			engineAdd: "添加引擎",
			engineCancel: "取消",
			engineTest: "测试连接",
			engineTestHint: "面板无法直接执行 Host 代码；请在会话中运行该工具调用进行真实测试。",
			engineSecretSet: "已配置",
			engineSecretUnset: "未配置",
			engineSecretLabel: "引擎凭据（写入凭据域）",
			engineSecretHint: "值只写入凭据域，不会进入配置或表单响应。",
			testTitle: "如何测试引擎",
			testHowTo: "在会话中让 agent 运行 local_search_test（可在参数里指定 engine），它会返回可达性、耗时、结果条数与失败阶段。",
			importExportTitle: "配置导出 / 导入",
			importExportHint: "导出为 JSON 便于备份迁移；导入会作为一次保存写回（整个区块覆盖）。",
			exportConfig: "导出当前配置",
			importConfig: "导入 JSON",
			importPlaceholder: "粘贴导出的 JSON…",
			importApply: "应用导入",
			importInvalid: "JSON 无法解析，未做任何修改。"
		};
		/** English copy, keyed by the same union. */
		const en = {
			title: "Local browser Web",
			description: "Local-browser (CDP / Playwright) web_search and web_fetch, with an extensible engine registry, a four-stage cleaning pipeline, and quality filtering.",
			tabSearch: "Search",
			tabFetch: "Fetch",
			tabProxy: "Proxy",
			tabClean: "Cleaning",
			tabQuality: "Quality",
			tabGeneral: "General",
			save: "Save",
			saving: "Saving…",
			saveFailed: "The host did not accept the save; your draft is kept.",
			unavailable: "This namespace is not served by the host; nothing is editable.",
			readOnly: "The configuration document is read-only.",
			overridden: "overridden",
			reset: "Reset",
			invalidNumber: "not a valid number",
			conflictWarning: "Save refused. If the configuration changed elsewhere this is a revision conflict (FORM_REVISION_CONFLICT); the draft is kept — retry.",
			groupSearch: "Search settings",
			groupFetch: "Fetch settings",
			groupProxy: "Proxy",
			groupClean: "Cleaning pipeline switches",
			groupQuality: "Quality rules and thresholds",
			groupGeneral: "General",
			proxyEnabled: "Enable proxy",
			proxyEnabledHint: "When on, choose below whether the HTTP path, the browser renders, or both go through it. Off means everything connects directly.",
			proxyUrl: "Proxy address",
			proxyUrlHint: "http://127.0.0.1:7890, https://…, socks5://127.0.0.1:7891, or a bare 127.0.0.1:7890 (read as HTTP). user:pass@ credentials are supported.",
			proxyBypass: "Bypass list",
			proxyBypassHint: "Comma separated; example.com also covers its subdomains, * bypasses everything. The CDP endpoint and loopback are on the list by default.",
			proxyHttp: "Proxy the HTTP path",
			proxyHttpHint: "Covers http-html / api engines and the http fetch backend (Bing, 360, …).",
			proxyBrowser: "Proxy browser renders",
			proxyBrowserHint: "Covers CDP / Playwright fetches and browser-kind engines (Baidu, Google, …). Note: a proxy is applied per browser context, so each proxied render starts in a fresh context without the default profile logins; credentials in the URL are not used by the browser side.",
			proxyNote: "The host validates the proxy on save: an unparsable address, an unsupported scheme, or a bad port refuses the save. A change applies to the next search or fetch — no plugin reload.",
			searchProvider: "Default search provider",
			searchProviderHint: "local-browser-search registers this plugin; deepseek-official registers nothing and falls back to the built-in remote search. A change needs a plugin reload.",
			dispatchMode: "Dispatch mode",
			dispatchModeHint: "bail: walk engines in priority order, first non-empty wins. parallel: query the top N concurrently and merge.",
			parallelMaxEngines: "Concurrent engine cap",
			parallelMaxEnginesHint: "Only used in parallel mode; may not exceed the enabled engine count.",
			searchTimeoutMs: "Per-engine search timeout (ms)",
			searchTimeoutMsHint: "Time budget for one engine, one query.",
			searchScorer: "Result scorer",
			searchScorerHint: "Empty orders by the quality rules only; rerank-http uses the built-in HTTP reranker (60% relevance / 40% quality blend); any other id selects a scorer registered through registerScorer. A scorer reorders and never drops results, and falls back to the original order when it fails.",
			rerankEndpoint: "Rerank endpoint",
			rerankEndpointHint: "HTTP address of the built-in reranker; accepts TEI /rerank (array response) and Cohere/Jina/Infinity style ({ results }).",
			rerankModel: "Rerank model",
			rerankModelHint: "Model id that endpoint knows, e.g. BAAI/bge-reranker-v2-m3.",
			rerankTimeoutMs: "Rerank timeout (ms)",
			rerankTimeoutMsHint: "On timeout the rerank is skipped and the original order is returned — results are never withheld.",
			fetchProvider: "Default fetch provider",
			fetchProviderHint: "local-browser-fetch registers this plugin; http registers nothing and falls back to the built-in plain transport. A change needs a plugin reload.",
			fetchBackend: "Fetch backend",
			fetchBackendHint: "cdp: attach to an already-running Chrome (default, no download). playwright: optional local browser. http: plain transport, no JavaScript.",
			cdpEndpoint: "CDP endpoint",
			cdpEndpointHint: "Defaults to http://127.0.0.1:9222; start Chrome with --remote-debugging-port=9222.",
			browserTitle: "Chrome debug port",
			browserHint: "Browser-kind engines (Baidu, Google) and the cdp fetch backend all need a Chrome listening on a debug port. Chrome 136+ refuses the default data directory, so “Check and start” uses a profile owned by this plugin.",
			browserUnknown: "Not checked",
			browserRunning: "Connected",
			browserStopped: "Not connected",
			browserCheck: "Check",
			browserLaunch: "Check and start",
			browserChecking: "Checking…",
			browserLaunching: "Starting…",
			browserSearched: "Chrome paths tried",
			browserRunningNote: "This Chrome uses its own data directory: sign in to Google / Baidu there once to make browser-kind engines far less likely to hit a challenge.",
			chromePath: "Chrome executable (one-click start)",
			chromePathHint: "Empty auto-detects the usual install locations (macOS: /Applications/Google Chrome.app/…; Windows: chrome.exe under Program Files).",
			chromeProfileDir: "Chrome data directory (one-click start)",
			chromeProfileDirHint: "Empty uses the plugin-owned directory; Chrome 136+ does not allow remote debugging on the default profile.",
			launchTimeoutMs: "Launch wait budget (ms)",
			launchTimeoutMsHint: "How long to wait for /json/version after spawning Chrome.",
			browserPath: "Browser executable path",
			browserPathHint: "Playwright backend only; empty lets Playwright resolve its own browser.",
			headless: "Headless",
			headlessHint: "Playwright backend only; the CDP backend inherits how you started Chrome.",
			profileMode: "Browser profile",
			profileModeHint: "shared: reuse one profile (keeps logins). isolated: a fresh context per request.",
			fetchTimeoutMs: "Per-fetch timeout (ms)",
			fetchTimeoutMsHint: "Time budget for one fetch, rendering included.",
			maxConcurrency: "Concurrent fetch cap",
			maxConcurrencyHint: "Upper bound on fetches in flight.",
			maxResponseBytes: "Response byte cap",
			maxResponseBytesHint: "A larger body fails with CONTENT_TOO_LARGE instead of being partially read.",
			maxBodyChars: "Decoded character cap",
			maxBodyCharsHint: "Text longer than this is cut and flagged truncated.",
			userAgent: "User-Agent",
			userAgentHint: "Sent by the HTTP backend and http-html engines; a product agent, not a browser disguise.",
			cleanTransport: "Stage 1: transport safety",
			cleanTransportHint: "The SSRF guard and scheme check always run; this switch governs the size/char/redirect caps and challenge detection.",
			cleanRender: "Stage 2: browser rendering",
			cleanRenderHint: "Off falls back to plain transport (no JavaScript execution).",
			cleanExtract: "Stage 2: content extraction",
			cleanExtractHint: "Readability-style DOM scoring to lift the main content.",
			cleanExtractFallback: "Stage 2: extraction fallback",
			cleanExtractFallbackHint: "Enable the Trafilatura-style paragraph heuristic when scoring fails.",
			cleanMarkdown: "Stage 3: to Markdown",
			cleanMarkdownHint: "Convert with turndown; off hands the raw HTML to the tool layer instead.",
			cleanQuality: "Stage 4: quality filter",
			cleanQualityHint: "Off bypasses the whole quality layer (debugging).",
			qualityEnabled: "Quality filter master switch",
			qualityEnabledHint: "Bypass every quality rule at once, for debugging extraction.",
			qualityThin: "Thin content",
			qualityThinHint: "Text below the threshold is a thin-content hit.",
			qualityThinMinChars: "Thin-content character floor",
			qualityThinMinCharsHint: "Below this character count, thin-content fires.",
			qualitySnippetMinChars: "Snippet character floor",
			qualitySnippetMinCharsHint: "Search snippets are naturally shorter than articles, so they get their own floor.",
			qualitySeo: "SEO spam",
			qualitySeoHint: "Keyword stuffing and repeated boilerplate.",
			qualitySeoDensity: "Keyword density cap",
			qualitySeoDensityHint: "0–1; a top-word ratio above this fires seo-keyword-stuffing.",
			qualitySeoDuplicate: "Duplicate paragraph ratio cap",
			qualitySeoDuplicateHint: "0–1; a repeated-paragraph ratio above this fires seo-duplicate-boilerplate.",
			qualityAigc: "Low-quality AIGC",
			qualityAigcHint: "Detects machine-written filler markers.",
			qualityAigcRatio: "AIGC marker ratio cap",
			qualityAigcRatioHint: "0–1; a marked-sentence ratio above this fires low-quality-aigc.",
			qualityDomain: "Domain reputation",
			qualityDomainHint: "Blocklisted domains are down-ranked; allowlisted ones are exempt.",
			qualityBlocklist: "Domain blocklist",
			qualityBlocklistHint: "One domain per line; subdomains match (example.com matches www.example.com).",
			qualityAllowlist: "Domain allowlist",
			qualityAllowlistHint: "One domain per line; a hit exempts the page.",
			qualityAuthority: "Authority assessment",
			qualityAuthorityHint: "Rates the publisher tier (government/academic/project/press/community/aggregator) and whether the page is first-hand — no keyword counting.",
			qualityAuthorityMin: "Authority floor",
			qualityAuthorityMinHint: "0–100; below this fires low-authority.",
			qualityFreshness: "Freshness assessment",
			qualityFreshnessHint: "Recent pages gain, over-age pages lose; an article with no date also loses (a snippet is not penalised).",
			qualityStaleDays: "Stale after (days)",
			qualityStaleDaysHint: "A publication older than this fires stale.",
			qualityConflict: "Cross-source conflicts",
			qualityConflictHint: "Flags sources that disagree on a number or date for the same subject, leaving the judgement to the model.",
			qualityAnnotate: "Source annotation",
			qualityAnnotateHint: "Writes the tier, primary/secondary status, date and conflicts into each summary so the model can see them.",
			logLevel: "Log level",
			logLevelHint: "Every search and fetch emits a structured log line.",
			structuredLog: "Structured log",
			structuredLogHint: "On emits one JSON line per operation.",
			enginesTitle: "Search-engine registry",
			enginesHint: "Each row edits its enable switch, display name, order, endpoint, and parser; a new engine joins the fallback chain immediately.",
			noEngines: "No engines. Enable at least one, or local search has nothing to run.",
			enginesInvalid: "The engine list has problems (missing id/endpoint, or an unregistered parser); the host will refuse the save.",
			engineEnabled: "Enabled",
			engineId: "Engine id",
			engineLabel: "Display name",
			engineKind: "Kind",
			engineEndpoint: "Search endpoint",
			engineParser: "Result parser",
			engineRequiresKey: "Requires credential",
			engineCredentialRef: "Credential reference",
			engineCredential: "Credential value",
			enginePriority: "Order",
			engineMoveUp: "Move up",
			engineMoveDown: "Move down",
			engineRemove: "Remove",
			engineAddTitle: "Add a custom engine",
			engineAdd: "Add engine",
			engineCancel: "Cancel",
			engineTest: "Test connection",
			engineTestHint: "The panel cannot run host code; run this tool call from a session to test for real.",
			engineSecretSet: "configured",
			engineSecretUnset: "not configured",
			engineSecretLabel: "Engine credential (written to the credentials domain)",
			engineSecretHint: "The value is written to the credentials domain only — never to the config or a form response.",
			testTitle: "How to test an engine",
			testHowTo: "Ask the agent to run local_search_test (optionally with an engine argument); it reports reachability, latency, result count, and the failing stage.",
			importExportTitle: "Config export / import",
			importExportHint: "Export to JSON for backup; import stages a save that replaces the whole section.",
			exportConfig: "Export current config",
			importConfig: "Import JSON",
			importPlaceholder: "Paste an exported JSON document…",
			importApply: "Apply import",
			importInvalid: "That JSON did not parse; nothing was changed."
		};
		/** The form chrome's copy, adapted to the primitives' label contract. */
		function formLabels(t) {
			return {
				unavailable: t("unavailable"),
				readOnly: t("readOnly"),
				saveFailed: t("saveFailed"),
				save: t("save"),
				saving: t("saving")
			};
		}
		//#endregion
		//#region src/client/Panel.tsx
		/**
		* The plugin's settings page, browser half.
		*
		* Mounted at the `settings.section` slot so it gets its own entry in the DSH
		* Settings navigation (rather than living as a tab under the Plugins section).
		* Inside, six tabs keep the ~45 editable fields legible: search (with the engine
		* registry editor), fetch, proxy, cleaning, quality, and general.
		*
		* Every control stages a draft; the form's save is the single write.
		*
		* @module dsh-local-browser-web/client/Panel
		*/
		/** Result-parser ids that ship with the plugin (spelled here; the browser half cannot read host code). */
		const BUILT_IN_PARSERS = [
			"html-bing",
			"html-ddg",
			"html-baidu",
			"html-google",
			"html-so360",
			"json-generic"
		];
		const hintStyle = {
			color: "var(--dsw-alias-label-tertiary, #8b8b8b)",
			fontSize: 12,
			lineHeight: 1.5,
			margin: "4px 0 12px"
		};
		const noticeStyle = {
			color: "var(--dsw-alias-label-error, #c0392b)",
			fontSize: 12,
			lineHeight: 1.5,
			margin: "0 0 10px"
		};
		/** Render one field by its declared kind. */
		function Field(props) {
			const { field, state } = props;
			const shared = {
				id: field.id,
				label: props.t(field.labelKey),
				hint: props.t(field.hintKey),
				disabled: props.disabled,
				onReset: props.onReset,
				overriddenLabel: props.t("overridden"),
				resetLabel: props.t("reset")
			};
			switch (field.kind) {
				case "boolean": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ToggleField, {
					...shared,
					text: state.text,
					overridden: state.overridden,
					onEdit: props.onEdit
				});
				case "select": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SelectField, {
					...shared,
					text: state.text,
					options: field.options ?? [],
					overridden: state.overridden,
					onEdit: props.onEdit
				});
				case "lines": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LinesField, {
					...shared,
					text: state.text,
					invalid: state.invalid,
					overridden: state.overridden,
					onEdit: props.onEdit
				});
				default: return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.SettingsValueField, {
					...shared,
					text: state.text,
					overridden: state.overridden,
					invalid: state.invalid,
					invalidLabel: props.t("invalidNumber"),
					numeric: field.kind === "number",
					onEdit: props.onEdit
				});
			}
		}
		/** Render one named group of fields. */
		function Group(props) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
				style: {
					fontSize: 13,
					margin: "0 0 4px"
				},
				children: props.t(props.titleKey)
			}), props.fields.map((field) => {
				const key = field.path.join(".");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Field, {
					field,
					state: props.state.fields[key] ?? {
						text: "",
						overridden: false,
						invalid: false
					},
					t: props.t,
					disabled: props.disabled,
					onEdit: (text) => {
						props.props.editPath(field.path, text);
					},
					onReset: () => {
						props.props.resetPath(field.path);
					}
				}, key);
			})] });
		}
		/**
		* The Chrome connection card: live state plus the two actions.
		*
		* Status is fetched once on mount (the panel should not lie about a port it has
		* not checked) and after every click. Nothing here touches the config form.
		*/
		function BrowserCard(props) {
			const [busy, setBusy] = (0, react.useState)("idle");
			const [status, setStatus] = (0, react.useState)(void 0);
			const run = async (mode) => {
				setBusy(mode);
				try {
					setStatus(mode === "check" ? await props.onStatus() : await props.onLaunch());
				} finally {
					setBusy("idle");
				}
			};
			(0, react.useEffect)(() => {
				run("check");
			}, []);
			const stateText = status === void 0 ? props.t("browserUnknown") : status.running ? props.t("browserRunning") : props.t("browserStopped");
			const stateColor = status === void 0 ? "var(--dsw-alias-label-tertiary, #8b8b8b)" : status.running ? "var(--dsw-alias-label-success, #2e7d32)" : "var(--dsw-alias-label-error, #c0392b)";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: { marginBottom: 18 },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						style: {
							fontSize: 13,
							margin: "0 0 4px"
						},
						children: props.t("browserTitle")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle,
						children: props.t("browserHint")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							gap: 10,
							margin: "0 0 8px"
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: {
									color: stateColor,
									fontSize: 12,
									fontWeight: 600
								},
								children: ["● ", stateText]
							}),
							status?.running === true && status.browser !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: {
									fontSize: 12,
									color: "var(--dsw-alias-label-tertiary, #8b8b8b)"
								},
								children: status.browser
							}) : null,
							status !== void 0 && status.endpoint.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: {
									fontSize: 12,
									color: "var(--dsw-alias-label-tertiary, #8b8b8b)"
								},
								children: status.endpoint
							}) : null
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: 8
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: props.disabled || busy !== "idle",
							onClick: () => {
								run("check");
							},
							children: busy === "check" ? props.t("browserChecking") : props.t("browserCheck")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: props.disabled || busy !== "idle",
							onClick: () => {
								run("launch");
							},
							children: busy === "launch" ? props.t("browserLaunching") : props.t("browserLaunch")
						})]
					}),
					status !== void 0 && !status.running && status.message !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: noticeStyle,
						children: status.message
					}) : null,
					status !== void 0 && !status.running && status.searched.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("details", {
						style: { marginTop: 6 },
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("summary", {
							style: {
								fontSize: 12,
								cursor: "pointer"
							},
							children: props.t("browserSearched")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
							style: {
								fontSize: 12,
								margin: "6px 0 0",
								paddingLeft: 18
							},
							children: status.searched.map((path) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: path }) }, path))
						})]
					}) : null,
					status?.running === true ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle,
						children: props.t("browserRunningNote")
					}) : null
				]
			});
		}
		/**
		* Render the plugin's settings page.
		* @param props - the page's locale seat, the form face, and the owner's `close`.
		* @returns the section body.
		*/
		function Panel(props) {
			const { t } = props;
			const state = props.useLocalBrowserWeb((snapshot) => snapshot);
			const [tab, setTab] = (0, react.useState)("search");
			const disabled = !state.writable;
			const group = (titleKey) => {
				const found = FIELD_GROUPS.find((candidate) => candidate.titleKey === titleKey);
				if (found === void 0) return null;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Group, {
					titleKey: found.titleKey,
					fields: found.fields,
					state,
					t,
					disabled,
					props
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", {
					style: {
						fontSize: 15,
						margin: "0 0 4px"
					},
					children: t("title")
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: hintStyle,
					children: t("description")
				}),
				state.conflict ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: noticeStyle,
					children: t("conflictWarning")
				}) : null,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_deepseek_ai_dsh_client_ui_primitives.SettingsForm, {
					labels: formLabels(t),
					state,
					onSave: props.save,
					onDiscard: props.discard,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.SegmentedTabs, {
						label: t("title"),
						value: tab,
						onChange: setTab,
						items: [
							{
								value: "search",
								id: "tab-search",
								label: t("tabSearch"),
								panelId: "local-browser-web-panel"
							},
							{
								value: "fetch",
								id: "tab-fetch",
								label: t("tabFetch"),
								panelId: "local-browser-web-panel"
							},
							{
								value: "proxy",
								id: "tab-proxy",
								label: t("tabProxy"),
								panelId: "local-browser-web-panel"
							},
							{
								value: "clean",
								id: "tab-clean",
								label: t("tabClean"),
								panelId: "local-browser-web-panel"
							},
							{
								value: "quality",
								id: "tab-quality",
								label: t("tabQuality"),
								panelId: "local-browser-web-panel"
							},
							{
								value: "general",
								id: "tab-general",
								label: t("tabGeneral"),
								panelId: "local-browser-web-panel"
							}
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						id: "local-browser-web-panel",
						style: { paddingTop: 12 },
						children: [
							tab === "search" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								group("groupSearch"),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(EnginesEditor, {
									t,
									disabled,
									engines: state.engines,
									enginesDirty: state.enginesDirty,
									credentials: state.credentials,
									secrets: state.secrets,
									builtInParsers: BUILT_IN_PARSERS,
									onEdit: props.editEngine,
									onMove: props.moveEngine,
									onRemove: props.removeEngine,
									onAdd: props.addEngine,
									onStageSecret: props.stageSecret,
									onResetEngines: props.resetEngines
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(FieldShell, {
									id: "local-browser-web-test-note",
									label: t("testTitle"),
									hint: t("testHowTo"),
									disabled,
									overriddenLabel: "",
									resetLabel: "",
									invalidLabel: "",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {})
								})
							] }) : null,
							tab === "fetch" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BrowserCard, {
								t,
								disabled,
								onStatus: props.browserStatus,
								onLaunch: props.launchBrowser
							}), group("groupFetch")] }) : null,
							tab === "proxy" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [group("groupProxy"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								style: hintStyle,
								children: t("proxyNote")
							})] }) : null,
							tab === "clean" ? group("groupClean") : null,
							tab === "quality" ? group("groupQuality") : null,
							tab === "general" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [group("groupGeneral"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ImportExport, {
								t,
								disabled,
								onExport: props.exportConfig,
								onImport: props.importConfig
							})] }) : null
						]
					})]
				})
			] });
		}
		//#endregion
		//#region src/client/browserControl.ts
		/** The route the host half serves (spelled here; the halves never share code). */
		const BROWSER_CONTROL_PATH = "/local-browser-web/browser";
		/** Posts one control action and normalises every failure into a status view. */
		var BrowserControl = class {
			fetcher;
			/**
			* @param fetcher - same-origin carrier; defaults to the browser's `fetch`.
			*/
			constructor(fetcher = (input, init) => fetch(input, init)) {
				this.fetcher = fetcher;
			}
			/** Probe the endpoint without spawning anything. */
			async status() {
				return await this.post("status");
			}
			/** Probe, and start Chrome when the endpoint is absent. */
			async launch() {
				return await this.post("launch");
			}
			async post(action) {
				try {
					const response = await this.fetcher(BROWSER_CONTROL_PATH, {
						method: "POST",
						headers: { "content-type": "application/json" },
						body: JSON.stringify({ action }),
						credentials: "same-origin"
					});
					if (!response.ok) return unavailable(`HTTP ${String(response.status)}`);
					const body = await response.json();
					if (typeof body.endpoint !== "string" || typeof body.running !== "boolean") return unavailable("响应格式不正确");
					return {
						ok: body.ok === true,
						running: body.running,
						endpoint: body.endpoint,
						profileDir: typeof body.profileDir === "string" ? body.profileDir : "",
						launched: body.launched === true,
						searched: Array.isArray(body.searched) ? body.searched.filter((item) => typeof item === "string") : [],
						...typeof body.browser === "string" ? { browser: body.browser } : {},
						...typeof body.chromePath === "string" ? { chromePath: body.chromePath } : {},
						...typeof body.code === "string" ? { code: body.code } : {},
						...typeof body.message === "string" ? { message: body.message } : {}
					};
				} catch (error) {
					return unavailable(error instanceof Error ? error.message : String(error));
				}
			}
		};
		/** A status for "the route itself is not answering" (old profile, no web server). */
		function unavailable(message) {
			return {
				ok: false,
				running: false,
				endpoint: "",
				profileDir: "",
				launched: false,
				searched: [],
				code: "UNAVAILABLE",
				message
			};
		}
		//#endregion
		//#region src/client/index.ts
		/** Required services: the slot registry, the dictionaries, the config forms, and the credentials domain. */
		const inject = [
			"slots",
			"locale",
			"configForms",
			"remote",
			"remote.credentials"
		];
		/**
		* Mount the panel.
		* @param ctx - the browser plugin's context.
		*/
		function apply(ctx) {
			const t = ctx.locale.bind(NS);
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "local-browser-web: dictionaries");
			const form = new PanelForm(ctx.configForms.get(ENTRY_ID), ctx);
			ctx.effect(() => () => {
				form.dispose();
			}, "local-browser-web: form subscription");
			const browser = new BrowserControl();
			ctx.effect(() => ctx.remote.$on("credentials/reference-updated", (ref) => {
				form.refreshCredential(ref);
			}), "local-browser-web: credential invalidations");
			ctx.effect(() => ctx.configForms.whileServed([ENTRY_ID], () => ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: ENTRY_ID,
				order: 60,
				label: () => t("title"),
				locale: NS,
				inject: () => panelFace(form, browser)
			}, Panel))), "local-browser-web: settings section");
		}
		//#endregion
		exports.BROWSER_CONTROL_PATH = BROWSER_CONTROL_PATH;
		exports.BrowserControl = BrowserControl;
		exports.ENTRY_ID = ENTRY_ID;
		exports.NS = NS;
		exports.Panel = Panel;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map