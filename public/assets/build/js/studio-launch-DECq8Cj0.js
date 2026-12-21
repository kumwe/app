import { t as computePreviewDraftDigest } from "./preview-identity-DsVOpjQX.js";
import { h as i, m as S } from "./reveal-validation-D6Ok7_Mn.js";
// assets/administrator/components/studio-workspace-styles.ts
var workspaceStyles = i`
/* Adapted from kumwe/studio-playground public/workspace.css (f3fd9e6) for hosted Studio. */
/* The host supplies typography and frame controls. Studio owns the outline,
   library, inspector and responsive panel widths in every builder. */
:host {
  --studio-border: #e0e2e6;
  --studio-panel: #fff;
  --studio-primary: #0967bd;
  --studio-muted: #59626b;
  color: #30363c;
  color-scheme: light;
  font:
    400 0.875rem/1.45 Inter,
    ui-sans-serif,
    system-ui,
    sans-serif;
  accent-color: var(--studio-primary);
  scrollbar-color: #b6bbc1 transparent;
}

:host([presentation='fullscreen']),
.contextual-workspace,
.statusbar,
.canvas-toolbar,
.pane-switcher,
.preview-canvas-status {
  background: var(--studio-panel);
  border-color: var(--studio-border);
}

.contextual-workspace:not([data-presentation='fullscreen']) {
  border-radius: 0.2rem;
}

.contextual-header {
  align-items: center;
  border-radius: inherit;
  background: var(--studio-panel);
  padding: 0.55rem 0.85rem;
  gap: 0.5rem;
  grid-template-columns: minmax(8rem, 1fr) minmax(0, 56rem);
}

.contextual-identity h1 {
  font-size: 0.9375rem;
  font-weight: 550;
  overflow-wrap: anywhere;
}

/* Keep the long machine coordinates available to assistive technology. */
.contextual-identity p {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  clip-path: inset(50%);
  overflow: hidden;
}

.contextual-actions {
  justify-content: end;
}

.contextual-mode-tabs,
.pane-switcher {
  padding: 0.45rem 0.7rem;
  gap: 0.375rem;
}

.contextual-mode-tabs button {
  min-inline-size: 0;
  padding-inline: 1.1rem;
}

.contextual-status {
  align-items: center;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 0.35rem;
  padding: 0.55rem 0.85rem;
}

:where(.contextual-workspace) :is(button, input[type='file']) {
  box-sizing: border-box;
  min-block-size: 2.15rem;
  max-inline-size: 100%;
  background: white;
  color: inherit;
  border: 1px solid var(--studio-border);
  border-radius: 0.1875rem;
  padding: 0.36rem 0.62rem;
  font-size: 0.815rem;
  font-weight: 450;
  overflow-wrap: anywhere;
}

:where(.contextual-workspace) button:enabled:hover {
  color: var(--studio-primary);
  background: #f2f6fa;
}

.contextual-mode-tabs button,
.contextual-presentations button,
.pane-switcher button {
  background: transparent;
  border-color: transparent;
  border-radius: 0;
  border-block-end-width: 2px;
}

.contextual-mode-tabs button[aria-selected='true'],
.contextual-presentations button[aria-pressed='true'],
.pane-switcher button[aria-pressed='true'],
.canvas-toolbar button[aria-pressed='true'] {
  color: var(--studio-primary);
  border-color: transparent;
  border-block-end: 2px solid currentColor;
  box-shadow: none;
}

.model-field-add {
  color: white;
  background: var(--studio-primary);
  border-color: transparent;
  font-weight: 550;
}

.model-field-add:enabled:hover {
  background: #07579e;
  color: white;
}

:where(.contextual-workspace)
  :is(input:not([type='file']), select, textarea, [contenteditable='true']) {
  background: white;
  color: inherit;
  border-color: #adb3bb;
  box-sizing: border-box;
  min-inline-size: 0;
  max-inline-size: 100%;
}

::placeholder {
  color: var(--studio-muted);
}

:is(button, input, select, textarea, summary, [contenteditable]):focus-visible {
  outline: 0.16rem solid var(--studio-primary);
  outline-offset: 0.1rem;
}

.model-panel,
.content-panel {
  grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
  padding: 0.875rem;
  gap: 0.875rem;
}

.entry-field-list,
.model-field-form {
  gap: 0.9rem;
  margin-block-start: 1rem;
}

.model-field-list li {
  min-inline-size: 0;
  overflow-wrap: anywhere;
  padding: 0.65rem 0.1rem;
  gap: 0.3rem;
}

.contextual-status p {
  margin: 0;
}

.contextual-status,
.model-field-list,
.entry-field-control,
.form-control,
.checkbox-control {
  font-size: 0.86rem;
}

.canvas-toolbar button {
  border-radius: 0;
  border-block-end-width: 2px;
}

.canvas-toolbar {
  gap: 0.4rem;
  padding: 0.4rem 0.65rem;
}

.contextual-presentations {
  gap: 0.1rem;
}

.entry-advanced-holder :is(button, select) {
  font-size: 0.78rem;
  min-block-size: 1.95rem;
  margin-block-end: 0.25rem;
  margin-inline-end: 0.25rem;
}

@media (max-width: 54rem) {
  .contextual-actions {
    justify-content: start;
  }
  .contextual-actions button,
  .pane-switcher button,
  .contextual-mode-tabs button,
  .canvas-toolbar button {
    font-size: 0.78rem;
    padding: 0.4rem 0.48rem;
  }
  .contextual-mode-tabs button {
    flex: 1 1 auto;
  }
  .contextual-status {
    grid-template-columns: minmax(0, 1fr);
  }
  .model-panel,
  .content-panel,
  .field-builder,
  .field-values,
  .model-fields {
    padding: 0.6rem;
  }
}

/* On a wide workspace, share the first grid row between the title, mode
   switcher and presentation controls. Keep the tablist and keyboard order intact. */
.contextual-workspace {
  container: studio-frame / inline-size;
}
@container studio-frame (width >= 71rem) {
  .contextual-header {
    grid-area: 1 / 1;
    grid-template-columns: minmax(7rem, 1fr) minmax(0, 4fr);
    column-gap: 19rem;
    border-radius: 0.2rem 0.2rem 0 0;
  }
  .contextual-body:not([hidden]) {
    display: contents;
  }
  .contextual-mode-tabs {
    grid-area: 1 / 1;
    place-self: center start;
    margin-inline-start: calc((100% - 19rem) / 5 + 0.8rem);
    max-inline-size: 19rem;
    box-sizing: border-box;
    border: 0;
    padding: 0;
    z-index: 1;
  }
  .contextual-mode-tabs button {
    padding-inline: 0.85rem;
  }
  .contextual-body > .contextual-panel {
    grid-area: 2 / 1;
  }
  .contextual-status {
    grid-area: 3 / 1;
  }
}

/* On phones, group Return with the title and give the save actions their own row. */
@container studio-frame (width < 39rem) {
  .contextual-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    align-items: center;
    min-inline-size: 0;
    gap: 0.2rem 0.4rem;
    padding: 0.28rem 0.45rem;
  }
  .contextual-actions {
    display: contents;
  }
  .contextual-presentations {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-content: space-evenly;
    gap: 0;
  }
  .contextual-presentations button,
  .pane-switcher button {
    flex: 1 1 auto;
  }
  .contextual-save-actions {
    grid-row: 3;
    grid-column: 1 / -1;
    justify-content: center;
  }
  .contextual-identity h1 {
    font-size: 0.85rem;
  }
  .contextual-actions button,
  .contextual-mode-tabs button {
    min-block-size: 2rem;
    padding: 0.28rem 0.2rem;
  }
  .contextual-save-actions button {
    padding-inline: 0.45rem;
  }
  .contextual-mode-tabs {
    padding: 0.32rem 0.55rem;
  }
}
@container studio-workspace (width < 29rem) {
  .pane-switcher,
  .canvas-toolbar {
    flex: none;
    flex-wrap: nowrap;
    gap: 0.27rem;
    padding: 0.32rem 0.45rem;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  .canvas-toolbar button,
  .pane-switcher button {
    min-block-size: 2rem;
    padding: 0.26rem 0.42rem;
    font-size: 0.75rem;
    white-space: nowrap;
  }
  .canvas-toolbar {
    flex-wrap: wrap;
    padding-inline: 0.25rem;
  }
  .canvas-toolbar button {
    padding-inline: 0.26rem;
  }
  .canvas-toolbar .toolbar,
  .canvas-toolbar .viewport-switcher,
  .canvas-toolbar .command-palette-toggle {
    flex: none;
    flex-wrap: nowrap;
    gap: 0.25rem;
  }
  .preview-status {
    font-size: 0.6875rem;
    padding-block: 0.2rem;
  }
}
@container studio-workspace (width < 22rem) {
  .canvas-toolbar .viewport-switcher {
    flex-basis: 100%;
  }
  .canvas-toolbar .viewport-switcher button {
    flex: 1 1 auto;
  }
}
`;
/** Studio owns type lookup, selection and starting the session. Give the chooser the same frame. */
var chooserStyles = i`
  :host {
    color-scheme: light;
    color: #13233a;
    font: 400 .9375rem/1.45 Inter, ui-sans-serif, system-ui, sans-serif;
    accent-color: #0967bd;
  }
  .start-surface { border: 0; gap: 1.25rem; padding: clamp(.75rem, 2vw, 1.5rem); }
  .start-surface h1 { font-size: 1.2rem; }
  .start-surface header p, .choice:not(:has(input[value="blank"])) small, .choices legend {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .type-search { align-items: center; }
  button, input[type="search"] {
    box-sizing: border-box;
    max-inline-size: 100%;
    background: #fff;
    border: 1px solid #a1b2c5;
    border-radius: .4rem;
    padding-inline: .85rem;
    color: inherit;
  }
  .choices {
    min-inline-size: 0;
    grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
    gap: .75rem;
  }
  .choice {
    align-content: center;
    align-items: center;
    min-inline-size: 0;
    grid-template-columns: auto minmax(0, 1fr);
    padding: 1rem;
    border-radius: .5rem;
    min-block-size: 3.25rem;
    overflow-wrap: anywhere;
  }
  .choice input { min-block-size: 1.15rem; inline-size: 1.15rem; margin: 0; margin-inline-end: .25rem; }
  .choice strong { font-weight: 600; }
  .choice:hover, .choice:has(:checked) { background: #f1f8ff; border-color: #0967bd; }
  .choice:has(:checked) { box-shadow: inset 0 0 0 1px #0967bd; }
  .primary { background: #0967bd; border-color: #0967bd; color: #fff; font-weight: 600; }
  .primary:enabled:hover { background: #07579e; }
  .choice:focus-within, button:focus-visible, input[type="search"]:focus-visible {
    outline: .15rem solid #0967bd;
    outline-offset: .15rem;
  }
`;
// assets/administrator/components/studio-workspace.ts
/** Website design has its own permissions, revision, history and save action, independent of item saves. */
async function loadWebsite(runtime, csrf, navigate, onSaved) {
	const endpoint = "/administrator/studio/website";
	const request = {
		credentials: "same-origin",
		cache: "no-store",
		mode: "same-origin",
		redirect: "error"
	};
	const response = await fetch(endpoint, request);
	if (!response.ok) throw new Error("Could not open the website design.");
	const workspace = await response.json();
	const { style } = workspace;
	if (workspace.canEdit !== true) return { style };
	let revision = workspace.revision;
	const pages = workspace.pages.filter(({ id }) => /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u.test(id) && window.location.pathname !== `/administrator/content/${id}/edit`);
	return {
		style,
		design: new runtime.StudioSiteDesign({
			style,
			baseFont: "inter",
			baseColors: {
				heading: "#13233a",
				body: "#13233a"
			},
			pages,
			openPage(id) {
				if (!pages.some((page) => page.id === id)) return;
				const destination = new URL(`/administrator/content/${id}/edit`, window.location.origin);
				const locale = new URLSearchParams(window.location.search).get("locale");
				if (locale !== null) destination.searchParams.set("locale", locale);
				navigate(destination.href);
			},
			async save(draft) {
				const result = await fetch(endpoint, {
					...request,
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						[csrf.headerName]: csrf.token
					},
					body: JSON.stringify({
						revision,
						style: draft
					})
				});
				if (!result.ok) throw new Error(`Website save refused (${String(result.status)}).`);
				const accepted = await result.json();
				revision = accepted.revision;
				onSaved();
				return accepted.style;
			}
		})
	};
}
function styleChooser(mount) {
	const chooser = mount.querySelector("kumwe-studio-hosted-start");
	if (!chooser?.shadowRoot) return;
	const styles = chooser.constructor.elementStyles;
	S(chooser.shadowRoot, [...styles, chooserStyles]);
}
/** Apply the playground's workspace to each live Studio editor. No project can inject CSS. */
function connectWorkspace(shell, style) {
	if (style && !shell.siteDesign && shell.localCanvasContext) {
		const context = shell.localCanvasContext;
		shell.localCanvasContext = {
			...context,
			renderContext: {
				...context.renderContext,
				siteStyle: style
			}
		};
	}
	const seen = /* @__PURE__ */ new WeakSet();
	const connect = (component, update) => {
		if (!component.shadowRoot || seen.has(component)) return;
		seen.add(component);
		const styles = component.constructor.elementStyles;
		S(component.shadowRoot, [...styles, workspaceStyles]);
		if (update) {
			component.addController({ hostUpdated: update });
			update();
		}
	};
	connect(shell, () => {
		const page = shell.blueprintElement;
		if (!page) return;
		connect(page, () => {
			const region = page.shadowRoot?.querySelector("kumwe-studio[data-site-region]");
			if (region) connect(region);
		});
	});
}
// assets/administrator/components/studio-field-controls.ts
var MULTILINE = "kumwe.app/multiline";
/** PHP selects the target's signed declarations. Studio narrows these controls again at session start. */
function studioFieldControls(configuration) {
	if (!configuration.session.hostCapabilities.capabilities.some(({ id, version }) => id === MULTILINE && version === "1.0.0")) return [];
	const controls = /* @__PURE__ */ new Set();
	for (const document of configuration.contributions?.payloads ?? []) if (document.kind === "field-adapter" && document.requiredCapability === MULTILINE && document.fieldKinds.length === 1 && document.fieldKinds[0] === "studio.field/string") controls.add(document.control);
	return [...controls].map((control) => ({
		control,
		mount: mountMultiline
	}));
}
/** Preserve the exact Entry string. Mounting or focusing an untouched field must never write a default. */
var mountMultiline = ({ holder, value, usage, readOnly, onChange }) => {
	const label = holder.previousElementSibling?.textContent?.trim();
	if (usage !== "studio.entry/value" || typeof value !== "string" || !label) throw new TypeError("A multiline Content control requires a labelled string field.");
	const input = holder.ownerDocument.createElement("textarea");
	input.setAttribute("aria-label", label);
	input.rows = 4;
	input.style.inlineSize = "100%";
	input.style.boxSizing = "border-box";
	input.style.resize = "vertical";
	input.readOnly = readOnly === true;
	input.value = value;
	let previous = {
		valid: input.validity.valid,
		value: input.value
	};
	const changed = () => {
		if (input.readOnly || input.value === previous.value && input.validity.valid === previous.valid) return;
		previous = {
			valid: input.validity.valid,
			value: input.value
		};
		onChange?.(previous);
	};
	input.addEventListener("input", changed);
	holder.append(input);
	return {
		readOnly: input.readOnly,
		focus: () => input.focus(),
		value: () => input.value,
		destroy: () => {
			input.removeEventListener("input", changed);
			input.remove();
		}
	};
};
// assets/administrator/components/studio-launch.ts
var MOUNT_SELECTOR = "[data-kumwe-studio][data-studio-module-url]";
/** The elements Studio attaches to the mount: the create-source chooser, then the contextual shell. */
var STUDIO_ELEMENT_SELECTOR = "kumwe-studio-hosted-start, kumwe-studio-contextual";
/** The Studio message namespaces the contextual shell reads its labels from. */
var MESSAGE_NAMESPACES = ["studio.shell", "studio.contextual"];
/** The qualified `session.extensions` member PHP carries the preview channel coordinates in. */
var PREVIEW_EXTENSION = "kumwe.app/preview";
/** Prefix of a Blueprint that exists only in the browser session and cannot be previewed yet. */
var DRAFT_BLUEPRINT_PREFIX = "content-blueprint:draft/";
function isStudioBrowserModule(candidate) {
	return typeof candidate === "object" && candidate !== null && "StudioSiteDesign" in candidate && typeof candidate.StudioSiteDesign === "function" && typeof candidate.mountStudio === "function" && typeof candidate.parseStudioDeploymentConfiguration === "function" && typeof candidate.StudioAuthoringControlRegistry === "function";
}
function returnPathOf(detail) {
	const extension = detail?.result?.session?.extensions?.["kumwe.app/return"];
	if (typeof extension !== "object" || extension === null) return void 0;
	const path = extension.path;
	return typeof path === "string" && path.startsWith("/administrator/") ? path : void 0;
}
function previewChannelOf(session) {
	const extension = session.extensions?.[PREVIEW_EXTENSION];
	if (typeof extension !== "object" || extension === null) return void 0;
	const candidate = extension;
	if (typeof candidate.channelId !== "string" || typeof candidate.documentPath !== "string" || typeof candidate.origin !== "string" || typeof candidate.sourceId !== "string" || !URL.canParse(candidate.origin) || new URL(candidate.origin).origin !== window.location.origin || !candidate.documentPath.startsWith("/administrator/")) return;
	return candidate;
}
function hostErrorMessage(body) {
	if (typeof body !== "object" || body === null) return void 0;
	const message = body.message?.defaultMessage;
	return typeof message === "string" && message !== "" ? message : void 0;
}
/** One exact host port call over the endpoint the deployment routes for that operation. */
var HostPortClient = class {
	session;
	endpoints;
	csrf;
	previewSequence = 0;
	constructor(session, endpoints, csrf) {
		this.session = session;
		this.endpoints = endpoints;
		this.csrf = csrf;
	}
	/** A channel or permission alone never supplies a missing operation. */
	supports(route) {
		const operation = `studio.operation/${route.replace("/", ".")}`;
		const portId = `studio.port/${route.split("/")[0]}`;
		return this.endpoints[route] !== void 0 && this.session.hostCapabilities.ports.some((port) => port.id === portId && port.operations.includes(operation));
	}
	async call(route, args, preview) {
		const endpoint = this.endpoints[route];
		if (endpoint === void 0) throw new Error(`The deployment routes no ${route} operation.`);
		const { csrf } = this;
		const headers = {
			"content-type": "application/json",
			[csrf.headerName]: csrf.token
		};
		if (preview !== void 0) {
			headers["X-Kumwe-Studio-Preview-Channel"] = preview.channelId;
			headers["X-Kumwe-Studio-Preview-Source"] = preview.sourceId;
			headers["X-Kumwe-Studio-Preview-Sequence"] = String(this.previewSequence);
			this.previewSequence += 1;
		}
		const response = await fetch(endpoint, {
			body: JSON.stringify({
				arguments: args,
				context: {
					locale: this.session.locale.resolved,
					operationId: `studio.operation/${route.replace("/", ".")}`,
					protocolVersion: this.session.protocolVersion,
					requestId: `studio-request/${crypto.randomUUID()}`,
					resourceContextKey: this.session.resourceContext.key,
					sessionGeneration: this.session.sessionGeneration
				}
			}),
			credentials: "same-origin",
			headers,
			method: "POST",
			mode: "same-origin",
			redirect: "error"
		});
		let body;
		try {
			body = await response.json();
		} catch {
			throw new Error(`The ${route} response was not JSON.`);
		}
		if (!response.ok) throw new Error(hostErrorMessage(body) ?? `The host refused ${route} (${String(response.status)}).`);
		if (typeof body !== "object" || body === null || !("value" in body)) throw new Error(`The ${route} response carried no value.`);
		return body;
	}
};
/**
* The hosted local canvas deliberately leaves media delivery to App. Resolve from the declared
* media port only. Reuse lookups within this mount so typing does not refetch every visible asset.
* An absent or refused lookup leaves Studio's ordinary unavailable-image placeholder intact.
*/
function setupCanvasMedia(shell, client) {
	const context = shell.localCanvasContext;
	if (context === void 0 || context.renderContext?.resolveMedia || !client.supports("media/get")) return;
	const lookups = /* @__PURE__ */ new Map();
	const unavailable = {
		src: "",
		altText: ""
	};
	const fieldText = (path) => {
		let value = shell.snapshot?.state.entry.values;
		for (const key of path ?? []) {
			if (!value || typeof value !== "object" || !Object.hasOwn(value, key)) return void 0;
			value = value[key];
		}
		return typeof value === "string" ? value : void 0;
	};
	shell.localCanvasContext = {
		...context,
		renderContext: {
			...context.renderContext,
			async resolveMedia({ assetId, assetRevision, accessibility }) {
				if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u.test(assetId)) return unavailable;
				let lookup = lookups.get(assetId);
				if (!lookup) {
					lookup = client.call("media/get", { assetId }).then(({ value }) => typeof value === "object" && value !== null ? value : void 0).catch(() => void 0);
					lookups.set(assetId, lookup);
				}
				const asset = await lookup;
				if (asset?.kind !== "media-asset" || asset.id !== assetId || asset.state !== "ready" || assetRevision !== void 0 && assetRevision !== asset.revision) return unavailable;
				const src = asset.extensions?.["kumwe.app/media-url"];
				if (typeof src !== "string" || !src.startsWith(`/media/${assetId}/`) || !/^[/a-zA-Z0-9._%~-]+$/u.test(src) || new URL(src, window.location.origin).pathname !== src) return unavailable;
				const media = {
					src,
					mediaType: asset.mediaType
				};
				if (accessibility.mode === "decorative") return {
					...media,
					altText: ""
				};
				const altText = accessibility.mode === "informative" ? accessibility.altText : fieldText(accessibility.altFieldPath);
				if (!altText?.trim()) return unavailable;
				const caption = accessibility.mode === "informative" ? accessibility.caption : fieldText(accessibility.captionFieldPath);
				return {
					...media,
					altText,
					caption
				};
			}
		}
	};
}
/**
* Fetch the interface-locale Studio catalogue the localization port serves.
*
* Only the validated Content target may request this catalogue. Studio uses its built-in labels
* when the host omits localization.
*/
async function shellMessages(client) {
	if (!client.supports("localization/messages")) return void 0;
	const result = await client.call("localization/messages", {
		locale: client.session.locale.resolved,
		namespaces: MESSAGE_NAMESPACES
	});
	if (typeof result.value !== "object" || result.value === null) return void 0;
	const messages = {};
	for (const [key, pattern] of Object.entries(result.value)) if (typeof pattern === "string") messages[key] = { defaultMessage: pattern };
	return messages;
}
/**
* The host-owned authenticated preview beside the shell.
*
* It renders the item's last accepted composition through the origin-pinned, replay-resistant
* preview channel and loads the single-use document into a same-origin frame, validating that the
* frame really shows that document before revealing it. The pinned Studio hosted runtime cannot
* stage the live draft for its in-shell preview, so this surface deliberately previews accepted
* revisions only: unsaved work is named as such rather than rendered from the browser's own state.
*/
function setupPreview(region, shell, client, channel) {
	const button = region.querySelector("[data-studio-preview-action]");
	const frame = region.querySelector("[data-studio-contextual-preview]");
	const status = region.querySelector("[data-studio-preview-status]");
	if (button === null || frame === null || status === null || channel === void 0 || !client.supports("preview/render")) {
		region.querySelector("[data-studio-preview-region]")?.setAttribute("hidden", "");
		return { markStale: () => void 0 };
	}
	const messages = {
		failed: status.dataset.messageFailed ?? "The preview could not be rendered.",
		ready: status.dataset.messageReady ?? "The preview shows the last saved composition of this item.",
		rendering: status.dataset.messageRendering ?? "Rendering the preview.",
		stale: status.dataset.messageStale ?? "The item changed since this preview; preview it again.",
		unsaved: status.dataset.messageUnsaved ?? "Save the item before previewing it."
	};
	let documentSequence = 0;
	let generation = 0;
	const setState = (state, text) => {
		status.dataset.studioPreviewState = state;
		status.textContent = text;
	};
	button.hidden = false;
	setState("idle", "");
	const render = async () => {
		const snapshot = shell.snapshot;
		const blueprint = snapshot?.state.blueprint;
		if (snapshot === void 0 || blueprint === void 0 || shell.dirty === true || blueprint.id.startsWith(DRAFT_BLUEPRINT_PREFIX)) {
			setState("unsaved", messages.unsaved);
			return;
		}
		const attempt = ++generation;
		button.disabled = true;
		frame.hidden = true;
		setState("rendering", messages.rendering);
		try {
			const requestId = `requests/preview-${crypto.randomUUID()}`;
			const markers = (await client.call("preview/render", { payload: {
				artifactId: blueprint.id,
				draftDigest: await computePreviewDraftDigest(blueprint, { subtle: crypto.subtle }),
				draftRevision: blueprint.revision,
				requestId,
				viewport: "expanded"
			} }, channel)).value.markers;
			if (attempt !== generation) return;
			const url = new URL(channel.documentPath, channel.origin);
			url.search = new URLSearchParams({
				channel: channel.channelId,
				context: client.session.resourceContext.key,
				generation: client.session.sessionGeneration,
				render: requestId,
				sequence: String(documentSequence),
				source: channel.sourceId
			}).toString();
			documentSequence += 1;
			await loadPreviewDocument(frame, url, requestId, Array.isArray(markers) ? markers.length : 0);
			if (attempt !== generation) return;
			frame.hidden = false;
			setState("ready", messages.ready);
		} catch (error) {
			if (attempt !== generation) return;
			frame.hidden = true;
			setState("failed", error instanceof Error && error.message !== "" ? error.message : messages.failed);
		} finally {
			if (attempt === generation) button.disabled = false;
		}
	};
	button.addEventListener("click", () => {
		render();
	});
	return { markStale: () => {
		generation += 1;
		button.disabled = false;
		if (!frame.hidden || status.dataset.studioPreviewState === "ready") {
			frame.hidden = true;
			setState("stale", messages.stale);
		}
	} };
}
/** Load one single-use preview document and prove the frame shows exactly that same-origin document. */
function loadPreviewDocument(frame, url, requestId, markerCount) {
	return new Promise((resolve, reject) => {
		let settled = false;
		const finish = (error) => {
			if (settled) return;
			settled = true;
			window.clearTimeout(timeout);
			frame.removeEventListener("load", onLoad);
			if (error === void 0) resolve();
			else reject(error);
		};
		const onLoad = () => {
			try {
				const loaded = frame.contentDocument;
				const location = frame.contentWindow?.location;
				if (loaded === null || location === void 0 || location.origin !== window.location.origin || location.pathname !== url.pathname || new URLSearchParams(location.search).get("render") !== requestId || loaded.contentType !== "text/html" || loaded.querySelector("[data-kis-surface=\"core.administrator.content-editor\"]") === null || loaded.querySelectorAll("[data-studio-preview-marker]").length !== markerCount) throw new Error("The preview document did not load its same-origin HTML contract.");
				finish();
			} catch (error) {
				finish(error instanceof Error ? error : /* @__PURE__ */ new Error("The preview document was invalid."));
			}
		};
		const timeout = window.setTimeout(() => finish(/* @__PURE__ */ new Error("The preview document did not finish loading.")), 1e4);
		frame.addEventListener("load", onLoad);
		frame.src = url.toString();
	});
}
/** The element holding keyboard focus, followed into open shadow roots, or null when focus is on the document. */
function focusedElement() {
	let element = document.activeElement;
	while (element?.shadowRoot?.activeElement) element = element.shadowRoot.activeElement;
	return element === null || element === document.body || element === document.documentElement ? null : element;
}
/**
* Return keyboard focus to the Studio region's heading.
*
* Studio replaces its create-source chooser with the contextual shell once a start is chosen, and the
* control that held focus leaves the document with the chooser. Focus would otherwise fall back to the
* top of the page; the region's heading names what just changed and makes the shell the next stops.
*/
function focusRegionHeading(region) {
	const id = region.getAttribute("aria-labelledby");
	const heading = id === null ? null : document.getElementById(id);
	if (heading === null) return;
	heading.tabIndex = -1;
	heading.focus();
}
/** Keep the administrator behind fullscreen Studio out of the tab order, preserving any pre-existing inert state. */
function bindPresentation(mount, shell) {
	const background = /* @__PURE__ */ new Set();
	const sync = () => {
		const fullscreen = shell.currentPresentation === "fullscreen";
		mount.toggleAttribute("data-studio-fullscreen", fullscreen);
		if (!fullscreen) {
			for (const element of background) element.inert = false;
			background.clear();
			return;
		}
		for (let panel = mount; panel.parentElement && panel !== document.body; panel = panel.parentElement) for (const peer of panel.parentElement.children) {
			if (peer === panel || !(peer instanceof HTMLElement) || peer.inert || peer.matches("script, link, style")) continue;
			peer.inert = true;
			background.add(peer);
		}
	};
	shell.addEventListener("studio-contextual-presentation-change", sync);
	sync();
}
async function setupStudioLaunch() {
	const mount = document.querySelector(MOUNT_SELECTOR);
	const region = mount?.closest("[data-studio-authoring-region]") ?? null;
	const form = document.querySelector("[data-studio-authoring-fallback-form]");
	const formShell = form?.closest(".editor-grid") ?? form;
	const status = region?.querySelector("[data-studio-launch-status]") ?? null;
	const toggle = region?.querySelector("[data-studio-surface-toggle]") ?? null;
	if (mount === null || region === null || formShell === null || status === null || toggle === null) return;
	const moduleUrl = mount.dataset.studioModuleUrl ?? "";
	const returnPath = mount.dataset.studioReturnPath ?? "/administrator/content";
	let savedReturnPath;
	let client;
	let shell;
	let preview = { markStale: () => void 0 };
	let leaving = false;
	const labels = {
		showForm: toggle.dataset.labelForm ?? "Use the structured form",
		showStudio: toggle.dataset.labelStudio ?? "Use the page builder",
		deferred: status.dataset.messageDeferred ?? "The page builder loads when you switch to it.",
		failed: status.dataset.messageFailed ?? "The Studio page builder could not start; the structured form remains available.",
		loading: status.textContent ?? "",
		ready: status.dataset.messageReady ?? "The Studio page builder is ready."
	};
	const editor = region.closest("[data-kis-surface]");
	const typeSelector = editor?.querySelector("[data-content-type-selector]")?.closest("form");
	const workflow = editor?.querySelector("#content-workflow");
	const workflowLink = editor?.querySelector("[data-studio-form-sections] a[href=\"#content-workflow\"]");
	const sections = editor?.querySelectorAll("[data-studio-form-sections] a[href^=\"#\"]");
	let surface = new URL(window.location.href).searchParams.get("surface") === "form" || form?.hasAttribute("data-retained-input") ? "form" : "studio";
	const show = (next) => {
		surface = next;
		region.dataset.studioSurface = next;
		mount.hidden = next !== "studio";
		formShell.hidden = next !== "form";
		if (typeSelector) typeSelector.hidden = formShell.hidden;
		for (const link of sections ?? []) if (link.hash === "#content-details" || link.hash === "#content-fields") link.hidden = formShell.hidden;
		toggle.textContent = next === "studio" ? labels.showForm : labels.showStudio;
		toggle.setAttribute("aria-pressed", next === "form" ? "true" : "false");
	};
	let revealed = false;
	const reveal = () => {
		if (revealed) return;
		revealed = true;
		if (status.dataset.studioLaunchState === "loading") {
			status.textContent = labels.ready;
			status.dataset.studioLaunchState = "ready";
		}
		toggle.hidden = false;
		show(surface);
	};
	const attached = new MutationObserver(() => {
		if (mount.querySelector(STUDIO_ELEMENT_SELECTOR) === null) return;
		attached.disconnect();
		styleChooser(mount);
		reveal();
	});
	const fail = (error) => {
		attached.disconnect();
		status.textContent = labels.failed;
		status.dataset.studioLaunchState = "failed";
		show("form");
		toggle.hidden = true;
		console.error("Studio page builder failed to mount.", error);
	};
	let focusInMount = false;
	document.addEventListener("focusin", (event) => {
		focusInMount = event.target instanceof Node && mount.contains(event.target);
	});
	let launched = false;
	const launch = async () => {
		if (launched) return;
		launched = true;
		status.textContent = labels.loading;
		status.dataset.studioLaunchState = "loading";
		try {
			const imported = await import(
				/* @vite-ignore */
				moduleUrl
);
			if (!isStudioBrowserModule(imported)) throw new TypeError("The Studio browser module does not export the hosted runtime.");
			const configurationElement = document.getElementById(mount.dataset.kumweStudio ?? "");
			if (!(configurationElement instanceof HTMLScriptElement) || !region.contains(configurationElement)) throw new TypeError("The Content target has no associated deployment configuration.");
			const configuration = imported.parseStudioDeploymentConfiguration(configurationElement);
			if (configuration.transport?.kind !== "http" || configuration.session === void 0) throw new TypeError("The Content target requires a hosted deployment.");
			const targets = region.querySelectorAll(configuration.mount);
			if (targets.length !== 1 || targets[0] !== mount) throw new TypeError("The Content deployment must target this mount.");
			const { routing, authentication } = configuration.transport;
			if (routing.kind === "operation-map" && authentication.kind === "same-origin-session") client = new HostPortClient(configuration.session, routing.endpoints, authentication.csrf);
			const registry = new imported.StudioAuthoringControlRegistry({
				strictContentSecurityPolicy: true,
				extensionControls: studioFieldControls(configuration)
			});
			const [messages, website] = await Promise.all([client && shellMessages(client).catch((error) => {
				console.error("Studio message catalogue unavailable; built-in labels remain.", error);
			}), authentication.kind === "same-origin-session" ? loadWebsite(imported, authentication.csrf, leaveStudio, () => preview.markStale()).catch((error) => {
				console.error("Website design unavailable. Item editing remains available.", error);
			}) : void 0]);
			attached.observe(mount, { childList: true });
			const handle = await imported.mountStudio(mount, configuration, {
				root: region,
				hosted: () => ({
					authoringControlRegistry: registry,
					messages,
					siteDesign: website?.design
				})
			});
			attached.disconnect();
			shell = handle.element;
			if (client !== void 0) setupCanvasMedia(shell, client);
			connectWorkspace(shell, website?.style);
			mount.setAttribute("data-studio-workspace", "");
			bindPresentation(mount, shell);
			const deepLink = window.location.hash !== "" && window.location.hash !== "#administrator-content";
			if (surface === "studio" && !deepLink && shell.currentPresentation === "maximized") {
				const presentations = shell.snapshot?.capabilities.presentationStates;
				if (window.matchMedia("(max-width: 50rem)").matches) {
					if (presentations?.includes("inline")) shell.setPresentation("inline");
					if (focusedElement() === null) mount.scrollIntoView({
						block: "start",
						behavior: "instant"
					});
				} else if (presentations?.includes("fullscreen")) shell.setPresentation("fullscreen");
			}
			if (shell.currentPresentation === "fullscreen") {
				await shell.updateComplete;
				shell.shadowRoot?.querySelector(".contextual-return-button")?.focus({ preventScroll: true });
			} else if (focusInMount && focusedElement() === null) focusRegionHeading(region);
			if (client !== void 0) preview = setupPreview(region, shell, client, previewChannelOf(client.session));
			reveal();
		} catch (error) {
			fail(error);
		}
	};
	const hasDraft = () => shell?.dirty === true || shell?.siteDesign?.dirty === true;
	const leaveStudio = (destination) => {
		if (hasDraft() && !window.confirm(status.dataset.messageDiscard ?? "Discard unsaved changes and return?")) return false;
		leaving = true;
		window.location.assign(destination);
		return true;
	};
	const switchSurface = (next) => {
		const url = new URL(window.location.href);
		if (url.searchParams.has("surface")) {
			url.searchParams.set("surface", next);
			window.history.replaceState(window.history.state, "", url);
		}
		show(next);
	};
	const openForm = (section = "") => {
		if (savedReturnPath === void 0) {
			switchSurface("form");
			return;
		}
		const destination = new URL(savedReturnPath, window.location.origin);
		if (section === "#content-workflow") {
			if (!new URL(window.location.href).searchParams.has("surface")) destination.searchParams.set("surface", "studio");
		} else destination.searchParams.set("surface", "form");
		const locale = new URL(window.location.href).searchParams.get("locale");
		if (locale !== null) destination.searchParams.set("locale", locale);
		destination.hash = section;
		leaveStudio(destination.href);
	};
	toggle.addEventListener("click", () => {
		if (surface === "studio") {
			openForm();
			return;
		}
		switchSurface("studio");
		launch();
	});
	for (const link of sections ?? []) link.addEventListener("click", (event) => {
		if (surface !== "studio" || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
		if (link.hash === "#content-workflow" && savedReturnPath === void 0) return;
		if (savedReturnPath !== void 0) event.preventDefault();
		openForm(link.hash);
	});
	mount.addEventListener("studio-contextual-return-request", (event) => {
		if (shell?.currentPresentation === "fullscreen" && shell.snapshot?.capabilities.presentationStates.includes("maximized")) {
			event.preventDefault();
			shell.setPresentation("maximized");
			focusRegionHeading(region);
			return;
		}
		if (event.detail?.returnContext !== void 0 && !leaveStudio(savedReturnPath ?? returnPath)) event.preventDefault();
	});
	mount.addEventListener("studio-contextual-save-complete", (event) => {
		const next = returnPathOf(event.detail);
		if (next !== void 0) {
			savedReturnPath = next;
			if (workflow) workflow.hidden = true;
			if (workflowLink) workflowLink.hidden = !new URL(next, window.location.origin).pathname.endsWith("/edit");
			if (surface === "form") switchSurface("studio");
		}
		status.textContent = status.dataset.messageSaved ?? "Saved.";
		status.dataset.studioLaunchState = "saved";
		preview.markStale();
	});
	mount.addEventListener("studio-host-error", (event) => {
		const error = event.detail?.error;
		const violations = error?.category === "validation-failed" ? error.diagnostics?.filter(({ code, severity }) => severity === "error" && (code === "studio.authoring/invalid-values" || code === "studio.authoring/invalid-identity")).map(({ message }) => message.defaultMessage?.replace(/^\$\.([a-z0-9_]+)/iu, (_, key) => shell?.snapshot?.state.model.fields.find(({ id }) => id === `data_${key}` || id === key)?.label.defaultMessage ?? key)).filter(Boolean).slice(0, 3).join(" · ") : void 0;
		const alert = mount.querySelector("[data-studio-host-error]");
		if (alert && violations) alert.textContent = violations;
		status.textContent = violations || error?.message?.defaultMessage || labels.failed;
		status.dataset.studioLaunchState = "error";
	});
	window.addEventListener("beforeunload", (event) => {
		if (!leaving && hasDraft()) event.preventDefault();
		leaving = false;
	});
	if (surface === "form") {
		status.textContent = labels.deferred;
		status.dataset.studioLaunchState = "deferred";
		toggle.hidden = false;
		show("form");
		return;
	}
	show("studio");
	await launch();
}
export { setupStudioLaunch };
