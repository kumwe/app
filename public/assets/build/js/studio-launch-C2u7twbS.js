import { K as parseStudioMotion, a as localPreviewBridge, c as throwIfAborted, f as computePreviewDraftDigest, i as loadPreviewFrame, l as createStudioParallax, m as PreviewClient, o as measurePreviewFrame, p as PreviewHost, s as previewMarkerElement, st as projectBlueprintFieldBindings, t as findNode, v as permittedCommandTypes } from "./studio-insertion-CyA3kRQq.js";
import { c as A, d as b, h as i, l as D, m as S } from "./reveal-validation-D6Ok7_Mn.js";
import { n as suggestAlias } from "./administrator-Z6Xds8Wz.js";
// assets/administrator/components/studio-canvas.ts
/**
* Both Content and Studio use the same authenticated session and two monotonic sequences.
* Complete each render and its one-use navigation together. Dropping an in-flight navigation
* could otherwise leave a gap in the server's document sequence or supersede a saved preview.
*/
var ContentPreviewChannel = class {
	session;
	channel;
	sequence = 0;
	documentSequence = 0;
	tail = Promise.resolve();
	attachments = /* @__PURE__ */ new Map();
	constructor(session, channel) {
		this.session = session;
		this.channel = channel;
	}
	headers() {
		return {
			"X-Kumwe-Studio-Preview-Channel": this.channel.channelId,
			"X-Kumwe-Studio-Preview-Source": this.channel.sourceId,
			"X-Kumwe-Studio-Preview-Sequence": String(this.sequence++)
		};
	}
	ordered(operation) {
		const result = this.tail.then(operation);
		this.tail = result.then(() => void 0, () => void 0);
		return result;
	}
	documentUrl(requestId) {
		const url = new URL(this.channel.documentPath, this.channel.origin);
		url.search = new URLSearchParams({
			channel: this.channel.channelId,
			context: this.session.resourceContext.key,
			generation: this.session.sessionGeneration,
			render: requestId,
			sequence: String(this.documentSequence++),
			source: this.channel.sourceId
		}).toString();
		return url;
	}
	/** Augment only the exact preview call issued through Studio's configured HTTP adapter. */
	transport(input, init) {
		if (typeof init?.body !== "string" || !this.attachments.size) return void 0;
		const request = JSON.parse(init.body);
		const context = request.context;
		const attachment = this.attachments.get(context.requestId);
		if (!attachment) return void 0;
		this.attachments.delete(context.requestId);
		if (context.operationId === "studio.operation/preview.render") request.arguments["kumwe.app/canvas"] = attachment;
		const body = JSON.stringify(request);
		const headers = new Headers(init.headers);
		const sequence = this.sequence;
		for (const [key, value] of Object.entries(this.headers())) headers.set(key, value);
		const deadline = AbortSignal.timeout(2e4);
		const signal = init.signal ? AbortSignal.any([init.signal, deadline]) : deadline;
		return fetch(input, {
			...init,
			headers,
			body,
			signal,
			mode: "same-origin"
		}).then((response) => {
			if (response.status === 413 && response.headers.get("content-type")?.startsWith("application/problem+json") && this.sequence === sequence + 1) this.sequence = sequence;
			return response;
		});
	}
	async send(operation, attachment, send) {
		const requestId = `canvas/${crypto.randomUUID()}`;
		this.attachments.set(requestId, attachment);
		try {
			return await send({
				operationId: `studio.operation/preview.${operation}`,
				protocolVersion: this.session.protocolVersion,
				requestId,
				locale: this.session.locale.resolved,
				resourceContextKey: this.session.resourceContext.key,
				sessionGeneration: this.session.sessionGeneration
			});
		} finally {
			this.attachments.delete(requestId);
		}
	}
};
/** A real responsive viewport. Only the frame is scaled, never the page's layout or its fonts. */
function canvasSurface(shell, title) {
	const holder = document.createElement("div");
	holder.slot = "preview";
	holder.style.display = "block";
	holder.style.position = "relative";
	holder.style.overflow = "hidden";
	shell.append(holder);
	let active;
	let width = 0;
	let scale = 1;
	let offset = 0;
	let animation;
	let pane;
	let parallax;
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
	const updateMotion = () => {
		if (!parallax || !active || !pane || !pane.clientHeight) return;
		parallax.update({
			top: (pane.getBoundingClientRect().top + pane.clientTop - active.getBoundingClientRect().top) / scale,
			height: pane.clientHeight / scale,
			width
		});
	};
	const layout = () => {
		const page = active?.contentDocument;
		if (!active || !page?.body || !holder.clientWidth) return;
		const available = holder.clientWidth;
		scale = Math.min(1, available / width);
		offset = (available - scale * width) / 2;
		const height = Math.max(320, Math.ceil(page.body.getBoundingClientRect().height));
		active.style.height = `${height}px`;
		active.style.left = `${offset}px`;
		active.style.transform = `scale(${scale})`;
		holder.style.height = `${Math.ceil(height * scale)}px`;
		const nextPane = parallax ? shell.blueprintElement?.shadowRoot?.querySelector("main.canvas") ?? void 0 : void 0;
		if (pane !== nextPane) {
			if (pane) {
				pane.removeEventListener("scroll", refresh);
				resize.unobserve(pane);
			}
			pane = nextPane;
			if (pane) {
				pane.addEventListener("scroll", refresh, { passive: true });
				resize.observe(pane);
			}
		}
		updateMotion();
	};
	const refresh = () => {
		if (animation !== void 0) return;
		animation = requestAnimationFrame(() => {
			animation = void 0;
			layout();
			shell.blueprintElement?.refreshPreviewGeometry();
		});
	};
	let settleAfter = 0;
	let preserveScrollFor;
	const adjustMotion = (event) => {
		const detail = event.detail;
		if (event.target !== shell || detail?.artifact !== "blueprint") return;
		settleAfter = 0;
		preserveScrollFor = void 0;
		const { command, snapshot } = detail;
		if (command?.type !== "studio.command/set-motion" && !((command?.type === "studio.command/set-property" || command?.type === "studio.command/unset-property") && command.payload.property === "design")) return;
		const doc = active?.contentDocument;
		if (!doc) return;
		const node = findNode(snapshot.state.blueprint.roots, command.payload.nodeId);
		if (!node) return;
		const marker = doc.querySelector(`[data-studio-preview-marker][data-studio-node="${CSS.escape(node.id)}"]`);
		if (!marker) return;
		const design = node.properties.design;
		const enabled = design && typeof design === "object" && !Array.isArray(design) && design.animation === "parallax";
		if (!enabled && !marker.hasAttribute("data-studio-parallax")) return;
		parallax?.dispose();
		if (enabled) {
			const motion = parseStudioMotion(node.motion ?? {});
			marker.dataset.studioAnimation = "parallax";
			marker.dataset.studioParallax = JSON.stringify({
				...shell.siteDesign?.style.motion,
				...motion
			});
		} else {
			delete marker.dataset.studioAnimation;
			delete marker.dataset.studioParallax;
		}
		parallax = doc.querySelector("[data-studio-parallax]") ? createStudioParallax(doc) : void 0;
		layout();
		refresh();
		preserveScrollFor = node.id;
		if (command.type === "studio.command/set-motion") settleAfter = performance.now() + 120;
	};
	shell.addEventListener("studio-contextual-change", adjustMotion);
	const resize = new ResizeObserver(refresh);
	resize.observe(holder);
	reduced.addEventListener("change", refresh);
	const load = async (url, result, viewport, signal) => {
		const frame = document.createElement("iframe");
		frame.setAttribute("sandbox", "allow-same-origin");
		frame.title = title;
		frame.tabIndex = -1;
		frame.hidden = true;
		const nextWidth = shell.viewports?.find((v) => v.id === viewport)?.previewWidth;
		if (!nextWidth) throw new Error("Unrecognized Studio viewport.");
		frame.width = String(nextWidth);
		frame.height = "900";
		frame.style.position = "absolute";
		frame.style.top = "0";
		frame.style.maxWidth = "none";
		frame.style.border = "0";
		frame.style.transformOrigin = "top left";
		holder.append(frame);
		try {
			await loadPreviewFrame(frame, url, result, signal, true);
			throwIfAborted(signal);
			const doc = frame.contentDocument;
			if (!doc?.body || !doc.querySelector("link[data-studio-composition]")?.sheet) throw new Error("The website stylesheet did not load.");
			const prevent = (event) => event.preventDefault();
			for (const event of [
				"submit",
				"auxclick",
				"dragstart"
			]) doc.addEventListener(event, prevent, true);
			doc.addEventListener("click", (event) => {
				const target = event.target;
				if (target?.closest?.("a,button,input,form")) event.preventDefault();
				const marker = target?.closest?.("[data-studio-preview-marker]")?.getAttribute("data-studio-preview-marker");
				if (marker && frame === active && result.markerMap[marker]) surface.activate(marker);
			}, true);
			frame.hidden = false;
			frame.style.visibility = "hidden";
			doc.body.getBoundingClientRect();
			const fonts = doc.fonts.ready.then(() => {
				if (active === frame) refresh();
			});
			await Promise.race([fonts, new Promise((resolve) => window.setTimeout(resolve, 2e3))]);
			throwIfAborted(signal);
			const main = doc.querySelector("main.site-main");
			if (main) main.style.minHeight = getComputedStyle(main).minHeight;
			doc.body.style.minHeight = getComputedStyle(doc.body).minHeight;
			doc.documentElement.style.overflow = "hidden";
			if (active) {
				parallax?.dispose();
				if (active.contentDocument?.body) resize.unobserve(active.contentDocument.body);
				active.remove();
			}
			active = frame;
			parallax = doc.querySelector("[data-studio-parallax]") ? createStudioParallax(doc) : void 0;
			width = nextWidth;
			frame.dataset.studioCanvas = "";
			frame.style.visibility = "visible";
			resize.observe(doc.body);
			layout();
			refresh();
		} catch (error) {
			frame.remove();
			throw error;
		}
	};
	const surface = {
		load,
		async settle(signal) {
			const delay = settleAfter - performance.now();
			if (delay > 0) await new Promise((resolve) => window.setTimeout(resolve, delay));
			throwIfAborted(signal);
		},
		activate: (_marker) => void 0,
		reveal(marker) {
			const element = active && previewMarkerElement(active, marker);
			if (!element || !active) return;
			const preserve = preserveScrollFor !== void 0 && element.getAttribute("data-studio-node") === preserveScrollFor;
			preserveScrollFor = void 0;
			if (preserve) return;
			const rect = element.getBoundingClientRect();
			const bounds = active.getBoundingClientRect();
			const pane = shell.blueprintElement?.shadowRoot?.querySelector("main.canvas");
			if (pane) {
				const top = bounds.top + rect.top * scale;
				const area = pane.getBoundingClientRect();
				if (top < area.top || top + rect.height * scale > area.bottom) pane.scrollBy({
					top: top - area.top - 80,
					behavior: "instant"
				});
			}
		},
		async measure(markers, signal) {
			if (!active) throw new Error("The Studio canvas is unavailable.");
			layout();
			const measured = await measurePreviewFrame(active, markers, signal);
			for (const fragments of Object.values(measured.rects)) for (const rect of fragments) {
				rect.x = rect.x * scale + offset;
				rect.y *= scale;
				rect.width *= scale;
				rect.height *= scale;
			}
			measured.viewport.width = holder.clientWidth || width;
			measured.viewport.height = holder.clientHeight || Math.ceil(measured.viewport.height * scale);
			return measured;
		},
		dispose() {
			pane?.removeEventListener("scroll", refresh);
			shell.removeEventListener("studio-contextual-change", adjustMotion);
			reduced.removeEventListener("change", refresh);
			parallax?.dispose();
			resize.disconnect();
			if (animation !== void 0) cancelAnimationFrame(animation);
			holder.remove();
		}
	};
	return surface;
}
/** Bind one hosted editor to a script-free, same-origin document and its measured block markers. */
function bindContentCanvas(shell, port, connection, title) {
	const { channel, session } = connection;
	const bridge = localPreviewBridge(channel.origin);
	const shared = {
		channelId: channel.channelId,
		sessionGeneration: session.sessionGeneration,
		targetOrigin: channel.origin
	};
	const client = new PreviewClient({
		...shared,
		timeoutMilliseconds: 3e4,
		source: bridge.clientSource,
		target: bridge.hostTarget
	});
	const surface = canvasSurface(shell, title);
	let staged;
	let current;
	let unclaimedDigest;
	const render = async (payload, signal) => {
		const attempt = staged;
		if (!attempt || attempt.digest !== payload.draftDigest) throw new Error("No matching Studio draft.");
		return connection.ordered(async () => {
			throwIfAborted(attempt.signal);
			throwIfAborted(signal);
			unclaimedDigest = payload.draftDigest;
			const result = (await connection.send("render", attempt.input, (context) => port.render(payload, context))).value;
			throwIfAborted(attempt.signal);
			throwIfAborted(signal);
			if (result.requestId !== payload.requestId || result.draftDigest !== payload.draftDigest) throw new Error("The preview does not match the current draft.");
			const pending = AbortSignal.any([attempt.signal, signal]);
			await surface.load(connection.documentUrl(payload.requestId), result, payload.viewport, pending);
			throwIfAborted(pending);
			unclaimedDigest = void 0;
			current = result;
			return result;
		});
	};
	const host = new PreviewHost({
		...shared,
		source: bridge.hostSource,
		target: bridge.clientTarget,
		renderer: "core.renderer/layout",
		viewports: [
			"compact",
			"medium",
			"expanded"
		],
		render,
		measure: surface.measure
	});
	surface.activate = (marker) => {
		if (current?.markerMap[marker]) host.announceActivation({
			interaction: "activate",
			marker
		});
	};
	host.onSelect(({ nodeId, reveal }) => {
		if (!reveal || !current) return;
		const marker = Object.keys(current.markerMap).find((key) => current?.markerMap[key] === nodeId);
		if (marker) surface.reveal(marker);
	});
	host.onDispose(({ draftDigest }) => {
		current = void 0;
		if (draftDigest && draftDigest === unclaimedDigest) {
			unclaimedDigest = void 0;
			connection.ordered(() => connection.send("cancel", {}, (context) => port.cancel(draftDigest, context))).catch(() => void 0);
		}
	});
	shell.addController({ hostDisconnected() {
		host.dispose();
		surface.dispose();
	} });
	host.announce();
	return {
		client,
		editByDefault: true,
		async stage(blueprint, { signal }) {
			await surface.settle(signal);
			const snapshot = shell.snapshot;
			const { siteDesign } = shell;
			if (!snapshot) throw new Error("No live Content editor.");
			const { model, entry } = snapshot.state;
			const input = {
				state: {
					blueprint,
					model,
					entry
				},
				...siteDesign?.dirty ? { website: siteDesign.style } : {}
			};
			const digest = await computePreviewDraftDigest(blueprint);
			throwIfAborted(signal);
			staged = {
				digest,
				input,
				signal
			};
			return {
				artifactId: blueprint.id,
				draftDigest: digest,
				draftRevision: blueprint.revision
			};
		}
	};
}
// assets/administrator/components/studio-workspace-styles.ts
var workspaceStyles = i`
:host([data-item-builder]) :is(.contextual-mode-tabs, .dirty-summary small, .content-panel .model-fields,
  .field-values > .field-help, #studio-contextual-values-heading),
:host([data-item-builder]:not([data-type-version])) .contextual-save-button:not([data-outcome='save-item']),
:host([data-item-builder][data-type-version]) .contextual-save-button:not([data-outcome='save-new-type-version']),
:host(:not([data-item-builder])) :is([data-dynamic-tools], [data-dynamic-sources], [data-item-eyebrow]),
.entry-field-control:has(> [data-optional-media]) > .field-help,
:host([data-app-source]) .inspector-content .inspector-dynamic,
:host([data-item-builder]) .entry-field-list:has([data-current-value-editor])
  > :not([data-current-value-editor], [data-current-value-editor] + [data-item-eyebrow]),
[data-dynamic-sources][hidden] {
  display: none;
}
:host([data-item-builder]) .content-panel:not([hidden]) {
  display: block;
  min-inline-size: 0;
  padding: .35rem .6rem;
}
:host([data-item-builder]) .field-values { padding: 0; border: 0; }
:host([data-item-builder]) .entry-field-list { grid-template-columns: minmax(0, 1fr); }
[data-dynamic-tools] { display: contents; }
[data-dynamic-tools] button { color: var(--studio-primary); }
[data-dynamic-sources] {
  display: grid;
  gap: .65rem;
  padding: .8rem .85rem;
  border-block-end: 1px solid var(--studio-border);
  background: var(--studio-panel);
  font-size: .875rem;
}
.dynamic-port label, .dynamic-port form {
  display: grid;
  min-inline-size: 0;
  gap: .4rem;
}
.dynamic-port form {
  grid-template-columns: 1fr 1fr;
  margin-block-start: .65rem;
}
.dynamic-port form :is(label, small) { grid-column: 1 / -1; }
.dynamic-port select, .dynamic-port input {
  inline-size: 100%;
  min-block-size: 2.25rem;
  padding: .35rem;
  border: 1px solid var(--studio-border);
  border-radius: .25rem;
  font: inherit;
}
.dynamic-port .model-field-add { background: var(--studio-primary); color: white; }
.dynamic-port small, [data-item-eyebrow] { line-height: 1.45; color: var(--studio-muted); }
.dynamic-port [data-edit-value] { padding-inline: 0; color: var(--studio-primary); border: 0; }
@container studio-frame (width >= 39rem) {
  :host([data-item-builder]) .contextual-header {
    grid-template-columns: minmax(6rem, 1fr) auto;
    column-gap: .5rem;
  }
}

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
	const modelId = shell.snapshot?.state.model.id;
	shell.patterns = shell.patterns?.filter((pattern) => {
		const target = pattern.extensions?.["kumwe.app/content-model"];
		return target === void 0 || target === modelId;
	});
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
// assets/administrator/components/studio-entry-controls.ts
/** A datetime-local input displays the browser's local clock. Content persists an explicit instant. */
function localClock(instant) {
	const date = new Date(instant);
	if (!Number.isFinite(date.getTime())) return "";
	return (/* @__PURE__ */ new Date(date.getTime() - date.getTimezoneOffset() * 6e4)).toISOString().slice(0, 19);
}
/**
* Studio beta.25 sends strings for both controls and mounts its media editor only once a
* reference exists. Keep the normal Entry commands, adding the missing conversion and picker.
*/
function connectEntryControls(shell) {
	const inputs = /* @__PURE__ */ new Map();
	let installed;
	function ensureParents(path) {
		if (path.length < 2) return;
		const canvas = shell.blueprintElement;
		let fields = canvas?.contentModel?.fields;
		for (let i = 0; i < path.length - 1; i++) {
			const parent = fields?.find(({ id }) => id === path[i]);
			if (!parent || parent.kind !== "object" || parent.cardinality !== "one" || parent.authoring?.hidden || parent.authoring?.readOnly) return;
			const prefix = path.slice(0, i + 1);
			if (canvas?.entryValues?.read(prefix) === void 0) shell.setEntryValue(prefix, {});
			fields = parent.fields;
		}
	}
	const pickers = /* @__PURE__ */ new Map();
	shell.shadowRoot?.addEventListener("change", (event) => {
		const input = event.target;
		if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement || input instanceof HTMLSelectElement) || input.disabled) return;
		const target = inputs.get(input);
		if (!target) return;
		const { field, path } = target;
		ensureParents(path);
		if (!(input instanceof HTMLInputElement) || input.readOnly || !input.value || !input.validity.valid || field.kind !== "decimal" && field.kind !== "date-time") return;
		const value = field.kind === "decimal" ? input.valueAsNumber : new Date(input.value).toISOString().replace(".000Z", "Z");
		event.stopPropagation();
		shell.setEntryValue(path, value);
	}, true);
	function mountPicker(container, path) {
		const registry = shell.authoringControlRegistry;
		if (!registry || pickers.has(container)) return;
		const holder = document.createElement("div");
		holder.dataset.optionalMedia = "";
		container.append(holder);
		pickers.set(container, void 0);
		registry.mount("studio.control/media-reference", {
			holder,
			usage: "studio.entry/value",
			value: void 0,
			onChange(change) {
				if (change.valid && change.value && holder.isConnected && pickers.has(container)) {
					ensureParents(path);
					shell.setEntryValue(path, structuredClone(change.value));
				}
			}
		}).then((handle) => {
			if (holder.isConnected && pickers.has(container)) pickers.set(container, handle);
			else handle.destroy();
		}).catch(() => {
			holder.remove();
		});
	}
	function release(container) {
		pickers.get(container)?.destroy();
		pickers.delete(container);
		container.querySelector("[data-optional-media]")?.remove();
	}
	function update() {
		inputs.clear();
		const canvas = shell.blueprintElement;
		const adapter = canvas?.entryValues;
		if (canvas && adapter && installed !== adapter) {
			installed = {
				read: (path) => adapter.read(path),
				write(path, value) {
					ensureParents(path);
					adapter.write(path, value);
				}
			};
			canvas.entryValues = installed;
		}
		const editable = shell.currentMode === "content" && canvas?.configuration?.session.sessionState !== "read-only";
		const active = /* @__PURE__ */ new Set();
		function visit(fields, parent) {
			for (const field of fields) {
				if (field.cardinality !== "one" || field.authoring?.readOnly || field.authoring?.hidden) continue;
				const path = [...parent, field.id];
				if (field.kind === "object" && field.fields?.length) {
					visit(field.fields, path);
					continue;
				}
				if (path.length === 1 && field.kind !== "decimal" && field.kind !== "date-time" && field.authoring?.control !== "studio.control/media-reference") continue;
				const selector = ".entry-field-control[data-field-path=\"" + CSS.escape(path.join(".")) + "\"]";
				const container = shell.shadowRoot?.querySelector(selector);
				if (!container) continue;
				const current = canvas?.entryValues?.read(path);
				if (field.authoring?.control === "studio.control/media-reference" && current === void 0) {
					active.add(container);
					mountPicker(container, path);
				}
				const input = container.querySelector(":scope > :is(input, textarea, select)");
				if (!input) continue;
				inputs.set(input, {
					field,
					path
				});
				if (!(input instanceof HTMLInputElement)) continue;
				if (field.kind === "decimal") {
					input.type = "number";
					input.step = "any";
				} else if (field.kind === "date-time") {
					input.step = "1";
					if (typeof current === "string" && !input.value) input.value = localClock(current);
				}
			}
		}
		if (editable && canvas?.contentModel) visit(canvas.contentModel.fields, []);
		for (const container of pickers.keys()) if (!active.has(container)) release(container);
	}
	shell.addEventListener("studio-contextual-mode-change", () => {
		if (shell.currentMode !== "content") shell.requestUpdate("authoringControlRegistry", void 0);
	});
	shell.addController({
		hostUpdated: update,
		hostDisconnected() {
			for (const container of pickers.keys()) release(container);
		}
	});
	update();
}
// assets/administrator/components/studio-dynamic-content.ts
var fieldKinds = /* @__PURE__ */ new Map([
	["text", "string"],
	["string", "string"],
	["rich-text", "rich-text"],
	["media", "media"],
	["integer", "integer"],
	["decimal", "decimal"],
	["boolean", "boolean"],
	["date", "date"],
	["date-time", "date-time"]
]);
function newField(label, kind, fields) {
	const taken = /* @__PURE__ */ new Set([
		"title",
		"slug",
		"constructor",
		"prototype"
	]);
	for (const field of fields) {
		taken.add(field.id);
		const source = field.extensions?.["kumwe.app/source-field"];
		if (source && typeof source === "object" && !Array.isArray(source) && typeof source.key === "string") taken.add(source.key);
	}
	const stem = suggestAlias(label).replaceAll("-", "_").slice(0, 50).replace(/_$/u, "");
	const base = /^[a-z]/u.test(stem) ? stem : "field_" + (stem || "value");
	let id = base;
	for (let i = 2; taken.has(id); i++) id = base + "_" + String(i);
	return {
		id,
		label: {
			key: `studio.field/${id.replaceAll("_", "-")}`,
			defaultMessage: label
		},
		kind,
		cardinality: "one",
		required: false,
		localized: true,
		...kind === "rich-text" ? { authoring: { control: "studio.control/rich-text" } } : {},
		...kind === "media" ? { authoring: { control: "studio.control/media-reference" } } : {}
	};
}
function pathLabel(fields, path) {
	return path.map((id) => {
		const field = fields.find((candidate) => candidate.id === id);
		fields = field?.fields ?? [];
		return field?.label.defaultMessage ?? id;
	}).join(" › ");
}
function bind(canvas, generation, nodeId, port, path) {
	const page = canvas.document;
	if (!page || canvas.selection[0] !== nodeId) return;
	const envelope = {
		artifactId: page.id,
		baseStateVersion: canvas.stateVersion,
		contractVersion: page.contractVersion,
		id: "commands/bind-" + crypto.randomUUID(),
		kind: "command",
		sessionGeneration: generation
	};
	const target = {
		nodeId,
		port: port.port
	};
	const defaults = {
		onError: "error",
		onNull: "empty",
		transforms: []
	};
	let binding;
	if (path) binding = {
		...port.binding?.source.kind === "entry-field" ? port.binding : defaults,
		source: {
			kind: "entry-field",
			fieldPath: path
		}
	};
	else {
		const value = port.boundFieldPath && canvas.entryValues?.read(port.boundFieldPath);
		if (value === void 0) {
			canvas.execute({
				...envelope,
				type: "studio.command/remove-binding",
				payload: target
			});
			return;
		}
		binding = {
			...defaults,
			source: {
				kind: "static-value",
				value
			}
		};
	}
	canvas.execute({
		...envelope,
		type: "studio.command/set-binding",
		payload: {
			...target,
			binding
		}
	});
}
/** Attach App controls to Studio's inspector slot. All value controls remain Studio's own. */
function connectDynamicContent(shell, labels, saveTemplate) {
	connectEntryControls(shell);
	const toolbar = document.createElement("div");
	toolbar.dataset.dynamicTools = "";
	const panel = document.createElement("div");
	panel.slot = "contextual-inspector";
	panel.dataset.dynamicSources = "";
	const help = document.createElement("small");
	help.id = "dynamic-eyebrow-help";
	help.dataset.itemEyebrow = "";
	help.textContent = labels.eyebrow ?? "";
	let connected;
	let adding;
	let selection;
	let cached;
	async function editValues(path) {
		shell.setMode("content");
		await shell.updateComplete;
		const canvas = shell.blueprintElement;
		await canvas?.updateComplete;
		await shell.authoringReady;
		if (shell.currentMode !== "content" || !shell.hasAttribute("data-item-builder")) return;
		canvas?.revealInspector();
		const list = shell.shadowRoot?.querySelector(".entry-field-list");
		const field = path ? list?.querySelector("[data-field-path=\"" + CSS.escape(path.join(".")) + "\"]") : list;
		list?.querySelector("[data-current-value-editor]")?.removeAttribute("data-current-value-editor");
		if (path) field?.setAttribute("data-current-value-editor", "");
		(field?.querySelector("input:enabled, textarea:enabled, select:enabled, [contenteditable=true], button:enabled") ?? toolbar.querySelector("button"))?.focus({ preventScroll: true });
		(path ? field : list)?.scrollIntoView({ block: "nearest" });
	}
	function draw() {
		const canvas = shell.blueprintElement;
		const session = shell.session;
		const model = canvas?.contentModel;
		const page = canvas?.document;
		const nodeId = canvas?.selection[0];
		const config = canvas?.configuration;
		if (!(shell.hasAttribute("data-item-builder") && shell.currentMode === "blueprint" && canvas?.sessionMode && permittedCommandTypes(canvas.sessionMode).has("studio.command/set-binding") && config?.session.sessionState !== "read-only" && !canvas.shadowRoot?.querySelector("[data-site-panel]")) || !canvas || !page || !config || !nodeId || !model || !session) {
			panel.hidden = true;
			canvas?.removeAttribute("data-app-source");
			adding = selection = void 0;
			return;
		}
		if (selection !== nodeId) adding = void 0;
		selection = nodeId;
		if (cached?.document !== page || cached.model !== model || cached.configuration !== config) cached = {
			document: page,
			model,
			configuration: config,
			projection: projectBlueprintFieldBindings(page, model, config.blockDefinitions ?? [])
		};
		const ports = cached.projection.nodes.find((node) => node.nodeId === nodeId)?.ports ?? [];
		const create = model.status === "draft" && session.capabilities.modes.includes("model") && (session.capabilities.saveOutcomes.includes("save-new-type-version") || !session.type && session.capabilities.saveOutcomes.includes("save-as-new-type"));
		const controls = ports.map((port) => {
			const kind = create && !port.multiple ? fieldKinds.get(port.valueType ?? "") : void 0;
			const source = port.binding?.source;
			const candidates = port.candidates.filter(({ control }) => control !== "kumwe.app/media-reference");
			if (source && source.kind !== "static-value" && source.kind !== "entry-field" || !candidates.length && !kind || port.status === "invalid") return A;
			const selected = port.boundFieldPath ? JSON.stringify(port.boundFieldPath) : "";
			if (selected && !candidates.some(({ fieldPath }) => JSON.stringify(fieldPath) === selected)) return A;
			const choose = (event) => {
				const select = event.currentTarget;
				const next = select.value;
				if (next === "new") {
					select.value = selected;
					adding = port.port;
					draw();
					panel.querySelector("input")?.focus();
					return;
				}
				const field = candidates.find(({ fieldPath }) => JSON.stringify(fieldPath) === next);
				if (next && !field) return;
				adding = void 0;
				bind(canvas, session.sessionGeneration, nodeId, port, field ? [...field.fieldPath] : void 0);
			};
			const add = (event) => {
				event.preventDefault();
				const input = event.currentTarget.querySelector("input");
				if (!input || !kind || canvas.selection[0] !== nodeId) return;
				const label = input.value.trim();
				if (!label) {
					input.value = "";
					input.reportValidity();
					return;
				}
				const field = newField(label, kind, model.fields);
				shell.addField(field);
				if (source?.kind === "static-value" && source.value !== null) shell.setEntryValue([field.id], source.value);
				adding = void 0;
				bind(canvas, session.sessionGeneration, nodeId, port, [field.id]);
				canvas.updateComplete.then(() => panel.querySelector("select")?.focus());
			};
			return b`
        <div class="dynamic-port" data-port=${port.port}>
          <label>${labels.source}${ports.length > 1 ? " · " + port.port : A}
            <select data-dynamic-source @change=${choose}>
              <option value="" .selected=${!selected}>${labels.direct}</option>
              ${candidates.map(({ fieldPath }) => b`
                <option value=${JSON.stringify(fieldPath)} .selected=${selected === JSON.stringify(fieldPath)}>
                  ${pathLabel(model.fields, fieldPath)}
                </option>`)}
              ${kind ? b`<option value="new">＋ ${labels.add}</option>` : A}
            </select>
          </label>
          ${adding === port.port ? b`
            <form @submit=${add}>
              <label>${labels.name}<input type="text" required maxlength="200"></label>
              <small>${labels.help}</small>
              <button type="submit" class="model-field-add">${labels.add}</button>
              <button type="button" @click=${() => {
				adding = void 0;
				draw();
				panel.querySelector("select")?.focus();
			}}>${labels.cancel}</button>
            </form>` : port.boundFieldPath ? b`
            <button type="button" data-edit-value @click=${() => editValues(port.boundFieldPath)}>${labels.edit}</button>
          ` : A}
        </div>`;
		});
		panel.hidden = controls.every((item) => item === A);
		canvas.toggleAttribute("data-app-source", !panel.hidden);
		D(controls, panel);
	}
	function refresh() {
		const canvas = shell.blueprintElement;
		const actions = shell.shadowRoot?.querySelector(".contextual-save-actions");
		if (!canvas || !actions || !shell.session?.capabilities.modes.includes("content")) return;
		if (toolbar.parentElement !== actions) actions.prepend(toolbar);
		if (connected !== canvas) {
			connected = canvas;
			canvas.prepend(panel);
			canvas.addController({ hostUpdated: draw });
		}
		const content = shell.currentMode === "content";
		const version = shell.dirtyState.model && shell.session.type !== void 0 && shell.session.capabilities.saveOutcomes.includes("save-new-type-version");
		shell.toggleAttribute("data-type-version", version);
		const eyebrow = shell.shadowRoot?.querySelector("[data-field-path=\"data_eyebrow\"].entry-field-control");
		if (eyebrow && eyebrow.nextElementSibling !== help) {
			eyebrow.after(help);
			eyebrow.querySelector("input")?.setAttribute("aria-describedby", help.id);
		}
		D(b`
      ${content ? b`<button type="button" data-dynamic-back @click=${() => {
			shell.setMode("blueprint");
			shell.updateComplete.then(() => toolbar.querySelector("button")?.focus());
		}}>${labels.back}</button>` : b`<button type="button" data-dynamic-content @click=${() => editValues()}>${labels.dynamic}</button>`}
      ${!shell.session.type && shell.dirtyState.model ? b`<button type="button" @click=${saveTemplate}>${labels.template}</button>` : A}
    `, toolbar);
		draw();
	}
	shell.addController({ hostUpdated: refresh });
	refresh();
}
// assets/administrator/components/content-editor.ts
/**
* One hosted session owns all entry values and layout commands. The host adds the CMS
* controls around it. Moving between panels never remounts Studio or serializes a form.
*/
function connectContentEditor(host) {
	const { region, shell } = host;
	const control = (selector) => {
		const element = region.querySelector(selector);
		if (!element) throw new Error(`Missing Content control ${selector}`);
		return element;
	};
	const desk = control("[data-content-desk]");
	const title = control("[data-item-title]");
	const alias = control("[data-item-alias]");
	const start = control("[data-item-start]");
	const end = control("[data-item-end]");
	const template = control("[data-template-name]");
	const save = control("[data-item-save]");
	const close = control("[data-item-save-close]");
	const preview = control("[data-studio-preview-region]");
	const render = control("[data-studio-preview-action]");
	const frame = control("[data-studio-contextual-preview]");
	const print = control("[data-item-print]");
	const tabs = [...desk.querySelectorAll("[role=tab]")];
	const workflow = document.getElementById("content-workflow");
	const initial = shell.snapshot;
	if (!initial) throw new Error("No authoring snapshot.");
	const existing = initial.start.kind === "existing";
	let view = "content";
	let returnTo = "content";
	let closeOnSave = false;
	let savedItem;
	let manualAlias = existing;
	let baselineStart = start.value;
	let baselineEnd = end.value;
	let pendingDates;
	const timingChanged = () => start.value !== baselineStart || end.value !== baselineEnd;
	const dirty = () => Boolean(shell.dirty || shell.siteDesign?.dirty || timingChanged());
	const builder = () => view === "builder" || view === "advanced";
	const canSave = () => shell.snapshot?.capabilities.saveOutcomes.includes("save-item") === true && shell.snapshot.type !== void 0;
	const labels = control("[data-dynamic-labels]").dataset;
	const pendingVersion = () => shell.dirtyState.model && shell.session?.type !== void 0 && shell.session?.capabilities.saveOutcomes.includes("save-new-type-version") === true;
	function updateDirty() {
		const changed = dirty();
		control("[data-item-changed]").hidden = !changed;
		control("[data-item-save-before]").hidden = !changed && workflow !== null;
		if (workflow) workflow.inert = changed;
		if (changed) print.hidden = true;
	}
	function sync() {
		const state = shell.snapshot;
		if (!state) return;
		const { values } = state.state.entry;
		const fields = state.state.model.fields;
		title.value = typeof values.title === "string" ? values.title : "";
		alias.value = typeof values.slug === "string" ? values.slug : "";
		for (const [id, field] of [["title", title], ["slug", alias]]) {
			const descriptor = fields.find((item) => item.id === id);
			field.disabled = !descriptor || !state.capabilities.modes.includes("content") || descriptor.authoring?.readOnly === true;
		}
		const createType = state.type === void 0 && state.start.kind === "blank";
		const templates = state.capabilities.saveOutcomes.includes("save-as-new-type");
		control("[data-item-blank]").hidden = !createType;
		control("[data-item-type]").textContent = state.type?.label.defaultMessage ?? state.state.model.label.defaultMessage ?? "";
		control("[data-item-start-tip]").hidden = state.state.blueprint.roots.length > 0;
		control("[data-template-label]").hidden = !templates;
		control("[data-save-template]").hidden = !templates;
		control("[data-open-advanced]").hidden = !state.capabilities.modes.includes("blueprint");
		control("[data-open-studio]").hidden = !state.capabilities.modes.includes("blueprint");
		save.hidden = !canSave() && !createType;
		control("[data-type-notice]").hidden = !shell.dirtyState.model;
		close.hidden = !canSave() || shell.dirtyState.model;
		save.textContent = pendingVersion() ? labels.saveVersion ?? "" : createType ? control("[data-save-template]").textContent : save.dataset.label ?? "";
		control("[data-item-preview]").hidden = render.hidden;
		updateDirty();
	}
	const showTab = (tab, focus = false) => {
		view = tab;
		region.dataset.editorView = tab;
		desk.hidden = false;
		shell.removeAttribute("data-item-builder");
		if (shell.currentPresentation === "fullscreen" || shell.currentPresentation === "minimized") shell.setPresentation("maximized");
		if (workflow) workflow.hidden = tab !== "publishing" || savedItem !== void 0;
		for (const button of tabs) {
			const id = button.getAttribute("aria-controls") ?? "";
			const selected = id === `item-${tab}`;
			control("#" + id).hidden = !selected;
			button.setAttribute("aria-selected", String(selected));
			button.tabIndex = selected ? 0 : -1;
			if (selected && focus) button.focus();
		}
		sync();
	};
	function openBuilder(advanced) {
		if (!builder()) returnTo = view;
		view = advanced ? "advanced" : "builder";
		region.dataset.editorView = view;
		desk.hidden = true;
		if (workflow) workflow.hidden = true;
		shell.toggleAttribute("data-item-builder", !advanced);
		if (shell.snapshot?.capabilities.modes.includes("blueprint")) shell.setMode("blueprint");
		const preferred = window.matchMedia("(max-width: 50rem)").matches ? "inline" : "fullscreen";
		if (shell.snapshot?.capabilities.presentationStates.includes(preferred)) shell.setPresentation(preferred);
		shell.updateComplete.then(() => {
			if (!builder()) return;
			shell.shadowRoot?.querySelector(".contextual-return-button")?.focus({ preventScroll: true });
			if (preferred === "inline") shell.parentElement?.scrollIntoView({
				block: "start",
				behavior: "instant"
			});
		});
	}
	const navigate = (tab) => {
		if (savedItem && !dirty()) {
			host.refresh(savedItem, tab === "publishing" ? "#content-workflow" : "");
			return;
		}
		showTab(tab, true);
	};
	for (const button of tabs) {
		button.addEventListener("click", () => navigate(button.id.slice(9)));
		button.addEventListener("keydown", (event) => {
			const available = tabs.filter((tab) => !tab.hidden);
			const step = getComputedStyle(button).direction === "rtl" ? -1 : 1;
			const move = event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0;
			const index = event.key === "Home" ? 0 : event.key === "End" ? available.length - 1 : move ? (available.indexOf(button) + move + available.length) % available.length : -1;
			if (index < 0) return;
			event.preventDefault();
			available[index]?.click();
		});
	}
	function write(key, value) {
		if (shell.snapshot?.state.entry.values[key] !== value) shell.setEntryValue([key], value);
	}
	title.addEventListener("input", () => {
		write("title", title.value);
		if (!manualAlias && !alias.disabled) {
			alias.value = suggestAlias(title.value);
			write("slug", alias.value);
		}
	});
	alias.addEventListener("input", () => {
		manualAlias = alias.value.trim() !== "";
		write("slug", alias.value);
	});
	for (const input of [start, end]) input.addEventListener("input", updateDirty);
	shell.addEventListener("studio-contextual-change", () => {
		updateDirty();
		host.markStale();
	});
	control("[data-open-studio]").addEventListener("click", () => openBuilder(false));
	control("[data-open-advanced]").addEventListener("click", () => openBuilder(true));
	control("[data-open-structured]").addEventListener("click", host.openStructured);
	function saveTemplate() {
		if (!template.value.trim()) {
			showTab("options");
			template.required = true;
			template.focus();
			template.reportValidity();
			return;
		}
		shell.requestSave("save-as-new-type");
	}
	control("[data-save-template]").addEventListener("click", saveTemplate);
	save.dataset.label = save.textContent ?? "";
	save.addEventListener("click", () => {
		if (pendingVersion()) return shell.requestSave("save-new-type-version");
		if (!canSave()) return saveTemplate();
		closeOnSave = false;
		shell.requestSave("save-item");
	});
	close.addEventListener("click", () => {
		closeOnSave = true;
		shell.requestSave("save-item");
	});
	shell.addEventListener("studio-contextual-save-request", (event) => {
		const { draft } = event.detail.intent;
		if (draft.outcome === "save-as-new-type" && template.value.trim()) draft.label.defaultMessage = template.value.trim();
		if (draft.outcome !== "save-item") return;
		if (builder()) closeOnSave = false;
		if (!builder() && (!title.reportValidity() || !alias.reportValidity())) {
			event.stopImmediatePropagation();
			event.preventDefault();
			return;
		}
		pendingDates = timingChanged() ? {
			publish_at: start.value,
			unpublish_at: end.value
		} : void 0;
	}, true);
	function transport(input, init) {
		if (pendingDates && typeof init?.body === "string") {
			const envelope = JSON.parse(init.body);
			const draft = (envelope.arguments?.intent ?? envelope.arguments?.request)?.draft;
			if (draft?.outcome === "save-item") {
				draft.entry.extensions = {
					...draft.entry.extensions,
					"kumwe.app/publication": pendingDates
				};
				return fetch(input, {
					...init,
					body: JSON.stringify(envelope)
				});
			}
		}
		return fetch(input, init);
	}
	const showPreview = () => {
		showTab("content");
		preview.open = true;
		if (frame.hidden) render.click();
		preview.scrollIntoView({ block: "nearest" });
	};
	control("[data-item-preview]").addEventListener("click", showPreview);
	frame.addEventListener("studio-preview-state", () => {
		print.hidden = frame.hidden || !frame.contentDocument?.body.hasAttribute("data-studio-document") || dirty();
	});
	print.addEventListener("click", () => {
		if (!dirty() && !frame.hidden) frame.contentWindow?.print();
	});
	const fromHash = () => {
		if (location.hash === "#content-publication" || location.hash === "#content-workflow") return "publishing";
		return "content";
	};
	connectDynamicContent(shell, labels, saveTemplate);
	showTab(fromHash());
	if (existing && new URL(location.href).searchParams.get("surface") === "studio" && !location.hash) openBuilder(false);
	else if (existing && !render.hidden && view === "content" && initial.state.blueprint.roots.length > 0) {
		preview.open = true;
		render.click();
	} else if (!existing) title.focus();
	return {
		transport,
		timingChanged,
		returnToContent() {
			if (!builder()) return;
			if (savedItem && !dirty()) {
				host.refresh(savedItem, "");
				return;
			}
			showTab(returnTo);
			control(returnTo === "options" ? "[data-open-advanced]" : "[data-open-studio]").focus();
		},
		saved(path) {
			if (path && /^\/administrator\/content\/[a-f0-9-]{36}\/edit$/u.test(new URL(path, location.origin).pathname)) {
				savedItem = path;
				if (pendingDates) {
					baselineStart = pendingDates.publish_at;
					baselineEnd = pendingDates.unpublish_at;
					pendingDates = void 0;
				}
				if (!builder() && !dirty()) {
					host.refresh(closeOnSave ? "/administrator/content" : path, view === "publishing" ? "#content-workflow" : "");
					return;
				}
			}
			sync();
		},
		resume() {
			showTab("content");
		}
	};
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
/** Prefix of a Blueprint that exists only in the browser session and has no saved preview. */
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
		if (preview) Object.assign(headers, preview.headers());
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
			redirect: "error",
			signal: preview ? AbortSignal.timeout(2e4) : void 0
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
/** The saved preview scrolls inside its script-free frame. Its printout must always be at rest. */
function previewScrollEffects(frame) {
	const doc = frame.contentDocument;
	const view = doc?.defaultView;
	if (!doc || !view) return;
	const markers = doc.querySelectorAll("[data-studio-animation=\"parallax\"][data-studio-parallax]");
	if (!markers.length) return;
	for (const marker of markers) marker.style.animation = "none";
	const events = new AbortController();
	const { signal } = events;
	const print = view.matchMedia("print");
	let motion;
	let pending;
	let printing = false;
	const update = () => {
		if (printing || print.matches || signal.aborted) {
			motion?.dispose();
			motion = void 0;
			return;
		}
		motion ??= createStudioParallax(doc);
		motion.update({
			top: 0,
			width: view.innerWidth,
			height: view.innerHeight
		});
	};
	const schedule = () => {
		pending ??= requestAnimationFrame(() => {
			pending = void 0;
			update();
		});
	};
	view.addEventListener("scroll", schedule, {
		capture: true,
		passive: true,
		signal
	});
	view.addEventListener("resize", schedule, { signal });
	view.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", update, { signal });
	print.addEventListener("change", update, { signal });
	view.addEventListener("beforeprint", () => {
		printing = true;
		update();
	}, { signal });
	view.addEventListener("afterprint", () => {
		printing = false;
		update();
	}, { signal });
	const resize = new ResizeObserver(schedule);
	resize.observe(doc.body);
	resize.observe(frame);
	update();
	return () => {
		events.abort();
		resize.disconnect();
		if (pending !== void 0) cancelAnimationFrame(pending);
		motion?.dispose();
		for (const marker of markers) marker.style.removeProperty("animation");
	};
}
/**
* Content's separate saved-revision preview. Printing and publication continue to read
* the accepted item, never a pending canvas render.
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
	let generation = 0;
	let disposeEffects;
	const clearEffects = () => {
		disposeEffects?.();
		disposeEffects = void 0;
	};
	const setState = (state, text) => {
		status.dataset.studioPreviewState = state;
		status.textContent = text;
		frame.dispatchEvent(new Event("studio-preview-state"));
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
		clearEffects();
		setState("rendering", messages.rendering);
		try {
			await channel.ordered(async () => {
				if (attempt !== generation) return;
				const requestId = `requests/preview-${crypto.randomUUID()}`;
				const markers = (await client.call("preview/render", { payload: {
					artifactId: blueprint.id,
					draftDigest: await computePreviewDraftDigest(blueprint, { subtle: crypto.subtle }),
					draftRevision: blueprint.revision,
					requestId,
					viewport: "expanded"
				} }, channel)).value.markers;
				if (attempt !== generation) return;
				const url = channel.documentUrl(requestId);
				await loadPreviewDocument(frame, url, requestId, Array.isArray(markers) ? markers.length : 0);
			});
			if (attempt !== generation) return;
			frame.hidden = false;
			disposeEffects = previewScrollEffects(frame);
			setState("ready", messages.ready);
		} catch (error) {
			if (attempt !== generation) return;
			frame.hidden = true;
			setState("failed", error instanceof Error && error.message !== "" ? error.message : messages.failed);
		} finally {
			if (attempt === generation) button.disabled = false;
		}
	};
	const requestPreview = () => {
		render();
	};
	button.addEventListener("click", requestPreview);
	shell.addController({ hostDisconnected() {
		generation += 1;
		button.removeEventListener("click", requestPreview);
		clearEffects();
	} });
	return { markStale: () => {
		generation += 1;
		clearEffects();
		button.disabled = false;
		if (!frame.hidden || status.dataset.studioPreviewState === "rendering") {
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
	let editorControls;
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
	const sections = editor?.querySelector("[data-studio-form-sections]");
	const desk = region.querySelector("[data-content-desk]");
	let surface = new URL(window.location.href).searchParams.get("surface") === "form" || form?.hasAttribute("data-retained-input") ? "form" : "studio";
	const show = (next) => {
		surface = next;
		region.dataset.studioSurface = next;
		mount.hidden = next !== "studio";
		formShell.hidden = next !== "form";
		if (typeSelector) typeSelector.hidden = formShell.hidden;
		if (sections) sections.hidden = next === "studio";
		if (next === "form") {
			if (workflow) workflow.hidden = false;
			if (desk) desk.hidden = true;
			delete region.dataset.editorView;
		} else {
			if (workflow) workflow.hidden = true;
			editorControls?.resume();
		}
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
			const channel = client && previewChannelOf(client.session);
			const connection = channel && client && client.supports("preview/render") && client.supports("preview/cancel") ? new ContentPreviewChannel(client.session, channel) : void 0;
			const frameTitle = region.querySelector("[data-studio-contextual-preview]")?.title;
			const registry = new imported.StudioAuthoringControlRegistry({
				strictContentSecurityPolicy: true,
				extensionControls: studioFieldControls(configuration)
			});
			const [messages, website] = await Promise.all([client && shellMessages(client).catch((error) => {
				console.error("Studio message catalogue unavailable; built-in labels remain.", error);
			}), authentication.kind === "same-origin-session" ? loadWebsite(imported, authentication.csrf, leaveStudio, () => preview.markStale()).catch((error) => {
				console.error("Website design unavailable. Item editing remains available.", error);
			}) : void 0]);
			if (messages?.["studio.shell/inspector-advanced-short"]) messages["studio.shell/inspector-advanced"] = messages["studio.shell/inspector-advanced-short"];
			attached.observe(mount, { childList: true });
			const handle = await imported.mountStudio(mount, configuration, {
				root: region,
				hosted: () => ({
					adapter: { fetchImplementation: (input, init) => connection?.transport(input, init) ?? editorControls?.transport(input, init) ?? fetch(input, init) },
					createPreviewBinding: connection ? (element, port) => bindContentCanvas(element, port, connection, frameTitle || "Studio") : void 0,
					authoringControlRegistry: registry,
					messages: {
						...messages,
						"studio.contextual/start": { defaultMessage: region.dataset.next ?? "Next" }
					},
					siteDesign: website?.design
				})
			});
			attached.disconnect();
			shell = handle.element;
			if (client !== void 0) setupCanvasMedia(shell, client);
			connectWorkspace(shell, website?.style);
			mount.setAttribute("data-studio-workspace", "");
			bindPresentation(mount, shell);
			if (client !== void 0) preview = setupPreview(region, shell, client, connection);
			reveal();
			editorControls = connectContentEditor({
				region,
				shell,
				markStale: () => preview.markStale(),
				openStructured: () => toggle.click(),
				refresh(path, hash) {
					const url = new URL(path, location.origin);
					const locale = new URLSearchParams(location.search).get("locale");
					if (locale) url.searchParams.set("locale", locale);
					url.hash = hash;
					leaving = true;
					if (url.pathname === location.pathname && url.search === location.search) {
						history.replaceState(history.state, "", url);
						location.reload();
					} else location.assign(url);
				}
			});
			if (surface === "form") show("form");
		} catch (error) {
			fail(error);
		}
	};
	const hasDraft = () => shell?.dirty === true || shell?.siteDesign?.dirty === true || editorControls?.timingChanged() === true;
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
	toggle.addEventListener("click", () => {
		if (surface === "studio") {
			const selected = shell?.snapshot?.type?.id.replace(/^content-type:/u, "");
			const current = typeSelector?.querySelector("select")?.value;
			const changeType = selected && current && selected !== current;
			if (savedReturnPath || hasDraft() || changeType) {
				const url = new URL(savedReturnPath ?? location.href, location.origin);
				if (!savedReturnPath && changeType) url.searchParams.set("content_type", selected);
				url.searchParams.set("surface", "form");
				leaveStudio(url.href);
				return;
			}
			switchSurface("form");
			return;
		}
		if (form?.closest("kumwe-dirty-form")?.hasAttribute("data-dirty")) {
			if (!window.confirm(status.dataset.messageDiscard)) return;
			form.closest("kumwe-dirty-form")?.removeAttribute("data-dirty");
			if (form instanceof HTMLFormElement) form.reset();
		}
		switchSurface("studio");
		launch();
	});
	mount.addEventListener("studio-contextual-return-request", (event) => {
		event.preventDefault();
		if (editorControls) {
			editorControls.returnToContent();
			return;
		}
		if (event.detail?.returnContext !== void 0) leaveStudio(returnPath);
	});
	mount.addEventListener("studio-contextual-save-complete", (event) => {
		const next = returnPathOf(event.detail);
		if (next !== void 0) savedReturnPath = next;
		editorControls?.saved(next);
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
