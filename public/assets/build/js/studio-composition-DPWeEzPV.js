import { c as A$5, d as b$9, f as j$6, g as r$19, h as i$19, l as D$5, p as w$9, s as i$20, u as E$6 } from "./reveal-validation-D6Ok7_Mn.js";
import { A as BlockRegistry, B as inspectorSchema, C as createCoreProductionBlockDefinitions, D as CORE_LAYOUT_THEME_CONTROLS, E as CORE_LAYOUT_BLOCK_TYPES, F as blueprintSchema, G as STUDIO_WIRE_PROTOCOL_VERSION, H as patternSchema, I as commonSchema, J as canonicalStringify, K as projectBlueprintFieldBindings, L as contentModelSchema, M as compileProfileSchema, N as authoringTargetSchema, O as coreLayoutInitialProperties, P as blockDefinitionSchema, R as designVocabularySchema, S as coreProductionInitialProperties, T as isCoreProductionBlockType, U as STUDIO_CONTRACT_VERSION, V as migrationSchema, Y as utf8ByteLength, _ as parseStudioTableDocument, a as resolveSessionMode, b as CORE_PRODUCTION_BLOCK_TYPES, c as applyOperation, d as parseStudioChartSpec, f as parseStudioDrawingDocument, g as parseStudioSiteStyle, h as parseStudioPresentationIntent, i as permittedCommandTypes, j as assertStudioPropertySchema, k as isCoreLayoutBlockType, l as STUDIO_FONTS, m as parseStudioMotion, n as assertHybridCommandInBounds, o as StudioCommandError, p as parseStudioMoneyValue, q as cloneContractValue, r as assertModePermitsCommandType, s as applyCommand, t as computePreviewDraftDigest, v as parseStudioTypography, w as createCoreProductionPatterns, x as CORE_PRODUCTION_CONTROL_IDS, y as validateBlueprint, z as fieldAdapterSchema } from "./preview-identity-B6Y_yJD5.js";
import { t as __vitePreload } from "./administrator-BtIi3TpE.js";
// node_modules/lit-html/directive-helpers.js
/**
* @license
* Copyright 2020 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/ var { I: t$12 } = j$6, r$18 = (o) => void 0 === o.strings, m$7 = {}, p$8 = (o, t = m$7) => o._$AH = t;
// node_modules/lit-html/directive.js
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var t$11 = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
};
var e$12 = (t) => (...e) => ({
	_$litDirective$: t,
	values: e
});
var i$17 = class {
	constructor(t) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(t, e, i) {
		this._$Ct = t, this._$AM = e, this._$Ci = i;
	}
	_$AS(t, e) {
		return this.update(t, e);
	}
	update(t, e) {
		return this.render(...e);
	}
};
// node_modules/lit-html/async-directive.js
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/ var s$13 = (i, t) => {
	const e = i._$AN;
	if (void 0 === e) return !1;
	for (const i of e) i._$AO?.(t, !1), s$13(i, t);
	return !0;
};
var o$14 = (i) => {
	let t, e;
	do {
		if (void 0 === (t = i._$AM)) break;
		e = t._$AN, e.delete(i), i = t;
	} while (0 === e?.size);
};
var r$17 = (i) => {
	for (let t; t = i._$AM; i = t) {
		let e = t._$AN;
		if (void 0 === e) t._$AN = e = /* @__PURE__ */ new Set();
		else if (e.has(i)) break;
		e.add(i), c$12(t);
	}
};
function h$7(i) {
	void 0 !== this._$AN ? (o$14(this), this._$AM = i, r$17(this)) : this._$AM = i;
}
function n$18(i, t = !1, e = 0) {
	const r = this._$AH, h = this._$AN;
	if (void 0 !== h && 0 !== h.size) if (t) if (Array.isArray(r)) for (let i = e; i < r.length; i++) s$13(r[i], !1), o$14(r[i]);
	else null != r && (s$13(r, !1), o$14(r));
	else s$13(this, i);
}
var c$12 = (i) => {
	i.type == t$11.CHILD && (i._$AP ??= n$18, i._$AQ ??= h$7);
};
var f$7 = class extends i$17 {
	constructor() {
		super(...arguments), this._$AN = void 0;
	}
	_$AT(i, t, e) {
		super._$AT(i, t, e), r$17(this), this.isConnected = i._$AU;
	}
	_$AO(i, t = !0) {
		i !== this.isConnected && (this.isConnected = i, i ? this.reconnected?.() : this.disconnected?.()), t && (s$13(this, i), o$14(this));
	}
	setValue(t) {
		if (r$18(this._$Ct)) this._$Ct._$AI(t, this);
		else {
			const i = [...this._$Ct._$AH];
			i[this._$Ci] = t, this._$Ct._$AI(i, this, 0);
		}
	}
	disconnected() {}
	reconnected() {}
};
// node_modules/lit-html/directives/ref.js
/**
* @license
* Copyright 2020 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var o$13 = /* @__PURE__ */ new WeakMap();
var n$17 = e$12(class extends f$7 {
	render(i) {
		return A$5;
	}
	update(i, [s]) {
		const e = s !== this.G;
		return e && this.rt(void 0), (e || this.lt !== this.ct) && (this.G = s, this.ht = i.options?.host, this.rt(this.ct = i.element)), A$5;
	}
	rt(t) {
		if (void 0 !== this.G) if (this.isConnected || (t = void 0), "function" == typeof this.G) {
			const i = this.ht ?? globalThis;
			let s = o$13.get(i);
			void 0 === s && (s = /* @__PURE__ */ new WeakMap(), o$13.set(i, s)), void 0 !== s.get(this.G) && this.G.call(this.ht, void 0), s.set(this.G, t), void 0 !== t && this.G.call(this.ht, t);
		} else this.G.value = t;
	}
	get lt() {
		return "function" == typeof this.G ? o$13.get(this.ht ?? globalThis)?.get(this.G) : this.G?.value;
	}
	disconnected() {
		this.lt === this.ct && this.rt(void 0);
	}
	reconnected() {
		this.rt(this.ct);
	}
});
// node_modules/lit-html/directives/guard.js
/**
* @license
* Copyright 2018 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var e$11 = {};
var i$16 = e$12(class extends i$17 {
	constructor() {
		super(...arguments), this.ot = e$11;
	}
	render(r, t) {
		return t();
	}
	update(t, [s, e]) {
		if (Array.isArray(s)) {
			if (Array.isArray(this.ot) && this.ot.length === s.length && s.every((r, t) => r === this.ot[t])) return E$6;
		} else if (this.ot === s) return E$6;
		return this.ot = Array.isArray(s) ? Array.from(s) : s, this.render(s, e);
	}
});
// node_modules/@kumwe/studio-protocol/dist/guards.js
var n$16 = /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u;
var r$16 = /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u;
var i$15 = /^[a-f0-9]{64}$/u;
var a$11 = /^studio\.preview\/node\/([a-f0-9]{64})\/(0|[1-9][0-9]{0,4})$/u;
var o$12 = /* @__PURE__ */ new Set([
	`cancelled`,
	`conflict`,
	`forbidden`,
	`incompatible`,
	`internal`,
	`invalid-request`,
	`limit-exceeded`,
	`not-found`,
	`rate-limited`,
	`unauthenticated`,
	`unavailable`,
	`validation-failed`
]);
function isHostPortError(t) {
	return E$5(t) && T$8(t, [
		`contractVersion`,
		`kind`,
		`category`,
		`message`,
		`retryable`
	], [
		`correlationId`,
		`diagnostics`,
		`retryAfterMilliseconds`,
		`revision`
	]) && t.contractVersion === "0.1-draft" && t.kind === `host-error` && typeof t.category == `string` && o$12.has(t.category) && w$8(t.message) && typeof t.retryable == `boolean` && (t.correlationId === void 0 || N$3(t.correlationId)) && (t.revision === void 0 || t.category === `conflict` && P$3(t.revision)) && (t.retryAfterMilliseconds === void 0 || (t.category === `rate-limited` || t.category === `unavailable`) && t.retryable && D$4(t.retryAfterMilliseconds) && t.retryAfterMilliseconds <= 864e5) && (t.diagnostics === void 0 || I$3(t.diagnostics, S$8, 1e3));
}
function isPreviewMessage(t) {
	if (!E$5(t) || !T$8(t, [
		`contractVersion`,
		`kind`,
		`channelId`,
		`sessionGeneration`,
		`sequence`,
		`type`,
		`payload`
	]) || t.contractVersion !== "0.1-draft" || t.kind !== `preview-message` || !N$3(t.channelId) || !P$3(t.sessionGeneration) || !D$4(t.sequence) || typeof t.type != `string` || !E$5(t.payload)) return !1;
	switch (t.type) {
		case `studio.preview/ready`: return f$6(t.payload);
		case `studio.preview/render`: return p$7(t.payload);
		case `studio.preview/rendered`: return isPreviewRenderedPayload(t.payload);
		case `studio.preview/select`: return b$8(t.payload);
		case `studio.preview/measure`: return h$6(t.payload);
		case `studio.preview/measurements`: return g$6(t.payload);
		case `studio.preview/error`: return x$8(t.payload);
		case `studio.preview/reload`:
		case `studio.preview/teardown`: return d$8(t.payload);
		case `studio.preview/activated`: return s$12(t.payload);
		case `studio.preview/viewport`: return c$11(t.payload);
		case `studio.preview/dispose`: return u$11(t.payload);
		default: return !1;
	}
}
function s$12(e) {
	return T$8(e, [`interaction`, `marker`]) && isPreviewMarker(e.marker) && (e.interaction === `activate` || e.interaction === `context-menu` || e.interaction === `focus`);
}
function c$11(e) {
	let t = Object.keys(e);
	if (t.length === 0 || t.some((e) => ![
		`height`,
		`viewport`,
		`width`
	].includes(e))) return !1;
	let n = Object.hasOwn(e, `viewport`), r = Object.hasOwn(e, `width`), i = Object.hasOwn(e, `height`);
	return n === (r || i) ? !1 : n ? M$3(e.viewport) : (!r || l$13(e.width)) && (!i || l$13(e.height));
}
function l$13(e) {
	return typeof e == `number` && Number.isSafeInteger(e) && e >= 240 && e <= 1e4;
}
function u$11(e) {
	return !j$4(e.reason) || Object.keys(e).some((e) => e !== `draftDigest` && e !== `reason`) ? !1 : e.draftDigest === void 0 || typeof e.draftDigest == `string` && i$15.test(e.draftDigest);
}
function d$8(e) {
	return T$8(e, [`reason`]) && j$4(e.reason);
}
function f$6(e) {
	return T$8(e, [
		`protocolVersion`,
		`renderer`,
		`viewports`
	]) && e.protocolVersion === "0.1.0-draft.2" && j$4(e.renderer) && F$3(e.viewports, M$3, 20);
}
function p$7(e) {
	return T$8(e, [
		`artifactId`,
		`draftDigest`,
		`draftRevision`,
		`requestId`,
		`viewport`
	]) && N$3(e.artifactId) && typeof e.draftDigest == `string` && i$15.test(e.draftDigest) && P$3(e.draftRevision) && N$3(e.requestId) && M$3(e.viewport);
}
function isPreviewRenderedPayload(e) {
	if (!E$5(e) || !T$8(e, [
		`requestId`,
		`draftDigest`,
		`markers`,
		`markerMap`,
		`diagnostics`
	]) || !N$3(e.requestId) || typeof e.draftDigest != `string` || !i$15.test(e.draftDigest) || !F$3(e.markers, isPreviewMarker, 1e5) || new Set(e.markers).size !== e.markers.length || !I$3(e.diagnostics, S$8, 1e4) || !m$6(e.markerMap)) return !1;
	let t = e.markerMap;
	if (Object.keys(t).length !== e.markers.length) return !1;
	let n = Object.values(t);
	return new Set(n).size === n.length && e.markers.every((n, r) => {
		let i = a$11.exec(n);
		return i !== null && i[1] === e.draftDigest && Number(i[2]) === r && Object.hasOwn(t, n);
	});
}
function m$6(e) {
	if (!E$5(e)) return !1;
	let t = Object.entries(e);
	return t.length <= 1e5 && t.every(([e, t]) => isPreviewMarker(e) && N$3(t));
}
function h$6(e) {
	return T$8(e, [`requestId`, `markers`]) && N$3(e.requestId) && F$3(e.markers, isPreviewMarker, 1e3) && e.markers.length >= 1 && new Set(e.markers).size === e.markers.length;
}
function g$6(e) {
	if (!T$8(e, [
		`requestId`,
		`draftDigest`,
		`measurements`,
		`unknown`,
		`viewport`
	]) || !N$3(e.requestId) || typeof e.draftDigest != `string` || !i$15.test(e.draftDigest) || !_$8(e.measurements) || !F$3(e.unknown, isPreviewMarker, 1e3) || new Set(e.unknown).size !== e.unknown.length || !y$8(e.viewport)) return !1;
	let t = [...Object.keys(e.measurements), ...e.unknown];
	return new Set(t).size === t.length && t.every((t) => a$11.exec(t)?.[1] === e.draftDigest);
}
function _$8(e) {
	if (!E$5(e)) return !1;
	let t = Object.entries(e);
	return t.length <= 1e3 && t.every(([e, t]) => isPreviewMarker(e) && I$3(t, v$8, 1e3) && t.length >= 1);
}
function v$8(e) {
	return E$5(e) && T$8(e, [
		`x`,
		`y`,
		`width`,
		`height`
	]) && k$4(e.x) && k$4(e.y) && A$4(e.width) && A$4(e.height);
}
function y$8(e) {
	return E$5(e) && T$8(e, [
		`width`,
		`height`,
		`scrollX`,
		`scrollY`,
		`devicePixelRatio`
	]) && A$4(e.width) && A$4(e.height) && k$4(e.scrollX) && k$4(e.scrollY) && typeof e.devicePixelRatio == `number` && Number.isFinite(e.devicePixelRatio) && e.devicePixelRatio > 0 && e.devicePixelRatio <= 100;
}
function b$8(e) {
	return T$8(e, [`nodeId`], [`reveal`]) && N$3(e.nodeId) && (e.reveal === void 0 || typeof e.reveal == `boolean`);
}
function x$8(e) {
	return T$8(e, [
		`code`,
		`message`,
		`retryable`
	], [`correlationId`]) && j$4(e.code) && w$8(e.message) && typeof e.retryable == `boolean` && (e.correlationId === void 0 || N$3(e.correlationId));
}
function S$8(e) {
	return !E$5(e) || !T$8(e, [
		`code`,
		`severity`,
		`message`
	], [
		`location`,
		`parameters`,
		`remediations`
	]) || !j$4(e.code) || typeof e.severity != `string` || ![
		`information`,
		`warning`,
		`error`,
		`blocking`
	].includes(e.severity) || !w$8(e.message) || e.location !== void 0 && !C$8(e.location) || e.parameters !== void 0 && (!E$5(e.parameters) || Object.keys(e.parameters).length > 20 || !Object.keys(e.parameters).every((e) => R$3(e)) || !Object.values(e.parameters).every((e) => e === null || typeof e == `boolean` || typeof e == `string` || typeof e == `number` && Number.isFinite(e))) ? !1 : e.remediations === void 0 || F$3(e.remediations, j$4, 10);
}
function C$8(e) {
	return !E$5(e) || !T$8(e, [], [
		`artifactId`,
		`nodeId`,
		`fieldPath`,
		`jsonPointer`
	]) ? !1 : (e.artifactId === void 0 || N$3(e.artifactId)) && (e.nodeId === void 0 || N$3(e.nodeId)) && (e.fieldPath === void 0 || F$3(e.fieldPath, M$3, 32)) && (e.jsonPointer === void 0 || typeof e.jsonPointer == `string` && e.jsonPointer.length <= 1e3);
}
function w$8(e) {
	return E$5(e) && T$8(e, [`key`], [`defaultMessage`]) && j$4(e.key) && (e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length > 0 && e.defaultMessage.length <= 500);
}
function T$8(e, t, n = []) {
	let r = /* @__PURE__ */ new Set([...t, ...n]);
	return t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => r.has(e));
}
function E$5(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function D$4(e) {
	return typeof e == `number` && Number.isSafeInteger(e) && e >= 0;
}
var O$4 = 1e8;
function k$4(e) {
	return typeof e == `number` && Number.isFinite(e) && Math.abs(e) <= O$4;
}
function A$4(e) {
	return typeof e == `number` && Number.isFinite(e) && e >= 0 && e <= O$4;
}
function j$4(e) {
	return typeof e == `string` && e.length <= 160 && n$16.test(e);
}
function M$3(e) {
	return typeof e == `string` && e.length <= 100 && !z$3(e) && r$16.test(e);
}
function N$3(e) {
	return typeof e == `string` && e.length <= 240 && !z$3(e) && /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u.test(e);
}
function isPreviewMarker(e, t) {
	if (typeof e != `string`) return !1;
	let n = a$11.exec(e);
	return n !== null && (t === void 0 || n[1] === t);
}
function P$3(e) {
	return typeof e == `string` && e.length >= 1 && e.length <= 200;
}
function F$3(e, t, n) {
	return I$3(e, t, n);
}
function I$3(e, t, n) {
	if (!Array.isArray(e) || e.length > n || !L$2(e)) return !1;
	for (let n of e) if (!t(n)) return !1;
	return !0;
}
function L$2(e) {
	if (Object.getPrototypeOf(e) !== Array.prototype || Object.getOwnPropertySymbols(e).length) return !1;
	let t = Object.getOwnPropertyNames(e);
	return t.length === e.length + 1 && t[e.length] === `length` && t.slice(0, -1).every((e, t) => e === String(t));
}
function R$3(e) {
	if (e.length === 0 || e.length > 200 || z$3(e)) return !1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !1;
	}
	return !0;
}
function z$3(e) {
	return e === `__proto__` || e === `prototype` || e === `constructor`;
}
// node_modules/@kumwe/studio-protocol/dist/host-failure.js
var HostPortFailure = class extends Error {
	error;
	constructor(t) {
		if (!isHostPortError(t)) throw TypeError(`HostPortFailure requires a canonical HostPortError.`);
		super(t.message.defaultMessage ?? t.message.key), this.name = `HostPortFailure`, this.error = t;
	}
};
function isHostPortFailure(t) {
	return t instanceof Error && `error` in t && isHostPortError(t.error);
}
// node_modules/@kumwe/studio-core/dist/entry-commands.js
function applyEntryCommand(r, i) {
	if (i.artifactId !== r.id) throw new StudioCommandError(`node-not-found`, `Command targets ${i.artifactId}, not entry ${r.id}.`);
	if (i.payload.locale !== void 0 && r.locale !== void 0 && i.payload.locale !== r.locale) throw new StudioCommandError(`locale-mismatch`, `Command targets locale ${i.payload.locale}, but the entry stores ${r.locale}.`);
	let a = cloneContractValue(r), o = i.payload.fieldPath, s = a.values;
	for (let [r, a] of o.entries()) {
		if (r === o.length - 1) {
			n$15(s, a, cloneContractValue(i.payload.value));
			break;
		}
		let c = Object.hasOwn(s, a) ? s[a] : void 0;
		if (typeof c != `object` || !c || Array.isArray(c)) throw new StudioCommandError(`property-not-found`, `Field path segment ${a} does not resolve to an object value.`);
		s = c;
	}
	return a;
}
function n$15(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	});
}
// node_modules/@kumwe/studio-core/dist/negotiation.js
var t$10 = [`studio.port/artifact`];
function negotiateCapabilities(n, r = {}) {
	let i = r.supportedProtocolVersions ?? ["0.1.0-draft.2"], a = r.requiredPorts ?? t$10, o = r.optionalPorts ?? [], s = [], c = n.ports.map((e) => e.id), l = new Set(c), u = i.find((e) => n.protocolVersions.includes(e));
	u === void 0 && s.push({
		code: `studio.host/no-common-protocol-version`,
		message: {
			defaultMessage: `Studio and the host share no wire protocol version.`,
			key: `studio.host/no-common-protocol-version`
		},
		severity: `blocking`
	});
	let d = a.filter((e) => !l.has(e));
	for (let e of d) s.push({
		code: `studio.host/missing-required-port`,
		message: {
			defaultMessage: `The host does not provide the required ${e} port.`,
			key: `studio.host/missing-required-port`
		},
		parameters: { port: e },
		severity: `blocking`
	});
	let f = o.filter((e) => !l.has(e));
	for (let e of f) s.push({
		code: `studio.host/missing-optional-port`,
		message: {
			defaultMessage: `The optional ${e} port is unavailable; its features are disabled.`,
			key: `studio.host/missing-optional-port`
		},
		parameters: { port: e },
		severity: `information`
	});
	let p = {
		availablePorts: c,
		diagnostics: s,
		missingOptionalPorts: f,
		missingRequiredPorts: d,
		sessionState: u !== void 0 && d.length === 0 ? `editable` : `read-only`
	};
	return u !== void 0 && (p.protocolVersion = u), p;
}
// node_modules/@kumwe/studio-core/dist/session-policy.js
var STUDIO_PAGE_TYPOGRAPHY_CAPABILITY = Object.freeze({
	id: `studio.renderer/page-typography`,
	version: `1.0.0`
});
var STUDIO_SITE_STYLE_CAPABILITY = Object.freeze({
	id: `studio.renderer/site-style`,
	version: `1.0.0`
});
var STUDIO_SITE_REGIONS_CAPABILITY = Object.freeze({
	id: `studio.renderer/site-regions`,
	version: `1.0.0`
});
function supportsStudioSiteRegions(e) {
	return supportsStudioSiteStyle(e) && o$11(e, STUDIO_SITE_REGIONS_CAPABILITY.id);
}
function supportsStudioSiteStyle(e) {
	return o$11(e, STUDIO_SITE_STYLE_CAPABILITY.id);
}
function o$11(e, t) {
	return e.capabilities.some((e) => e.id === t && e.version === `1.0.0`);
}
function supportsStudioMotion(e) {
	return o$11(e, `studio.renderer/motion`);
}
function supportsStudioPageTypography(e) {
	return o$11(e, STUDIO_PAGE_TYPOGRAPHY_CAPABILITY.id);
}
function supportsStudioTypography(e) {
	return o$11(e, `studio.renderer/typography`);
}
var STUDIO_PROTOCOL_MAXIMUM_COMMAND_POLICY_LIMITS = Object.freeze({
	maxChildrenPerSlot: 1e4,
	maxCommandBatch: 1e4,
	maxDepth: 128,
	maxExtensionBytes: 0xa00000,
	maxNodes: 1e5,
	maxPropertyBytes: 0xa00000,
	maxRichTextBytes: 0xa00000,
	maxRichTextDepth: 128,
	maxSlotsPerNode: 100
});
var s$11 = Object.freeze({
	maxChildrenPerSlot: 0,
	maxCommandBatch: 1,
	maxDepth: 1,
	maxExtensionBytes: 0,
	maxNodes: 1,
	maxPropertyBytes: 0,
	maxRichTextBytes: 1,
	maxRichTextDepth: 1,
	maxSlotsPerNode: 0
});
function resolveStudioSessionPolicy(e = {}) {
	let t = e.limits ?? {}, n = {
		maxChildrenPerSlot: c$10(`maxChildrenPerSlot`, t.maxChildrenPerSlot),
		maxCommandBatch: c$10(`maxCommandBatch`, t.maxCommandBatch),
		maxDepth: c$10(`maxDepth`, t.maxDepth),
		maxExtensionBytes: c$10(`maxExtensionBytes`, t.maxExtensionBytes),
		maxNodes: c$10(`maxNodes`, t.maxNodes),
		maxPropertyBytes: c$10(`maxPropertyBytes`, t.maxPropertyBytes),
		maxRichTextBytes: c$10(`maxRichTextBytes`, t.maxRichTextBytes),
		maxRichTextDepth: c$10(`maxRichTextDepth`, t.maxRichTextDepth),
		maxSlotsPerNode: c$10(`maxSlotsPerNode`, t.maxSlotsPerNode)
	};
	return Object.freeze({
		limits: Object.freeze(n),
		permissions: new Set(e.permissions ?? []),
		motion: e.hostCapabilities === void 0 || supportsStudioMotion(e.hostCapabilities),
		siteStyle: e.hostCapabilities === void 0 || supportsStudioSiteStyle(e.hostCapabilities),
		pageTypography: e.hostCapabilities === void 0 || supportsStudioPageTypography(e.hostCapabilities),
		typography: e.hostCapabilities === void 0 || supportsStudioTypography(e.hostCapabilities)
	});
}
function assertBlueprintCommandPolicy(e, t, n, r) {
	if (t.type === `studio.command/batch` && t.payload.operations.length > r.limits.maxCommandBatch) throw T$7(`maxCommandBatch`, t.payload.operations.length, r.limits.maxCommandBatch);
	l$12(e, t, r), assertBlueprintWithinSessionPolicy(n, r.limits);
}
function assertBlueprintWithinSessionPolicy(e, t) {
	let n = x$7(e.extensions);
	if (n > t.maxExtensionBytes) throw T$7(`maxExtensionBytes`, n, t.maxExtensionBytes);
	let r = 0, i = 0, a = e.roots.map((e) => ({
		depth: 1,
		node: e
	}));
	for (; a.length > 0;) {
		let e = a.pop();
		if (e === void 0) break;
		if ((r += 1) > t.maxNodes) throw T$7(`maxNodes`, r, t.maxNodes);
		if (e.depth > t.maxDepth) throw T$7(`maxDepth`, e.depth, t.maxDepth);
		let o = Object.entries(e.node.slots);
		if (o.length > t.maxSlotsPerNode) throw T$7(`maxSlotsPerNode`, o.length, t.maxSlotsPerNode);
		if (i += S$7(e.node.properties), (i += S$7(e.node.responsive)) > t.maxPropertyBytes) throw T$7(`maxPropertyBytes`, i, t.maxPropertyBytes);
		if ((n += x$7(e.node.extensions)) > t.maxExtensionBytes) throw T$7(`maxExtensionBytes`, n, t.maxExtensionBytes);
		for (let [, n] of o) {
			if (n.length > t.maxChildrenPerSlot) throw T$7(`maxChildrenPerSlot`, n.length, t.maxChildrenPerSlot);
			for (let t of n) a.push({
				depth: e.depth + 1,
				node: t
			});
		}
	}
	y$7(e, t);
}
function assertEntryWithinSessionPolicy(e, t) {
	let n = x$7(e.extensions);
	if (n > t.maxExtensionBytes) throw T$7(`maxExtensionBytes`, n, t.maxExtensionBytes);
	y$7(e, t);
}
function assertModelWithinSessionPolicy(e, t) {
	let n = x$7(e.extensions);
	for (let t of e.relationships) n += x$7(t.extensions);
	let r = [...e.fields];
	for (; r.length > 0;) {
		let e = r.pop();
		if (e === void 0) break;
		n += x$7(e.extensions), r.push(...e.fields ?? []);
	}
	if (n > t.maxExtensionBytes) throw T$7(`maxExtensionBytes`, n, t.maxExtensionBytes);
	y$7(e, t);
}
function c$10(e, t) {
	let n = STUDIO_PROTOCOL_MAXIMUM_COMMAND_POLICY_LIMITS[e], r = t ?? n;
	if (!Number.isSafeInteger(r) || r < s$11[e] || r > n) throw RangeError(`${e} must be an integer between ${String(s$11[e])} and ${String(n)}.`);
	return r;
}
function l$12(e, r, i) {
	let { permissions: a } = i;
	if (r.type === `studio.command/batch`) {
		let a = cloneContractValue(e);
		for (let e of r.payload.operations) u$10(a, e, i), applyOperation(a, e);
	} else if (r.type === `studio.command/apply-pattern`) {
		d$7(e, r.payload.destination.parentNodeId, a);
		for (let e of r.payload.nodes) h$5(e, i, `create`);
	} else r.type === `studio.command/reset-inherited-property` ? f$5(e, r.payload.nodeId, a) : u$10(e, r, i);
}
function u$10(e, t, n) {
	let { permissions: r } = n;
	switch (t.type) {
		case `studio.command/insert-node`:
		case `studio.command/restore-node`:
			d$7(e, t.payload.destination.parentNodeId, r), h$5(t.payload.node, n, `create`);
			return;
		case `studio.command/remove-node`: {
			let i = _$7(e, t.payload.nodeId);
			g$5(i.parent, r), h$5(i.node, n, `existing`);
			return;
		}
		case `studio.command/move-node`: {
			let i = _$7(e, t.payload.nodeId);
			g$5(i.parent, r), h$5(i.node, n, `existing`), d$7(e, t.payload.destination.parentNodeId, r);
			return;
		}
		case `studio.command/duplicate-node`: {
			let i = _$7(e, t.payload.nodeId);
			g$5(i.parent, r), h$5(i.node, n, `create`), d$7(e, t.payload.destination?.parentNodeId, r);
			return;
		}
		case `studio.command/reorder-children`:
			d$7(e, t.payload.parentNodeId, r);
			for (let n of t.payload.order) f$5(e, n, r);
			return;
		case `studio.command/set-motion`:
			f$5(e, t.payload.nodeId, r), p$6(n, `motion`);
			return;
		case `studio.command/set-page-typography`:
			p$6(n, `pageTypography`), m$5(n, t.payload.typography);
			return;
		case `studio.command/set-typography`:
			f$5(e, t.payload.nodeId, r), p$6(n, `typography`), m$5(n, t.payload.typography);
			return;
		case `studio.command/remove-binding`:
		case `studio.command/set-binding`:
		case `studio.command/set-property`:
		case `studio.command/set-size-role`:
		case `studio.command/unset-property`:
		case `studio.command/unset-size-role`: f$5(e, t.payload.nodeId, r);
	}
}
function d$7(e, t, n) {
	t !== void 0 && f$5(e, t, n);
}
function f$5(e, t, n) {
	g$5(_$7(e, t).node, n);
}
function p$6(e, t) {
	if (!e[t]) throw new StudioCommandError(`unsupported-command`, `This host does not support ${t === `pageTypography` ? `page typography` : t === `siteStyle` ? `site style` : t} overrides.`);
}
function m$5(e, t) {
	if (!(e.siteStyle || t === void 0)) for (let n of [t.body, t.heading]) (n?.color !== void 0 && !n.color.startsWith(`#`) || n?.font !== void 0 && ![
		`system`,
		`sans`,
		`serif`,
		`classic`,
		`mono`
	].includes(n.font) || n?.decoration !== void 0 && ![
		`none`,
		`underline`,
		`line-through`,
		`overline`
	].includes(n.decoration)) && p$6(e, `siteStyle`);
}
function h$5(e, t, n) {
	let r = [e];
	for (; r.length > 0;) {
		let e = r.pop();
		if (e === void 0) break;
		g$5(e, t.permissions), n === `create` && e.motion !== void 0 && (p$6(t, `motion`), parseStudioMotion(e.motion)), n === `create` && e.typography !== void 0 && (p$6(t, `typography`), m$5(t, parseStudioTypography(e.typography)));
		for (let t of Object.values(e.slots)) r.push(...t);
	}
}
function g$5(e, t) {
	let n = e?.authoring.requiredPermission;
	if (n !== void 0 && !t.has(n)) throw new StudioCommandError(`permission-forbidden`, `Node ${String(e?.id)} requires the ${n} permission for this command.`);
}
function _$7(e, t) {
	let n = v$7(e.roots, t);
	if (n === void 0) throw new StudioCommandError(`node-not-found`, `Node ${t} does not exist.`);
	return n;
}
function v$7(e, t, n) {
	for (let r of e) {
		if (r.id === t) return n === void 0 ? { node: r } : {
			node: r,
			parent: n
		};
		for (let e of Object.values(r.slots)) {
			let n = v$7(e, t, r);
			if (n !== void 0) return n;
		}
	}
}
function y$7(e, t) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (typeof e == `object` && e) {
			if (Array.isArray(e)) n.push(...e);
			else if (e.type === `doc` && Array.isArray(e.content)) {
				let n = C$7(e);
				if (n > t.maxRichTextBytes) throw T$7(`maxRichTextBytes`, n, t.maxRichTextBytes);
				let r = b$7(e);
				if (r > t.maxRichTextDepth) throw T$7(`maxRichTextDepth`, r, t.maxRichTextDepth);
			} else for (let t of Object.values(e)) n.push(t);
		}
	}
}
function b$7(e) {
	let t = 1, n = [{
		depth: 1,
		node: e
	}];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		t = Math.max(t, e.depth);
		let r = e.node.content;
		if (Array.isArray(r)) for (let t of r) w$7(t) && n.push({
			depth: e.depth + 1,
			node: t
		});
	}
	return t;
}
function x$7(e) {
	return S$7(e);
}
function S$7(e) {
	return e === void 0 || Object.keys(e).length === 0 ? 0 : Math.max(0, C$7(e) - 2);
}
function C$7(t) {
	let n;
	try {
		let e = JSON.stringify(t);
		if (e === void 0) throw TypeError(`The value is not JSON serializable.`);
		n = e;
	} catch {
		throw new StudioCommandError(`resource-limit`, `The command value cannot be measured within the finite JSON resource boundary.`);
	}
	return utf8ByteLength(n);
}
function w$7(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function T$7(e, t, n) {
	return new StudioCommandError(`resource-limit`, `${e} permits at most ${String(n)}, but the projected command requires ${String(t)}.`);
}
// node_modules/@kumwe/studio-core/dist/history.js
var StudioHistory = class {
	#e;
	#t;
	#n;
	#r = [];
	#i = [];
	#a = 0;
	constructor(e, t = 100, r) {
		if (!Number.isInteger(t) || t < 1) throw RangeError(`History maximum must be a positive integer.`);
		this.#n = cloneContractValue(e), this.#e = t, this.#t = r;
	}
	get canRedo() {
		return this.#r.length > 0;
	}
	get canUndo() {
		return this.#i.length > 0;
	}
	get current() {
		return cloneContractValue(this.#n);
	}
	get stateVersion() {
		return this.#a;
	}
	rebaseRevision(e) {
		let t = (t) => ({
			...t,
			revision: e
		});
		return this.#n = t(this.#n), this.#i = this.#i.map(t), this.#r = this.#r.map(t), this.current;
	}
	execute(n) {
		if (n.baseStateVersion !== this.#a) throw new StudioCommandError(`stale-state`, `Command state ${n.baseStateVersion} does not match ${this.#a}.`);
		let i = applyCommand(this.#n, n);
		return this.#t !== void 0 && assertBlueprintCommandPolicy(this.#n, n, i, this.#t), this.#i.push(this.#n), this.#i.length > this.#e && this.#i.shift(), this.#n = i, this.#r = [], this.#a += 1, this.current;
	}
	redo() {
		let e = this.#r.pop();
		return e === void 0 || (this.#i.push(this.#n), this.#n = e, this.#a += 1), this.current;
	}
	undo() {
		let e = this.#i.pop();
		return e === void 0 || (this.#r.push(this.#n), this.#n = e, this.#a += 1), this.current;
	}
};
// node_modules/@kumwe/studio-core/dist/model-commands.js
function applyModelCommand(n, r) {
	if (r.artifactId !== n.id) throw new StudioCommandError(`node-not-found`, `Command targets ${r.artifactId}, not content model ${n.id}.`);
	if (n.status !== `draft`) throw new StudioCommandError(`artifact-not-draft`, `Content model ${n.id} is ${n.status}; fields are added through a new draft.`);
	if (n.fields.some((e) => e.id === r.payload.field.id)) throw new StudioCommandError(`duplicate-field`, `Field ${r.payload.field.id} already exists on ${n.id}.`);
	let i = r.payload.position ?? n.fields.length;
	if (!Number.isInteger(i) || i < 0 || i > n.fields.length) throw new StudioCommandError(`invalid-index`, `Field position ${i} is outside the model's field list.`);
	let a = cloneContractValue(n);
	return a.fields.splice(i, 0, cloneContractValue(r.payload.field)), a;
}
// node_modules/@kumwe/studio-core/dist/session.js
var StudioSession = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a = 0;
	#o = [];
	constructor(e) {
		this.#n = resolveStudioSessionPolicy(e), this.#e = new StudioHistory(e.document, e.maximumHistoryEntries ?? 100, this.#n), this.#t = l$11(e), this.#r = e.sessionGeneration, this.#i = e.document.revision;
	}
	get canRedo() {
		return this.#e.canRedo;
	}
	get canUndo() {
		return this.#e.canUndo;
	}
	get dirty() {
		return this.#e.stateVersion !== this.#a;
	}
	get document() {
		return this.#e.current;
	}
	get mode() {
		return this.#t;
	}
	get selection() {
		return [...this.#o];
	}
	get sessionState() {
		return this.#t === `read-only` ? `read-only` : `editable`;
	}
	get stateVersion() {
		return this.#e.stateVersion;
	}
	execute(t) {
		if (this.#s(), this.#c(t), assertModePermitsCommandType(this.#t, t.type), this.#t === `hybrid` && assertHybridCommandInBounds(this.#e.current, t), t.expectedRevision !== void 0 && t.expectedRevision !== this.#i) throw new StudioCommandError(`stale-state`, `Command expects revision ${t.expectedRevision}, but the session holds ${this.#i}.`);
		let n = this.#e.execute(t);
		return this.#l(n), n;
	}
	executeEntryCommand(n, r) {
		if (this.#s(), this.#c(r), assertModePermitsCommandType(this.#t, r.type), r.expectedRevision !== void 0 && r.expectedRevision !== n.revision) throw new StudioCommandError(`stale-state`, `Command expects revision ${r.expectedRevision}, but the entry holds ${n.revision}.`);
		let i = applyEntryCommand(n, r);
		return assertEntryWithinSessionPolicy(i, this.#n.limits), i;
	}
	executeModelCommand(t, n) {
		if (this.#s(), this.#c(n), assertModePermitsCommandType(this.#t, n.type), n.expectedRevision !== void 0 && n.expectedRevision !== t.revision) throw new StudioCommandError(`stale-state`, `Command expects revision ${n.expectedRevision}, but the model holds ${t.revision}.`);
		let i = applyModelCommand(t, n);
		return assertModelWithinSessionPolicy(i, this.#n.limits), i;
	}
	markSaved(e, t = this.#e.stateVersion) {
		if (!Number.isSafeInteger(t) || t < 0 || t > this.#e.stateVersion) throw RangeError(`A saved snapshot version must be a known non-negative state version.`);
		this.#e.rebaseRevision(e), this.#i = e, this.#a = t;
	}
	get savedRevision() {
		return this.#i;
	}
	select(t) {
		let n = this.#e.current, r = [];
		for (let i of t) if (!r.includes(i)) {
			if (!u$9(n.roots, i)) throw new StudioCommandError(`node-not-found`, `Node ${i} cannot be selected because it is not in the document.`);
			r.push(i);
		}
		return this.#o = r, this.selection;
	}
	clearSelection() {
		this.#o = [];
	}
	undo() {
		let e = this.#e.undo();
		return this.#l(e), e;
	}
	redo() {
		let e = this.#e.redo();
		return this.#l(e), e;
	}
	#s() {
		if (this.#t === `read-only`) throw new StudioCommandError(`read-only-session`, `A read-only session never applies a persistent command.`);
	}
	#c(t) {
		if (t.sessionGeneration !== this.#r) throw new StudioCommandError(`stale-generation`, `Command generation ${t.sessionGeneration} does not match the active session generation.`);
	}
	#l(e) {
		this.#o.length > 0 && (this.#o = this.#o.filter((t) => u$9(e.roots, t)));
	}
};
function l$11(e) {
	let { mode: t, sessionState: n } = e;
	if (t === void 0) {
		if (n === void 0) throw RangeError(`A session requires an explicit mode or session state.`);
		return n === `read-only` ? `read-only` : `blueprint`;
	}
	if (n !== void 0 && n === `read-only` != (t === `read-only`)) throw RangeError(`Session mode ${t} contradicts session state ${n}; mode read-only is the read-only state.`);
	return t;
}
function u$9(e, t) {
	for (let n of e) {
		if (n.id === t) return !0;
		for (let e of Object.values(n.slots)) if (u$9(e, t)) return !0;
	}
	return !1;
}
// node_modules/@kumwe/studio-core/dist/host-session.js
var p$5 = `studio.port/artifact`;
var m$4 = `studio.port/model`;
var h$4 = `studio.port/recovery`;
var g$4 = `studio.port/resource`;
var _$6 = `studio.operation/artifact.load`;
var v$6 = `studio.operation/artifact.save`;
var y$6 = `studio.operation/model.get`;
var b$6 = `studio.operation/model.list`;
var x$6 = `studio.operation/recovery.store`;
var S$6 = `studio.operation/recovery.load`;
var C$6 = `studio.operation/recovery.discard`;
var w$6 = `studio.operation/resource.search`;
var T$6 = /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u;
var E$4 = /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u;
var D$3 = /* @__PURE__ */ new Set([
	`__proto__`,
	`prototype`,
	`constructor`
]);
var STUDIO_RESOURCE_SEARCH_LIMITS = Object.freeze({
	maximumCursorLength: 500,
	maximumLimit: 100,
	maximumSearchLength: 500,
	minimumLimit: 1
});
var O$3 = compileProfileSchema(contentModelSchema, { schemas: [commonSchema] });
var k$3 = compileProfileSchema({
	$ref: `https://schemas.kumwe.org/studio/v1/common.schema.json#/$defs/artifactReference`,
	$schema: `https://json-schema.org/draft/2020-12/schema`
}, { schemas: [commonSchema] });
var StudioHostSessionError = class extends Error {
	code;
	diagnostics;
	constructor(e, t, n = []) {
		super(t), this.name = `StudioHostSessionError`, this.code = e, this.diagnostics = cloneContractValue(n);
	}
};
async function openStudioSession(e, t) {
	let n = cloneContractValue(t.configuration), r = N$2(n, t.optionalPorts), i = negotiateCapabilities(n.hostCapabilities, {
		optionalPorts: r,
		requiredPorts: [p$5],
		supportedProtocolVersions: [n.protocolVersion]
	});
	n.sessionState === `read-only` && (i.sessionState = `read-only`), M$2(n, i);
	let a = ee(e, n, i), o = te(e, n, i), u = ne(e, n, i);
	if (i.diagnostics.some((e) => e.severity === `blocking`)) throw new StudioHostSessionError(`configuration-blocked`, `The resolved Studio configuration cannot open a Blueprint host session.`, i.diagnostics);
	let m = n.artifacts.blueprint;
	if (m === void 0) throw new StudioHostSessionError(`configuration-blocked`, `A Blueprint host session requires an explicit locked Blueprint reference.`, i.diagnostics);
	let h = new SessionIdentifierAllocator(t.identifiers), g = createContext(n, h.requestId(_$6), { operationId: _$6 }), v = await re(() => e.artifact.load(m, g));
	if (!F$2(v, m.id)) throw new StudioHostSessionError(`unexpected-artifact`, `The host returned an artifact outside the Blueprint session profile.`, [createDiagnostic(`studio.host/unexpected-artifact`, `The artifact port did not return the configured Blueprint.`, `blocking`, { artifactId: m.id })]);
	let y = P$2(v.value, v.revision);
	assertBlueprintWithinSessionPolicy(y, n.limits);
	let b = new StudioSession({
		document: y,
		hostCapabilities: n.hostCapabilities,
		limits: n.limits,
		maximumHistoryEntries: n.limits.maxHistoryEntries,
		mode: resolveSessionMode(n),
		permissions: n.permissions,
		sessionGeneration: n.sessionGeneration
	});
	return b.markSaved(y.revision), new A$3(e, n, h, i, a, o, u, b, y.revision);
}
var A$3 = class {
	diagnostics;
	negotiation;
	models;
	recovery;
	resources;
	session;
	#e;
	#t;
	#n;
	#r = /* @__PURE__ */ new Map();
	#i = !1;
	#a;
	#o;
	#s;
	#c = Promise.resolve();
	constructor(e, t, n, r, i, a, o, c, l) {
		this.#e = e, this.#t = t, this.#n = n, this.negotiation = ie(r), this.diagnostics = cloneContractValue(r.diagnostics), this.session = c, this.#s = l, this.recovery = i ? Object.freeze({
			discard: () => this.#l(),
			load: () => this.#u(),
			store: (e) => this.#h(e)
		}) : void 0, this.models = a ? Object.freeze({
			get: (e) => this.#d(e),
			list: () => this.#f()
		}) : void 0, this.resources = o ? Object.freeze({ search: (e) => this.#m(e) }) : void 0;
	}
	get disposed() {
		return this.#i;
	}
	get invalidated() {
		return this.#a !== void 0;
	}
	get revision() {
		return this.#s;
	}
	dispose() {
		this.#i || (this.#i = !0, this.#r.clear(), this.#n.dispose());
	}
	save() {
		try {
			if (this.#g(), this.session.mode === `read-only`) throw new StudioHostSessionError(`read-only-session`, `A read-only Studio host session cannot save.`);
			let e = this.session.document, t = canonicalStringify(e), n = this.#o;
			if (n?.snapshotFingerprint === t) return n.promise;
			if (!this.session.dirty) return Promise.resolve({
				revision: this.#s,
				value: null
			});
			let r = this.session.stateVersion, i = this.#c.then(() => this.#p(e, r));
			this.#c = i.then(() => void 0, () => void 0), this.#o = {
				promise: i,
				snapshotFingerprint: t
			};
			let a = () => {
				this.#o?.promise === i && (this.#o = void 0);
			};
			return i.then(a, a), i;
		} catch (e) {
			return Promise.reject(e instanceof Error ? e : Error(`The Studio host session failed with a non-Error rejection.`));
		}
	}
	async #l() {
		this.#g();
		let e = this.#e.recovery;
		if (e === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated recovery adapter is unavailable.`);
		let t = mutationFingerprint(null, this.#t), n = this.#y(C$6, t), r = createContext(this.#t, this.#n.requestId(C$6), {
			idempotencyKey: n,
			operationId: C$6
		}), i = await this.#v(() => e.discard(r));
		return this.#_(C$6, t), i;
	}
	async #u() {
		this.#g();
		let e = this.#e.recovery;
		if (e === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated recovery adapter is unavailable.`);
		let t = createContext(this.#t, this.#n.requestId(S$6), { operationId: S$6 }), n = await this.#v(() => e.load(t));
		return {
			...n.revision === void 0 ? {} : { revision: n.revision },
			value: n.value === null ? null : cloneContractValue(n.value)
		};
	}
	async #d(e) {
		if (this.#g(), !Y$2(e)) throw new StudioHostSessionError(`invalid-model-reference`, `A model read requires a canonical artifact identifier and semantic version.`);
		let t = this.#e.model;
		if (t === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated model adapter is unavailable.`);
		let n = cloneContractValue(e), r = createContext(this.#t, this.#n.requestId(y$6), { operationId: y$6 }), i = await this.#v(() => t.get(n, r));
		if (!I$2(i, n)) throw adapterContractFailure(`studio.host/unexpected-model-result`, `The model port returned a document outside the requested model coordinate.`);
		return {
			...i.revision === void 0 ? {} : { revision: i.revision },
			value: cloneContractValue(i.value)
		};
	}
	async #f() {
		this.#g();
		let e = this.#e.model;
		if (e === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated model adapter is unavailable.`);
		let t = createContext(this.#t, this.#n.requestId(b$6), { operationId: b$6 }), n = await this.#v(() => e.list(t));
		if (!L$1(n)) throw adapterContractFailure(`studio.host/unexpected-model-result`, `The model port returned a malformed or duplicate model collection.`);
		return {
			...n.revision === void 0 ? {} : { revision: n.revision },
			value: cloneContractValue(n.value).sort(X$2)
		};
	}
	async #p(e, t) {
		this.#g();
		let n = this.#s, r = {
			...e,
			revision: n
		}, i = mutationFingerprint(r, this.#t, n), a = this.#y(v$6, i), o = createContext(this.#t, this.#n.requestId(v$6), {
			expectedRevision: n,
			idempotencyKey: a,
			operationId: v$6
		}), s = await this.#v(() => this.#e.artifact.save(r, o));
		if (s.value !== null || !$$2(s.revision)) throw adapterContractFailure(`studio.host/missing-accepted-revision`, `The artifact save did not return its accepted revision.`);
		return this.#s = s.revision, this.session.markSaved(s.revision, t), this.#_(v$6, i), {
			revision: s.revision,
			value: null
		};
	}
	async #m(e) {
		if (this.#g(), !R$2(e)) throw new StudioHostSessionError(`invalid-resource-query`, `A resource search requires a canonical resource type, bounded limit, cursor, and search text.`);
		let t = this.#e.resource;
		if (t === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated resource adapter is unavailable.`);
		let n = cloneContractValue(e), r = createContext(this.#t, this.#n.requestId(w$6), { operationId: w$6 }), i = await this.#v(() => t.search(n, r));
		if (!z$2(i, n)) throw adapterContractFailure(`studio.host/unexpected-resource-result`, `The resource port returned a malformed, mismatched, duplicate, or oversized search page.`);
		return {
			...i.revision === void 0 ? {} : { revision: i.revision },
			value: cloneContractValue(i.value)
		};
	}
	async #h(e) {
		this.#g();
		let t = this.#e.recovery;
		if (t === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated recovery adapter is unavailable.`);
		let n = cloneContractValue(e), r = mutationFingerprint(n, this.#t), i = this.#y(x$6, r), a = createContext(this.#t, this.#n.requestId(x$6), {
			idempotencyKey: i,
			operationId: x$6
		}), o = await this.#v(() => t.store(n, a));
		return this.#_(x$6, r), o;
	}
	#g() {
		if (this.#a !== void 0) throw this.#a;
		if (this.#i) throw new StudioHostSessionError(`disposed`, `The Studio host session is disposed.`);
	}
	#_(e, t) {
		this.#r.get(e)?.fingerprint === t && this.#r.delete(e);
	}
	async #v(e) {
		this.#g();
		try {
			return await e();
		} catch (e) {
			let t = normalizeHostRejection(e);
			throw isStaleGenerationFailure(t) && (this.#a = t), t;
		}
	}
	#y(e, t) {
		let n = this.#r.get(e);
		if (n?.fingerprint === t) return n.idempotencyKey;
		let r = this.#n.idempotencyKey(e, t);
		return this.#r.set(e, {
			fingerprint: t,
			idempotencyKey: r
		}), r;
	}
};
var SessionIdentifierAllocator = class {
	#e;
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Set();
	constructor(e) {
		this.#e = e;
	}
	dispose() {
		this.#t.clear(), this.#n.clear();
	}
	idempotencyKey(e, t) {
		let n = j$3((e) => this.#e.idempotencyKey(e), e, `idempotency`), r = `${e} ${n}`, i = this.#t.get(r);
		if (i !== void 0 && i !== t) throw new StudioHostSessionError(`invalid-identifier`, `The idempotency-key factory reused a key for another mutation intent.`);
		return this.#t.set(r, t), n;
	}
	requestId(e) {
		let t = j$3((e) => this.#e.requestId(e), e, `request`);
		if (this.#n.has(t)) throw new StudioHostSessionError(`invalid-identifier`, `The request-ID factory returned an identifier already used by this session.`);
		return this.#n.add(t), t;
	}
};
function j$3(e, t, n) {
	let r;
	try {
		r = e(t);
	} catch {
		throw new StudioHostSessionError(`invalid-identifier`, `The ${n}-ID factory failed to allocate an identifier.`);
	}
	if (!Q$2(r)) throw new StudioHostSessionError(`invalid-identifier`, `The ${n}-ID factory returned a non-canonical stable identifier.`);
	return r;
}
function ee(e, t, n) {
	let r = t.hostCapabilities.ports.find((e) => e.id === p$5);
	if (r !== void 0) {
		let e = [_$6];
		t.sessionState === `editable` && e.push(v$6);
		for (let t of e) r.operations.includes(t) || n.diagnostics.push(createDiagnostic(`studio.host/missing-required-operation`, `The host does not advertise the required ${t} operation.`, `blocking`, { operationId: t }));
	}
	if (!t.features.offlineRecovery) return !1;
	let i = t.hostCapabilities.ports.find((e) => e.id === h$4);
	if (i === void 0) return !1;
	let a = !0;
	for (let e of [
		x$6,
		S$6,
		C$6
	]) i.operations.includes(e) || (a = !1, n.diagnostics.push(createDiagnostic(`studio.host/missing-optional-operation`, `The optional recovery port omits ${e}; recovery is disabled.`, `information`, { operationId: e })));
	return e.recovery === void 0 && (a = !1, n.diagnostics.push(createDiagnostic(`studio.host/adapter-port-unavailable`, `The capability document advertises recovery but the adapter does not implement it.`, `information`, { port: h$4 }))), a;
}
function te(e, t, n) {
	let r = t.hostCapabilities.ports.find((e) => e.id === m$4);
	if (r === void 0) return !1;
	let i = !0;
	for (let e of [b$6, y$6]) r.operations.includes(e) || (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/missing-optional-operation`, `The model port omits ${e}; model binding is disabled.`, `information`, { operationId: e })));
	return e.model === void 0 && (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/adapter-port-unavailable`, `The capability document advertises model reads but the adapter does not implement them.`, `information`, { port: m$4 }))), i;
}
function ne(e, t, n) {
	let r = t.hostCapabilities.ports.find((e) => e.id === g$4);
	if (r === void 0) return !1;
	let i = !0;
	return r.operations.includes(w$6) || (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/missing-optional-operation`, `The resource port omits ${w$6}; resource discovery is disabled.`, `information`, { operationId: w$6 }))), e.resource === void 0 && (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/adapter-port-unavailable`, `The capability document advertises resource discovery but the adapter does not implement it.`, `information`, { port: g$4 }))), i;
}
function M$2(e, t) {
	e.artifacts.blueprint === void 0 && t.diagnostics.push(createDiagnostic(`studio.host/missing-blueprint-artifact`, `A Blueprint session requires a locked Blueprint artifact reference.`, `blocking`)), (e.mode !== `blueprint` || e.composite !== `single`) && t.diagnostics.push(createDiagnostic(`studio.host/unsupported-session-profile`, `This host-session profile opens only single Blueprint configurations.`, `blocking`, {
		composite: e.composite,
		mode: e.mode
	}));
}
function N$2(e, t) {
	let n = new Set(t ?? []);
	return n.delete(p$5), e.features.offlineRecovery && n.add(h$4), e.hostCapabilities.ports.some((e) => e.id === m$4) && n.add(m$4), e.hostCapabilities.ports.some((e) => e.id === g$4) && n.add(g$4), [...n];
}
function createContext(e, t, n) {
	return {
		...n.expectedRevision === void 0 ? {} : { expectedRevision: n.expectedRevision },
		...n.idempotencyKey === void 0 ? {} : { idempotencyKey: n.idempotencyKey },
		locale: e.locale.resolved,
		operationId: n.operationId,
		protocolVersion: e.protocolVersion,
		requestId: t,
		resourceContextKey: e.resourceContext.key,
		sessionGeneration: e.sessionGeneration
	};
}
function createDiagnostic(e, t, n, r) {
	return {
		code: e,
		message: {
			defaultMessage: t,
			key: e
		},
		...r === void 0 ? {} : { parameters: r },
		severity: n
	};
}
function P$2(e, t) {
	let n = t ?? e.revision;
	if (!$$2(n)) throw new StudioHostSessionError(`unexpected-artifact`, `The loaded Blueprint does not carry a valid accepted revision.`, [createDiagnostic(`studio.host/missing-accepted-revision`, `The loaded Blueprint does not carry a valid accepted revision.`, `blocking`)]);
	return cloneContractValue({
		...e,
		revision: n
	});
}
function F$2(e, t) {
	if (typeof e != `object` || !e || Array.isArray(e) || !(`value` in e)) return !1;
	let n = e.value;
	return typeof n == `object` && !!n && !Array.isArray(n) && `kind` in n && n.kind === `blueprint` && `id` in n && n.id === t;
}
function I$2(e, t) {
	if (!q$2(e) || !J$2(e.value)) return !1;
	let n = function(e) {
		let t = e;
		return $$2(t.revision) ? t.revision : void 0;
	}(t);
	return e.value.id === t.id && e.value.version === t.version && (n === void 0 || e.value.revision === n) && (e.revision === void 0 || e.revision === e.value.revision);
}
function L$1(e) {
	if (!q$2(e) || !Array.isArray(e.value)) return !1;
	let t = /* @__PURE__ */ new Set();
	for (let n of e.value) {
		if (!J$2(n)) return !1;
		let e = `${n.id} ${n.version} ${n.revision}`;
		if (t.has(e)) return !1;
		t.add(e);
	}
	return !0;
}
function R$2(e) {
	return !G$2(e) || !K$2(e, [`limit`, `resourceType`], [`cursor`, `search`]) ? !1 : typeof e.limit == `number` && Number.isSafeInteger(e.limit) && e.limit >= STUDIO_RESOURCE_SEARCH_LIMITS.minimumLimit && e.limit <= STUDIO_RESOURCE_SEARCH_LIMITS.maximumLimit && U$1(e.resourceType) && W$2(e.cursor, STUDIO_RESOURCE_SEARCH_LIMITS.maximumCursorLength, !1) && W$2(e.search, STUDIO_RESOURCE_SEARCH_LIMITS.maximumSearchLength, !0);
}
function z$2(e, t) {
	return !(!q$2(e) || !B$2(e.value, t));
}
function B$2(e, t) {
	if (!G$2(e) || !K$2(e, [`items`], [`nextCursor`]) || !Array.isArray(e.items) || e.items.length > t.limit || !W$2(e.nextCursor, STUDIO_RESOURCE_SEARCH_LIMITS.maximumCursorLength, !1)) return !1;
	let n = /* @__PURE__ */ new Set();
	for (let r of e.items) {
		if (!V$2(r, t.resourceType) || n.has(r.id)) return !1;
		n.add(r.id);
	}
	return !0;
}
function V$2(e, t) {
	return G$2(e) && K$2(e, [
		`id`,
		`label`,
		`resourceType`
	]) && Q$2(e.id) && e.resourceType === t && H$2(e.label);
}
function H$2(e) {
	return G$2(e) && K$2(e, [`key`], [`defaultMessage`]) && U$1(e.key) && (e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length >= 1 && e.defaultMessage.length <= 500);
}
function U$1(e) {
	return typeof e == `string` && e.length <= 160 && E$4.test(e);
}
function W$2(e, t, n) {
	return e === void 0 || typeof e == `string` && e.length <= t && (n || e.length >= 1);
}
function G$2(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function K$2(e, t, n = []) {
	let r = /* @__PURE__ */ new Set([...t, ...n]);
	return t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => r.has(e));
}
function q$2(e) {
	return typeof e != `object` || !e || Array.isArray(e) || !(`value` in e) ? !1 : !(`revision` in e) || $$2(e.revision);
}
function J$2(e) {
	return O$3.validate(e);
}
function Y$2(e) {
	return k$3.validate(e);
}
function X$2(e, t) {
	return Z$2(e.id, t.id) || Z$2(e.version, t.version) || Z$2(e.revision, t.revision);
}
function Z$2(e, t) {
	return e < t ? -1 : +(e > t);
}
function mutationFingerprint(e, t, n) {
	return canonicalStringify({
		argument: e,
		context: {
			...n === void 0 ? {} : { expectedRevision: n },
			locale: t.locale.resolved,
			protocolVersion: t.protocolVersion
		}
	});
}
async function re(e) {
	try {
		return await e();
	} catch (e) {
		throw normalizeHostRejection(e);
	}
}
function normalizeHostRejection(e) {
	return isHostPortFailure(e) ? e : adapterContractFailure(`studio.host/invalid-failure-wrapper`, `The host adapter rejected without a canonical HostPortFailure.`);
}
function adapterContractFailure(n, r) {
	return new HostPortFailure({
		category: `internal`,
		contractVersion: STUDIO_CONTRACT_VERSION,
		diagnostics: [createDiagnostic(n, r, `error`)],
		kind: `host-error`,
		message: {
			defaultMessage: r,
			key: n
		},
		retryable: !1
	});
}
function isStaleGenerationFailure(e) {
	return e.error.category === `invalid-request` && (e.error.diagnostics?.some((e) => e.code === "studio.host/stale-session-generation") ?? !1);
}
function ie(e) {
	return {
		availablePorts: [...e.availablePorts],
		diagnostics: cloneContractValue(e.diagnostics),
		missingOptionalPorts: [...e.missingOptionalPorts],
		missingRequiredPorts: [...e.missingRequiredPorts],
		...e.protocolVersion === void 0 ? {} : { protocolVersion: e.protocolVersion },
		sessionState: e.sessionState
	};
}
function Q$2(e) {
	return typeof e == `string` && e.length >= 1 && e.length <= 240 && !D$3.has(e) && T$6.test(e);
}
function $$2(e) {
	return typeof e == `string` && e.length >= 1 && e.length <= 200;
}
// node_modules/@kumwe/studio-core/dist/semver.js
var e$10 = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(?:-((?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/u;
function parseSemanticVersion(t) {
	let n = t.length <= 100 ? e$10.exec(t) : null;
	if (n === null) throw TypeError(`${t} is not a canonical semantic version.`);
	return {
		major: Number(n[1]),
		minor: Number(n[2]),
		patch: Number(n[3]),
		prerelease: n[4] === void 0 ? [] : n[4].split(`.`).map((e) => /^(0|[1-9][0-9]*)$/u.test(e) ? Number(e) : e)
	};
}
function compareSemanticVersions(e, t) {
	let n = parseSemanticVersion(e), r = parseSemanticVersion(t);
	for (let e of [
		`major`,
		`minor`,
		`patch`
	]) if (n[e] !== r[e]) return n[e] < r[e] ? -1 : 1;
	if (n.prerelease.length === 0 && r.prerelease.length === 0) return 0;
	if (n.prerelease.length === 0) return 1;
	if (r.prerelease.length === 0) return -1;
	let i = Math.max(n.prerelease.length, r.prerelease.length);
	for (let e = 0; e < i; e += 1) {
		let t = n.prerelease[e], i = r.prerelease[e];
		if (t === void 0) return -1;
		if (i === void 0) return 1;
		if (t !== i) return typeof t == `number` && typeof i == `number` ? t < i ? -1 : 1 : typeof t == `number` ? -1 : typeof i == `number` ? 1 : t < i ? -1 : 1;
	}
	return 0;
}
function normalizeVersionRange(e) {
	let n = e.trim();
	if (n.length === 0 || n.length > 120 || n.includes(`||`)) throw TypeError(`${e} is not a supported version range.`);
	return n.split(/\s+/u).map((e) => {
		if (e.startsWith(`^`)) {
			let t = e.slice(1), n = parseSemanticVersion(t);
			return `>=${t} <${n.major > 0 ? `${n.major + 1}.0.0-0` : n.minor > 0 ? `0.${n.minor + 1}.0-0` : `0.0.${n.patch + 1}-0`}`;
		}
		if (e.startsWith(`~`)) {
			let t = e.slice(1), n = parseSemanticVersion(t);
			return `>=${t} <${n.major}.${n.minor + 1}.0-0`;
		}
		return t$9(e), e;
	}).join(` `);
}
function satisfiesVersionRange(e, n) {
	return parseSemanticVersion(e), normalizeVersionRange(n).split(/\s+/u).map(t$9).every((t) => {
		let n = compareSemanticVersions(e, t.version);
		switch (t.operator) {
			case `<`: return n < 0;
			case `<=`: return n <= 0;
			case `=`: return n === 0;
			case `>`: return n > 0;
			default: return n >= 0;
		}
	});
}
function t$9(e) {
	let t = /^(>=|<=|>|<|=)?([^<>=].*)$/u.exec(e);
	if (t?.[2] === void 0) throw TypeError(`${e} is not a supported version comparator.`);
	return parseSemanticVersion(t[2]), {
		operator: t[1] ?? `=`,
		version: t[2]
	};
}
// node_modules/@kumwe/studio-core/dist/contributions.js
var StudioContributionError = class extends Error {
	diagnostics;
	constructor(e, t) {
		super(e), this.name = `StudioContributionError`, this.diagnostics = t;
	}
};
var _$5 = {
	"authoring-target": compileProfileSchema(authoringTargetSchema, { schemas: [commonSchema] }),
	block: compileProfileSchema(blockDefinitionSchema, { schemas: [commonSchema] }),
	"design-vocabulary": compileProfileSchema(designVocabularySchema, { schemas: [commonSchema] }),
	"field-adapter": compileProfileSchema(fieldAdapterSchema, { schemas: [commonSchema] }),
	inspector: compileProfileSchema(inspectorSchema, { schemas: [commonSchema] }),
	migration: compileProfileSchema(migrationSchema, { schemas: [commonSchema] }),
	pattern: compileProfileSchema(patternSchema, { schemas: [commonSchema, blueprintSchema] })
};
var RegistryGeneration = class {
	#e;
	#t;
	#n;
	#r;
	constructor(e, t, n, r = []) {
		this.#e = new Map(r.map((e) => [x$5(e.kind, e.id, e.version), cloneContractValue(e.payload)])), this.#t = e, this.#n = t, this.#r = n;
	}
	get generation() {
		return this.#t;
	}
	get registry() {
		return this.#r;
	}
	blocks() {
		return this.#r.definitions();
	}
	owners() {
		return this.#n.map((e) => cloneContractValue(e));
	}
	resolveBlock(e, t) {
		return this.#r.resolve(e, t);
	}
	resolveContribution(e, t, n) {
		if (e === `block`) return this.resolveBlock(t, n);
		let r = this.#e.get(x$5(e, t, n));
		return r === void 0 ? void 0 : cloneContractValue(r);
	}
	contributions(e) {
		if (e === `block`) return this.blocks();
		let t = `${e} `;
		return [...this.#e.entries()].filter(([e]) => e.startsWith(t)).sort(([e], [t]) => e.localeCompare(t)).map(([, e]) => cloneContractValue(e));
	}
	authoringTargets() {
		return [...this.#e.entries()].filter(([e]) => e.startsWith(`authoring-target\0`)).sort(([e], [t]) => e.localeCompare(t)).map(([, e]) => cloneContractValue(e));
	}
	resolveAuthoringTarget(e, t) {
		let n = this.authoringTargets().find((t) => t.id === e.targetId);
		if (n === void 0 || !T$5(n, e, t)) return;
		let r = [];
		for (let e of n.contributionDependencies) {
			let t = this.#i(e);
			if (t === void 0) {
				if (e.required) return;
			} else r.push(t);
		}
		return {
			contributions: cloneContractValue(r),
			target: cloneContractValue(n)
		};
	}
	#i(e) {
		let t = C$5(e.kind);
		return w$5(this.#e, t, e.id).filter((t) => satisfiesVersionRange(t.version, e.versions)).sort((e, t) => compareSemanticVersions(t.version, e.version))[0]?.payload;
	}
};
var v$5 = class extends BlockRegistry {
	#e = !1;
	seal() {
		this.#e = !0;
	}
	register(...e) {
		if (this.#e) throw Error(`A published registry generation is immutable.`);
		super.register(...e);
	}
};
var ContributionRuntime = class {
	#e = /* @__PURE__ */ new Map();
	#t;
	constructor(e) {
		this.#t = this.#o(e.generation);
	}
	get current() {
		return this.#t;
	}
	activate(e, t, n) {
		let r = y$5(t), i = this.#i(e, r);
		if (i.length > 0) throw this.#e.has(e.id) || this.#e.set(e.id, {
			contributions: y$5({ blocks: [] }),
			diagnostics: i,
			owner: cloneContractValue(e),
			state: `rejected`
		}), new StudioContributionError(`Activation of ${e.id} was rejected: ${i.map((e) => e.code).join(`, `)}.`, i);
		return this.#e.set(e.id, {
			contributions: r,
			diagnostics: [],
			owner: cloneContractValue(e),
			state: `active`
		}), this.#t = this.#o(n.generation), this.#t;
	}
	disable(e, t) {
		let n = this.#s(e);
		if (n.state !== `active` && n.state !== `disabled`) throw new StudioContributionError(`Extension ${e} cannot be disabled from lifecycle state ${n.state}.`, n.diagnostics);
		return n.state = `disabled`, this.#t = this.#o(t.generation), this.#t;
	}
	reactivate(e, t) {
		let n = this.#s(e);
		if (n.state !== `disabled`) throw new StudioContributionError(`Extension ${e} cannot be reactivated from lifecycle state ${n.state}; a fresh verified activation is required.`, n.diagnostics);
		return n.state = `active`, this.#t = this.#o(t.generation), this.#t;
	}
	revokeTrust(e, t) {
		let n = this.#s(e);
		return n.state = `trust-revoked`, this.#t = this.#o(t.generation), this.#t;
	}
	uninstall(e, t) {
		let n = this.#s(e);
		return n.state = `uninstalled-data-preserved`, this.#t = this.#o(t.generation), this.#t;
	}
	assertCurrent(e) {
		if (this.#t.generation !== e) throw new StudioCommandError(`stale-generation`, `Registry generation ${e} is stale; the active generation is ${this.#t.generation}.`);
		return this.#t;
	}
	inventory() {
		return [...this.#e.values()].map((e) => ({
			diagnostics: cloneContractValue(e.diagnostics),
			owner: cloneContractValue(e.owner),
			state: e.state
		})).sort((e, t) => e.owner.id < t.owner.id ? -1 : 1);
	}
	unresolvedNodes(e) {
		let t = [], n = [...e.roots].reverse();
		for (; n.length > 0;) {
			let e = n.pop();
			if (e === void 0) break;
			if (this.#t.resolveBlock(e.type, e.version) === void 0) {
				let { owner: n, reason: r } = this.#n(e.type, e.version), i = {
					nodeId: e.id,
					reason: r,
					type: e.type,
					version: e.version
				};
				n !== void 0 && (i.owner = cloneContractValue(n)), t.push(i);
			}
			for (let t of Object.values(e.slots)) n.push(...[...t].reverse());
		}
		return t;
	}
	unresolvedContributions(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of this.unresolvedNodes(e)) {
			let e = `${n.type}@${n.version}`, r = t.get(e);
			r === void 0 && (r = {
				affectedNodes: [],
				contractVersion: "0.1-draft",
				diagnostics: [{
					code: `studio.validation/block-unavailable`,
					message: {
						defaultMessage: `The ${n.type} block is currently unavailable; its content is preserved.`,
						key: `studio.validation/block-unavailable`
					},
					severity: `warning`
				}],
				kind: `unresolved-contribution`,
				reason: n.reason,
				reference: {
					contribution: `block`,
					id: n.type,
					version: n.version
				}
			}, n.owner !== void 0 && (r.owner = n.owner), t.set(e, r)), r.affectedNodes?.push(n.nodeId);
		}
		return [...t.values()];
	}
	unresolvedReference(e) {
		if (!S$5(e.contribution)) return { reason: `not-installed` };
		if (this.#t.resolveContribution(e.contribution, e.id, e.version) === void 0) return this.#r(e.contribution, e.id, e.version);
	}
	#n(e, t) {
		return this.#r(`block`, e, t);
	}
	#r(e, t, n) {
		for (let r of this.#e.values()) {
			let i = b$5(r.contributions).filter((n) => n.kind === e && n.id === t).map((e) => e.version);
			if (i.length !== 0) return i.includes(n) ? r.state === `trust-revoked` ? {
				owner: r.owner,
				reason: `owner-revoked`
			} : {
				owner: r.owner,
				reason: `owner-disabled`
			} : {
				owner: r.owner,
				reason: `incompatible`
			};
		}
		return { reason: `not-installed` };
	}
	#i(e, t) {
		let n = [], r = /* @__PURE__ */ new Set();
		for (let i of b$5(t)) {
			if (i.owner.id !== e.id || i.owner.version !== e.version) {
				n.push(E$3(`studio.contribution/owner-mismatch`, `${i.kind} ${i.id} declares owner ${i.owner.id}@${i.owner.version}.`));
				continue;
			}
			let t = x$5(i.kind, i.id, i.version);
			if (r.has(t)) {
				n.push(E$3(`studio.contribution/duplicate-contribution`, `${i.kind} ${i.id}@${i.version} is contributed twice by ${e.id}.`));
				continue;
			}
			r.add(t);
			let a = this.#a(i.kind, i.id, e.id);
			a !== void 0 && n.push(E$3(`studio.contribution/cross-owner-collision`, `${i.kind} ${i.id} is owned by ${a}.`));
			let o = _$5[i.kind];
			if (!o.validate(i.payload)) {
				let e = o.errors?.[0];
				n.push(E$3(`studio.contribution/invalid-definition`, `${i.kind} ${i.id}@${i.version} ${e?.instancePath ?? `document`} ${e?.message ?? `violates its canonical schema`}.`));
			}
		}
		if (n.length === 0) try {
			let n = new v$5();
			for (let t of this.#e.values()) if (t.state === `active` && t.owner.id !== e.id) for (let e of t.contributions.blocks) n.register(cloneContractValue(e));
			for (let e of t.blocks) n.register(cloneContractValue(e));
			for (let e of t.fieldAdapters) e.optionSchema !== void 0 && assertStudioPropertySchema(e.optionSchema);
		} catch (e) {
			n.push(E$3(`studio.contribution/invalid-definition`, e instanceof Error ? e.message : `A contributed definition is invalid.`));
		}
		return n;
	}
	#a(e, t, n) {
		for (let r of this.#e.values()) if (r.owner.id !== n && r.state !== `purged` && b$5(r.contributions).some((n) => n.kind === e && n.id === t)) return r.owner.id;
	}
	#o(e) {
		let t = new v$5(), n = [], r = [];
		for (let e of this.#e.values()) if (e.state === `active`) {
			n.push(cloneContractValue(e.owner));
			for (let n of e.contributions.blocks) t.register(cloneContractValue(n));
			r.push(...b$5(e.contributions));
		}
		return t.seal(), new RegistryGeneration(e, n, t, r);
	}
	#s(e) {
		let t = this.#e.get(e);
		if (t === void 0) throw new StudioContributionError(`Extension ${e} is not known to the contribution runtime.`, []);
		return t;
	}
};
function y$5(e) {
	return {
		authoringTargets: cloneContractValue(e.authoringTargets ?? []),
		blocks: cloneContractValue(e.blocks),
		designVocabularies: cloneContractValue(e.designVocabularies ?? []),
		fieldAdapters: cloneContractValue(e.fieldAdapters ?? []),
		inspectors: cloneContractValue(e.inspectors ?? []),
		migrations: cloneContractValue(e.migrations ?? []),
		patterns: cloneContractValue(e.patterns ?? [])
	};
}
function b$5(e) {
	return [
		...e.authoringTargets.map((e) => ({
			id: e.id,
			kind: `authoring-target`,
			owner: e.owner,
			payload: e,
			version: e.owner.version
		})),
		...e.blocks.map((e) => ({
			id: e.type,
			kind: `block`,
			owner: e.owner,
			payload: e,
			version: e.version
		})),
		...e.designVocabularies.map((e) => ({
			id: e.id,
			kind: `design-vocabulary`,
			owner: e.owner,
			payload: e,
			version: e.version
		})),
		...e.fieldAdapters.map((e) => ({
			id: e.id,
			kind: `field-adapter`,
			owner: e.owner,
			payload: e,
			version: e.version
		})),
		...e.inspectors.map((e) => ({
			id: e.id,
			kind: `inspector`,
			owner: e.owner,
			payload: e,
			version: e.version
		})),
		...e.migrations.map((e) => ({
			id: e.id,
			kind: `migration`,
			owner: e.owner,
			payload: e,
			version: e.version
		})),
		...e.patterns.map((e) => ({
			id: e.id,
			kind: `pattern`,
			owner: e.owner,
			payload: e,
			version: e.version
		}))
	];
}
function x$5(e, t, n) {
	return `${e} ${t} ${n}`;
}
function S$5(e) {
	return e === `authoring-target` || e === `block` || e === `design-vocabulary` || e === `field-adapter` || e === `inspector` || e === `migration` || e === `pattern`;
}
function C$5(e) {
	return e === `block-definition` ? `block` : e;
}
function w$5(e, t, n) {
	let r = `${t} ${n} `;
	return [...e.entries()].filter(([e]) => e.startsWith(r)).map(([e, t]) => ({
		payload: cloneContractValue(t),
		version: e.slice(r.length)
	}));
}
function T$5(e, t, n) {
	return e.surface !== t.resourceContext.surface || t.resourceContext.resource === void 0 || !e.resourceTypes.includes(t.resourceContext.resource.type) || !e.eligibility.includes(t.intent) || t.requestedPresentation !== void 0 && !e.presentationStates.includes(t.requestedPresentation) || n.mode !== void 0 && !e.modes.includes(n.mode) ? !1 : e.requiredCapabilities.every((e) => n.capabilities.some((t) => t.id === e.id && satisfiesVersionRange(t.version, e.versions)));
}
function E$3(e, t) {
	return {
		code: e,
		message: {
			defaultMessage: t,
			key: `studio.contribution/activation`
		},
		severity: `blocking`
	};
}
// node_modules/@kumwe/studio-core/dist/layout-operations.js
function planColumnsInsertion(n) {
	let { count: r, destination: i } = n;
	if (!Number.isInteger(r) || r < 1 || r > 12) throw RangeError(`Columns count must be an integer 1..12, not ${r}.`);
	if (!Number.isInteger(i.position) || i.position < 0) throw RangeError(`Columns position must be a non-negative integer, not ${i.position}.`);
	let a = n.version ?? `1.0.0`, o = /* @__PURE__ */ new Set(), s = [], c = (r, i, a, c = coreLayoutInitialProperties(r)) => {
		let l = n.allocateId(r === CORE_LAYOUT_BLOCK_TYPES.columns ? `columns` : `stack`);
		if (o.has(l)) throw RangeError(`Columns id ${l} was allocated twice.`);
		return o.add(l), s.push({
			payload: {
				destination: { ...i },
				node: {
					authoring: { mode: `structural` },
					bindings: {},
					id: l,
					properties: c,
					slots: { items: [] },
					type: r,
					version: a
				}
			},
			type: `studio.command/insert-node`
		}), l;
	}, l = c(CORE_LAYOUT_BLOCK_TYPES.columns, i, a, {
		...coreLayoutInitialProperties(CORE_LAYOUT_BLOCK_TYPES.columns),
		columns: r
	}), u = [];
	for (let t = 0; t < r; t += 1) u.push(c(CORE_LAYOUT_BLOCK_TYPES.stack, {
		parentNodeId: l,
		position: t,
		slot: `items`
	}, n.stackVersion ?? a));
	return {
		columnsNodeId: l,
		command: {
			payload: { operations: s },
			type: `studio.command/batch`
		},
		stackNodeIds: u
	};
}
// node_modules/@kumwe/studio-core/dist/recipes.js
var RECIPE_MARKER_PROPERTY = `studio.recipe`;
function recipeSelectionOperations(t, n, r) {
	let i = n.recipes.find((e) => e.id === r);
	if (i === void 0) throw Error(`Theme ${n.id} does not declare a recipe ${r}.`);
	if (i.blockType !== t.type) throw Error(`Recipe ${r} targets ${i.blockType} blocks, not ${t.type} node ${t.id}.`);
	let a = Object.entries(i.designValues).sort(([e], [t]) => e < t ? -1 : 1).map(([n, r]) => ({
		payload: {
			nodeId: t.id,
			property: n,
			value: cloneContractValue(r)
		},
		type: `studio.command/set-property`
	}));
	return a.push({
		payload: {
			nodeId: t.id,
			property: `studio.recipe`,
			value: r
		},
		type: `studio.command/set-property`
	}), a;
}
// node_modules/lit-html/directives/unsafe-html.js
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/ var e$9 = class extends i$17 {
	constructor(i) {
		if (super(i), this.it = A$5, i.type !== t$11.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(r) {
		if (r === A$5 || null == r) return this._t = void 0, this.it = r;
		if (r === E$6) return r;
		if ("string" != typeof r) throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (r === this.it) return this._t;
		this.it = r;
		const s = [r];
		return s.raw = s, this._t = {
			_$litType$: this.constructor.resultType,
			strings: s,
			values: []
		};
	}
};
e$9.directiveName = "unsafeHTML", e$9.resultType = 1;
var o$10 = e$12(e$9);
// node_modules/@kumwe/studio-preview/dist/preview-client.js
var PreviewChannelError = class extends Error {
	code;
	retryable;
	constructor(e, t, n = !1) {
		super(t), this.name = `PreviewChannelError`, this.code = e, this.retryable = n;
	}
};
function r$15(e) {
	try {
		return structuredClone(e);
	} catch {
		throw new PreviewChannelError(`studio.preview/invalid-outbound-message`, `Refused an invalid outbound preview message.`);
	}
}
var PreviewClient = class {
	#e = /* @__PURE__ */ new Set();
	#t;
	#n;
	#r = /* @__PURE__ */ new Set();
	#i = /* @__PURE__ */ new Set();
	#a = /* @__PURE__ */ new Map();
	#o = /* @__PURE__ */ new Map();
	#s = /* @__PURE__ */ new Set();
	#c;
	#l;
	#u;
	#d;
	#f;
	#p = /* @__PURE__ */ new Set();
	#m = !1;
	#h = -1;
	#g;
	#_;
	#v;
	#y = 0;
	constructor(e) {
		this.#d = normalizeOrigin(e.targetOrigin), this.#t = e.channelId, this.#c = e.sessionGeneration, this.#l = e.source, this.#u = e.target, this.#f = e.timeoutMilliseconds ?? 1e4, this.#n = (e) => {
			this.#T(e);
		}, this.#l.addEventListener(`message`, this.#n);
	}
	dispose() {
		if (!this.#m) {
			this.#m = !0, this.#l.removeEventListener(`message`, this.#n);
			for (let e of this.#a.values()) clearTimeout(e.timeout), e.cleanup(), e.reject(Error(`Preview client was disposed.`));
			this.#a.clear();
			for (let e of this.#o.values()) clearTimeout(e.timeout), e.cleanup(), e.reject(Error(`Preview client was disposed.`));
			this.#o.clear();
			for (let e of this.#s) clearTimeout(e.timeout), e.cleanup(), e.reject(Error(`Preview client was disposed.`));
			this.#s.clear(), this.#e.clear(), this.#r.clear(), this.#g = void 0, this.#_ = void 0, this.#i.clear();
		}
	}
	onMessage(e) {
		return this.#r.add(e), () => {
			this.#r.delete(e);
		};
	}
	ready(e = {}) {
		return this.#m ? Promise.reject(Error(`Preview client was disposed.`)) : e.signal?.aborted === !0 ? Promise.reject(Error(`Preview ready wait was aborted.`, { cause: e.signal.reason })) : this.#v === void 0 ? new Promise((t, n) => {
			let r = () => {
				this.#s.delete(i) && (clearTimeout(i.timeout), i.cleanup(), i.reject(Error(`Preview ready wait was aborted.`)));
			}, i = {
				cleanup: () => {
					e.signal?.removeEventListener(`abort`, r);
				},
				reject: n,
				resolve: t,
				timeout: setTimeout(() => {
					this.#s.delete(i) && (i.cleanup(), i.reject(Error(`Preview ready wait timed out.`)));
				}, this.#f)
			};
			this.#s.add(i), e.signal?.addEventListener(`abort`, r, { once: !0 });
		}) : Promise.resolve(this.#v);
	}
	render(e, t = {}) {
		if (this.#m) return Promise.reject(Error(`Preview client was disposed.`));
		if (t.signal?.aborted === !0) return Promise.reject(Error(`Preview render was aborted.`, { cause: t.signal.reason }));
		let i;
		try {
			i = r$15(e);
		} catch (e) {
			return Promise.reject(e instanceof Error ? e : new PreviewChannelError(`studio.preview/invalid-outbound-message`, `Refused an invalid outbound preview message.`));
		}
		let a = {
			channelId: this.#t,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: i,
			sequence: this.#y,
			sessionGeneration: this.#c,
			type: `studio.preview/render`
		};
		try {
			this.#x(a);
		} catch (e) {
			return Promise.reject(e instanceof Error ? e : new PreviewChannelError(`studio.preview/invalid-outbound-message`, `Refused an invalid outbound preview message.`));
		}
		if (this.#p.has(i.requestId)) return Promise.reject(new PreviewChannelError(`studio.preview/request-id-reused`, `Preview request ${i.requestId} was already used in this session.`));
		for (let [e, t] of this.#a) clearTimeout(t.timeout), t.cleanup(), t.reject(Error(`Preview render ${e} was superseded by ${i.requestId}.`));
		return this.#a.clear(), this.#C(Error(`Preview measurements were superseded by render ${i.requestId}.`)), this.#p.add(i.requestId), this.#g = i.requestId, this.#_ = void 0, this.#i.clear(), new Promise((e, n) => {
			let r = () => {
				let e = this.#a.get(i.requestId);
				e !== void 0 && (clearTimeout(e.timeout), this.#a.delete(i.requestId), e.cleanup(), this.#g === i.requestId && (this.#g = void 0), e.reject(Error(`Preview render was aborted.`)), this.#w(i.draftDigest, `studio.preview/client-aborted`));
			}, o = () => {
				t.signal?.removeEventListener(`abort`, r);
			}, s = setTimeout(() => {
				let e = this.#a.get(i.requestId);
				e !== void 0 && (this.#a.delete(i.requestId), e.cleanup(), this.#g === i.requestId && (this.#g = void 0), e.reject(Error(`Preview render ${i.requestId} timed out.`)), this.#w(i.draftDigest, `studio.preview/client-timeout`));
			}, this.#f);
			this.#a.set(i.requestId, {
				cleanup: o,
				payload: i,
				reject: n,
				resolve: e,
				timeout: s
			}), t.signal?.addEventListener(`abort`, r, { once: !0 });
			try {
				this.#S(a);
			} catch (e) {
				clearTimeout(s), o(), this.#a.delete(i.requestId), this.#g === i.requestId && (this.#g = void 0), n(e instanceof Error ? e : Error(`Preview transport failed.`));
			}
		});
	}
	measure(t, i = {}) {
		if (this.#m) return Promise.reject(Error(`Preview client was disposed.`));
		if (i.signal?.aborted === !0) return Promise.reject(Error(`Preview measure was aborted.`, { cause: i.signal.reason }));
		let a;
		try {
			a = r$15(t);
		} catch (e) {
			return Promise.reject(e instanceof Error ? e : new PreviewChannelError(`studio.preview/invalid-outbound-message`, `Refused an invalid outbound preview message.`));
		}
		if (this.#_ === void 0) return Promise.reject(Error(`Preview measure requires a completed render.`));
		let o = {
			channelId: this.#t,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: a,
			sequence: this.#y,
			sessionGeneration: this.#c,
			type: `studio.preview/measure`
		};
		try {
			this.#x(o);
		} catch (e) {
			return Promise.reject(e instanceof Error ? e : new PreviewChannelError(`studio.preview/invalid-outbound-message`, `Refused an invalid outbound preview message.`));
		}
		if (this.#p.has(a.requestId)) return Promise.reject(new PreviewChannelError(`studio.preview/request-id-reused`, `Preview request ${a.requestId} was already used in this session.`));
		if (a.markers.some((t) => !this.#i.has(t) || !isPreviewMarker(t, this.#_))) return Promise.reject(new PreviewChannelError(`studio.preview/measure-stale-marker`, `Preview measurement markers must belong to the current render inventory.`, !0));
		for (let [e, t] of this.#o) clearTimeout(t.timeout), t.cleanup(), t.reject(Error(`Preview measure ${e} was superseded by ${a.requestId}.`));
		return this.#o.clear(), this.#p.add(a.requestId), new Promise((e, t) => {
			let n = () => {
				let e = this.#o.get(a.requestId);
				e !== void 0 && (clearTimeout(e.timeout), this.#o.delete(a.requestId), e.cleanup(), e.reject(Error(`Preview measure was aborted.`)));
			}, r = () => {
				i.signal?.removeEventListener(`abort`, n);
			}, s = setTimeout(() => {
				let e = this.#o.get(a.requestId);
				e !== void 0 && (this.#o.delete(a.requestId), e.cleanup(), e.reject(Error(`Preview measure ${a.requestId} timed out.`)));
			}, this.#f);
			this.#o.set(a.requestId, {
				cleanup: r,
				payload: a,
				reject: t,
				resolve: e,
				timeout: s
			}), i.signal?.addEventListener(`abort`, n, { once: !0 });
			try {
				this.#S(o);
			} catch (e) {
				clearTimeout(s), r(), this.#o.delete(a.requestId), t(e instanceof Error ? e : Error(`Preview transport failed.`));
			}
		});
	}
	setViewport(e) {
		if (this.#b(), e.viewport !== void 0 == (e.width !== void 0 || e.height !== void 0)) throw RangeError(`A viewport message carries either a semantic role or explicit dimensions, never both.`);
		let t = {
			channelId: this.#t,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: e,
			sequence: this.#y,
			sessionGeneration: this.#c,
			type: `studio.preview/viewport`
		};
		this.#x(t), this.#C(new PreviewChannelError(`studio.preview/measure-viewport-changed`, `Preview measurement was invalidated by a viewport change.`, !0)), this.#S(t);
	}
	disposeDraft(e) {
		this.#b();
		let t = {
			channelId: this.#t,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: e,
			sequence: this.#y,
			sessionGeneration: this.#c,
			type: `studio.preview/dispose`
		};
		this.#x(t);
		for (let [t, n] of this.#a) (e.draftDigest === void 0 || n.payload.draftDigest === e.draftDigest) && (clearTimeout(n.timeout), n.cleanup(), n.reject(new PreviewChannelError(`studio.preview/render-disposed`, `Preview render ${t} was disposed before completion.`)), this.#a.delete(t), this.#g === t && (this.#g = void 0));
		(e.draftDigest === void 0 || e.draftDigest === this.#_) && (this.#_ = void 0, this.#i.clear(), this.#C(new PreviewChannelError(`studio.preview/measure-disposed`, `Preview measurement was disposed with its render.`))), this.#S(t);
	}
	onActivated(e) {
		return this.#e.add(e), () => {
			this.#e.delete(e);
		};
	}
	select(e) {
		this.#b(), this.#S({
			channelId: this.#t,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: e,
			sequence: this.#y,
			sessionGeneration: this.#c,
			type: `studio.preview/select`
		});
	}
	#b() {
		if (this.#m) throw Error(`Preview client was disposed.`);
	}
	#x(e) {
		if (!isPreviewMessage(e)) throw new PreviewChannelError(`studio.preview/invalid-outbound-message`, `Refused an invalid outbound preview message.`);
	}
	#S(e) {
		this.#x(e), this.#y += 1, this.#u.postMessage(e, this.#d);
	}
	#C(e) {
		for (let t of this.#o.values()) clearTimeout(t.timeout), t.cleanup(), t.reject(e);
		this.#o.clear();
	}
	#w(e, t) {
		if (!this.#m) try {
			this.#S({
				channelId: this.#t,
				contractVersion: STUDIO_CONTRACT_VERSION,
				kind: `preview-message`,
				payload: {
					draftDigest: e,
					reason: t
				},
				sequence: this.#y,
				sessionGeneration: this.#c,
				type: `studio.preview/dispose`
			});
		} catch {}
	}
	#T(n) {
		if (n.origin !== this.#d || n.source !== this.#u || !isPreviewMessage(n.data) || n.data.channelId !== this.#t || n.data.sessionGeneration !== this.#c || n.data.sequence <= this.#h) return;
		if (this.#h = n.data.sequence, n.data.type === `studio.preview/activated`) {
			if (!this.#i.has(n.data.payload.marker) || !isPreviewMarker(n.data.payload.marker, this.#_)) return;
			for (let e of this.#e) e(n.data.payload);
			return;
		}
		if (n.data.type === `studio.preview/rendered`) {
			if (n.data.payload.requestId !== this.#g) return;
			let e = this.#a.get(n.data.payload.requestId);
			if (e !== void 0 && n.data.payload.draftDigest !== e.payload.draftDigest) {
				clearTimeout(e.timeout), e.cleanup(), this.#a.delete(n.data.payload.requestId), this.#g = void 0, e.reject(new PreviewChannelError(`studio.preview/render-correlation-mismatch`, `Preview response digest did not match its render request.`));
				return;
			}
			if (e !== void 0) {
				clearTimeout(e.timeout), e.cleanup(), this.#a.delete(n.data.payload.requestId), this.#g = void 0, this.#_ = n.data.payload.draftDigest, this.#i.clear();
				for (let e of n.data.payload.markers) this.#i.add(e);
				e.resolve(n.data.payload);
			}
		} else if (n.data.type === `studio.preview/measurements`) {
			let e = this.#o.get(n.data.payload.requestId);
			if (e !== void 0) {
				let t = [...Object.keys(n.data.payload.measurements), ...n.data.payload.unknown];
				if (t.length !== e.payload.markers.length || e.payload.markers.some((e) => !t.includes(e))) {
					clearTimeout(e.timeout), e.cleanup(), this.#o.delete(n.data.payload.requestId), e.reject(new PreviewChannelError(`studio.preview/invalid-measurements`, `Preview measurements did not exactly partition the requested marker inventory.`));
					return;
				}
				clearTimeout(e.timeout), e.cleanup(), this.#o.delete(n.data.payload.requestId), n.data.payload.draftDigest === this.#_ ? e.resolve({
					geometry: n.data.payload,
					status: `measured`
				}) : e.resolve({
					measuredDigest: n.data.payload.draftDigest,
					status: `stale`
				});
			}
		} else if (n.data.type === `studio.preview/error`) {
			let e = n.data.payload.message.defaultMessage ?? n.data.payload.message.key, t = n.data.payload.correlationId;
			if (t !== void 0) {
				let r = this.#a.get(t), i = this.#o.get(t);
				if (r === void 0 && i === void 0) return;
				r !== void 0 && (clearTimeout(r.timeout), r.cleanup(), r.reject(new PreviewChannelError(n.data.payload.code, e, n.data.payload.retryable)), this.#a.delete(t), this.#g === t && (this.#g = void 0, this.#i.clear())), i !== void 0 && (clearTimeout(i.timeout), i.cleanup(), i.reject(new PreviewChannelError(n.data.payload.code, e, n.data.payload.retryable)), this.#o.delete(t));
			} else {
				for (let t of this.#a.values()) clearTimeout(t.timeout), t.cleanup(), t.reject(Error(e));
				this.#a.clear();
				for (let t of this.#o.values()) clearTimeout(t.timeout), t.cleanup(), t.reject(Error(e));
				this.#o.clear(), this.#g = void 0, this.#_ = void 0, this.#i.clear();
			}
		} else if (n.data.type === `studio.preview/ready`) {
			this.#v = n.data.payload;
			let e = [...this.#s];
			this.#s.clear();
			for (let t of e) clearTimeout(t.timeout), t.cleanup(), t.resolve(n.data.payload);
		} else if (n.data.type === `studio.preview/reload` || n.data.type === `studio.preview/teardown`) {
			let e = n.data.type === `studio.preview/reload` ? `Preview renderer reloaded before responding.` : `Preview channel was torn down.`;
			for (let t of this.#a.values()) clearTimeout(t.timeout), t.cleanup(), t.reject(Error(e));
			this.#a.clear();
			for (let t of this.#o.values()) clearTimeout(t.timeout), t.cleanup(), t.reject(Error(e));
			this.#o.clear(), this.#g = void 0, this.#_ = void 0, this.#i.clear(), this.#v = void 0;
		}
		let r = n.data.type === `studio.preview/teardown`;
		for (let e of this.#r) e(n.data);
		r && this.dispose();
	}
	teardown(e) {
		this.#b(), this.#S({
			channelId: this.#t,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: { reason: e },
			sequence: this.#y,
			sessionGeneration: this.#c,
			type: `studio.preview/teardown`
		}), this.dispose();
	}
};
function normalizeOrigin(e) {
	if (e === `*`) throw TypeError(`Preview target origin must be exact; wildcard origins are forbidden.`);
	let t = new URL(e);
	if (t.origin === `null`) throw TypeError(`Preview target origin must use a network origin.`);
	return t.origin;
}
// node_modules/@kumwe/studio-preview/dist/preview-host.js
var PreviewHost = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a = /* @__PURE__ */ new Set();
	#o = /* @__PURE__ */ new Set();
	#s = /* @__PURE__ */ new Set();
	#c = /* @__PURE__ */ new Set();
	#l;
	#u;
	#d;
	#f;
	#p = /* @__PURE__ */ new Set();
	#m;
	#h;
	#g;
	#_ = !1;
	#v = -1;
	#y = 0;
	#b;
	#x = 0;
	#S = 0;
	constructor(e) {
		this.#f = normalizeOrigin(e.targetOrigin), this.#e = e.channelId, this.#l = e.sessionGeneration, this.#u = e.source, this.#d = e.target, this.#n = e.measure, this.#r = e.render, this.#i = e.renderer, this.#m = [...e.viewports], this.#t = (e) => {
			this.#D(e);
		}, this.#u.addEventListener(`message`, this.#t);
	}
	announce() {
		this.#C(), this.#E({
			channelId: this.#e,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: {
				protocolVersion: STUDIO_WIRE_PROTOCOL_VERSION,
				renderer: this.#i,
				viewports: [...this.#m]
			},
			sequence: this.#S,
			sessionGeneration: this.#l,
			type: `studio.preview/ready`
		});
	}
	dispose() {
		this.#_ || (this.#_ = !0, this.#u.removeEventListener(`message`, this.#t), this.#s.clear(), this.#a.clear(), this.#o.clear(), this.#N(`Preview host was disposed.`), this.#P(`Preview host was disposed.`), this.#b = void 0, this.#c.clear());
	}
	announceActivation(t) {
		if (this.#C(), !this.#c.has(t.marker) || !isPreviewMarker(t.marker, this.#b)) throw RangeError(`Preview activation marker is not in the current render inventory.`);
		this.#E({
			channelId: this.#e,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: t,
			sequence: this.#S,
			sessionGeneration: this.#l,
			type: `studio.preview/activated`
		});
	}
	onViewport(e) {
		return this.#a.add(e), () => {
			this.#a.delete(e);
		};
	}
	onDispose(e) {
		return this.#o.add(e), () => {
			this.#o.delete(e);
		};
	}
	onSelect(e) {
		return this.#s.add(e), () => {
			this.#s.delete(e);
		};
	}
	reload(e) {
		this.#C(), this.#N(`Preview renderer reloaded.`), this.#P(`Preview renderer reloaded.`), this.#b = void 0, this.#c.clear(), this.#E({
			channelId: this.#e,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: { reason: e },
			sequence: this.#S,
			sessionGeneration: this.#l,
			type: `studio.preview/reload`
		}), this.announce();
	}
	teardown(e) {
		this.#C(), this.#E({
			channelId: this.#e,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: { reason: e },
			sequence: this.#S,
			sessionGeneration: this.#l,
			type: `studio.preview/teardown`
		}), this.dispose();
	}
	#C() {
		if (this.#_) throw Error(`Preview host was disposed.`);
	}
	#w(t) {
		let n = t.requestId;
		if (this.#p.has(n)) {
			this.#k(n, {
				code: `studio.preview/request-id-reused`,
				defaultMessage: `The preview request identifier was already used in this session.`,
				retryable: !1
			});
			return;
		}
		if (this.#p.add(n), this.#b === void 0) {
			this.#k(n, {
				code: `studio.preview/measure-unavailable`,
				defaultMessage: `Preview measurement is unavailable.`,
				retryable: !0
			});
			return;
		}
		let r = this.#b;
		if (t.markers.some((t) => !this.#c.has(t) || !isPreviewMarker(t, r))) {
			this.#k(n, {
				code: `studio.preview/measure-stale-marker`,
				defaultMessage: `Preview measurement markers are not in the current render inventory.`,
				retryable: !0
			});
			return;
		}
		if (this.#n === void 0) {
			this.#k(n, {
				code: `studio.preview/measure-unavailable`,
				defaultMessage: `Preview measurement is unavailable.`,
				retryable: !1
			});
			return;
		}
		this.#N(`Preview measurement was superseded.`);
		let i = {
			controller: new AbortController(),
			draftDigest: r,
			generation: this.#y,
			requestId: n
		};
		this.#h = i;
		let a = [...t.markers], s;
		try {
			s = this.#n(a, i.controller.signal);
		} catch {
			this.#O(i, o$9());
			return;
		}
		Promise.resolve(s).then((e) => {
			try {
				this.#A(i, a, e);
			} catch {
				this.#O(i, o$9());
			}
		}, () => {
			this.#O(i, o$9());
		});
	}
	#T(e) {
		if (this.#p.has(e.requestId)) {
			this.#k(e.requestId, {
				code: `studio.preview/request-id-reused`,
				defaultMessage: `The preview request identifier was already used in this session.`,
				retryable: !1
			});
			return;
		}
		this.#p.add(e.requestId), this.#N(`Preview measurement was superseded by a render.`), this.#P(`Preview render was superseded.`), this.#b = void 0, this.#c.clear();
		let t = {
			controller: new AbortController(),
			draftDigest: e.draftDigest,
			generation: this.#x,
			requestId: e.requestId
		}, n;
		this.#g = t;
		try {
			n = this.#r(e, t.controller.signal);
		} catch {
			this.#j(t);
			return;
		}
		Promise.resolve(n).then((e) => {
			try {
				this.#M(t, e);
			} catch {
				this.#j(t);
			}
		}, () => {
			this.#j(t);
		});
	}
	#E(e) {
		if (!isPreviewMessage(e)) throw TypeError(`Refused an invalid outbound preview message.`);
		this.#S += 1, this.#d.postMessage(e, this.#f);
	}
	#D(e) {
		if (!(e.origin !== this.#f || e.source !== this.#d || !isPreviewMessage(e.data) || e.data.channelId !== this.#e || e.data.sessionGeneration !== this.#l || e.data.sequence <= this.#v)) {
			if (this.#v = e.data.sequence, e.data.type === `studio.preview/render`) this.#T(e.data.payload);
			else if (e.data.type === `studio.preview/measure`) this.#w(e.data.payload);
			else if (e.data.type === `studio.preview/select`) for (let t of this.#s) t(e.data.payload);
			else if (e.data.type === `studio.preview/viewport`) {
				this.#N(`Preview viewport changed.`);
				for (let t of this.#a) t(e.data.payload);
			} else if (e.data.type === `studio.preview/dispose`) {
				(e.data.payload.draftDigest === void 0 || e.data.payload.draftDigest === this.#g?.draftDigest) && this.#P(`Preview render was disposed.`), (e.data.payload.draftDigest === void 0 || e.data.payload.draftDigest === this.#b) && (this.#N(`Preview measurement was disposed.`), this.#b = void 0, this.#c.clear());
				for (let t of this.#o) t(e.data.payload);
			} else e.data.type === `studio.preview/teardown` && this.dispose();
		}
	}
	#O(e, t) {
		this.#F(e) && (this.#h = void 0, this.#k(e.requestId, t));
	}
	#k(e, t) {
		this.#_ || this.#E({
			channelId: this.#e,
			contractVersion: "0.1-draft",
			kind: `preview-message`,
			payload: {
				code: t.code,
				correlationId: e,
				message: {
					defaultMessage: t.defaultMessage,
					key: t.code
				},
				retryable: t.retryable
			},
			sequence: this.#S,
			sessionGeneration: this.#l,
			type: `studio.preview/error`
		});
	}
	#A(e, n, i) {
		if (!this.#F(e)) return;
		let a = {}, s = [];
		for (let e of n) {
			let t = Object.hasOwn(i.rects, e) ? i.rects[e] : void 0;
			t === void 0 || t.length === 0 ? s.push(e) : a[e] = t.map((e) => ({
				height: e.height,
				width: e.width,
				x: e.x,
				y: e.y
			}));
		}
		let c = {
			channelId: this.#e,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `preview-message`,
			payload: {
				draftDigest: e.draftDigest,
				measurements: a,
				requestId: e.requestId,
				unknown: s,
				viewport: {
					devicePixelRatio: i.viewport.devicePixelRatio,
					height: i.viewport.height,
					scrollX: i.viewport.scrollX,
					scrollY: i.viewport.scrollY,
					width: i.viewport.width
				}
			},
			sequence: this.#S,
			sessionGeneration: this.#l,
			type: `studio.preview/measurements`
		};
		isPreviewMessage(c) ? (this.#h = void 0, this.#E(c)) : this.#O(e, o$9());
	}
	#j(e) {
		this.#I(e) && (this.#g = void 0, this.#k(e.requestId, {
			code: `studio.preview/render-failed`,
			defaultMessage: `Preview rendering failed.`,
			retryable: !0
		}));
	}
	#M(e, t) {
		if (this.#I(e)) {
			if (!isPreviewRenderedPayload(t) || t.draftDigest !== e.draftDigest || t.requestId !== e.requestId) this.#j(e);
			else {
				this.#g = void 0, this.#b = e.draftDigest, this.#c.clear();
				for (let e of t.markers) this.#c.add(e);
				this.#E({
					channelId: this.#e,
					contractVersion: STUDIO_CONTRACT_VERSION,
					kind: `preview-message`,
					payload: {
						diagnostics: t.diagnostics,
						draftDigest: e.draftDigest,
						markers: t.markers,
						markerMap: t.markerMap,
						requestId: e.requestId
					},
					sequence: this.#S,
					sessionGeneration: this.#l,
					type: `studio.preview/rendered`
				});
			}
		}
	}
	#N(e) {
		this.#y += 1, this.#h?.controller.abort(e), this.#h = void 0;
	}
	#P(e) {
		this.#x += 1, this.#g?.controller.abort(e), this.#g = void 0;
	}
	#F(e) {
		return !this.#_ && this.#h === e && e.generation === this.#y && e.draftDigest === this.#b;
	}
	#I(e) {
		return !this.#_ && this.#g === e && e.generation === this.#x;
	}
};
function o$9() {
	return {
		code: `studio.preview/measure-failed`,
		defaultMessage: `Preview measurement failed.`,
		retryable: !0
	};
}
// node_modules/@kumwe/studio-renderer-web/dist/enhance.js
async function enhanceStudioWeb(t, n, r = {}) {
	let a = [], o = r.signal;
	for (let i of n.enhancements) {
		if (o?.aborted === !0) break;
		let n = t.querySelector(`[data-studio-scope="${i.scope}"]`);
		if (n !== null) switch (i.kind) {
			case `tabs`:
				a.push(enhanceTabs(n, i));
				break;
			case `dialog`:
				a.push(enhanceDialog(n));
				break;
			case `notice`:
				a.push(enhanceNotice(n));
				break;
			case `popover`:
				a.push(enhancePopover(n, i));
				break;
			case `motion`:
				a.push(e$8(n, i));
				break;
			case `countdown`:
				a.push(enhanceCountdown(n, i));
				break;
			case `lightbox`:
				a.push(enhanceLightbox(n));
				break;
			case `navigation`:
				a.push(enhanceNavigation(n));
				break;
			case `slideshow`:
				a.push(enhanceSlideshow(n, i));
				break;
			case `chart`:
				if (r.adapters?.chart !== void 0) {
					let e = n.querySelector(`[data-studio-chart-visual]`);
					if (e !== null) {
						let t = document.createElement(`canvas`);
						t.setAttribute(`aria-hidden`, `true`), e.replaceChildren(t), a.push(await r.adapters.chart.enhance(t, i.spec));
					}
				}
				break;
			case `diagram`: {
				let e = n.querySelector(`[data-studio-diagram-source]`);
				e && r.adapters?.diagram && e.replaceWith(await r.adapters.diagram.render(i.source, i.theme));
				break;
			}
			case `math`: {
				let e = n.querySelector(`[data-studio-math-source]`);
				e && r.adapters?.math && e.replaceWith(await r.adapters.math.render({
					displayMode: i.displayMode,
					source: i.source
				}));
			}
		}
	}
	let s = () => i$14(a);
	o?.addEventListener(`abort`, s, { once: !0 });
	let c = !1;
	return { dispose() {
		c || (c = !0, o?.removeEventListener(`abort`, s), i$14(a));
	} };
}
function enhanceTabs(e, n) {
	let r = e.querySelector(`[data-studio-tab-list]`), i = [...r?.querySelectorAll(`[data-studio-tab]`) ?? []], a = [...e.querySelectorAll(`[data-studio-tab-panel]`)];
	if (r === null || i.length === 0 || i.length !== a.length) return () => void 0;
	r.hidden = !1, r.setAttribute(`role`, `tablist`);
	let o = (e, t) => {
		i.forEach((n, r) => {
			let i = r === e;
			n.setAttribute(`aria-selected`, String(i)), n.tabIndex = i ? 0 : -1, a[r]?.toggleAttribute(`hidden`, !i), i && t && n.focus();
		});
	}, s = [];
	return i.forEach((e, r) => {
		let c = `${n.scope}-tab-${r}`, l = `${n.scope}-panel-${r}`;
		e.id = c, e.setAttribute(`role`, `tab`), e.setAttribute(`aria-controls`, l);
		let u = a[r];
		u?.setAttribute(`role`, `tabpanel`), u?.setAttribute(`aria-labelledby`, c), u !== void 0 && (u.id = l), t$8(s, e, `click`, () => o(r, !1)), t$8(s, e, `keydown`, (e) => {
			if (!(e instanceof KeyboardEvent)) return;
			let t = e.key === `Home` ? 0 : e.key === `End` ? i.length - 1 : e.key === `ArrowRight` || e.key === `ArrowDown` ? (r + 1) % i.length : e.key === `ArrowLeft` || e.key === `ArrowUp` ? (r - 1 + i.length) % i.length : void 0;
			t === void 0 ? (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), o(r, !1)) : (e.preventDefault(), n.activation === `automatic` ? o(t, !0) : i[t]?.focus());
		});
	}), o(0, !1), () => {
		s.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), r.hidden = !0, r.removeAttribute(`role`), i.forEach((e) => {
			e.removeAttribute(`aria-controls`), e.removeAttribute(`aria-selected`), e.removeAttribute(`id`), e.removeAttribute(`role`), e.removeAttribute(`tabindex`);
		}), a.forEach((e) => {
			e.hidden = !1, e.removeAttribute(`aria-labelledby`), e.removeAttribute(`id`), e.removeAttribute(`role`);
		});
	};
}
function enhanceDialog(e) {
	let n = e.querySelector(`[data-studio-dialog]`);
	if (n === null) return () => void 0;
	let i = n.querySelector(`[data-studio-dialog-trigger]`), a = n.querySelector(`[data-studio-dialog-panel]`), o = n.querySelector(`[data-studio-dialog-close]`);
	if (i === null || a === null) return () => void 0;
	let s = [], c, l = () => {
		n.open = !1, i.setAttribute(`aria-expanded`, `false`), c?.focus();
	};
	return t$8(s, n, `toggle`, () => {
		var e;
		i.setAttribute(`aria-expanded`, String(n.open)), n.open && (c = i, (e = a, r$14(e)[0] ?? e)?.focus());
	}), o !== null && t$8(s, o, `click`, l), t$8(s, a, `keydown`, (e) => {
		if (!(e instanceof KeyboardEvent)) return;
		if (e.key === `Escape`) {
			e.preventDefault(), l();
			return;
		}
		if (e.key !== `Tab` || n.dataset.studioDialogModal !== `true`) return;
		let t = r$14(a);
		if (t.length === 0) {
			e.preventDefault(), a.focus();
			return;
		}
		let i = t.indexOf(document.activeElement), o = e.shiftKey ? i <= 0 ? t.length - 1 : i - 1 : i < 0 || i === t.length - 1 ? 0 : i + 1;
		(e.shiftKey && i <= 0 || !e.shiftKey && i === t.length - 1) && (e.preventDefault(), t[o]?.focus());
	}), i.setAttribute(`aria-expanded`, String(n.open)), () => {
		s.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), n.open = !1, i.removeAttribute(`aria-expanded`);
	};
}
function enhanceNotice(e) {
	let t = e.querySelector(`[data-studio-notice]`);
	if (t === null) return () => void 0;
	let n = t.querySelector(`[data-studio-notice-dismiss]`);
	if (n === null) return () => void 0;
	let r = () => {
		t.hidden = !0;
	};
	return n.addEventListener(`click`, r), () => {
		n.removeEventListener(`click`, r), t.hidden = !1;
	};
}
function enhancePopover(e, n) {
	let r = e.querySelector(`[data-studio-popover]`);
	if (r === null) return () => void 0;
	let i = r.querySelector(`[data-studio-popover-trigger]`);
	if (i === null) return () => void 0;
	let a = [];
	if (t$8(a, r, `toggle`, () => i.setAttribute(`aria-expanded`, String(r.open))), t$8(a, r, `keydown`, (e) => {
		e instanceof KeyboardEvent && e.key === `Escape` && (e.preventDefault(), r.open = !1, i.focus());
	}), n.dismissOnBlur && t$8(a, document, `pointerdown`, (e) => {
		e.target instanceof Node && !r.contains(e.target) && (r.open = !1);
	}), n.presentation === `tooltip`) {
		let e = () => {
			r.open = !0;
		}, n = (e) => {
			let t = e instanceof FocusEvent || e instanceof MouseEvent ? e.relatedTarget : null;
			t instanceof Node && r.contains(t) || (r.open = !1);
		};
		t$8(a, i, `mouseenter`, e), t$8(a, i, `focus`, e), t$8(a, r, `mouseleave`, n), t$8(a, r, `focusout`, n);
	}
	return i.setAttribute(`aria-expanded`, String(r.open)), () => {
		a.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), r.open = !1, i.removeAttribute(`aria-expanded`);
	};
}
function e$8(e, t) {
	if (n$14() || t.animation === `parallax`) return () => void 0;
	if (e.dataset.studioMotion = t.animation, typeof IntersectionObserver != `function`) return e.dataset.studioMotionVisible = ``, () => {
		delete e.dataset.studioMotion, delete e.dataset.studioMotionVisible;
	};
	let r = new IntersectionObserver((t) => {
		t.some((e) => e.isIntersecting) && (e.dataset.studioMotionVisible = ``, r.disconnect());
	});
	return r.observe(e), () => {
		r.disconnect(), delete e.dataset.studioMotion, delete e.dataset.studioMotionVisible;
	};
}
function enhanceCountdown(e, t) {
	let n = e.querySelector(`[data-studio-countdown]`), r = n?.querySelector(`[data-studio-countdown-value]`), i = n?.querySelector(`[data-studio-countdown-complete]`);
	if (n == null || r == null) return () => void 0;
	let a = Date.parse(t.target), o = () => {
		let n = Math.max(0, a - Date.now()), o = Math.floor(n / 1e3), s = Math.floor(o / 86400), c = Math.floor(o % 86400 / 3600), l = Math.floor(o % 3600 / 60), u = o % 60;
		r.textContent = t.display === `compact` ? `${String(s)}:${String(c).padStart(2, `0`)}:${String(l).padStart(2, `0`)}:${String(u).padStart(2, `0`)}` : `${String(s)} days ${String(c)} hours ${String(l)} minutes ${String(u)} seconds`, n > 0 || (t.expiredBehavior === `hide` && (e.hidden = !0), t.expiredBehavior === `message` && (r.hidden = !0, i != null && (i.textContent = t.completionMessage || `Complete`, i.hidden = !1)));
	};
	o();
	let s = window.setInterval(o, 1e3);
	return () => {
		window.clearInterval(s), e.hidden = !1, r.hidden = !1, r.textContent = t.target, i != null && (i.hidden = !0);
	};
}
function enhanceLightbox(e) {
	let n = [...e.querySelectorAll(`[data-studio-lightbox-open]`)];
	if (n.length === 0) return () => void 0;
	let r = document.createElement(`dialog`);
	r.dataset.studioLightboxDialog = ``, r.setAttribute(`aria-label`, `Media viewer`);
	let i = document.createElement(`img`);
	i.dataset.studioPart = `media`;
	let a = document.createElement(`button`);
	a.type = `button`, a.textContent = `Close`;
	let o = document.createElement(`button`);
	o.type = `button`, o.textContent = `Previous`;
	let s = document.createElement(`button`);
	s.type = `button`, s.textContent = `Next`, r.append(i, o, s, a), e.append(r);
	let c = 0, l, u = (e) => {
		c = (e + n.length) % n.length;
		let t = n[c], r = t?.querySelector(`img`);
		t !== void 0 && r != null && (i.src = t.href, i.alt = r.alt);
	}, d = (e, t) => {
		l = t, u(e), typeof r.showModal == `function` ? r.showModal() : r.setAttribute(`open`, ``), a.focus();
	}, f = () => {
		typeof r.close == `function` ? r.close() : r.removeAttribute(`open`), l?.focus();
	}, p = [];
	return n.forEach((e, n) => t$8(p, e, `click`, (t) => {
		t.preventDefault(), d(n, e);
	})), t$8(p, o, `click`, () => u(c - 1)), t$8(p, s, `click`, () => u(c + 1)), t$8(p, a, `click`, f), t$8(p, r, `cancel`, (e) => {
		e.preventDefault(), f();
	}), () => {
		p.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), r.open && f(), r.remove();
	};
}
function enhanceNavigation(e) {
	let n = [...e.querySelectorAll(`[data-studio-navigation-toggle]`)], r = [];
	for (let e of n) {
		let n = e.closest(`[data-studio-navigation-item]`), i = n?.querySelector(`:scope > [data-studio-navigation-children]`);
		n !== null && i != null && (i.hidden = !0, e.setAttribute(`aria-expanded`, `false`), t$8(r, e, `click`, () => {
			i.hidden = !i.hidden, e.setAttribute(`aria-expanded`, String(!i.hidden));
		}), t$8(r, n, `keydown`, (t) => {
			t instanceof KeyboardEvent && t.key === `Escape` && !i.hidden && (t.preventDefault(), i.hidden = !0, e.setAttribute(`aria-expanded`, `false`), e.focus());
		}));
	}
	return () => {
		r.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e));
		for (let e of n) {
			e.removeAttribute(`aria-expanded`);
			let t = e.closest(`[data-studio-navigation-item]`)?.querySelector(`:scope > [data-studio-navigation-children]`);
			t != null && (t.hidden = !1);
		}
	};
}
function enhanceSlideshow(e, r) {
	let i = [...e.querySelectorAll(`[data-studio-slide]`)], a = e.querySelector(`[data-studio-slide-previous]`), o = e.querySelector(`[data-studio-slide-next]`);
	if (i.length === 0) return () => void 0;
	let s = 0, c = (e) => {
		s = (e + i.length) % i.length, i[s]?.scrollIntoView({
			behavior: n$14() ? `auto` : `smooth`,
			block: `nearest`,
			inline: `start`
		});
	}, l = [];
	a !== null && t$8(l, a, `click`, () => c(s - 1)), o !== null && t$8(l, o, `click`, () => c(s + 1));
	let u = r.autoplay && !n$14() ? window.setInterval(() => c(s + 1), 5e3) : void 0;
	return () => {
		l.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), u !== void 0 && window.clearInterval(u);
	};
}
function t$8(e, t, n, r) {
	t.addEventListener(n, r), e.push({
		listener: r,
		target: t,
		type: n
	});
}
function n$14() {
	return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
}
function r$14(e) {
	return [...e.querySelectorAll(`a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`)].filter((e) => !e.hidden);
}
function i$14(e) {
	for (; e.length > 0;) e.pop()?.();
}
// node_modules/@kumwe/studio-rich-text/dist/profiles.js
var e$7 = Object.freeze([
	`blockquote`,
	`bulletList`,
	`callout`,
	`checklist`,
	`checklistItem`,
	`codeBlock`,
	`doc`,
	`hardBreak`,
	`heading`,
	`horizontalRule`,
	`listItem`,
	`orderedList`,
	`paragraph`,
	`table`,
	`tableCell`,
	`tableRow`,
	`text`
]);
var t$7 = Object.freeze([
	`bold`,
	`code`,
	`highlight`,
	`italic`,
	`strike`
]);
var n$13 = Object.freeze({
	maximumDepth: 8,
	maximumItemsPerArray: 256,
	maximumPropertiesPerObject: 64,
	maximumStringLength: 4096,
	maximumTotalBytes: 65536
});
function r$13(r, i) {
	return Object.freeze({
		allowedAttributes: Object.freeze({
			callout: Object.freeze([`tone`]),
			checklistItem: Object.freeze([`checked`, `level`]),
			codeBlock: Object.freeze([`language`]),
			heading: Object.freeze([`level`]),
			"mark:highlight": Object.freeze([`tone`]),
			orderedList: Object.freeze([`start`]),
			table: Object.freeze([`header`])
		}),
		allowedMarks: t$7,
		allowedNodes: e$7,
		attributeLimits: n$13,
		headingLevels: Object.freeze([
			2,
			3,
			4
		]),
		maximumDepth: 32,
		maximumDocumentBytes: 1048576,
		maximumMarks: 2e4,
		maximumMarksPerNode: t$7.length,
		maximumNodes: i,
		maximumTextLength: r
	});
}
var PORTABLE_RICH_TEXT_PROFILE = r$13(25e4, 5e3);
var MARKETING_RICH_TEXT_PROFILE = r$13(1e5, 2e3);
var DOCUMENTATION_RICH_TEXT_PROFILE = r$13(5e5, 1e4);
var i$13 = Object.freeze({
	"studio.rich-text/documentation": DOCUMENTATION_RICH_TEXT_PROFILE,
	"studio.rich-text/marketing": MARKETING_RICH_TEXT_PROFILE,
	"studio.rich-text/portable": PORTABLE_RICH_TEXT_PROFILE
});
function resolveRichTextProfile(e = `studio.rich-text/portable`) {
	let t = i$13[e];
	if (t === void 0) throw TypeError(`Unknown Studio rich-text profile "${e}".`);
	return t;
}
function resolveContainerRichTextProfile(e) {
	switch (e) {
		case `studio.core/accordion-item`:
		case `studio.core/dialog`:
		case `studio.core/notice`:
		case `studio.core/popover`:
		case `studio.core/tab`: return `studio.rich-text/marketing`;
		default: throw TypeError(`Unknown Studio rich-text container "${String(e)}".`);
	}
}
// node_modules/@kumwe/studio-rich-text/dist/first-party-tools.js
var STUDIO_EDITOR_JS_TOOL_NAMES = Object.freeze([
	`callout`,
	`checklist`,
	`code`,
	`delimiter`,
	`header`,
	`list`,
	`paragraph`,
	`quote`,
	`table`
]);
function studioEditorJsTools() {
	return Object.freeze({
		callout: StudioCalloutTool,
		checklist: StudioChecklistTool,
		code: StudioCodeTool,
		delimiter: StudioDelimiterTool,
		header: StudioHeaderTool,
		list: StudioListTool,
		paragraph: StudioParagraphTool,
		quote: StudioQuoteTool,
		table: StudioTableTool
	});
}
function toStudioEditorJsBlocks(t) {
	return t.content.map((t) => ({
		data: { node: structuredClone(t) },
		type: e$6(t)
	}));
}
function fromStudioEditorJsBlocks(t) {
	if (!w$4(t) || !Array.isArray(t.blocks)) throw TypeError(`Editor surface returned an invalid block collection.`);
	let n = t.blocks.map((t, n) => {
		if (!w$4(t) || !STUDIO_EDITOR_JS_TOOL_NAMES.includes(t.type) || !w$4(t.data) || !w$4(t.data.node)) throw TypeError(`Editor block ${n} is not a Studio first-party block.`);
		let r = structuredClone(t.data.node);
		if (e$6(r) !== t.type) throw TypeError(`Editor block ${n} has a mismatched Studio node type.`);
		return r;
	});
	return {
		content: n.length > 0 ? n : [{ type: `paragraph` }],
		type: `doc`
	};
}
function e$6(e) {
	switch (e.type) {
		case `heading`: return `header`;
		case `blockquote`: return `quote`;
		case `horizontalRule`: return `delimiter`;
		case `bulletList`:
		case `orderedList`: return `list`;
		case `checklist`: return `checklist`;
		case `table`: return `table`;
		case `callout`: return `callout`;
		case `codeBlock`: return `code`;
		case `paragraph`: return `paragraph`;
		default: throw TypeError(`Node type "${e.type}" has no first-party Editor.js tool.`);
	}
}
var t$6 = class {
	static isReadOnlySupported = !0;
	node;
	readOnly;
	field;
	constructor(e, t) {
		this.node = structuredClone(e.data?.node ?? t), this.readOnly = e.readOnly === !0;
	}
	renderInline(e, t) {
		let r = document.createElement(`div`);
		r.className = `studio-rich-text-field`, r.contentEditable = this.readOnly ? `false` : `true`, r.setAttribute(`aria-label`, e), r.setAttribute(`role`, `textbox`), r.setAttribute(`aria-multiline`, `true`), r.spellcheck = !0;
		for (let e of t) n$12(r, e);
		return r.addEventListener(`paste`, c$9), this.field = r, r;
	}
	saveInline(e) {
		return this.field === void 0 ? structuredClone([...e]) : a$10(e, i$12(this.field));
	}
};
var StudioParagraphTool = class extends t$6 {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `¶`,
		title: `Paragraph`
	};
	constructor(e) {
		super(e, { type: `paragraph` });
	}
	render() {
		return this.renderInline(`Paragraph`, this.node.content ?? []);
	}
	save() {
		let e = structuredClone(this.node), t = this.saveInline(e.content ?? []);
		return v$4(e.content ?? [], t) || (e.content = t), { node: e };
	}
};
var StudioHeaderTool = class extends t$6 {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `H`,
		title: `Heading`
	};
	#e;
	constructor(e) {
		super(e, {
			attrs: { level: 2 },
			type: `heading`
		});
	}
	render() {
		let e = y$4(`Heading`), t = document.createElement(`select`), n = this.node.attrs?.level === 3 || this.node.attrs?.level === 4 ? this.node.attrs.level : 2;
		t.setAttribute(`aria-label`, `Heading level`), t.disabled = this.readOnly;
		for (let e of [
			2,
			3,
			4
		]) {
			let r = document.createElement(`option`);
			r.value = String(e), r.textContent = `Heading ${e}`, r.selected = n === e, t.append(r);
		}
		return t.value = String(n), this.#e = t, e.append(t, this.renderInline(`Heading text`, this.node.content ?? [])), e;
	}
	save() {
		let e = structuredClone(this.node), t = Number(this.#e?.value ?? this.node.attrs?.level ?? 2);
		t !== Number(this.node.attrs?.level ?? 2) && (e.attrs = { level: t });
		let n = this.saveInline(e.content ?? []);
		return v$4(e.content ?? [], n) || (e.content = n), { node: e };
	}
};
var StudioQuoteTool = class extends t$6 {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `“`,
		title: `Quote`
	};
	constructor(e) {
		super(e, {
			content: [{ type: `paragraph` }],
			type: `blockquote`
		});
	}
	render() {
		return this.renderInline(`Quotation`, h$3(this.node.content ?? []));
	}
	save() {
		let e = structuredClone(this.node), t = h$3(e.content ?? []);
		return e.content = g$3(e.content ?? [], this.saveInline(t)), { node: e };
	}
};
var StudioDelimiterTool = class {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `—`,
		title: `Separator`
	};
	render() {
		let e = document.createElement(`hr`);
		return e.setAttribute(`aria-label`, `Separator`), e;
	}
	save() {
		return { node: { type: `horizontalRule` } };
	}
};
var StudioCalloutTool = class extends t$6 {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `!`,
		title: `Callout`
	};
	#e;
	constructor(e) {
		super(e, {
			attrs: { tone: `info` },
			content: [{ type: `paragraph` }],
			type: `callout`
		});
	}
	render() {
		let e = y$4(`Callout`);
		return this.#e = x$4(`Callout tone`, [
			`info`,
			`success`,
			`warning`,
			`danger`
		], T$4(this.node.attrs?.tone, `info`), this.readOnly), e.append(this.#e, this.renderInline(`Callout text`, h$3(this.node.content ?? []))), e;
	}
	save() {
		let e = structuredClone(this.node);
		e.attrs = { tone: this.#e?.value ?? `info` };
		let t = h$3(e.content ?? []);
		return e.content = g$3(e.content ?? [], this.saveInline(t)), { node: e };
	}
};
var StudioCodeTool = class {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `</>`,
		title: `Code`
	};
	#e;
	#t;
	#n;
	#r;
	constructor(e) {
		this.#e = structuredClone(e.data?.node ?? {
			attrs: { language: `text` },
			text: ``,
			type: `codeBlock`
		}), this.#t = e.readOnly === !0;
	}
	render() {
		let e = y$4(`Code sample`);
		return this.#n = b$4(`Code language`, T$4(this.#e.attrs?.language, `text`), this.#t), this.#n.pattern = `[A-Za-z0-9][A-Za-z0-9+_.#-]{0,63}`, this.#n.maxLength = 64, this.#r = document.createElement(`textarea`), this.#r.setAttribute(`aria-label`, `Inert code source`), this.#r.disabled = this.#t, this.#r.rows = 8, this.#r.value = this.#e.text ?? ``, e.append(this.#n, this.#r), e;
	}
	save() {
		let e = this.#n?.value.trim() ?? `text`;
		return { node: {
			attrs: { language: /^[A-Za-z0-9][A-Za-z0-9+_.#-]{0,63}$/u.test(e) ? e : `text` },
			text: this.#r?.value ?? ``,
			type: `codeBlock`
		} };
	}
};
var StudioListTool = class {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `•`,
		title: `List`
	};
	#e;
	#t;
	#n;
	#r;
	constructor(e) {
		let t = structuredClone(e.data?.node ?? {
			content: [{
				content: [{ type: `paragraph` }],
				type: `listItem`
			}],
			type: `bulletList`
		});
		this.#t = t, this.#e = e.readOnly === !0, this.#n = l$10(t);
	}
	render() {
		return this.#r = y$4(`List`), this.#i(), this.#r;
	}
	save() {
		return this.#a(), { node: structuredClone(this.#t) };
	}
	#i() {
		let e = this.#r;
		if (e === void 0) return;
		e.replaceChildren();
		let t = x$4(`List style`, [`bullet`, `ordered`], this.#t.type === `orderedList` ? `ordered` : `bullet`, this.#e);
		if (t.addEventListener(`change`, () => {
			this.#a();
			let e = t.value === `ordered`, n = u$8(this.#t);
			this.#t.type = e ? `orderedList` : `bulletList`, e && n !== 1 ? this.#t.attrs = { start: n } : delete this.#t.attrs, this.#i();
		}), e.append(t), this.#t.type === `orderedList`) {
			let t = b$4(`Ordered list start`, String(u$8(this.#t)), this.#e);
			t.type = `number`, t.min = `1`, t.max = `1000000`, t.addEventListener(`change`, () => {
				let e = Math.max(1, Math.min(1e6, Number(t.value) || 1));
				e !== u$8(this.#t) && (e === 1 ? delete this.#t.attrs : this.#t.attrs = { start: e });
			}), e.append(t);
		}
		this.#n = l$10(this.#t);
		let n = document.createElement(`ol`);
		n.setAttribute(`aria-label`, `List items`);
		for (let [e, t] of this.#n.entries()) {
			let r = document.createElement(`li`);
			r.dataset.index = String(e), r.dataset.studioDepth = String(t.depth), r.setAttribute(`aria-level`, String(t.depth + 1));
			let i = _$4(`List item ${e + 1}`, t.editableBlock.content ?? [], this.#e);
			i.dataset.listText = String(e), r.append(i), this.#e || r.append(S$4(`Move item up`, () => this.#l(e, -1), !d$6(t, -1)), S$4(`Move item down`, () => this.#l(e, 1), !d$6(t, 1)), S$4(`Indent item`, () => this.#s(e), !f$4(t)), S$4(`Outdent item`, () => this.#c(e), t.ownerItem === void 0), S$4(`Remove item`, () => this.#u(e), !p$4(t, this.#t))), n.append(r);
		}
		e.append(n), this.#e || e.append(S$4(`Add list item`, () => this.#o()));
	}
	#a() {
		for (let e of this.#r?.querySelectorAll(`[data-list-text]`) ?? []) {
			let t = Number(e.dataset.listText), n = this.#n[t];
			if (n === void 0) continue;
			let r = a$10(n.editableBlock.content ?? [], i$12(e));
			n.syntheticEditable ? r.length > 0 && (n.editableBlock.content = r, n.item.content = [n.editableBlock, ...n.item.content ?? []], n.syntheticEditable = !1) : v$4(n.editableBlock.content ?? [], r) || (n.editableBlock.content = r);
		}
	}
	#o() {
		this.#a(), this.#n.length < 500 && (this.#t.content = [...this.#t.content ?? [], {
			content: [{ type: `paragraph` }],
			type: `listItem`
		}]), this.#i();
	}
	#s(e) {
		this.#a();
		let t = this.#n[e];
		if (t === void 0 || !f$4(t)) return;
		let n = t.parentList.content ?? [], r = n.indexOf(t.item), i = n[r - 1];
		if (i === void 0) return;
		n.splice(r, 1);
		let a = i.content?.at(-1), o = a?.type === t.parentList.type ? a : {
			...t.parentList.type === `orderedList` && t.parentList.attrs !== void 0 ? { attrs: structuredClone(t.parentList.attrs) } : {},
			content: [],
			type: t.parentList.type
		};
		o !== a && (i.content = [...i.content ?? [], o]), o.content = [...o.content ?? [], t.item], this.#i();
	}
	#c(e) {
		this.#a();
		let t = this.#n[e];
		if (t?.ownerItem === void 0 || t.parentListParent === void 0) return;
		let n = t.parentList.content ?? [], r = n.indexOf(t.item);
		if (r < 0) return;
		let i = n.splice(r + 1);
		n.splice(r, 1), i.length > 0 && (t.item.content = [...t.item.content ?? [], {
			...t.parentList.type === `orderedList` && t.parentList.attrs !== void 0 ? { attrs: structuredClone(t.parentList.attrs) } : {},
			content: i,
			type: t.parentList.type
		}]), n.length === 0 && m$3(t.ownerItem, t.parentList);
		let a = t.parentListParent.content ?? [], o = a.indexOf(t.ownerItem);
		o < 0 || (a.splice(o + 1, 0, t.item), this.#i());
	}
	#l(e, t) {
		this.#a();
		let n = this.#n[e];
		if (n === void 0 || !d$6(n, t)) return;
		let r = n.parentList.content ?? [], i = r.indexOf(n.item), [a] = r.splice(i, 1);
		a !== void 0 && r.splice(i + t, 0, a), this.#i();
	}
	#u(e) {
		this.#a();
		let t = this.#n[e];
		if (t === void 0 || !p$4(t, this.#t)) return;
		let n = t.parentList.content ?? [], r = n.indexOf(t.item);
		r < 0 || (n.splice(r, 1), n.length === 0 && t.ownerItem !== void 0 && m$3(t.ownerItem, t.parentList), this.#i());
	}
};
var StudioChecklistTool = class {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `☑`,
		title: `Checklist`
	};
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e) {
		this.#e = e.readOnly === !0, this.#n = structuredClone(e.data?.node ?? {
			content: [{
				attrs: {
					checked: !1,
					level: 0
				},
				type: `checklistItem`
			}],
			type: `checklist`
		});
		let t = this.#n.content ?? [];
		this.#i = t.length > 0 ? t.map((e) => ({
			checked: e.attrs?.checked === !0,
			content: structuredClone(e.content ?? []),
			contentPresent: e.content !== void 0,
			depth: Number(e.attrs?.level ?? 0)
		})) : [{
			checked: !1,
			content: [],
			contentPresent: !1,
			depth: 0
		}], this.#t = structuredClone(this.#i);
	}
	render() {
		return this.#r = y$4(`Checklist`), this.#a(), this.#r;
	}
	save() {
		return this.#o(), v$4(this.#i, this.#t) ? { node: structuredClone(this.#n) } : { node: {
			content: this.#i.map((e) => ({
				attrs: {
					checked: e.checked,
					level: e.depth
				},
				...e.contentPresent || e.content.length > 0 ? { content: structuredClone(e.content) } : {},
				type: `checklistItem`
			})),
			type: `checklist`
		} };
	}
	#a() {
		let e = this.#r;
		if (e !== void 0) {
			e.replaceChildren();
			for (let [t, n] of this.#i.entries()) {
				let r = y$4(`Checklist item ${t + 1}`);
				r.dataset.studioDepth = String(n.depth), r.setAttribute(`aria-level`, String(n.depth + 1));
				let i = document.createElement(`input`);
				i.type = `checkbox`, i.checked = n.checked, i.disabled = this.#e, i.dataset.checkState = String(t), i.setAttribute(`aria-label`, `Checklist item ${t + 1} complete`);
				let a = _$4(`Checklist item ${t + 1}`, n.content, this.#e);
				a.dataset.checkText = String(t), a.addEventListener(`input`, () => {
					n.contentPresent = !0;
				}), r.append(i, a), this.#e || r.append(S$4(`Move item up`, () => this.#l(t, -1), t === 0), S$4(`Move item down`, () => this.#l(t, 1), t === this.#i.length - 1), S$4(`Indent item`, () => this.#c(t, 1), n.depth >= 4 || t === 0), S$4(`Outdent item`, () => this.#c(t, -1), n.depth === 0), S$4(`Remove item`, () => this.#u(t), this.#i.length === 1)), e.append(r);
			}
			this.#e || e.append(S$4(`Add checklist item`, () => this.#s()));
		}
	}
	#o() {
		for (let e of this.#r?.querySelectorAll(`[data-check-text]`) ?? []) {
			let t = this.#i[Number(e.dataset.checkText)];
			t !== void 0 && (t.content = a$10(t.content, i$12(e)));
		}
		for (let e of this.#r?.querySelectorAll(`[data-check-state]`) ?? []) {
			let t = this.#i[Number(e.dataset.checkState)];
			t !== void 0 && (t.checked = e.checked);
		}
	}
	#s() {
		this.#o(), this.#i.length < 500 && this.#i.push({
			checked: !1,
			content: [],
			contentPresent: !1,
			depth: 0
		}), this.#a();
	}
	#c(e, t) {
		this.#o();
		let n = this.#i[e];
		n !== void 0 && (n.depth = Math.max(0, Math.min(4, n.depth + t))), this.#a();
	}
	#l(e, t) {
		this.#o();
		let n = e + t;
		if (n >= 0 && n < this.#i.length) {
			let [t] = this.#i.splice(e, 1);
			t !== void 0 && this.#i.splice(n, 0, t);
		}
		this.#a();
	}
	#u(e) {
		this.#o(), this.#i.length > 1 && this.#i.splice(e, 1), this.#a();
	}
};
var StudioTableTool = class {
	static isReadOnlySupported = !0;
	static toolbox = {
		icon: `▦`,
		title: `Table`
	};
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	constructor(e) {
		this.#e = e.readOnly === !0, this.#r = structuredClone(e.data?.node ?? {
			attrs: { header: !1 },
			content: [{
				content: [{ type: `tableCell` }, { type: `tableCell` }],
				type: `tableRow`
			}, {
				content: [{ type: `tableCell` }, { type: `tableCell` }],
				type: `tableRow`
			}],
			type: `table`
		}), this.#a = this.#r.attrs?.header === !0, this.#i = (this.#r.content ?? []).map((e) => (e.content ?? []).map((e) => ({
			content: structuredClone(e.content ?? []),
			contentPresent: e.content !== void 0
		}))), this.#n = this.#a, this.#t = structuredClone(this.#i);
	}
	render() {
		return this.#o = y$4(`Table`), this.#s(), this.#o;
	}
	save() {
		return this.#l(), this.#a === this.#n && v$4(this.#i, this.#t) ? { node: structuredClone(this.#r) } : { node: {
			attrs: { header: this.#a },
			content: this.#i.map((e) => ({
				content: e.map((e) => ({
					...e.contentPresent || e.content.length > 0 ? { content: structuredClone(e.content) } : {},
					type: `tableCell`
				})),
				type: `tableRow`
			})),
			type: `table`
		} };
	}
	#s() {
		let e = this.#o;
		if (e === void 0) return;
		e.replaceChildren();
		let t = document.createElement(`input`);
		t.type = `checkbox`, t.checked = this.#a, t.disabled = this.#e, t.setAttribute(`aria-label`, `Use first row as table header`), t.addEventListener(`change`, () => {
			this.#a = t.checked;
		}), e.append(t);
		let n = document.createElement(`table`);
		n.setAttribute(`aria-label`, `Table data`);
		for (let [e, t] of this.#i.entries()) {
			let r = document.createElement(`tr`);
			for (let [n, i] of t.entries()) {
				let t = document.createElement(e === 0 && this.#a ? `th` : `td`), a = _$4(`Row ${e + 1}, column ${n + 1}`, i.content, this.#e);
				a.dataset.tableCell = `${e}:${n}`, a.addEventListener(`input`, () => {
					i.contentPresent = !0;
				}), t.append(a), r.append(t);
			}
			n.append(r);
		}
		e.append(n), this.#e || e.append(S$4(`Add table row`, () => this.#c(1, 0), this.#i.length >= 200), S$4(`Remove table row`, () => this.#c(-1, 0), this.#i.length <= 1), S$4(`Add table column`, () => this.#c(0, 1), (this.#i[0]?.length ?? 0) >= 50), S$4(`Remove table column`, () => this.#c(0, -1), (this.#i[0]?.length ?? 0) <= 1));
	}
	#c(e, t) {
		if (this.#l(), e > 0 && this.#i.length < 200 && this.#i.push(Array.from({ length: this.#i[0]?.length ?? 1 }, () => ({
			content: [],
			contentPresent: !1
		}))), e < 0 && this.#i.length > 1 && this.#i.pop(), t > 0 && (this.#i[0]?.length ?? 0) < 50) for (let e of this.#i) e.push({
			content: [],
			contentPresent: !1
		});
		if (t < 0 && (this.#i[0]?.length ?? 0) > 1) for (let e of this.#i) e.pop();
		this.#s();
	}
	#l() {
		for (let e of this.#o?.querySelectorAll(`[data-table-cell]`) ?? []) {
			let [t, n] = (e.dataset.tableCell ?? ``).split(`:`).map(Number), r = t === void 0 ? void 0 : this.#i[t], o = n === void 0 ? void 0 : r?.[n];
			o !== void 0 && (o.content = a$10(o.content, i$12(e)));
		}
	}
};
var StudioMarkerTool = class {
	static isInline = !0;
	static sanitize = { mark: { "data-studio-tone": !0 } };
	#e;
	#t = `accent`;
	checkState(e) {
		let t = C$4(e.anchorNode) !== void 0;
		return this.#e?.setAttribute(`aria-pressed`, String(t)), t;
	}
	render() {
		let e = document.createElement(`button`);
		return e.type = `button`, e.textContent = `Highlight`, e.setAttribute(`aria-label`, `Toggle semantic highlight`), e.setAttribute(`aria-pressed`, `false`), this.#e = e, e;
	}
	renderActions() {
		let e = x$4(`Highlight tone`, [
			`accent`,
			`info`,
			`success`,
			`warning`,
			`danger`
		], this.#t, !1);
		return e.addEventListener(`change`, () => {
			this.#t = e.value;
		}), e;
	}
	surround(e) {
		let t = C$4(e.commonAncestorContainer);
		if (t !== void 0) {
			let e = t.parentNode;
			for (; t.firstChild !== null;) e?.insertBefore(t.firstChild, t);
			t.remove();
			return;
		}
		if (e.collapsed) return;
		let n = document.createElement(`mark`);
		n.dataset.studioTone = this.#t, n.append(e.extractContents()), e.insertNode(n);
	}
};
function n$12(e, t) {
	if (t.type === `hardBreak`) {
		e.appendChild(document.createElement(`br`));
		return;
	}
	if (t.type !== `text` || (t.text ?? ``).length === 0) return;
	let n = document.createTextNode(t.text ?? ``);
	for (let e of [...t.marks ?? []].reverse()) {
		let t = document.createElement(r$12(e));
		e.type === `highlight` && (t.dataset.studioTone = T$4(e.attrs?.tone, `accent`)), t.append(n), n = t;
	}
	e.appendChild(n);
}
function r$12(e) {
	return e.type === `bold` ? `strong` : e.type === `italic` ? `em` : e.type === `strike` ? `s` : e.type === `code` ? `code` : `mark`;
}
function i$12(e) {
	let t = [], n = (e, r) => {
		if (e.nodeType === Node.TEXT_NODE) {
			let n = e.nodeValue ?? ``;
			n.length > 0 && t.push({
				...r.length > 0 ? { marks: r } : {},
				text: n,
				type: `text`
			});
			return;
		}
		if (!(e instanceof Element)) return;
		if (e.localName === `br`) {
			t.push({ type: `hardBreak` });
			return;
		}
		let i = [...r], a = s$10(e);
		a !== void 0 && !i.some((e) => e.type === a.type) && (a.type === `code` ? i.splice(0, i.length, a) : i.some((e) => e.type === `code`) || i.push(a));
		for (let t of e.childNodes) n(t, i);
	};
	for (let t of e.childNodes) n(t, []);
	return t;
}
function a$10(e, t) {
	return v$4(o$8(e), o$8(t)) ? structuredClone([...e]) : t;
}
function o$8(e) {
	let t = [];
	for (let n of e) {
		if (n.type === `hardBreak`) {
			t.push({ kind: `hard-break` });
			continue;
		}
		if (n.type !== `text`) continue;
		let e = (n.marks ?? []).map((e) => {
			if (e.type !== `highlight`) return e.type;
			let t = e.attrs?.tone;
			return `${e.type}:${typeof t == `string` ? t : ``}`;
		}).sort(), r = t.at(-1);
		r?.kind === `text` && v$4(r.marks, e) ? r.text += n.text ?? `` : t.push({
			kind: `text`,
			marks: e,
			text: n.text ?? ``
		});
	}
	return t;
}
function s$10(e) {
	if (e.localName === `strong` || e.localName === `b`) return { type: `bold` };
	if (e.localName === `em` || e.localName === `i`) return { type: `italic` };
	if (e.localName === `s` || e.localName === `del`) return { type: `strike` };
	if (e.localName === `code`) return { type: `code` };
	if (e.localName === `mark`) {
		let t = e.getAttribute(`data-studio-tone`);
		return {
			attrs: { tone: [
				`accent`,
				`danger`,
				`info`,
				`success`,
				`warning`
			].includes(t ?? ``) ? t ?? `accent` : `accent` },
			type: `highlight`
		};
	}
}
function editorSelection(e) {
	let t = e.getRootNode(), n = e.ownerDocument.getSelection();
	if (!n || n.rangeCount === 0) return;
	let r = t instanceof ShadowRoot && typeof n.getComposedRanges == `function` ? n.getComposedRanges({ shadowRoots: [t] })[0] : n.getRangeAt(0);
	if (!r || !e.contains(r.startContainer) || !e.contains(r.endContainer)) return;
	let i = e.ownerDocument.createRange();
	return i.setStart(r.startContainer, r.startOffset), i.setEnd(r.endContainer, r.endOffset), {
		range: i,
		selection: n
	};
}
function c$9(e) {
	e.preventDefault();
	let t = e.clipboardData?.getData(`text/plain`) ?? ``, n = e.currentTarget;
	if (!(n instanceof HTMLElement) || n.contentEditable !== `true` || !t) return;
	let r = editorSelection(n);
	if (!r) return;
	let { range: i, selection: a } = r;
	i.deleteContents(), i.insertNode(document.createTextNode(t.slice(0, 25e4))), i.collapse(!1), a.removeAllRanges(), a.addRange(i), n.dispatchEvent(new Event(`input`, { bubbles: !0 }));
}
function l$10(e, t = 0, n, r) {
	let i = [];
	for (let a of e.content ?? []) {
		let o = (a.content ?? []).find((e) => e.type === `paragraph` || e.type === `heading`), s = o ?? { type: `paragraph` };
		i.push({
			depth: t,
			editableBlock: s,
			item: a,
			...n === void 0 ? {} : { ownerItem: n },
			parentList: e,
			...r === void 0 ? {} : { parentListParent: r },
			syntheticEditable: o === void 0
		});
		for (let n of a.content ?? []) (n.type === `bulletList` || n.type === `orderedList`) && i.push(...l$10(n, t + 1, a, e));
	}
	return i;
}
function u$8(e) {
	let t = Number(e.attrs?.start ?? 1);
	return Number.isSafeInteger(t) && t >= 1 && t <= 1e6 ? t : 1;
}
function d$6(e, t) {
	let n = e.parentList.content ?? [], r = n.indexOf(e.item);
	return r >= 0 && r + t >= 0 && r + t < n.length;
}
function f$4(e) {
	return e.depth >= 4 ? !1 : (e.parentList.content ?? []).indexOf(e.item) > 0;
}
function p$4(e, t) {
	return e.parentList !== t || (t.content?.length ?? 0) > 1;
}
function m$3(e, t) {
	e.content = (e.content ?? []).filter((e) => e !== t);
}
function h$3(e) {
	return e.find((e) => e.type === `paragraph` || e.type === `heading`)?.content ?? [];
}
function g$3(e, t) {
	let n = structuredClone([...e]), r = n.findIndex((e) => e.type === `paragraph` || e.type === `heading`);
	if (r < 0) return t.length > 0 && n.unshift({
		content: structuredClone([...t]),
		type: `paragraph`
	}), n;
	let i = n[r];
	return i !== void 0 && !v$4(i.content ?? [], t) && (i.content = structuredClone([...t])), n;
}
function _$4(e, t, r) {
	let i = document.createElement(`div`);
	i.className = `studio-rich-text-field`, i.contentEditable = r ? `false` : `true`, i.setAttribute(`aria-label`, e), i.setAttribute(`aria-multiline`, `true`), i.setAttribute(`role`, `textbox`), i.spellcheck = !0;
	for (let e of t) n$12(i, e);
	return i.addEventListener(`paste`, c$9), i;
}
function v$4(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) || Array.isArray(t)) return Array.isArray(e) && Array.isArray(t) && e.length === t.length && e.every((e, n) => v$4(e, t[n]));
	if (!w$4(e) || !w$4(t)) return !1;
	let n = Object.keys(e).sort(), r = Object.keys(t).sort();
	return n.length === r.length && n.every((n, i) => n === r[i] && v$4(e[n], t[n]));
}
function y$4(e) {
	let t = document.createElement(`div`);
	return t.setAttribute(`aria-label`, e), t.setAttribute(`role`, `group`), t;
}
function b$4(e, t, n) {
	let r = document.createElement(`input`);
	return r.type = `text`, r.setAttribute(`aria-label`, e), r.disabled = n, r.value = t, r;
}
function x$4(e, t, n, r) {
	let i = document.createElement(`select`);
	i.setAttribute(`aria-label`, e), i.disabled = r;
	for (let e of t) {
		let t = document.createElement(`option`);
		t.value = e, t.textContent = e, t.selected = e === n, i.append(t);
	}
	return i.value = n, i;
}
function S$4(e, t, n = !1) {
	let r = document.createElement(`button`);
	return r.type = `button`, r.textContent = e, r.setAttribute(`aria-label`, e), r.disabled = n, r.addEventListener(`click`, t), r;
}
function C$4(e) {
	let t = e instanceof HTMLElement ? e : e?.parentElement;
	for (; t != null;) {
		if (t.localName === `mark`) return t;
		t = t.parentElement ?? void 0;
	}
}
function w$4(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function T$4(e, t) {
	return typeof e == `string` ? e : t;
}
// node_modules/@kumwe/studio-rich-text/dist/studio-rich-text-editor.js
var StudioRichTextEditorFactory = class {
	#e;
	constructor(e = new c$8()) {
		this.#e = e;
	}
	async create(r) {
		let a = resolveRichTextProfile(r.profile ?? (r.containerType === void 0 ? `studio.rich-text/portable` : resolveContainerRichTextProfile(r.containerType))), o = parseRichTextDocument(r.value, a), c = r.readOnly === !0 || r.binding !== void 0 && r.binding.source.kind !== `static-value`, l = {}, u = Promise.resolve(), d = async () => {
			if (l.surface === void 0) return o;
			return o = parseRichTextDocument(await l.surface.read(), a);
		};
		return l.surface = await this.#e.mount({
			holder: r.holder,
			initialValue: o,
			onChange: () => {
				u = u.then(async () => {
					try {
						let e = await d();
						r.onChange?.({
							diagnostics: [],
							valid: !0,
							value: e
						});
					} catch {
						r.onChange?.({
							diagnostics: [s$9()],
							valid: !1,
							value: o
						});
					}
				});
			},
			...r.placeholder === void 0 ? {} : { placeholder: r.placeholder },
			readOnly: c
		}), {
			destroy: () => l.surface?.destroy(),
			focus: () => l.surface?.focus(),
			readOnly: c,
			replace: async (t) => {
				let n = parseRichTextDocument(t, a);
				await l.surface?.replace(n), o = n;
			},
			save: async () => {
				await u;
				try {
					return await d();
				} catch {
					return o;
				}
			}
		};
	}
};
function s$9() {
	return {
		code: `studio.rich-text/invalid-editor-state`,
		message: {
			defaultMessage: `The latest edit is not valid for this rich-text profile.`,
			key: `studio.rich-text/invalid-editor-state`
		},
		severity: `error`
	};
}
var c$8 = class {
	async mount(e) {
		let t = new (await (__vitePreload(async () => {
			const { default: __vite_default__ } = await import("./editorjs-1vUt7uLT.js");
			return { default: __vite_default__ };
		}, []))).default({
			data: l$9(e.initialValue),
			holder: e.holder,
			inlineToolbar: [
				`bold`,
				`italic`,
				`marker`
			],
			minHeight: 0,
			onChange: e.onChange,
			placeholder: e.placeholder ?? ``,
			readOnly: e.readOnly,
			tools: {
				...studioEditorJsTools(),
				marker: StudioMarkerTool
			}
		});
		return await t.isReady, {
			destroy: () => t.destroy(),
			focus: () => {
				t.caret?.focus(!0);
			},
			read: async () => u$7(await t.save()),
			replace: async (e) => t.render(l$9(e))
		};
	}
};
function l$9(e) {
	return {
		blocks: toStudioEditorJsBlocks(e),
		version: `2.31.6`
	};
}
function u$7(e) {
	return fromStudioEditorJsBlocks(e);
}
// node_modules/@kumwe/studio-rich-text/dist/strict-csp-surface.js
var StudioStrictCspRichTextSurfaceAdapter = class {
	mount(e) {
		return Promise.resolve(new i$11(e));
	}
};
var i$11 = class {
	#e = document.createElement(`div`);
	#t;
	#n = document.createElement(`section`);
	#r = [];
	constructor(e) {
		this.#t = e, this.#n.className = `studio-rich-text-strict-surface`, this.#n.dataset.studioRichTextSurface = `strict-csp`, this.#n.setAttribute(`aria-label`, e.readOnly ? `Rich text preview` : `Rich text editor`), this.#n.setAttribute(`role`, `region`), this.#e.className = `studio-rich-text-strict-blocks`, this.#e.addEventListener(`change`, this.#i), this.#e.addEventListener(`input`, this.#i), this.#l(e.initialValue), e.holder.replaceChildren(this.#n);
	}
	destroy() {
		this.#e.removeEventListener(`change`, this.#i), this.#e.removeEventListener(`input`, this.#i), this.#r = [], this.#n.remove();
	}
	focus() {
		let e = a$9(this.#e) ?? this.#n.querySelector(`select:not(:disabled)`);
		e === null ? (this.#n.tabIndex = -1, this.#n.focus()) : e.focus();
	}
	read() {
		return Promise.resolve(structuredClone(this.#m()));
	}
	replace(e) {
		return this.#l(e), Promise.resolve();
	}
	#i = () => {
		this.#t.onChange();
	};
	#a(e) {
		let t = this.#m();
		t.content.push(p$3(e)), this.#l(t), this.#t.onChange(), this.#c(t.content.length - 1);
	}
	#o(e, t) {
		let n = this.#m(), r = e + t;
		if (r < 0 || r >= n.content.length) return;
		let [i] = n.content.splice(e, 1);
		i !== void 0 && (n.content.splice(r, 0, i), this.#l(n), this.#t.onChange(), this.#c(r));
	}
	#s(e) {
		let t = this.#m();
		t.content.splice(e, 1), t.content.length === 0 && t.content.push(p$3(`paragraph`)), this.#l(t), this.#t.onChange(), this.#c(Math.min(e, t.content.length - 1));
	}
	#c(e) {
		let t = this.#e.querySelector(`[data-studio-rich-text-index="${String(e)}"]`);
		t !== null && a$9(t)?.focus();
	}
	#l(e) {
		let t = studioEditorJsTools(), i = toStudioEditorJsBlocks(e);
		this.#r = i.map((e) => ({
			tool: new t[e.type]({
				data: e.data,
				readOnly: this.#t.readOnly
			}),
			type: e.type
		})), this.#n.replaceChildren(), this.#t.readOnly || this.#n.append(this.#f()), this.#e.replaceChildren(...this.#r.map((e, t) => this.#u(e, t))), this.#n.append(this.#e), this.#t.readOnly || this.#n.append(this.#d());
	}
	#u(e, t) {
		let r = document.createElement(`section`), i = studioEditorJsTools()[e.type].toolbox.title;
		if (r.className = `studio-rich-text-strict-block`, r.dataset.studioRichTextIndex = String(t), r.setAttribute(`aria-label`, `${i} block ${String(t + 1)}`), r.setAttribute(`role`, `group`), r.append(e.tool.render()), !this.#t.readOnly && this.#r.length > 1) {
			let e = document.createElement(`div`);
			e.className = `studio-rich-text-strict-block-controls`, e.setAttribute(`aria-label`, `${i} block actions`), e.setAttribute(`role`, `toolbar`), e.append(o$7(`Move block up`, `↑`, () => this.#o(t, -1), t === 0), o$7(`Move block down`, `↓`, () => this.#o(t, 1), t === this.#r.length - 1), o$7(`Remove block`, `Remove`, () => this.#s(t))), r.append(e);
		}
		return r;
	}
	#d() {
		let e = studioEditorJsTools(), r = document.createElement(`details`), i = document.createElement(`summary`), a = this.#r.length === 1;
		i.textContent = a ? `Add or remove a text block` : `Add a text block`;
		let s = document.createElement(`div`), c = document.createElement(`select`);
		c.setAttribute(`aria-label`, `Rich text block type`), c.title = `Choose the type of text block to add`;
		for (let n of STUDIO_EDITOR_JS_TOOL_NAMES) {
			let t = document.createElement(`option`);
			t.textContent = e[n].toolbox.title, t.value = n, c.append(t);
		}
		return c.value = `paragraph`, s.className = `studio-rich-text-strict-insert`, s.setAttribute(`aria-label`, `Text blocks`), s.setAttribute(`role`, `toolbar`), s.append(c, o$7(`Add rich text block`, `Add`, () => {
			d$5(c.value) && this.#a(c.value);
		})), a && s.append(o$7(`Remove block`, `Remove`, () => this.#s(0))), r.append(i, s), r;
	}
	#f() {
		let e = document.createElement(`div`);
		e.className = `studio-rich-text-strict-toolbar`, e.setAttribute(`aria-label`, `Rich text tools`), e.setAttribute(`role`, `toolbar`);
		let t = s$8(), n = (e, n, r) => {
			let i = o$7(n, r, () => this.#p(e, f$3(t.value)));
			return i.dataset.format = e, i.addEventListener(`mousedown`, (e) => e.preventDefault()), i;
		}, r = document.createElement(`span`);
		return r.append(t, n(`highlight`, `Highlight selected text`, `Highlight`)), e.append(n(`bold`, `Bold selected text`, `B`), n(`italic`, `Italicize selected text`, `I`), n(`strike`, `Strike selected text`, `S`), n(`code`, `Format selected text as code`, `</>`), n(`hard-break`, `Insert line break`, `↵`), r), e;
	}
	#p(t, n = `accent`) {
		let r = editorSelection(this.#n);
		if (!r) return;
		let { range: i, selection: a } = r, o = c$7(i.startContainer, this.#n), s = c$7(i.endContainer, this.#n);
		if (o === void 0 || o !== s) return;
		if (t === `hard-break`) {
			i.deleteContents();
			let e = document.createElement(`br`);
			i.insertNode(e), i.setStartAfter(e), i.collapse(!0), a.removeAllRanges(), a.addRange(i), this.#t.onChange();
			return;
		}
		if (i.collapsed) return;
		let d = u$6(t), f = l$8(i.commonAncestorContainer, o, d);
		if (f !== void 0) {
			let e = f.parentNode;
			for (; f.firstChild !== null;) e?.insertBefore(f.firstChild, f);
			f.remove(), this.#t.onChange();
			return;
		}
		let p = document.createElement(d);
		t === `highlight` && (p.dataset.studioTone = n), p.append(i.extractContents()), i.insertNode(p), i.selectNodeContents(p), a.removeAllRanges(), a.addRange(i), this.#t.onChange();
	}
	#m() {
		return {
			content: this.#r.map((e) => e.tool.save().node),
			type: `doc`
		};
	}
};
function a$9(e) {
	return e.querySelector(`[contenteditable="true"], textarea:not(:disabled)`) ?? e.querySelector(`input:not(:disabled), select:not(:disabled)`) ?? e.querySelector(`button:not(:disabled)`);
}
function o$7(e, t, n, r = !1) {
	let i = document.createElement(`button`);
	return i.disabled = r, i.textContent = t, i.title = e, i.type = `button`, i.setAttribute(`aria-label`, e), i.addEventListener(`click`, n), i;
}
function s$8() {
	let e = document.createElement(`select`);
	e.setAttribute(`aria-label`, `Highlight tone`), e.title = `Choose a highlight color, then select text and click Highlight`;
	for (let t of [
		`accent`,
		`info`,
		`success`,
		`warning`,
		`danger`
	]) {
		let n = document.createElement(`option`);
		n.textContent = t, n.value = t, e.append(n);
	}
	return e;
}
function c$7(e, t) {
	let n = e instanceof HTMLElement ? e : e.parentElement;
	for (; n !== null;) {
		if (n.getAttribute(`contenteditable`) === `true`) return n;
		if (n === t) return;
		n = n.parentElement;
	}
}
function l$8(e, t, n) {
	let r = e instanceof HTMLElement ? e : e.parentElement;
	for (; r !== null && r !== t;) {
		if (r.localName === n) return r;
		r = r.parentElement;
	}
}
function u$6(e) {
	return e === `bold` ? `strong` : e === `italic` ? `em` : e === `strike` ? `s` : e === `code` ? `code` : `mark`;
}
function d$5(e) {
	return STUDIO_EDITOR_JS_TOOL_NAMES.some((t) => t === e);
}
function f$3(e) {
	return [
		`accent`,
		`danger`,
		`info`,
		`success`,
		`warning`
	].includes(e) ? e : `accent`;
}
function p$3(e) {
	switch (e) {
		case `callout`: return {
			attrs: { tone: `info` },
			content: [{ type: `paragraph` }],
			type: `callout`
		};
		case `checklist`: return {
			content: [{
				attrs: {
					checked: !1,
					level: 0
				},
				type: `checklistItem`
			}],
			type: `checklist`
		};
		case `code`: return {
			attrs: { language: `text` },
			type: `codeBlock`
		};
		case `delimiter`: return { type: `horizontalRule` };
		case `header`: return {
			attrs: { level: 2 },
			type: `heading`
		};
		case `list`: return {
			content: [{
				content: [{ type: `paragraph` }],
				type: `listItem`
			}],
			type: `bulletList`
		};
		case `paragraph`: return { type: `paragraph` };
		case `quote`: return {
			content: [{ type: `paragraph` }],
			type: `blockquote`
		};
		case `table`: return {
			attrs: { header: !1 },
			content: [{
				content: [{ type: `tableCell` }, { type: `tableCell` }],
				type: `tableRow`
			}, {
				content: [{ type: `tableCell` }, { type: `tableCell` }],
				type: `tableRow`
			}],
			type: `table`
		};
	}
}
// node_modules/@kumwe/studio-rich-text/dist/index.js
var e$5 = Object.freeze([
	`bold`,
	`code`,
	`highlight`,
	`italic`,
	`strike`
]);
var t$5 = Object.freeze([
	`blockquote`,
	`bulletList`,
	`callout`,
	`checklist`,
	`checklistItem`,
	`codeBlock`,
	`doc`,
	`hardBreak`,
	`heading`,
	`horizontalRule`,
	`listItem`,
	`orderedList`,
	`paragraph`,
	`table`,
	`tableCell`,
	`tableRow`,
	`text`
]);
var n$11 = Object.freeze([
	2,
	3,
	4
]);
var r$11 = 1048576;
var i$10 = 2e4;
var a$8 = e$5.length;
var o$6 = Object.freeze({
	maximumDepth: 128,
	maximumDocumentBytes: 0xa00000,
	maximumMarks: 4e5,
	maximumMarksPerNode: e$5.length,
	maximumNodes: 1e5,
	maximumTextLength: 0xa00000
});
var s$7 = Object.freeze({
	maximumDepth: 32,
	maximumItemsPerArray: 1e4,
	maximumPropertiesPerObject: 1e3,
	maximumStringLength: 1048576,
	maximumTotalBytes: o$6.maximumDocumentBytes
});
var DEFAULT_RICH_TEXT_ATTRIBUTE_LIMITS = Object.freeze({
	maximumDepth: 8,
	maximumItemsPerArray: 256,
	maximumPropertiesPerObject: 64,
	maximumStringLength: 4096,
	maximumTotalBytes: 65536
});
var DEFAULT_RICH_TEXT_PROFILE = Object.freeze({
	allowedAttributes: Object.freeze({
		callout: Object.freeze([`tone`]),
		checklistItem: Object.freeze([`checked`, `level`]),
		codeBlock: Object.freeze([`language`]),
		heading: Object.freeze([`level`]),
		"mark:highlight": Object.freeze([`tone`]),
		orderedList: Object.freeze([`start`]),
		table: Object.freeze([`header`])
	}),
	allowedMarks: e$5,
	allowedNodes: t$5,
	attributeLimits: DEFAULT_RICH_TEXT_ATTRIBUTE_LIMITS,
	headingLevels: n$11,
	maximumDepth: 32,
	maximumDocumentBytes: r$11,
	maximumMarks: i$10,
	maximumMarksPerNode: a$8,
	maximumNodes: 5e3,
	maximumTextLength: 25e4
});
function parseRichTextDocument(e, t = DEFAULT_RICH_TEXT_PROFILE) {
	z$1(t);
	let n = f$2(e, `$`, 1, t, H$1(t), {
		attributeBytes: 0,
		markCount: 0,
		nodeCount: 0,
		textLength: 0
	});
	if (n.type !== `doc`) throw TypeError(`Rich-text document root must have type "doc".`);
	let r = {
		...n,
		content: n.content ?? [],
		type: `doc`
	};
	if (I$1(JSON.stringify(r)) > V$1(t)) throw RangeError(`Rich-text document exceeds its total-byte limit.`);
	return r;
}
function f$2(e, t, n, r, o, s) {
	if (!R$1(e) || (P$1(e, t, [
		`attrs`,
		`content`,
		`marks`,
		`text`,
		`type`
	]), typeof e.type != `string` || e.type.length === 0)) throw TypeError(`${t} must be a rich-text node with a non-empty type.`);
	if (!r.allowedNodes.includes(e.type)) throw TypeError(`${t} uses disallowed node type "${e.type}".`);
	if (n > r.maximumDepth) throw RangeError(`${t} exceeds the rich-text depth limit.`);
	if (s.nodeCount += 1, s.nodeCount > r.maximumNodes) throw RangeError(`Rich-text document exceeds its node limit.`);
	let c = { type: e.type };
	if (e.text !== void 0) {
		if (typeof e.text != `string`) throw TypeError(`${t}.text must be a string.`);
		if (c.text = e.text, s.textLength += e.text.length, s.textLength > r.maximumTextLength) throw RangeError(`Rich-text document exceeds its text-length limit.`);
	}
	if (e.attrs !== void 0 && (c.attrs = E$2(e.attrs, `${t}.attrs`, e.type, r, o, s)), e.content !== void 0) {
		if (!Array.isArray(e.content)) throw TypeError(`${t}.content must be an array.`);
		N$1(e.content, `${t}.content`), c.content = e.content.map((e, i) => f$2(e, `${t}.content[${i}]`, n + 1, r, o, s));
	}
	if (e.marks !== void 0) {
		if (!Array.isArray(e.marks)) throw TypeError(`${t}.marks must be an array.`);
		N$1(e.marks, `${t}.marks`);
		let n = r.maximumMarksPerNode ?? a$8, l = r.maximumMarks ?? i$10;
		if (e.marks.length > n) throw RangeError(`${t}.marks exceeds the per-node mark limit.`);
		if (s.markCount + e.marks.length > l) throw RangeError(`Rich-text document exceeds its aggregate mark limit.`);
		s.markCount += e.marks.length, c.marks = e.marks.map((e, n) => p$2(e, `${t}.marks[${n}]`, r, o, s)), h$2(c.marks, `${t}.marks`);
	}
	return m$2(c, t, r), c;
}
function p$2(e, t, n, r, i) {
	if (!R$1(e) || (P$1(e, t, [`attrs`, `type`]), typeof e.type != `string` || e.type.length === 0)) throw TypeError(`${t} must be a mark with a non-empty type.`);
	if (!n.allowedMarks.includes(e.type)) throw TypeError(`${t} uses disallowed mark type "${e.type}".`);
	let a = { type: e.type };
	if (e.attrs !== void 0 && (a.attrs = E$2(e.attrs, `${t}.attrs`, `mark:${e.type}`, n, r, i)), a.type === `highlight`) {
		let e = a.attrs?.tone;
		if (typeof e != `string` || ![
			`accent`,
			`danger`,
			`info`,
			`success`,
			`warning`
		].includes(e)) throw TypeError(`${t}.attrs.tone must be a configured highlight tone.`);
	} else if (a.attrs !== void 0) throw TypeError(`${t} cannot carry attributes in the portable rich-text grammar.`);
	return a;
}
function m$2(e, t, r) {
	switch (e.type) {
		case `doc`:
			if (C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), e.content === void 0 || e.content.length === 0) throw TypeError(`${t}.content must contain at least one block node.`);
			w$3(e.content, t, g$2);
			break;
		case `text`:
			if (C$3(e, t, [`attrs`, `content`]), e.text === void 0) throw TypeError(`${t}.text is required for a text node.`);
			if (e.text.length === 0) throw TypeError(`${t}.text cannot be empty.`);
			break;
		case `paragraph`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), w$3(e.content ?? [], t, _$3);
			break;
		case `heading`: {
			C$3(e, t, [`marks`, `text`]), w$3(e.content ?? [], t, _$3);
			let i = e.attrs?.level, a = r.headingLevels ?? n$11;
			if (typeof i != `number` || !Number.isInteger(i) || !a.includes(i)) throw TypeError(`${t}.attrs.level must be a configured heading level.`);
			break;
		}
		case `orderedList`: {
			C$3(e, t, [`marks`, `text`]), T$3(e.content, t, v$3);
			let n = e.attrs?.start;
			if (n !== void 0 && (!Number.isSafeInteger(n) || Number(n) < 1)) throw TypeError(`${t}.attrs.start must be a positive integer.`);
			break;
		}
		case `bulletList`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$3(e.content, t, v$3);
			break;
		case `listItem`:
			if (C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$3(e.content, t, g$2), e.content?.[0]?.type !== `paragraph`) throw TypeError(`${t}.content must begin with a paragraph node.`);
			break;
		case `blockquote`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$3(e.content, t, g$2);
			break;
		case `callout`:
			if (C$3(e, t, [`marks`, `text`]), T$3(e.content, t, g$2), typeof e.attrs?.tone != `string` || ![
				`danger`,
				`info`,
				`success`,
				`warning`
			].includes(e.attrs.tone)) throw TypeError(`${t}.attrs.tone must be a configured callout tone.`);
			break;
		case `checklist`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$3(e.content, t, y$3);
			break;
		case `checklistItem`:
			if (C$3(e, t, [`marks`, `text`]), w$3(e.content ?? [], t, _$3), typeof e.attrs?.checked != `boolean`) throw TypeError(`${t}.attrs.checked must be a boolean.`);
			if (!Number.isSafeInteger(e.attrs.level) || Number(e.attrs.level) < 0 || Number(e.attrs.level) > 4) throw TypeError(`${t}.attrs.level must be an integer from zero through four.`);
			break;
		case `table`:
			if (C$3(e, t, [`marks`, `text`]), T$3(e.content, t, b$3), typeof e.attrs?.header != `boolean`) throw TypeError(`${t}.attrs.header must be a boolean.`);
			S$3(e.content, t);
			break;
		case `tableRow`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$3(e.content, t, x$3);
			break;
		case `tableCell`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), w$3(e.content ?? [], t, _$3);
			break;
		case `codeBlock`:
			if (C$3(e, t, [`content`, `marks`]), e.text === void 0) throw TypeError(`${t}.text is required for a code block.`);
			if (typeof e.attrs?.language != `string` || !/^[A-Za-z0-9][A-Za-z0-9+_.#-]{0,63}$/u.test(e.attrs.language)) throw TypeError(`${t}.attrs.language must be a bounded language identifier.`);
			break;
		case `hardBreak`:
		case `horizontalRule`:
			C$3(e, t, [
				`attrs`,
				`content`,
				`marks`,
				`text`
			]);
			break;
		default: throw TypeError(`${t} uses a node without a portable grammar.`);
	}
}
function h$2(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (n.has(r.type)) throw TypeError(`${t} cannot contain duplicate ${r.type} marks.`);
		n.add(r.type);
	}
	if (n.has(`code`) && n.size > 1) throw TypeError(`${t} cannot combine code with another mark.`);
}
var g$2 = /* @__PURE__ */ new Set([
	`blockquote`,
	`bulletList`,
	`callout`,
	`checklist`,
	`codeBlock`,
	`heading`,
	`horizontalRule`,
	`orderedList`,
	`paragraph`,
	`table`
]);
var _$3 = /* @__PURE__ */ new Set([`hardBreak`, `text`]);
var v$3 = /* @__PURE__ */ new Set([`listItem`]);
var y$3 = /* @__PURE__ */ new Set([`checklistItem`]);
var b$3 = /* @__PURE__ */ new Set([`tableRow`]);
var x$3 = /* @__PURE__ */ new Set([`tableCell`]);
function S$3(e, t) {
	let n = e?.[0]?.content?.length ?? 0, r = e?.findIndex((e) => e.content?.length !== n) ?? -1;
	if (n < 1 || r >= 0) throw TypeError(`${t}.content must be a non-empty rectangular table.`);
}
function C$3(e, t, n) {
	let r = n.find((t) => e[t] !== void 0);
	if (r !== void 0) throw TypeError(`${t}.${r} is not valid on a ${e.type} node.`);
}
function w$3(e, t, n) {
	let r = e.findIndex((e) => !n.has(e.type));
	if (r >= 0) throw TypeError(`${t}.content[${r}] is not valid inside this node.`);
}
function T$3(e, t, n) {
	if (e === void 0 || e.length === 0) throw TypeError(`${t}.content must contain at least one child node.`);
	w$3(e, t, n);
}
function E$2(e, t, n, r, i, a) {
	let o = D$2(e, t, 1, i, a), s = r.allowedAttributes[n] ?? [];
	for (let e of Object.keys(o)) if (!s.includes(e)) throw TypeError(`${t}.${e} is not allowed for ${n}.`);
	return o;
}
function D$2(e, t, n, r, i) {
	if (!R$1(e)) throw TypeError(`${t} must be an object.`);
	A$2(n, t, r);
	let a = Object.entries(e);
	if (a.length > r.maximumPropertiesPerObject) throw RangeError(`${t} exceeds the attribute property limit.`);
	k$2(i, r, 2);
	let o = {};
	for (let [e, [s, c]] of a.entries()) j$2(s, t, r), k$2(i, r, (e === 0 ? 0 : 1) + F$1(s) + 1), o[s] = O$2(c, `${t}.${s}`, n + 1, r, i);
	return o;
}
function O$2(e, t, n, r, i) {
	if (typeof e == `string`) {
		if (e.length > r.maximumStringLength) throw RangeError(`${t} exceeds the attribute string limit.`);
		return k$2(i, r, F$1(e)), e;
	}
	if (e === null || typeof e == `boolean` || typeof e == `number` && Number.isFinite(e)) return k$2(i, r, F$1(e)), e;
	if (Array.isArray(e)) return A$2(n, t, r), M$1(e, t, r), k$2(i, r, 2), e.map((e, a) => (a > 0 && k$2(i, r, 1), O$2(e, `${t}[${a}]`, n + 1, r, i)));
	if (R$1(e)) return D$2(e, t, n, r, i);
	throw TypeError(`${t} is not JSON-compatible.`);
}
function k$2(e, t, n) {
	if (e.attributeBytes += n, e.attributeBytes > t.maximumTotalBytes) throw RangeError(`Rich-text attributes exceed the total-byte limit.`);
}
function A$2(e, t, n) {
	if (e > n.maximumDepth) throw RangeError(`${t} exceeds the attribute depth limit.`);
}
function j$2(e, t, n) {
	if (e === `__proto__` || e === `constructor` || e === `prototype`) throw TypeError(`${t}.${e} is a forbidden object key.`);
	if (e.length > n.maximumStringLength) throw RangeError(`${t} contains an attribute key that exceeds the string limit.`);
}
function M$1(e, t, n) {
	if (e.length > n.maximumItemsPerArray) throw RangeError(`${t} exceeds the attribute item limit.`);
	let r = Object.keys(e);
	for (let e of r) if (e === `__proto__` || e === `constructor` || e === `prototype`) throw TypeError(`${t}.${e} is a forbidden object key.`);
	if (r.length !== e.length || r.some((e, t) => e !== String(t))) throw TypeError(`${t} must be a dense JSON array without extra properties.`);
}
function N$1(e, t) {
	if (Object.getPrototypeOf(e) !== Array.prototype || Object.getOwnPropertySymbols(e).length) throw TypeError(`${t} must be a dense JSON array without extra properties.`);
	let n = Object.getOwnPropertyNames(e);
	if (n.length !== e.length + 1 || n[e.length] !== `length` || n.slice(0, -1).some((e, t) => e !== String(t))) throw TypeError(`${t} must be a dense JSON array without extra properties.`);
}
function P$1(e, t, n) {
	let r = new Set(n), i = Object.keys(e).find((e) => !r.has(e));
	if (i !== void 0) throw TypeError(`${t}.${i} is not a recognized rich-text key.`);
}
function F$1(e) {
	let t = JSON.stringify(e);
	if (t === void 0) throw TypeError(`Attribute value is not JSON-compatible.`);
	return I$1(t);
}
function I$1(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (r <= 127) t += 1;
		else if (r <= 2047) t += 2;
		else if (r >= 55296 && r <= 56319) {
			let r = e.charCodeAt(n + 1);
			r >= 56320 && r <= 57343 ? (t += 4, n += 1) : t += 3;
		} else t += 3;
	}
	return t;
}
function R$1(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function z$1(r) {
	for (let [e, t] of [
		[`maximumDepth`, r.maximumDepth],
		[`maximumNodes`, r.maximumNodes],
		[`maximumTextLength`, r.maximumTextLength]
	]) B$1(e, t, o$6[e]);
	for (let [e, t] of [
		[`maximumDocumentBytes`, V$1(r)],
		[`maximumMarks`, r.maximumMarks ?? i$10],
		[`maximumMarksPerNode`, r.maximumMarksPerNode ?? a$8]
	]) B$1(e, t, o$6[e]);
	if ((r.maximumMarksPerNode ?? a$8) > (r.maximumMarks ?? i$10)) throw RangeError(`maximumMarksPerNode cannot exceed maximumMarks.`);
	if (!r.allowedNodes.includes(`doc`) || !r.allowedNodes.includes(`text`)) throw TypeError(`Rich-text profile must allow doc and text nodes.`);
	if (new Set(r.allowedNodes).size !== r.allowedNodes.length) throw TypeError(`Rich-text profile node names must be unique.`);
	if (new Set(r.allowedMarks).size !== r.allowedMarks.length) throw TypeError(`Rich-text profile mark names must be unique.`);
	let s = r.allowedNodes.find((e) => !t$5.includes(e));
	if (s !== void 0) throw TypeError(`Rich-text profile node "${s}" has no portable grammar.`);
	let c = r.allowedMarks.find((t) => !e$5.includes(t));
	if (c !== void 0) throw TypeError(`Rich-text profile mark "${c}" has no portable grammar.`);
	(function(e) {
		if (e.length === 0 || new Set(e).size !== e.length || e.some((e) => !Number.isInteger(e) || e < 1 || e > 6)) throw RangeError(`headingLevels must contain unique integer levels from 1 through 6.`);
	})(r.headingLevels ?? n$11), H$1(r);
}
function B$1(e, t, n) {
	if (!Number.isInteger(t) || t < 1) throw RangeError(`${e} must be a positive integer.`);
	if (t > n) throw RangeError(`${e} exceeds the immutable safety ceiling of ${n}.`);
}
function V$1(e) {
	return e.maximumDocumentBytes ?? r$11;
}
function H$1(e) {
	let t = {
		...DEFAULT_RICH_TEXT_ATTRIBUTE_LIMITS,
		...e.attributeLimits
	};
	for (let [e, n] of Object.entries(t)) B$1(e, n, s$7[e]);
	return t;
}
var STUDIO_CARD_ICONS = Object.freeze({
	"card-boxes": `M12 2l5 3v5l-5 3-5-3V5zM7 5l5 3 5-3m-5 3v5M7 10l-5 3v6l5 3 5-3 5 3 5-3v-6l-5-3M2 13l5 3 5-3 5 3 5-3M7 16v6m5-9v6m5-3v6`,
	"card-cube": `M12 2l9 5v10l-9 5-9-5V7zM12 6l5.5 3v6L12 18l-5.5-3V9zM6.5 9l5.5 3 5.5-3M12 12v6`,
	"card-puzzle": `M9 3h6v4a2.5 2.5 0 1 1 3 3h4v6h-4a2.5 2.5 0 1 1-3 3v3H9v-3a2.5 2.5 0 1 1-3-3H2v-6h4a2.5 2.5 0 1 1 3-3z`,
	"card-code": `M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18`,
	"card-star": `M12 2l3 6.5 7 .9-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-.9z`,
	"card-heart": `M12 21 3.7 13a5.8 5.8 0 0 1 8.3-8 5.8 5.8 0 0 1 8.3 8z`,
	"card-check": `M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M7 12l3 3 7-7`,
	"card-globe": `M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20`,
	"card-arrow": `M3 12h18m-7-7 7 7-7 7`
});
function isStudioCardIconName(e) {
	return typeof e == `string` && Object.hasOwn(STUDIO_CARD_ICONS, e);
}
function studioCardIcon(t) {
	let n = t.slots.actions?.[0];
	return t.type === CORE_PRODUCTION_BLOCK_TYPES.card && n?.type === CORE_PRODUCTION_BLOCK_TYPES.icon && n.properties.decorative === !0 && isStudioCardIconName(n.properties.name) ? n : void 0;
}
// node_modules/@kumwe/studio-renderer-web/dist/safe-markup.js
var e$4 = new Set(`a.abbr.blockquote.br.code.del.em.h2.h3.h4.h5.h6.hr.li.mark.ol.p.pre.strong.sub.sup.table.tbody.td.th.thead.tr.ul`.split(`.`));
var t$3 = /* @__PURE__ */ new Set([`br`, `hr`]);
var n$10 = /* @__PURE__ */ new Set([
	`aria-label`,
	`dir`,
	`lang`,
	`title`
]);
var r$10 = Object.freeze({
	a: /* @__PURE__ */ new Set([`href`]),
	ol: /* @__PURE__ */ new Set([`start`]),
	td: /* @__PURE__ */ new Set([`colspan`, `rowspan`]),
	th: /* @__PURE__ */ new Set([
		`colspan`,
		`rowspan`,
		`scope`
	])
});
function renderSafeMarkupFragment(e) {
	if (!/^[a-z][a-z0-9.-]{0,126}\/[a-z][a-z0-9.-]{0,126}$/u.test(e.policy)) throw TypeError(`Safe markup requires a qualified policy identifier.`);
	return e.nodes.map((e) => i$9(e, 1)).join(``);
}
function i$9(e, t) {
	if (t > 64) throw RangeError(`Safe markup exceeds 64 levels.`);
	return e.kind === `text` ? escapeHtml(e.value) : a$7(e, t);
}
function a$7(a, o) {
	if (!e$4.has(a.tag)) throw TypeError(`Safe markup tag ${a.tag} is not allowed.`);
	if (a.children.length > 1e4) throw RangeError(`Safe markup element exceeds its child limit.`);
	let s = r$10[a.tag] ?? /* @__PURE__ */ new Set(), c = Object.entries(a.attributes ?? {}).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => {
		if (!n$10.has(e) && !s.has(e)) throw TypeError(`Attribute ${e} is not allowed on ${a.tag}.`);
		if (e === `href` && !(t.startsWith(`/`) || t.startsWith(`#`) || /^https:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?(?:[/#?]|$)/u.test(t))) throw TypeError(`Safe markup link uses a forbidden URL.`);
		return ` ${e}="${escapeAttribute(t)}"`;
	}).join(``);
	if (t$3.has(a.tag)) {
		if (a.children.length > 0) throw TypeError(`Void tag ${a.tag} cannot have children.`);
		return `<${a.tag}${c}>`;
	}
	return `<${a.tag}${c}>${a.children.map((e) => i$9(e, o + 1)).join(``)}</${a.tag}>`;
}
function escapeHtml(e) {
	return e.replaceAll(`&`, `&amp;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`);
}
function escapeAttribute(e) {
	return escapeHtml(e).replaceAll(`"`, `&quot;`).replaceAll(`'`, `&#39;`);
}
// node_modules/@kumwe/studio-renderer-web/dist/typography.js
var n$9 = `[data-studio-part=heading]`;
var r$9 = `[data-studio-part=content]`;
var i$8 = `:is(a,span)[data-studio-part=action]:only-child`;
var a$6 = /* @__PURE__ */ new Map([
	[CORE_PRODUCTION_BLOCK_TYPES.heading, { heading: n$9 }],
	[CORE_PRODUCTION_BLOCK_TYPES.richText, { body: r$9 }],
	[CORE_PRODUCTION_BLOCK_TYPES.card, {
		heading: `article>${n$9}`,
		body: `article>${r$9}`
	}],
	[CORE_PRODUCTION_BLOCK_TYPES.callout, {
		heading: `aside>${n$9}`,
		body: `aside>${r$9}`
	}],
	[CORE_PRODUCTION_BLOCK_TYPES.notice, {
		heading: `aside>${n$9}`,
		body: `aside>${r$9}`
	}],
	[CORE_PRODUCTION_BLOCK_TYPES.article, { heading: `article>${n$9}` }],
	[CORE_PRODUCTION_BLOCK_TYPES.accordionItem, { heading: `details>summary` }],
	[CORE_PRODUCTION_BLOCK_TYPES.tab, { heading: `section>${n$9}` }],
	[CORE_PRODUCTION_BLOCK_TYPES.callToAction, { body: i$8 }],
	[CORE_PRODUCTION_BLOCK_TYPES.attachment, { body: i$8 }],
	[CORE_PRODUCTION_BLOCK_TYPES.badge, { body: `[data-studio-badge]` }],
	[CORE_PRODUCTION_BLOCK_TYPES.label, { body: `[data-studio-label]` }]
]);
var STUDIO_FONT_STACKS = Object.freeze({
	system: `system-ui,sans-serif`,
	sans: `Arial,Helvetica,sans-serif`,
	serif: `Georgia,serif`,
	classic: `"Times New Roman",Times,serif`,
	mono: `ui-monospace,monospace`,
	inter: `Inter,sans-serif`,
	urbanist: `Urbanist,sans-serif`,
	roboto: `Roboto,sans-serif`,
	lato: `Lato,sans-serif`,
	montserrat: `Montserrat,sans-serif`,
	opensans: `"Open Sans",sans-serif`,
	poppins: `Poppins,sans-serif`,
	raleway: `Raleway,sans-serif`,
	merriweather: `Merriweather,serif`,
	nunito: `Nunito,sans-serif`,
	verdana: `Verdana,sans-serif`,
	trebuchet: `"Trebuchet MS",sans-serif`,
	tahoma: `Tahoma,sans-serif`,
	garamond: `Garamond,serif`
});
var o$5 = {
	regular: 400,
	medium: 500,
	bold: 700
};
var s$6 = [`heading`, `body`];
function studioTextParts(e) {
	let t = a$6.get(e);
	return t === void 0 ? [] : s$6.filter((e) => t[e] !== void 0);
}
function validTypography(e) {
	if (e !== void 0) try {
		return parseStudioTypography(e);
	} catch {}
}
function studioTextLevel(t, n) {
	if (n === `body`) return `body`;
	if (!t || t.type === CORE_PRODUCTION_BLOCK_TYPES.article) return `h2`;
	if (t.type !== CORE_PRODUCTION_BLOCK_TYPES.heading) return `h3`;
	let r = t.properties.level;
	return typeof r == `number` && Number.isInteger(r) && r >= 1 && r <= 6 ? `h${r}` : `h2`;
}
function c$6(e, t) {
	return e === "default" || e === `secondary` || e === `tertiary` ? t(e) ?? t(`default`) : e;
}
function l$7(e, t, n, r = !1) {
	let { ruleColor: i = `currentColor`, ruleGap: a = 12, ruleLength: o = 100, ruleWidth: s = 2 } = n ?? {}, c = `content:"";display:inline-block;vertical-align:middle;background:${i}`;
	if (t === `line`) {
		let t = `${c};position:relative;inline-size:${o}%;block-size:${s}px`;
		return `${e}{overflow:clip}${e}::before{${t};margin-inline:-${o}% 0;inset-inline-end:${a}px}${e}::after{${t};margin-inline-end:-${o}%;inset-inline-start:${a}px}`;
	}
	return t === `bullet` ? `${e}::before{${c};position:static;inline-size:${s}px;block-size:${o / 100}em;margin-inline:0 ${a}px}` + (r ? `${e}::after{content:none}` : ``) : r ? `${e}::before,${e}::after{content:none}` : ``;
}
function u$5(e, t) {
	let n = [], r = c$6(e.color, (e) => t?.[e]?.color), i = c$6(e.font, (e) => t?.[e]?.font);
	return r !== void 0 && n.push(`color:${r}`), i !== void 0 && n.push(`font-family:${STUDIO_FONT_STACKS[i]}`), e.style !== void 0 && n.push(`font-style:${e.style}`), e.weight !== void 0 && n.push(`font-weight:${o$5[e.weight]}`), n;
}
function d$4(e) {
	return `text-decoration:` + (e === `line` || e === `bullet` ? `none` : e);
}
function typographyCss(e, t, n, i) {
	let o = a$6.get(e.type);
	if (o === void 0) return ``;
	let f = validTypography(e.typography), p = ``;
	for (let a of s$6) {
		let s = o[a];
		if (s === void 0) continue;
		let m = {
			...n?.[a],
			...f?.[a]
		}, h = i?.typography?.[studioTextLevel(e, a)], g = u$5(m, h), _ = c$6(m.decoration, (e) => h?.[e]?.decoration);
		if (_ !== void 0 && g.push(d$4(_)), !g.length) continue;
		let v = `${t}>${s}`;
		p += v;
		let y = s.endsWith(r$9);
		if (y && (p += `,${v} *:is(p,li,h1,h2,h3,h4,h5,h6,blockquote,td,th)`), p += `{${g.join(`;`)}}`, _ !== void 0) {
			let e = (y ? Object.values(i?.typography ?? {}) : [h]).some((e) => e?.default?.decoration === `line` || e?.default?.decoration === `bullet`), t = y ? `:is(${v}:not(:has(*)):not(:empty),${v} :is(p,h1,h2,h3,h4,h5,h6,li:not(:has(p))))` : v;
			p += l$7(t, _, h, e);
		}
	}
	return p;
}
function siteTypographyCss(e) {
	let t = ``, n = `[data-studio-site]`, r = `${n}:is([data-studio-block],[data-studio-bar])`;
	for (let i of [
		`body`,
		`h1`,
		`h2`,
		`h3`,
		`h4`,
		`h5`,
		`h6`
	]) {
		let a = e.typography?.[i];
		if (!a) continue;
		let { size: o, mobileSize: s, tabletSize: c, letterSpacing: f, lineHeight: p } = a, m = u$5({
			...a.default,
			...a
		});
		o !== void 0 && m.push(`font-size:${o}px`), f !== void 0 && m.push(`letter-spacing:${f}px`), p !== void 0 && m.push(`line-height:${p}`);
		let h = i === `body` ? `${n},${r} :is(p,li,td,th,blockquote)` : `${r} ${i === `h3` ? `:is(h3,[data-studio-block=accordion-item]>details>summary)` : i}`;
		m.length && (t += `${h}{${m.join(`;`)}}`);
		let g = a.default?.decoration;
		if (g !== void 0) {
			let e = i === `body` ? `${r} :is(p,li:not(:has(p)):not(nav *),[data-studio-site-text],:where(:is(article,aside)>[data-studio-part=content]:not(:has(*)):not(:empty)),[data-studio-label],[data-studio-badge],a[data-studio-part=action],span[data-studio-part=action])` : h;
			t += `${e}{${d$4(g)}}` + l$7(e, g, a);
		}
		c !== void 0 && (t += `@media (width>=48rem){@media (width<75rem){${h}{font-size:${c}px}}}`), s !== void 0 && (t += `@media (width<48rem){${h}{font-size:${s}px}}`);
	}
	return t;
}
// node_modules/@kumwe/studio-renderer-web/dist/site-style.js
var r$8 = {
	none: `none`,
	soft: `0 4px 16px #0002`,
	strong: `0 10px 32px #0005`
};
function surfaceCss(e, t) {
	if (!t) return ``;
	let { color: n, background: i, padding: a, radius: o, borderColor: s, borderWidth: c, borderStyle: l, shadow: u, align: d, transform: f, letterSpacing: p } = t, m = [];
	return n !== void 0 && m.push(`color:${n}`), i !== void 0 && m.push(`background:${i}`), a !== void 0 && m.push(`padding:${a}px`), o !== void 0 && m.push(`border-radius:${o}px`), (c !== void 0 || s !== void 0 || l !== void 0) && m.push(`border:${c ?? 1}px ${l ?? `solid`} ${s ?? `currentColor`}`), u !== void 0 && m.push(`box-shadow:${r$8[u]}`), d && m.push(`text-align:${d}`), f && m.push(`text-transform:${f}`), p !== void 0 && m.push(`letter-spacing:${p}px`), m.length ? `${e}{${m.join(`;`)}}` : ``;
}
function i$7(e, t) {
	let n = `${e}[data-studio-bar]`, r = t?.align;
	return surfaceCss(n, t) + (r ? `${n}{justify-content:${r}}` : ``);
}
function siteCss(e, t = !1) {
	let r = `[data-studio-site]`, a = siteTypographyCss(e);
	if (e.contentWidth !== void 0 && (a += `${r}{max-inline-size:${e.contentWidth}px;box-sizing:border-box}${r}:not([data-studio-margin]){margin-inline:auto}`), e.background && (a += `${r}[data-studio-block]:where(:not([data-studio-inverse=true]):not([data-studio-card])),[data-studio-bar]{background:${e.background}}`), e.link && (a += `${r} a[href]{color:${e.link}}`), t || e.header || e.footer || e.menu?.length || e.modules?.length || e.headerBlocks?.length || e.footerBlocks?.length) {
		let t = `[data-studio-bar]`, n = t + `>nav`;
		if (a += `${t}{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:1rem;gap:1rem;overflow-wrap:anywhere}${t}>[data-studio-block]{flex:0 1 100%}${n} ul{display:flex;flex-wrap:wrap;gap:1rem;list-style:none;padding:0;margin:0}${n} summary{cursor:pointer}${t}>hr{flex:0 0 100%;border:0;border-block-start:1px solid;margin:0}${t}>h2{margin:0;min-inline-size:0;flex:1 1 auto}`, a += i$7(`header`, e.headerStyle) + i$7(`footer`, e.footerStyle), e.modules?.some((e) => e.kind === `button`)) {
			let n = `${t}>a[data-studio-site-button]`;
			a += `${n}{display:inline-block;text-decoration:none;border-radius:.45em;padding:.65em 1.15em;background:var(--studio-action-background,#2453bd);color:var(--studio-action-color,#fff)}`, a += surfaceCss(n, e.button);
		}
		e.mobileMenu !== `wrap` && e.menu?.length && (a += `${n}>ul{display:none}${n} details ul{display:grid;margin-block-start:1rem}@media (width>=48rem){${n} details{display:none}${n}>ul{display:flex}}`);
	}
	let o = `${r} nav[aria-label]`;
	return a += surfaceCss(o, e.navigation), e.navigation?.color && (a += `${o} :is(li,a,button){color:${e.navigation.color}}`), e.navigation?.align && (a += `${o}{flex:1 1 auto}${o} ul{justify-content:${e.navigation.align}}`), a += surfaceCss(`${r} form input`, e.form), a += surfaceCss(`${r} button`, e.button);
}
function a$5({ kind: n, label: r, url: i }) {
	let a = escapeHtml(r ?? ``);
	switch (n) {
		case `text`: return `<span data-studio-site-text>${a}</span>`;
		case `heading`: return `<h2>${a}</h2>`;
		case `divider`: return `<hr>`;
		case `link`:
		case `button`: return `<a${n === `button` ? ` data-studio-site-button` : ``} href="${escapeAttribute(i ?? ``)}">${a}</a>`;
	}
}
function siteBar(n, r, i, o) {
	let s = n.menuPosition ?? `header`, c = n[r], l = n.modules?.filter((e) => e.position === r || e.position === `both`).map(a$5).join(``) ?? ``, u = ``;
	if (n.menu?.length && (s === r || s === `both`)) {
		let i = `<ul>${n.menu.map(({ url: n, label: r }) => `<li><a href="${escapeAttribute(n)}">${escapeHtml(r)}</a></li>`).join(``)}</ul>`, a = n.mobileMenu === `wrap` ? `` : `<details><summary>Menu</summary>${i}</details>`;
		u = `<nav aria-label="${r === `header` ? `Header` : `Footer`}">${i}${a}</nav>`;
	}
	return !o && !c && !u && !l && !i ? `` : `<${r} data-studio-site data-studio-bar>${c ? `<span>${escapeHtml(c)}</span>` : ``}${l}${u}${i}</${r}>`;
}
// node_modules/@kumwe/studio-renderer-web/dist/block-styles.js
var n$8 = {
	compact: 0,
	medium: 48,
	expanded: 75
};
var r$7 = {
	error: `#b42318`,
	danger: `#b42318`,
	success: `#11754b`,
	warning: `#965400`,
	information: `#1554b8`,
	comment: `#6845aa`
};
var i$6 = {
	none: `0`,
	compact: `.5rem`,
	comfortable: `1rem`,
	spacious: `2rem`
};
function blockStyles(e, t, n) {
	return responsiveStyles(e, (r) => a$4(e, t, r, n));
}
function responsiveStyles(e, t) {
	let r = ``, i = ``;
	for (let [a, o] of Object.entries(n$8)) {
		let n = t((t) => e.responsive?.[t]?.[a] ?? e.properties[t]);
		if (n !== i && (r += o === 0 ? n : `@media (width>=${o}rem){${n}}`), i = n, !e.responsive) break;
	}
	return r;
}
function a$4(n, a, o, s) {
	let c = o(`appearance`), l = o(`tone`), u = typeof l == `string` && Object.hasOwn(r$7, l) ? r$7[l] : `#475569`;
	switch (n.type) {
		case CORE_PRODUCTION_BLOCK_TYPES.section:
		case CORE_PRODUCTION_BLOCK_TYPES.stack:
		case CORE_PRODUCTION_BLOCK_TYPES.columns:
		case CORE_PRODUCTION_BLOCK_TYPES.grid: {
			let t = o(`alignment`), r = o(`spacing`), c = [], l = (e) => n.properties[e] !== void 0 || n.responsive?.[e] !== void 0;
			return n.type === CORE_PRODUCTION_BLOCK_TYPES.section && (l(`alignment`) || l(`spacing`) || s?.spacing !== void 0) && c.push(`display:grid`), l(`spacing`) ? c.push(`gap:${typeof r == `string` && Object.hasOwn(i$6, r) ? i$6[r] : `1rem`}`) : s?.spacing !== void 0 && c.push(`gap:${s.spacing}px`), l(`alignment`) && c.push(`align-items:${t === `start` || t === `end` || t === `center` ? t : `stretch`}`), n.type === CORE_PRODUCTION_BLOCK_TYPES.stack && l(`direction`) && c.push(`flex-direction:${o(`direction`) === `inline` ? `row` : `column`}`), l(`visibility`) && c.push(`visibility:${o(`visibility`) === `hidden` ? `hidden` : `visible`}`), c.length === 0 ? `` : `${a}>[data-studio-layout]{${c.join(`;`)}}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.card: {
			let e = c === `bordered` ? `border:var(--studio-card-border,1px solid #8995a6);background:var(--studio-card-bordered,transparent);box-shadow:none` : c === `elevated` ? `border:0;background:var(--studio-card-elevated,color-mix(in srgb,currentColor 6%,transparent));box-shadow:var(--studio-card-shadow,0 .5rem 1.5rem #0004,0 0 0 1px #8883)` : `border:0;background:transparent;box-shadow:none`, { padding: n, align: r, ...i } = s?.card ?? {}, o = r ? `${a}:not([data-studio-align]){text-align:${r}}` : ``, l = n === void 0 ? c === `bordered` || c === `elevated` ? `var(--studio-card-padding,1rem)` : `0` : `${n}px`, u = i.color, d = u ? `${a}>article>[data-studio-part=content] :where(p,li,th,td,blockquote){color:${u}}` : ``;
			return `${a}{border-radius:.75rem;${e}}${a}:not([data-studio-padding]){padding:${l}}${surfaceCss(a, i)}${o}${d}${a}[data-studio-inverse=true]{background:var(--studio-inverse-background,CanvasText)}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.callToAction: {
			let e = c === `link` ? `background:none;border:0;padding:0;color:inherit;text-decoration:underline` : `border-radius:.45em;border:1px solid;padding:.65em 1.15em;` + (c === `secondary` ? `background:transparent;color:inherit` : `background:var(--studio-action-background,#2453bd);color:var(--studio-action-color,#fff);border-color:transparent`), n = `${a}>:is(a,span)[data-studio-part=action]:only-child`, r = c === `link` ? s?.link ? `${n}{color:${s.link}}` : `` : surfaceCss(n, s?.button), i = c !== `link` && s?.button?.align;
			return `${n}{display:inline-block;${e}}${r}${i ? `${a}:not([data-studio-align]){text-align:${i}}` : ``}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.badge:
		case CORE_PRODUCTION_BLOCK_TYPES.label: {
			let t = n.type === CORE_PRODUCTION_BLOCK_TYPES.label, i = typeof l == `string` && Object.hasOwn(r$7, l) ? l : `neutral`, o = t ? u : `var(--studio-badge-${i},${u})`;
			return `${a}>span{padding:.2em .6em;opacity:1;${c === `soft` || t ? `background:color-mix(in srgb,${o} 15%,transparent);color:${t ? `inherit` : o};border:0;border-inline-start:.2em solid ${o}` : c === `outline` ? `background:transparent;color:${o};border:1px solid ${o}` : `background:${u};color:white;border:0`}}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.callout:
		case CORE_PRODUCTION_BLOCK_TYPES.notice: return `${a}>aside{border-inline-start:.25rem solid ${u};padding:.75rem 1rem;background:color-mix(in srgb,${u} 10%,transparent)}`;
		case CORE_PRODUCTION_BLOCK_TYPES.divider: {
			let e = o(`style`);
			return `${a}>hr{border:0;border-block-start:2px ${e === `dotted` || e === `dashed` ? e : `solid`}}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.spinner: {
			let e = o(`size`);
			return `${a} [data-studio-spinner]{font-size:${e === `small` ? `.75em` : e === `large` ? `1.5em` : `1em`}}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.cover: {
			let e = o(`alignment`);
			return `${a}>[data-studio-cover]>[data-studio-part=content]{justify-self:${e === `start` || e === `end` ? e : `center`}}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.gallery: return `${a}>[data-studio-gallery=grid]{display:block}${a}>[data-studio-gallery=grid]>div{display:grid;grid-template-columns:repeat(var(--studio-gallery-columns),minmax(0,1fr));gap:1rem}${a}>[data-studio-gallery=slideshow] figure{flex:0 0 100%}`;
		case CORE_PRODUCTION_BLOCK_TYPES.diagram: {
			let e = o(`theme`);
			return `${a}>:is(pre,svg){box-sizing:border-box;max-width:100%;overflow:auto;padding:1rem;${e === `dark` ? `background:#192337;color:#f6f7fa` : e === `forest` ? `background:#daf2df;color:#113e29` : `background:#f2f4f7;color:#162130`}}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.embed: {
			let e = o(`aspect-ratio`);
			return `${a}{aspect-ratio:${e === `1:1` ? `1` : e === `4:3` ? `4/3` : e === `21:9` ? `21/9` : `16/9`};overflow:auto;display:grid;place-items:center;border:1px solid}`;
		}
		case CORE_PRODUCTION_BLOCK_TYPES.math: return `${a}>[data-studio-math-source]{${o(`display-mode`) === !1 ? `display:inline;text-align:start` : `display:block;text-align:center`}}`;
		case CORE_PRODUCTION_BLOCK_TYPES.code: return o(`show-line-numbers`) === !0 ? `${a}>pre>code>span:before{content:attr(data-studio-line);display:inline-block;min-width:3ch;margin-inline-end:1em;text-align:end;opacity:.65;user-select:none}` : ``;
		default: return ``;
	}
}
// node_modules/@kumwe/studio-renderer-web/dist/motion.js
function motionCss(t, n, r, i) {
	let a;
	try {
		a = {
			...i,
			...parseStudioMotion(r ?? {})
		};
	} catch {
		return ``;
	}
	let { direction: o = `up`, distance: s = 24, duration: c = 450, delay: l = 0, easing: u = `ease-out` } = a, d = o === `up` || o === `down` ? `Y` : `X`, f = o === `down` || o === `right` ? -s : s, p = `transform:translate${d}(${f}px)`, m = `[data-studio-scope=${t}][data-studio-animation]`, h = `studio-${t}`, g = `@media (prefers-reduced-motion:no-preference){`;
	if (n === `parallax`) {
		let e = `transform:translate${d}(${-f}px)`;
		g += `@keyframes ${h}{25%{${p}}75%{${e}}}`, g += `${m}{animation:${h} 900ms ease-in-out}`, g += `@supports (animation-timeline:view()){@keyframes ${h}-scroll{from{${p}}to{${e}}}`, g += `${m}:not([data-studio-play]){animation-timeline:view();animation-name:${h}-scroll;animation-duration:auto;animation-timing-function:linear;animation-fill-mode:both}}`;
	} else {
		let e = n === `slide` ? `;${p}` : n === `scale` ? `;transform:scale(.85)` : ``;
		g += `@keyframes ${h}{from{opacity:0${e}}}`, g += `${m}{animation:${h} ${c}ms ${u} ${l}ms backwards;transition:none}`, g += `${m}[data-studio-motion]:not([data-studio-motion-visible]){animation-play-state:paused}`;
	}
	return g + `}`;
}
// node_modules/@kumwe/studio-renderer-web/dist/presentation-css.js
var PRESENTATION_CSS = `[data-studio-align=start]{text-align:start}[data-studio-align=stretch]{justify-self:stretch}[data-studio-scroll=snap]>[data-studio-layout]>*{scroll-snap-align:start}[data-studio-marker] *:is(ul,ol)>li{list-style:inherit}[data-studio-marker=check] *:is(ul,ol){list-style:"✓  "}[data-studio-marker=disc] *:is(ul,ol){list-style:disc}[data-studio-marker=decimal] *:is(ul,ol){list-style:decimal}[data-studio-marker=none] *:is(ul,ol){list-style:none}[data-studio-collection=cards],[data-studio-collection=grid]{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr))}[data-studio-collection=cards]>article{border:1px solid;border-radius:.75rem;padding:1rem}[data-studio-collection=list]>article{padding-block:.65rem;border-block-end:1px solid}[data-studio-collection=slideshow]{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}[data-studio-collection=slideshow]>article{flex:0 0 100%;scroll-snap-align:start}[data-studio-block=card]>article>figure{margin:0}[data-studio-navigation] [aria-current=page]{font-weight:bold;text-decoration:underline}[data-studio-navigation] [data-studio-navigation-children][hidden]{display:none}[data-studio-navigation=navbar]>ul{width:100%;justify-content:space-between}[data-studio-navigation=dotnav]>ul>li{list-style:disc inside}[data-studio-navigation=dropnav]>ul{flex-direction:column}[data-studio-navigation=pagination]>ul>li{padding:.4em .7em;border:1px solid;border-radius:.3em}[data-studio-navigation=subnav]>ul>li+li{padding-inline-start:.75em;border-inline-start:1px solid}[data-studio-navigation=thumbnav]>ul>li{padding:.75em;border-radius:.5em;background:color-mix(in srgb,currentColor 10%,transparent)}[data-studio-popover-placement=left]>[data-studio-popover-panel]{inset-block-start:0;inset-inline:auto 100%}[data-studio-popover-placement=right]>[data-studio-popover-panel]{inset-block-start:0;inset-inline-start:100%}[data-studio-popover-placement=bottom]>[data-studio-popover-panel]{margin-block-start:.5rem}[data-studio-popover-presentation=dropbar]>[data-studio-popover-panel]{inline-size:100%;box-sizing:border-box}[data-studio-popover-presentation=dropdown]>[data-studio-popover-panel]{box-shadow:0 .4rem 1rem #0003;border-radius:.5em}[data-studio-popover-presentation=tooltip]>[data-studio-popover-panel]{background:CanvasText;color:Canvas;font-size:.875em;padding:.5em;border-radius:.3em}[data-studio-rich-text-callout]{padding:.75em 1em;border-inline-start:.2em solid var(--studio-tone,#9cc9fc);background:color-mix(in srgb,var(--studio-tone,#9cc9fc) 12%,transparent)}mark[data-studio-tone]{background:var(--studio-tone,#e3d2ff);color:#10243d}[data-studio-tone=info]{--studio-tone:#9cc9fc}[data-studio-tone=danger]{--studio-tone:#ffada6}[data-studio-tone=success]{--studio-tone:#89e7bd}[data-studio-tone=warning]{--studio-tone:#ffd389}@media (prefers-reduced-motion:reduce){[data-studio-spinner]{animation:none}}`;
// node_modules/@kumwe/studio-renderer-web/dist/scoped-css.js
var e$3 = Object.freeze({
	action: `[data-studio-part="action"]`,
	content: `[data-studio-part="content"]`,
	heading: `[data-studio-part="heading"]`,
	media: `[data-studio-part="media"]`,
	self: ``
});
var t$2 = /* @__PURE__ */ new Set([
	`background-color`,
	`border-color`,
	`border-radius`,
	`border-style`,
	`border-width`,
	`color`,
	`font-family`,
	`font-size`,
	`font-style`,
	`font-weight`,
	`gap`,
	`letter-spacing`,
	`line-height`,
	`margin-block`,
	`margin-inline`,
	`max-inline-size`,
	`min-block-size`,
	`opacity`,
	`padding-block`,
	`padding-inline`,
	`text-align`,
	`text-decoration`,
	`text-transform`
]);
var n$7 = /^(?:#[0-9A-Fa-f]{3,8}|-?[0-9]+(?:\.[0-9]+)?(?:ch|em|rem|%|px)?|[a-z][a-z0-9 -]{0,126}|var\(--studio-[a-z0-9-]{1,100}\))$/u;
function compileStudioScopedStyleSheet(r, i) {
	if (!/^[A-Za-z][A-Za-z0-9_-]{0,511}$/u.test(r)) throw TypeError(`Scoped CSS scope must be a bounded CSS-safe identifier.`);
	if (i.rules.length > 100) throw RangeError(`Scoped stylesheet exceeds 100 rules.`);
	let a = `[data-studio-scope=${r}]`;
	return i.rules.map((r) => {
		if (!Object.hasOwn(e$3, r.target)) throw TypeError(`Scoped CSS target ${r.target} is not allowed.`);
		let i = Object.entries(r.declarations);
		if (i.length > 50) throw RangeError(`Scoped style rule exceeds 50 declarations.`);
		let o = i.sort(([e], [t]) => e.localeCompare(t)).map(([e, r]) => {
			if (!t$2.has(e)) throw TypeError(`Scoped CSS property ${e} is not allowed.`);
			if (r.length > 256 || !n$7.test(r) || /(?:url|expression|javascript|@|[;{}])/iu.test(r)) throw TypeError(`Scoped CSS value for ${e} is not allowed.`);
			return `${e}:${r}`;
		}).join(`;`);
		return `${a}${e$3[r.target]}{${o}}`;
	}).join(``);
}
function assertCspNonce(e) {
	if (!/^[A-Za-z0-9+/_=-]{8,256}$/u.test(e)) throw TypeError(`CSP nonce must be an 8 through 256 character base64-style token.`);
}
// node_modules/@kumwe/studio-renderer-web/dist/renderer.js
async function renderStudioWeb(e, t = {}) {
	let n = t.siteStyle === void 0 ? void 0 : parseStudioSiteStyle(t.siteStyle), r = t.editingRegion;
	if (r !== void 0 && r !== `header` && r !== `footer`) throw TypeError(`Unknown Studio site region.`);
	let i = n && Object.keys(n).length ? n : void 0, a = {
		context: t,
		site: i,
		region: void 0,
		defaults: validTypography(e.typography),
		css: [],
		enhancements: []
	}, s;
	async function c(e, t = []) {
		let n = await v$2(t, {
			...a,
			region: e,
			defaults: void 0
		});
		return siteBar(i ?? {}, e, n.join(``), r === e);
	}
	r ? s = await c(r, e.roots) : (s = i ? await c(`header`, i.headerBlocks) : ``, s += (await v$2(e.roots, a, void 0, !0)).join(``), i && (s += await c(`footer`, i.footerBlocks)));
	let l = [
		`[data-studio-block]{box-sizing:border-box;min-inline-size:0}.studio-visually-hidden{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}[data-studio-align=center]{text-align:center}[data-studio-align=end]{text-align:end}[data-studio-align=stretch]{align-self:stretch}[data-studio-height=content]{block-size:fit-content}[data-studio-height=full]{block-size:100%}[data-studio-height=viewport]{min-block-size:100dvb}[data-studio-inverse=true]{background:var(--studio-inverse-background,CanvasText);color:var(--studio-inverse-foreground,Canvas)}[data-studio-margin=none]{margin:0}[data-studio-margin=compact]{margin:.5rem}[data-studio-margin=comfortable]{margin:1rem}[data-studio-margin=spacious]{margin:2rem}[data-studio-padding=none]{padding:0}[data-studio-padding=compact]{padding:.5rem}[data-studio-padding=comfortable]{padding:1rem}[data-studio-padding=spacious]{padding:2rem}[data-studio-marker=none]{list-style:none}[data-studio-marker=disc]{list-style:outside}[data-studio-marker=decimal]{list-style:decimal}[data-studio-marker=check]{list-style:"✓  "}[data-studio-position=relative]{position:relative}[data-studio-position=sticky]{z-index:10;position:sticky;inset-block-start:0}[data-studio-scroll=auto]{overflow:auto}[data-studio-scroll=clip]{overflow:clip}[data-studio-scroll=snap]{scroll-snap-type:block mandatory;overflow:auto}[data-studio-width=content]{inline-size:fit-content;max-inline-size:100%}[data-studio-width=full]{inline-size:100%}[data-studio-print=only],[data-studio-visible-compact=hidden]{display:none}[data-studio-motion]{opacity:0;transition:opacity .25s,transform .25s}[data-studio-motion=scale]{transform:scale(.98)}[data-studio-motion=slide]{transform:translateY(1rem)}[data-studio-motion-visible]{opacity:1;transform:none}[data-studio-motion=parallax]{opacity:1;transform:translateY(var(--studio-parallax-offset,0))}@media (width>=48rem){[data-studio-visible-medium=hidden]{display:none}[data-studio-visible-medium=visible]{display:block}}@media (width>=75rem){[data-studio-visible-expanded=hidden]{display:none}[data-studio-visible-expanded=visible]{display:block}}@media print{[data-studio-print=hide]{display:none!important}[data-studio-print=only]{display:block}}[data-studio-layout=section]{inline-size:100%}[data-studio-layout=stack]{gap:var(--studio-space,1rem);flex-direction:column;display:flex}[data-studio-layout=grid],[data-studio-layout=columns]{gap:var(--studio-space,1rem);grid-template-columns:repeat(var(--studio-columns-compact,1),minmax(0,1fr));display:grid}@media (width>=48rem){[data-studio-layout=grid],[data-studio-layout=columns]{grid-template-columns:repeat(var(--studio-columns-medium,var(--studio-columns-compact,1)),minmax(0,1fr))}}@media (width>=75rem){[data-studio-layout=grid],[data-studio-layout=columns]{grid-template-columns:repeat(var(--studio-columns-expanded,var(--studio-columns-medium,var(--studio-columns-compact,1))),minmax(0,1fr))}}[data-studio-gallery=grid]{grid-template-columns:repeat(var(--studio-gallery-columns,1),minmax(0,1fr));gap:1rem;display:grid}[data-studio-gallery=slideshow] [data-studio-slide]{scroll-snap-align:start}[data-studio-gallery=slideshow] [data-studio-part=content]{scroll-snap-type:x mandatory;display:flex;overflow-x:auto}[data-studio-gallery] figure{margin:0}[data-studio-block=drawing] svg,[data-studio-part=media]{block-size:auto;max-inline-size:100%}[data-studio-block=tabs] [data-studio-tab-list][hidden]{display:none}[data-studio-dialog],[data-studio-popover]{position:relative}[data-studio-dialog] summary,[data-studio-popover] summary{cursor:pointer}[data-studio-dialog-panel],[data-studio-popover-panel]{color:canvastext;background:canvas;border:1px solid;max-block-size:min(80vh,50rem);max-inline-size:min(90vw,50rem);padding:1rem;overflow:auto}[data-studio-dialog][open][data-studio-dialog-modal=true] [data-studio-dialog-panel]{z-index:1000;position:fixed;inset:50% auto auto 50%;transform:translate(-50%,-50%)}[data-studio-dialog-presentation=offcanvas][open] [data-studio-dialog-panel]{z-index:1000;block-size:100dvb;max-block-size:none;max-inline-size:min(90vw,30rem);position:fixed;inset:0 0 0 auto;transform:none}[data-studio-dialog-presentation=overlay][open] [data-studio-dialog-panel]{z-index:1000;max-inline-size:none;position:fixed;inset:auto 1rem 1rem}[data-studio-popover-panel]{z-index:100;position:absolute;inset-block-start:100%;inset-inline-start:0}[data-studio-popover-placement=top] [data-studio-popover-panel]{inset-block:auto 100%}[data-studio-notice]{border-inline-start:.25rem solid;padding:.75rem 1rem}[data-studio-cover]{isolation:isolate;place-items:center;min-block-size:20rem;display:grid;position:relative;overflow:hidden}[data-studio-cover]>img{object-fit:cover;z-index:-2;block-size:100%;inline-size:100%;position:absolute;inset:0}[data-studio-cover]:after{background:rgb(0 0 0/var(--studio-cover-overlay,.35));content:"";z-index:-1;position:absolute;inset:0}[data-studio-navigation] ul{flex-wrap:wrap;gap:.75rem;margin:0;padding:0;list-style:none;display:flex}[data-studio-navigation=breadcrumbs] li+li:before{content:"/";margin-inline-end:.75rem}[data-studio-navigation=navbar]{justify-content:space-between;align-items:center;display:flex}[data-studio-badge],[data-studio-label]{border-radius:.25rem;padding:.15em .5em;display:inline-block}[data-studio-badge=soft]{opacity:.85}[data-studio-badge=outline]{border:1px solid}[data-studio-spinner]{border:.2em solid;border-inline-end-color:#0000;border-radius:50%;block-size:1.5em;inline-size:1.5em;animation:1s linear infinite studio-spin;display:inline-block}@keyframes studio-spin{to{transform:rotate(1turn)}}[data-studio-lightbox-dialog]{color:canvastext;background:canvas;max-block-size:90dvb;inline-size:min(90vw,70rem);padding:1rem}[data-studio-lightbox-dialog] img{block-size:auto;max-block-size:75dvb;max-inline-size:100%}[data-studio-chart-table]{border-collapse:collapse;inline-size:100%}[data-studio-chart-table] th,[data-studio-chart-table] td{text-align:end;border:1px solid;padding:.35rem}[data-studio-chart-table] th:first-child{text-align:start}@media (prefers-reduced-motion:reduce){[data-studio-gallery=slideshow] [data-studio-part=content]{scroll-behavior:auto}[data-studio-motion]{opacity:1!important;transition:none!important;transform:none!important}}`,
		PRESENTATION_CSS,
		i || r ? siteCss(i ?? {}, !!r) : ``,
		...a.css
	].filter((e) => e.length > 0).join(``), u = ``;
	return t.cspNonce !== void 0 && (assertCspNonce(t.cspNonce), u = ` nonce="${escapeAttribute(t.cspNonce)}"`), {
		css: l,
		enhancements: a.enhancements,
		html: s,
		styleElement: `<style${u} data-studio-renderer="semantic-web">${l}</style>`
	};
}
async function _$2(t, n, r) {
	var i;
	let a = (n.region ? n.region + `-` : ``) + ti$1(t.id), o = n.region && !n.context.editingRegion ? `data-studio-region-node` : `data-studio-node`, s = `[data-studio-scope=${a}][data-studio-block][${o}]`, c = n.region ? void 0 : n.context.scopedStyles, l = c !== void 0 && Object.hasOwn(c, t.id) ? c[t.id] : void 0;
	l !== void 0 && n.css.push(compileStudioScopedStyleSheet(a, l)), n.css.push(blockStyles(t, s, n.site)), (n.defaults || t.typography !== void 0) && n.css.push(typographyCss(t, s, n.defaults, n.site));
	let u = ni$1(t, a, n);
	r && n.site && (u += ` data-studio-site`);
	let f = t.properties.appearance;
	t.type === CORE_PRODUCTION_BLOCK_TYPES.card && (f === `bordered` || f === `elevated`) && (u += ` data-studio-card="${f}"`);
	let p = await se(t, a, n), m = `data-studio-block="${escapeAttribute((i = t.type).slice(i.indexOf(`/`) + 1))}" ${o}="${escapeAttribute(t.id)}" data-studio-scope="${a}"${u}`;
	return t.type === CORE_PRODUCTION_BLOCK_TYPES.descriptionItem ? `<div data-studio-description-item ${m}>${p}</div>` : t.type === CORE_PRODUCTION_BLOCK_TYPES.navigationItem ? `<li data-studio-navigation-item ${m}>${p}</li>` : `<div ${m}>${p}</div>`;
}
async function v$2(e, t, n, r = !1) {
	let i = await Promise.all(e.map(async (e) => {
		let i = {
			region: t.region,
			defaults: t.defaults,
			site: t.site,
			context: t.context,
			css: [],
			enhancements: []
		};
		n !== void 0 && (i.accordion = n);
		let a = await _$2(e, i, r);
		return {
			css: i.css,
			enhancements: i.enhancements,
			html: a
		};
	}));
	for (let e of i) t.css.push(...e.css), t.enhancements.push(...e.enhancements);
	return i.map((e) => e.html);
}
async function se(t, n, r) {
	switch (t.type) {
		case CORE_PRODUCTION_BLOCK_TYPES.section: return x$2(t, `section`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.stack: return x$2(t, `stack`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.grid: return S$2(t, `grid`, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.columns: return S$2(t, `columns`, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.heading: return ue(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.richText: return de(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.image: return et(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.gallery: return tt(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.video: return nt(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.audio: return rt(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.attachment: return it(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.code: return at(t, `code`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.math: return ot(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.diagram: return st(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.dialog: return ct(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.chart: return lt(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.drawing: return ut(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.embed: return w$2(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.callToAction: return T$2(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.card: return E$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.accordion: {
			let e = t.slots.items ?? [];
			return (await v$2(e, r, e.length > 1 && t.properties[`allow-multiple`] !== !0 ? n : void 0)).join(``);
		}
		case CORE_PRODUCTION_BLOCK_TYPES.accordionItem: return D$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.tabs: return O$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.tab: return k$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.callout: return A$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.contentReference: return j$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.contentCollection: return dt(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.money: return en(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.notice: return tn(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.popover: return nn(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.article: return rn(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.badge: return an(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.countdown: return on(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.cover: return sn(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.descriptionItem: return cn(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.descriptionList: return ln(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.divider: return un(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.icon: return dn(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.label: return er(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.navigation: return tr(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.navigationItem: return nr(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.progress: return rr(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.search: return M(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.spinner: return ir$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.table: return ar$1(t, r);
		default: return ce(t, r) ?? `<p role="status">Unsupported Studio block ${escapeHtml(t.type)}</p>`;
	}
}
var y$2 = 1e5;
var b$2 = y$2 * 2;
function ce(e, t) {
	let n = t.context.localFields?.find(({ type: t, version: n }) => t === e.type && n === e.version);
	if (n === void 0) return;
	let r = () => P(e, `value`, t), i = ``;
	switch (n.valueType) {
		case `text`:
		case `date`:
		case `date-time`:
			i = Z$1(r());
			break;
		case `boolean`: {
			let e = r();
			typeof e == `boolean` && (i = String(e));
			break;
		}
		case `integer`: {
			let e = r();
			Number.isSafeInteger(e) && (i = String(e));
			break;
		}
		case `decimal`: {
			let e = r();
			i = Number.isFinite(e) ? String(e) : Z$1(e);
			break;
		}
		case `media`:
		case `resource`: {
			let e = r();
			if (i = Z$1(e), $$1(e)) {
				for (let t of [
					`label`,
					`alt`,
					`title`,
					`id`
				]) if (Object.hasOwn(e, t) && typeof e[t] == `string`) {
					i = e[t];
					break;
				}
			}
			break;
		}
		case `rich-text`:
			i = le(r());
			break;
		default: return;
	}
	let a = n.valueType === `rich-text` ? `article` : `p`;
	return `<${a} data-studio-part="value">${escapeHtml(i.length > y$2 ? Array.from(i.slice(0, b$2)).slice(0, y$2).join(``) : i)}</${a}>`;
}
function le(e) {
	let t = ``, n = 1e5;
	function r(e, i) {
		if (--n, typeof e == `string`) t += e.slice(0, b$2 - t.length);
		else {
			if ($$1(e)) {
				if (Object.hasOwn(e, `text`) && (t += Z$1(e.text).slice(0, b$2 - t.length)), !Object.hasOwn(e, `content`)) return;
				e = e.content;
			}
			if (i !== 128 && Array.isArray(e)) for (let a of e) {
				if (n === 0 || t.length >= b$2) break;
				r(a, i + 1);
			}
		}
	}
	return r(e, 0), t;
}
async function x$2(e, t, n) {
	return `<div data-studio-layout="${t}" data-studio-part="content">${await N(e, t === `section` ? `content` : `items`, n)}</div>`;
}
async function S$2(e, t, n, r) {
	let i = J$1(e.responsive?.columns?.compact ?? e.properties.columns, 1, 12, 1), a = J$1(e.responsive?.columns?.medium, 1, 12, i), o = J$1(e.responsive?.columns?.expanded, 1, 12, a);
	return r.css.push(`[data-studio-scope=${n}]{--studio-columns-compact:${i};--studio-columns-medium:${a};--studio-columns-expanded:${o}}`), `<div data-studio-layout="${t}" data-studio-part="content">${await N(e, `items`, r)}</div>`;
}
async function ue(e, t) {
	let n = J$1(e.properties.level, 1, 6, 2);
	return `<h${n} data-studio-part="heading">${escapeHtml(Z$1(await P(e, `text`, t)))}</h${n}>`;
}
async function de(e, t) {
	let n = await P(e, `content`, t);
	if ($$1(n) && n.kind === `safe-markup-fragment` && Array.isArray(n.nodes) && typeof n.policy == `string`) return `<div data-studio-part="content">${renderSafeMarkupFragment(n)}</div>`;
	try {
		return `<div data-studio-part="content">${z(parseRichTextDocument(n))}</div>`;
	} catch {
		return `<div data-studio-part="content"></div>`;
	}
}
function C$2(e, t, n, r, i) {
	if (!I(n)) return;
	let a = n.renditionIntent?.fit, o = n.focalPoint;
	if (a === void 0 && o === void 0 && i?.properties.fit === void 0 && i?.responsive?.fit === void 0) return;
	let s = (e) => typeof e == `number` && e >= 0 && e <= 1 ? Math.round(e * 1e4) / 100 : 50, c = t === `[data-studio-cover]` ? `` : `display:block;width:100%;height:auto;aspect-ratio:16/9;`, l = (n) => `[data-studio-scope=${e}][data-studio-block]>${t}>img{${c}object-fit:${n === `contain` || n === `scale-down` || n === `fill` ? n : `cover`};object-position:${s(o?.x)}% ${s(o?.y)}%}`;
	r.css.push(!i || a !== void 0 ? l(a) : responsiveStyles(i, (e) => l(e(`fit`))));
}
async function et(e, t, n) {
	let r = await P(e, `asset`, n), i = await F(r, n);
	if (i === void 0) return `<p role="status">Image unavailable</p>`;
	C$2(t, `figure`, r, n, e);
	let a = K$1(i), o = i.caption === void 0 ? `` : `<figcaption>${escapeHtml(i.caption)}</figcaption>`;
	return `<figure><img data-studio-part="media" src="${escapeAttribute(i.src)}" alt="${escapeAttribute(i.altText)}" loading="${e.properties.loading === `eager` ? `eager` : `lazy`}"${a}>${o}</figure>`;
}
async function tt(e, t, n) {
	let r = await P(e, `items`, n), i = Array.isArray(r) ? r : [], a = await Promise.all(i.map((e) => F(e, n))), o = [];
	a.forEach((r, a) => {
		r !== void 0 && (C$2(t, `[data-studio-gallery] [data-studio-slide="${o.length}"]${e.properties.lightbox === !0 ? `>a` : ``}`, i[a], n), o.push(r));
	});
	let s = e.properties.presentation === `slideshow` ? `slideshow` : `grid`, c = e.properties.lightbox === !0, l = e.properties.autoplay === !0;
	n.css.push(responsiveStyles(e, (e) => `[data-studio-scope=${t}]{--studio-gallery-columns:${J$1(e(`columns`), 1, 12, 4)}}`)), s === `slideshow` && o.length > 0 && n.enhancements.push({
		autoplay: l,
		kind: `slideshow`,
		nodeId: e.id,
		scope: t
	}), c && o.length > 0 && n.enhancements.push({
		kind: `lightbox`,
		nodeId: e.id,
		scope: t
	});
	let u = o.map((e, t) => `<figure data-studio-slide="${t}">${c ? `<a data-studio-lightbox-open="${t}" href="${escapeAttribute(e.src)}">` : ``}<img data-studio-part="media" src="${escapeAttribute(e.src)}" alt="${escapeAttribute(e.altText)}"${K$1(e)}>${c ? `</a>` : ``}${e.caption === void 0 ? `` : `<figcaption>${escapeHtml(e.caption)}</figcaption>`}</figure>`).join(``);
	return `<section data-studio-gallery="${s}"${s === `slideshow` ? ` data-studio-slideshow-autoplay="${String(l)}"` : ``} aria-label="Media gallery"><div data-studio-part="content">${u}</div>${s === `slideshow` && o.length > 0 ? `<p><button type="button" data-studio-slide-previous>Previous</button><button type="button" data-studio-slide-next>Next</button></p>` : ``}</section>`;
}
async function nt(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Video unavailable</p>`;
	let r = await F(await P(e, `poster`, t), t), i = `${e.properties.controls === !1 ? `` : ` controls`}${e.properties.autoplay === !0 ? ` autoplay` : ``}${e.properties.muted === !0 ? ` muted` : ``}`;
	return `<video data-studio-part="media" src="${escapeAttribute(n.src)}"${r === void 0 ? `` : ` poster="${escapeAttribute(r.src)}"`}${i}>${escapeHtml(Z$1(await P(e, `captions`, t)))}</video>`;
}
async function rt(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Audio unavailable</p>`;
	let r = `${e.properties.controls === !1 ? `` : ` controls`}${e.properties.autoplay === !0 ? ` autoplay` : ``}`, i = Z$1(await P(e, `transcript`, t));
	return `<audio data-studio-part="media" src="${escapeAttribute(n.src)}"${r}></audio>${i.length === 0 ? `` : `<details><summary>Transcript</summary><p>${escapeHtml(i)}</p></details>`}`;
}
async function it(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Attachment unavailable</p>`;
	let r = Z$1(await P(e, `label`, t)) || `Download attachment`;
	return `<a data-studio-part="action" href="${escapeAttribute(n.src)}"${e.properties.download === !1 ? `` : ` download`}>${escapeHtml(r)}</a>`;
}
async function at(e, t, n) {
	let r = Z$1(await P(e, `source`, n)), i = Y$1(e.properties.language, t), a = e.properties[`show-line-numbers`] === !0 ? r.split(/\r\n?|\n/u).map((e, t) => `<span data-studio-line="${t + 1}">${escapeHtml(e)}</span>`).join(`
`) : escapeHtml(r);
	return `<pre data-studio-part="content"><code data-language="${escapeAttribute(i)}">${a}</code></pre>`;
}
async function ot(e, t, n) {
	let r = Z$1(await P(e, `source`, n)), i = e.properties[`display-mode`] !== !1;
	return n.enhancements.push({
		displayMode: i,
		kind: `math`,
		nodeId: e.id,
		scope: t,
		source: r
	}), `<code data-studio-math-source>${escapeHtml(r)}</code>`;
}
async function st(e, t, n) {
	let r = Z$1(await P(e, `source`, n)), i = e.properties.theme;
	return n.enhancements.push({
		kind: `diagram`,
		nodeId: e.id,
		scope: t,
		source: r,
		theme: i === `dark` || i === `forest` ? i : `neutral`
	}), `<pre data-studio-diagram-source><code>${escapeHtml(r)}</code></pre>`;
}
async function ct(e, t, n) {
	let r = Z$1(await P(e, `trigger-label`, n)) || `Open dialog`, i = Z$1(await P(e, `title`, n)) || `Dialog`, a = e.properties.modal !== !1, o = Y$1(e.properties.presentation, ``), s = [
		`modal`,
		`offcanvas`,
		`overlay`
	].includes(o) ? o : `modal`;
	return n.enhancements.push({
		kind: `dialog`,
		modal: a,
		nodeId: e.id,
		scope: t
	}), `<details data-studio-dialog data-studio-dialog-modal="${String(a)}" data-studio-dialog-presentation="${s}"><summary data-studio-dialog-trigger>${escapeHtml(r)}</summary><section data-studio-dialog-panel role="dialog" aria-modal="${String(a)}" aria-labelledby="${t}-dialog-title" tabindex="-1"><h2 data-studio-part="heading" id="${t}-dialog-title">${escapeHtml(i)}</h2><div data-studio-part="content">${await N(e, `content`, n)}</div><button type="button" data-studio-dialog-close>Close</button></section></details>`;
}
async function lt(e, n, r) {
	let i;
	try {
		i = parseStudioChartSpec(await P(e, `chart`, r));
	} catch {
		return `<p role="status">Chart data unavailable</p>`;
	}
	r.enhancements.push({
		kind: `chart`,
		nodeId: e.id,
		scope: n,
		spec: i
	});
	let a = i.labels.map((e) => `<th scope="col">${escapeHtml(e)}</th>`).join(``), o = i.datasets.map((e) => `<tr><th scope="row">${escapeHtml(e.label)}</th>${e.values.map((e) => `<td>${escapeHtml(String(e))}</td>`).join(``)}</tr>`).join(``);
	return `${i.title === void 0 ? `` : `<h3 data-studio-part="heading">${escapeHtml(i.title)}</h3>`}<div data-studio-chart-visual aria-hidden="true"></div><table data-studio-chart-table><thead><tr><th scope="col">Series</th>${a}</tr></thead><tbody>${o}</tbody></table>`;
}
async function ut(e, t) {
	let r;
	try {
		r = parseStudioDrawingDocument(await P(e, `drawing`, t));
	} catch {
		return `<p role="status">Drawing unavailable</p>`;
	}
	let i = r.strokes.map((e) => `<polyline fill="none" stroke="${e.color.startsWith(`#`) ? e.color : `currentColor`}" stroke-width="${e.width}" points="${e.points.map((e) => `${e.x},${e.y}`).join(` `)}"></polyline>`).join(``);
	return `<svg data-studio-part="media" viewBox="0 0 ${r.width} ${r.height}" role="img" aria-label="${escapeAttribute(r.alt)}" xmlns="http://www.w3.org/2000/svg">${i}</svg>`;
}
async function w$2(e, t) {
	let n = L(await P(e, `resource`, t));
	return n === void 0 ? `<p role="status">Embedded resource unavailable</p>` : R(n, !0);
}
async function T$2(e, t) {
	let n = Z$1(await P(e, `label`, t)), r = Q$1(Y$1(e.properties.href, ``));
	return r === void 0 ? `<span data-studio-part="action">${escapeHtml(n)}</span>` : `<a data-studio-part="action" href="${escapeAttribute(r)}">${escapeHtml(n)}</a>`;
}
async function E$1(e, t, n) {
	let r = await P(e, `media`, n), i = await F(r, n);
	i !== void 0 && C$2(t, i.caption ? `article>figure` : `article`, r, n);
	let a = Z$1(await P(e, `title`, n)), o = await P(e, `summary`, n), c;
	try {
		c = z(parseRichTextDocument(o));
	} catch {
		c = escapeHtml(Z$1(o));
	}
	let l = studioCardIcon(e), d = l === void 0 ? `` : await _$2(l, n, !1), f = await v$2((e.slots.actions ?? []).slice(l === void 0 ? 0 : 1), n), p = i === void 0 ? `` : `<img data-studio-part="media" src="${escapeAttribute(i.src)}" alt="${escapeAttribute(i.altText)}"${K$1(i)}>`;
	return `<article>${d}${i?.caption ? `<figure>${p}<figcaption>${escapeHtml(i.caption)}</figcaption></figure>` : p}<h3 data-studio-part="heading">${escapeHtml(a)}</h3><div data-studio-part="content">${c}</div><div data-studio-part="action">${f.join(``)}</div></article>`;
}
async function D$1(e, t) {
	let n = Z$1(await P(e, `title`, t));
	return `<details${t.accordion === void 0 ? `` : ` name="studio-${t.accordion}"`}${e.properties.expanded === !0 ? ` open` : ``}><summary>${escapeHtml(n)}</summary><div data-studio-part="content">${await N(e, `content`, t)}</div></details>`;
}
async function O$1(e, t, n) {
	let r = e.properties.activation === `manual` ? `manual` : `automatic`, i = e.slots.items ?? [];
	return i.length > 0 && n.enhancements.push({
		activation: r,
		kind: `tabs`,
		nodeId: e.id,
		scope: t
	}), `<div data-studio-tabs data-studio-tabs-activation="${r}"><div data-studio-tab-list hidden>${(await Promise.all(i.map(async (e, t) => `<button type="button" data-studio-tab="${t}">${escapeHtml(Z$1(await P(e, `title`, n)))}</button>`))).join(``)}</div><div data-studio-part="content">${(await v$2(i, n)).join(``)}</div></div>`;
}
async function k$1(e, t) {
	return `<section data-studio-tab-panel><h3 data-studio-part="heading">${escapeHtml(Z$1(await P(e, `title`, t)))}</h3><div data-studio-part="content">${await N(e, `content`, t)}</div></section>`;
}
async function A$1(e, t) {
	let n = Z$1(await P(e, `title`, t)), r = await P(e, `content`, t), i;
	try {
		i = z(parseRichTextDocument(r));
	} catch {
		i = escapeHtml(Z$1(r));
	}
	let a = typeof e.properties.tone == `string` ? e.properties.tone : ``;
	return `<aside role="note" data-studio-tone="${[
		`danger`,
		`information`,
		`success`,
		`warning`
	].includes(a) ? a : `information`}"><h3 data-studio-part="heading">${escapeHtml(n)}</h3><div data-studio-part="content">${i}</div></aside>`;
}
async function j$1(e, t) {
	let n = L(await P(e, `item`, t));
	return n === void 0 ? `<p role="status">Content unavailable</p>` : R(n, e.properties.presentation !== `title`);
}
async function dt(e, t, n) {
	let r = await P(e, `items`, n), i = (Array.isArray(r) ? r : []).map(L).filter((e) => e !== void 0).slice(0, J$1(e.properties.limit, 1, 100, 12)), a = typeof e.properties.presentation == `string` ? e.properties.presentation : ``, o = [
		`cards`,
		`grid`,
		`list`,
		`slideshow`
	].includes(a) ? a : `cards`;
	return o === `slideshow` && i.length > 0 && n.enhancements.push({
		autoplay: !1,
		kind: `slideshow`,
		nodeId: e.id,
		scope: t
	}), `<div data-studio-collection="${o}"${o === `slideshow` ? ` data-studio-slideshow-autoplay="false"` : ``} data-studio-part="content">${i.map((e, t) => `<article${o === `slideshow` ? ` data-studio-slide="${t}"` : ``}>${R(e, !0)}</article>`).join(``)}</div>`;
}
async function en(e, t) {
	try {
		let n = parseStudioMoneyValue(await P(e, `amount`, t));
		return `<data value="${escapeAttribute(`${n.currency} ${n.amount}`)}">${escapeHtml(`${n.amount} ${n.currency}`)}</data>`;
	} catch {
		return `<span role="status">Amount unavailable</span>`;
	}
}
async function tn(e, t, n) {
	let r = Z$1(await P(e, `title`, n)), i = await P(e, `content`, n), a = typeof e.properties.tone == `string` ? e.properties.tone : ``, o = [
		`comment`,
		`error`,
		`information`,
		`success`,
		`warning`
	].includes(a) ? a : `information`, c = o === `error` || o === `warning`, l = e.properties.dismissible === !0, u;
	l && n.enhancements.push({
		kind: `notice`,
		nodeId: e.id,
		scope: t
	});
	try {
		u = z(parseRichTextDocument(i));
	} catch {
		u = escapeHtml(Z$1(i));
	}
	return `<aside data-studio-notice data-studio-tone="${o}" role="${c ? `alert` : `status`}" aria-live="${c ? `assertive` : `polite`}">${r.length === 0 ? `` : `<h3 data-studio-part="heading">${escapeHtml(r)}</h3>`}<div data-studio-part="content">${u}</div>${l ? `<button type="button" data-studio-notice-dismiss>Dismiss</button>` : ``}</aside>`;
}
async function nn(e, t, n) {
	let r = Z$1(await P(e, `trigger-label`, n)) || `Show details`, i = Z$1(await P(e, `title`, n)), a = typeof e.properties.placement == `string` ? e.properties.placement : ``, o = [
		`auto`,
		`bottom`,
		`left`,
		`right`,
		`top`
	].includes(a) ? a : `auto`, s = Y$1(e.properties.presentation, ``), c = s === `dropbar` || s === `dropdown` || s === `tooltip` ? s : `popover`;
	return n.enhancements.push({
		dismissOnBlur: e.properties[`dismiss-on-blur`] !== !1,
		kind: `popover`,
		nodeId: e.id,
		presentation: c,
		scope: t
	}), `<details data-studio-popover data-studio-popover-placement="${o}" data-studio-popover-presentation="${c}" data-studio-popover-dismiss-on-blur="${String(e.properties[`dismiss-on-blur`] !== !1)}"><summary data-studio-popover-trigger>${escapeHtml(r)}</summary><aside data-studio-popover-panel role="${c === `tooltip` ? `tooltip` : `region`}" aria-labelledby="${t}-popover-title" tabindex="-1">${i.length === 0 ? `<span class="studio-visually-hidden" id="${t}-popover-title">${escapeHtml(r)}</span>` : `<h3 data-studio-part="heading" id="${t}-popover-title">${escapeHtml(i)}</h3>`}<div data-studio-part="content">${await N(e, `content`, n)}</div></aside></details>`;
}
async function rn(e, t) {
	let n = Z$1(await P(e, `title`, t));
	return `<article>${n.length === 0 ? `` : `<h2 data-studio-part="heading">${escapeHtml(n)}</h2>`}<div data-studio-part="content">${await N(e, `content`, t)}</div></article>`;
}
async function an(e, t) {
	return `<span data-studio-badge="${[
		`outline`,
		`soft`,
		`solid`
	].includes(Y$1(e.properties.appearance, ``)) ? Y$1(e.properties.appearance, ``) : `solid`}" data-studio-tone="${X$1(e.properties.tone)}">${escapeHtml(Z$1(await P(e, `label`, t)))}</span>`;
}
async function on(e, t, n) {
	let r = Z$1(await P(e, `target`, n)), i = Date.parse(r);
	if (!Number.isFinite(i)) return `<span role="status">Countdown unavailable</span>`;
	let a = new Date(i).toISOString(), o = Z$1(await P(e, `completion-message`, n)), s = e.properties.display === `compact` ? `compact` : `detailed`, c = [
		`hide`,
		`message`,
		`zero`
	].includes(Y$1(e.properties[`expired-behavior`], ``)) ? Y$1(e.properties[`expired-behavior`], ``) : `zero`;
	return n.enhancements.push({
		completionMessage: o,
		display: s,
		expiredBehavior: c,
		kind: `countdown`,
		nodeId: e.id,
		scope: t,
		target: a
	}), `<time data-studio-countdown data-studio-countdown-display="${s}" data-studio-countdown-expired-behavior="${c}" datetime="${a}" aria-live="polite"><span data-studio-countdown-value>${escapeHtml(a)}</span><span data-studio-countdown-complete hidden>${escapeHtml(o)}</span></time>`;
}
async function sn(e, t, n) {
	let r = await P(e, `background`, n), i = await F(r, n);
	i !== void 0 && C$2(t, `[data-studio-cover]`, r, n);
	let a = Y$1(e.properties.overlay, `medium`), o = a === `none` ? 0 : a === `light` ? .2 : a === `strong` ? .65 : .4;
	return n.css.push(`[data-studio-scope=${t}]{--studio-cover-overlay:${o}}`), `<section data-studio-cover data-studio-cover-align="${[
		`center`,
		`end`,
		`start`
	].includes(Y$1(e.properties.alignment, ``)) ? Y$1(e.properties.alignment, ``) : `center`}">${i === void 0 ? `` : `<img src="${escapeAttribute(i.src)}" alt="" aria-hidden="true"${K$1(i)}>`}<div data-studio-part="content">${await N(e, `content`, n)}</div></section>`;
}
async function cn(e, t) {
	let n = Z$1(await P(e, `term`, t)), r = await P(e, `description`, t), i;
	try {
		i = z(parseRichTextDocument(r));
	} catch {
		i = escapeHtml(Z$1(r));
	}
	return `<dt>${escapeHtml(n)}</dt><dd>${i}</dd>`;
}
async function ln(e, t) {
	let n = Z$1(await P(e, `title`, t)), r = await v$2(e.slots.items ?? [], t);
	return `${n.length === 0 ? `` : `<h3 data-studio-part="heading">${escapeHtml(n)}</h3>`}<dl>${r.join(``)}</dl>`;
}
async function un(e, t) {
	let n = [
		`dashed`,
		`dotted`,
		`solid`
	].includes(Y$1(e.properties.style, ``)) ? Y$1(e.properties.style, ``) : `solid`, r = Z$1(await P(e, `label`, t));
	return `<hr data-studio-divider="${n}"${r.length === 0 ? `` : ` aria-label="${escapeAttribute(r)}"`}>`;
}
async function dn(e, t) {
	let n = Y$1(e.properties.name, `symbol`), r = /^[a-z][a-z0-9-]{0,62}(?:\/[a-z][a-z0-9-]{0,62})?$/u.test(n) ? n : `symbol`, i = e.properties.decorative !== !1, a = Z$1(await P(e, `alternative-text`, t)) || `Icon`, o = isStudioCardIconName(r) ? `<svg width="2em" height="2em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="${STUDIO_CARD_ICONS[r]}"></path></svg>` : ``;
	return `<span data-studio-icon="${escapeAttribute(r)}" aria-hidden="true">${o}</span>${i ? `` : `<span class="studio-visually-hidden">${escapeHtml(a)}</span>`}`;
}
async function er(e, t) {
	return `<span data-studio-label data-studio-tone="${X$1(e.properties.tone)}">${escapeHtml(Z$1(await P(e, `text`, t)))}</span>`;
}
async function tr(e, t, n) {
	let r = Y$1(e.properties.presentation, ``), i = [
		`breadcrumbs`,
		`dotnav`,
		`dropnav`,
		`navbar`,
		`nav`,
		`pagination`,
		`subnav`,
		`thumbnav`
	].includes(r) ? r : `nav`, a = Z$1(await P(e, `label`, n)) || `Navigation`;
	(e.slots.items ?? []).some((e) => (e.slots.children ?? []).length > 0) && n.enhancements.push({
		kind: `navigation`,
		nodeId: e.id,
		scope: t
	});
	let o = await v$2(e.slots.items ?? [], n);
	return `<nav data-studio-navigation="${i}" aria-label="${escapeAttribute(a)}"><ul>${o.join(``)}</ul></nav>`;
}
async function nr(e, t) {
	let n = Z$1(await P(e, `label`, t)), r = Q$1(Y$1(e.properties.href, ``)), i = r === void 0 ? `<span>${escapeHtml(n)}</span>` : `<a href="${escapeAttribute(r)}"${e.properties.current === !0 ? ` aria-current="page"` : ``}>${escapeHtml(n)}</a>`, a = await v$2(e.slots.children ?? [], t);
	return `${i}${a.length === 0 ? `` : `<button type="button" data-studio-navigation-toggle aria-label="Toggle ${escapeAttribute(n)} navigation">Expand</button><ul data-studio-navigation-children>${a.join(``)}</ul>`}`;
}
async function rr(e, t) {
	let n = J$1(e.properties.maximum, 1, 1e6, 100), r = await P(e, `value`, t), i = typeof r == `number` && Number.isFinite(r) ? Math.max(0, Math.min(n, r)) : 0;
	return `<label>${escapeHtml(Z$1(await P(e, `label`, t)) || `Progress`)} <progress max="${n}" value="${i}">${i} / ${n}</progress></label>`;
}
async function M(e, t) {
	let n = Q$1(Y$1(e.properties.action, ``)), r = Y$1(e.properties[`query-parameter`], `q`), i = /^[A-Za-z][A-Za-z0-9_-]{0,99}$/u.test(r) ? r : `q`, a = Z$1(await P(e, `label`, t)) || `Search`, o = Z$1(await P(e, `placeholder`, t));
	return `<form role="search" method="get"${n === void 0 ? `` : ` action="${escapeAttribute(n)}"`}><label>${escapeHtml(a)} <input type="search" name="${i}"${o.length === 0 ? `` : ` placeholder="${escapeAttribute(o)}"`}></label><button type="submit">Search</button></form>`;
}
async function ir$1(e, t) {
	let n = Z$1(await P(e, `label`, t)) || `Loading`;
	return e.properties.active === !1 ? `<span role="status">${escapeHtml(n)}</span>` : `<span role="status"><span data-studio-spinner data-studio-spinner-size="${[
		`large`,
		`medium`,
		`small`
	].includes(Y$1(e.properties.size, ``)) ? Y$1(e.properties.size, ``) : `medium`}" aria-hidden="true"></span><span class="studio-visually-hidden">${escapeHtml(n)}</span></span>`;
}
async function ar$1(e, t) {
	try {
		let n = parseStudioTableDocument(await P(e, `table`, t)), r = n.columns.map((e) => `<th scope="col">${escapeHtml(e)}</th>`).join(``), i = n.rows.map((e) => `<tr>${e.map((e) => `<td>${escapeHtml(e)}</td>`).join(``)}</tr>`).join(``);
		return `<table data-studio-table>${n.caption === void 0 ? `` : `<caption>${escapeHtml(n.caption)}</caption>`}<thead><tr>${r}</tr></thead><tbody>${i}</tbody></table>`;
	} catch {
		return `<p role="status">Table data unavailable</p>`;
	}
}
async function N(e, t, n) {
	return (await v$2(e.slots[t] ?? [], n)).join(``);
}
function P(e, t, n) {
	if (n.region) {
		if (n.context.resolveRegionBinding) return n.context.resolveRegionBinding(n.region, e, t);
	} else if (n.context.resolveBinding) return n.context.resolveBinding(e, t);
	let r = e.bindings[t];
	return r?.source.kind === `static-value` ? r.source.value : void 0;
}
async function F(e, t) {
	if (!I(e) || t.context.resolveMedia === void 0) return;
	let n = t.region ? await t.context.resolveMedia(e, t.region) : await t.context.resolveMedia(e), r = or$1(n, t.context.allowBlobMedia === !0);
	return r === void 0 ? void 0 : {
		...n,
		src: r
	};
}
function or$1(e, t) {
	let n = Q$1(e.src);
	if (n !== void 0) return n;
	if (!t || !/^blob:https?:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?\/[A-Za-z0-9._~-]+$/u.test(e.src)) return;
	let r = e.mediaType?.toLowerCase();
	if (r !== `image/svg+xml` && r !== `text/html` && r !== `application/xhtml+xml`) return e.src;
}
function I(e) {
	return $$1(e) && e.kind === `media-reference` && typeof e.assetId == `string`;
}
function L(e) {
	if (!$$1(e) || typeof e.id != `string` || typeof e.label != `string`) return;
	let t = {
		id: e.id,
		label: e.label
	};
	if (typeof e.summary == `string` && (t.summary = e.summary), typeof e.url == `string`) {
		let n = Q$1(e.url);
		n !== void 0 && (t.url = n);
	}
	return t;
}
function R(e, t) {
	let n = `<span>${escapeHtml(e.label)}</span>${t && e.summary !== void 0 ? `<p>${escapeHtml(e.summary)}</p>` : ``}`;
	return e.url === void 0 ? n : `<a href="${escapeAttribute(e.url)}">${n}</a>`;
}
function z(e) {
	return e.content.map(B).join(``);
}
function B(e) {
	let t = (e.content ?? []).map(B).join(``);
	switch (e.type) {
		case `doc`: return t;
		case `paragraph`: return `<p>${t}</p>`;
		case `heading`: return `<h${G$1(e.attrs?.level)}>${t}</h${G$1(e.attrs?.level)}>`;
		case `blockquote`: return `<blockquote>${t}</blockquote>`;
		case `callout`: return `<aside data-studio-rich-text-callout data-studio-tone="${ur$1(e.attrs?.tone)}">${t}</aside>`;
		case `bulletList`: return `<ul>${t}</ul>`;
		case `orderedList`: return `<ol${typeof e.attrs?.start == `number` ? ` start="${e.attrs.start}"` : ``}>${t}</ol>`;
		case `listItem`: return `<li>${t}</li>`;
		case `checklist`: return lr$1(e);
		case `checklistItem`: return H(e, W$1(e.attrs?.level), []);
		case `table`: return cr$1(e);
		case `tableRow`: return `<tr>${t}</tr>`;
		case `tableCell`: return `<td>${t}</td>`;
		case `codeBlock`: return `<pre><code data-language="${escapeAttribute(ei$1(e.attrs?.language, `text`))}">${escapeHtml(e.text ?? ``)}</code></pre>`;
		case `horizontalRule`: return `<hr>`;
		case `hardBreak`: return `<br>`;
		case `text`: return sr$1(escapeHtml(e.text ?? ``), e.marks ?? []);
		default: return ``;
	}
}
function sr$1(e, t) {
	let n = e;
	for (let e of [
		`bold`,
		`italic`,
		`strike`,
		`code`,
		`highlight`
	]) {
		let r = t.find((t) => t.type === e);
		if (r === void 0) continue;
		if (e === `highlight`) {
			n = `<mark data-studio-tone="${dr$1(r.attrs?.tone)}">${n}</mark>`;
			continue;
		}
		let i = e === `bold` ? `strong` : e === `italic` ? `em` : e === `strike` ? `del` : `code`;
		n = `<${i}>${n}</${i}>`;
	}
	return n;
}
function cr$1(e) {
	let t = e.content ?? [], n = (e, t) => `<tr>${(e.content ?? []).map((e) => {
		let n = (e.content ?? []).map(B).join(``);
		return t ? `<th scope="col">${n}</th>` : `<td>${n}</td>`;
	}).join(``)}</tr>`;
	if (e.attrs?.header === !0) {
		let [e, ...r] = t;
		return `<table data-studio-rich-text-table>${e === void 0 ? `` : `<thead>${n(e, !0)}</thead>`}${r.length === 0 ? `` : `<tbody>${r.map((e) => n(e, !1)).join(``)}</tbody>`}</table>`;
	}
	return `<table data-studio-rich-text-table><tbody>${t.map((e) => n(e, !1)).join(``)}</tbody></table>`;
}
function lr$1(e) {
	let t = [], n = [t];
	for (let t of e.content ?? []) {
		let e = W$1(t.attrs?.level);
		for (n.length = Math.min(e + 1, n.length); n.length <= e;) {
			let e = n.at(-1);
			if (e === void 0) break;
			let t = e.at(-1);
			t === void 0 && (t = {
				children: [],
				level: Math.min(4, n.length - 1)
			}, e.push(t)), n.push(t.children);
		}
		n[e]?.push({
			children: [],
			level: e,
			node: t
		});
	}
	return `<ul data-studio-rich-text-checklist>${V(t)}</ul>`;
}
function V(e) {
	return e.map((e) => {
		let t = e.children.length === 0 ? `` : `<ul data-studio-rich-text-checklist-level="${e.level + 1}">${V(e.children)}</ul>`;
		return e.node === void 0 ? `<li role="none" data-studio-rich-text-checklist-bridge>${t}</li>` : H(e.node, e.level, e.children);
	}).join(``);
}
function H(e, t, n) {
	let r = e.attrs?.checked === !0, i = (e.content ?? []).map(B).join(``), a = U(e) ? `` : ` aria-label="Checklist item"`, o = n.length === 0 ? `` : `<ul data-studio-rich-text-checklist-level="${t + 1}">${V(n)}</ul>`;
	return `<li data-studio-rich-text-checklist-item data-studio-checked="${String(r)}" data-studio-level="${t}" aria-level="${t + 1}"><label><input type="checkbox" disabled${a}${r ? ` checked` : ``}><span data-studio-rich-text-checklist-content>${i}</span></label>${o}</li>`;
}
function U(e) {
	return (e.content ?? []).some((e) => e.type === `text` && (e.text?.length ?? 0) > 0 || U(e));
}
function ur$1(e) {
	return e === `danger` || e === `success` || e === `warning` ? e : `info`;
}
function dr$1(e) {
	return e === `danger` || e === `info` || e === `success` || e === `warning` ? e : `accent`;
}
function W$1(e) {
	return e === 1 || e === 2 || e === 3 || e === 4 ? e : 0;
}
function ei$1(e, t) {
	return typeof e == `string` ? e : t;
}
function G$1(e) {
	return e === 3 || e === 4 ? e : 2;
}
function K$1(e) {
	return `${e.width === void 0 ? `` : ` width="${q$1(e.width)}"`}${e.height === void 0 ? `` : ` height="${q$1(e.height)}"`}`;
}
function q$1(e) {
	return Number.isInteger(e) && e > 0 && e <= 1e5 ? e : 1;
}
function J$1(e, t, n, r) {
	return typeof e == `number` && Number.isInteger(e) && e >= t && e <= n ? e : r;
}
function Y$1(e, t) {
	return typeof e == `string` ? e : t;
}
function X$1(e) {
	let t = Y$1(e, `neutral`);
	return [
		`error`,
		`information`,
		`neutral`,
		`success`,
		`warning`
	].includes(t) ? t : `neutral`;
}
function Z$1(e) {
	return typeof e == `string` ? e : ``;
}
function Q$1(e) {
	return e.startsWith(`/`) || e.startsWith(`#`) || /^https:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?(?:[/#?]|$)/u.test(e) ? e : void 0;
}
function ti$1(e) {
	if (!/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,239}$/u.test(e)) throw TypeError(`Studio node id must be a schema-valid stable identifier.`);
	let t = `s`;
	for (let n = 0; n < e.length; n += 1) t += e.charCodeAt(n).toString(16).padStart(2, `0`);
	return t;
}
function ni$1(e, t, n) {
	if (e.properties.design === void 0) return ``;
	let r;
	try {
		r = parseStudioPresentationIntent(e.properties.design);
	} catch {
		return ``;
	}
	return r.animation !== void 0 && r.animation !== `none` && (n.css.push(motionCss(t, r.animation, e.motion, n.site?.motion)), n.enhancements.push({
		animation: r.animation,
		kind: `motion`,
		nodeId: e.id,
		scope: t
	})), [
		[`align`, r.align],
		[`animation`, r.animation],
		[`height`, r.height],
		[`inverse`, r.inverse],
		[`margin`, r.margin],
		[`marker`, r.marker],
		[`padding`, r.padding],
		[`position`, r.position],
		[`print`, r.print],
		[`scroll`, r.scrolling],
		[`visible-compact`, r.visibility?.compact],
		[`visible-medium`, r.visibility?.medium],
		[`visible-expanded`, r.visibility?.expanded],
		[`width`, r.width]
	].filter(([, e]) => e !== void 0).map(([e, t]) => ` data-studio-${e}="${escapeAttribute(String(t))}"`).join(``);
}
function $$1(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
// node_modules/@kumwe/studio/dist/local-canvas.js
var STUDIO_LOCAL_CANVAS_VIEWPORTS = Object.freeze([
	{
		base: !0,
		id: `compact`,
		label: {
			key: `studio.local/compact`,
			defaultMessage: `Mobile`
		},
		order: 0,
		previewWidth: 360
	},
	{
		base: !1,
		id: `medium`,
		label: {
			key: `studio.local/medium`,
			defaultMessage: `Tablet`
		},
		order: 1,
		previewWidth: 768
	},
	{
		base: !1,
		id: `expanded`,
		label: {
			key: `studio.local/expanded`,
			defaultMessage: `Desktop`
		},
		order: 2,
		previewWidth: 1440
	}
]);
var StudioLocalCanvas = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c = !1;
	#l = 0;
	#u;
	#d = /* @__PURE__ */ new Set();
	#f = 1440;
	#p = ``;
	#m;
	#h = Promise.resolve();
	#g;
	constructor(e, t) {
		this.#e = e, this.#n = t, this.#t = e.shadowRoot ?? e.attachShadow({ mode: `open` }), this.#r = new CSSStyleSheet(), this.#i = new CSSStyleSheet(), this.#t.adoptedStyleSheets = [this.#r, this.#i], this.#t.addEventListener(`click`, this.#b), this.#t.addEventListener(`submit`, this.#y), this.#t.addEventListener(`load`, this.#x, !0), e.ownerDocument.defaultView?.addEventListener(`resize`, this.#x), e.ownerDocument.defaultView?.addEventListener(`scroll`, this.#x, !0), this.#a = typeof ResizeObserver > `u` ? void 0 : new ResizeObserver(this.#x), this.#a?.observe(e), e.ownerDocument.fonts?.ready.then(this.#x);
	}
	get ready() {
		return this.#h;
	}
	update(e, t, n) {
		if (this.#c) return Promise.resolve();
		this.#l += 1;
		let r = this.#l;
		this.#g?.controller.abort(), this.#o?.abort();
		let i = new AbortController();
		return this.#o = i, this.#u = void 0, this.#n.onGeometry(void 0), this.#n.onState(`rendering`), this.#h = this.#_(e, t, n, r, i), this.#h;
	}
	refreshGeometry() {
		this.#x();
	}
	playMotion(e, t = !1) {
		this.#g?.controller.abort();
		let n = this.#e.ownerDocument.defaultView;
		if (this.#c || !n) return;
		let r = new AbortController();
		this.#g = {
			nodeId: e,
			controller: r
		};
		let { signal: i } = r, a = () => {
			if (i.aborted || n.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches) return;
			let t = [...this.#t.querySelectorAll(`[data-studio-animation]`)].find((t) => t.dataset.studioNode === e);
			if (!t || t.dataset.studioAnimation === `none`) return;
			this.reveal(e), t.getBoundingClientRect(), t.dataset.studioPlay = ``, i.addEventListener(`abort`, () => {
				delete t.dataset.studioPlay, this.#x();
			}, { once: !0 });
			let a = t.getAnimations?.().find((e) => `animationName` in e && e.animationName === `studio-${t.dataset.studioScope}`), o = () => r.abort();
			a?.finished.then(o, o);
		};
		this.#h.then(() => {
			if (i.aborted) return;
			if (!t) return a();
			let e = n.setTimeout(a, 120);
			i.addEventListener(`abort`, () => n.clearTimeout(e), { once: !0 });
		});
	}
	revealRegion(e) {
		this.#e.clientWidth && (this.#S(), this.#t.querySelector(`${e}[data-studio-bar]`)?.scrollIntoView?.({
			block: `nearest`,
			inline: `nearest`
		}));
	}
	reveal(e, t = !1) {
		this.#g && this.#g.nodeId !== e && this.#g.controller.abort();
		for (let n of this.#t.querySelectorAll(`[data-studio-node]`)) if (n.dataset.studioNode === e) {
			n.scrollIntoView?.({
				block: `nearest`,
				inline: `nearest`,
				behavior: t ? `smooth` : `instant`
			});
			break;
		}
		this.#x();
	}
	dispose() {
		this.#c || (this.#c = !0, this.#l += 1, this.#g?.controller.abort(), this.#o?.abort(), this.#s?.dispose(), this.#a?.disconnect(), this.#m !== void 0 && this.#e.ownerDocument.defaultView?.cancelAnimationFrame(this.#m), this.#t.removeEventListener(`click`, this.#b), this.#t.removeEventListener(`submit`, this.#y), this.#t.removeEventListener(`load`, this.#x, !0), this.#e.ownerDocument.defaultView?.removeEventListener(`resize`, this.#x), this.#e.ownerDocument.defaultView?.removeEventListener(`scroll`, this.#x, !0), D$5(null, this.#t), this.#t.adoptedStyleSheets = [], this.#n.onGeometry(void 0));
	}
	async #_(c, l, u, d, f) {
		try {
			if (!Number.isFinite(u) || u < 1 || u > 1e4) throw RangeError(`The canvas width is outside the supported viewport bounds.`);
			let p = structuredClone(c), m = l.entry === void 0 ? void 0 : structuredClone(l.entry), h = {
				...l.renderContext,
				resolveRegionBinding: l.renderContext?.resolveRegionBinding ?? ((e, t, n) => s$5(t, n, m)),
				resolveBinding: l.renderContext?.resolveBinding ?? ((e, t) => s$5(e, t, m))
			}, [g, _] = await Promise.all([renderStudioWeb(p, h), computePreviewDraftDigest(p)]);
			if (!this.#v(d, f)) return;
			this.#s?.dispose(), this.#s = void 0, this.#f = u;
			let v = g.css.replaceAll(/@media\s*\(width\s*(>=|<)\s*(48|75)rem\)/gu, `@container studio-local-canvas (width $1 $2rem)`), y = h.siteStyle?.background, b = y && /^#[a-f0-9]{6}$/iu.test(y) ? `:host .canvas-page{background:${y}}` : ``;
			this.#r.replaceSync(`
:host{display:block;min-inline-size:0;color:#18202a;background:white}
.canvas-frame{position:relative;min-block-size:20rem;overflow:hidden}
.canvas-viewport{position:absolute;inset-block-start:0;inset-inline-start:0;transform-origin:top left;container-type:inline-size;container-name:studio-local-canvas;font:400 16px/1.5 system-ui,sans-serif}
.canvas-page{display:flow-root;min-block-size:320px;padding:24px;box-sizing:border-box;overflow-wrap:anywhere}
.canvas-page :is(h1,h2,h3,h4,h5,h6){line-height:1.2}
.canvas-page [data-studio-layout]:empty{min-block-size:max(4rem,var(--studio-slot-height,0px));outline:1px dashed #c5cad2;outline-offset:-1px}
.canvas-page :is(h1,h2,h3,h4,h5,h6,[data-studio-part=value]):empty{min-block-size:1.2em;outline:1px dashed #c5cad2}
.canvas-page [data-studio-field-hint]:empty{padding:.75em 1em;outline-offset:-1px;border-radius:.25em}
.canvas-page [data-studio-field-hint]:empty::before{content:attr(data-studio-field-hint);font-weight:500;opacity:.8}
.canvas-page [data-studio-block]:not([data-studio-position]){position:relative}
:host([data-edit-bars]) [data-studio-bar]:hover{cursor:pointer;outline:2px solid var(--studio-primary);outline-offset:2px}
.canvas-page img{max-inline-size:100%;block-size:auto}
.canvas-page [data-studio-animation]:not([data-studio-play]){animation:none!important}
.canvas-page [data-studio-play][data-studio-measure]{transform:none!important}
.canvas-page :is(a,span)[data-studio-part=action]{display:inline-block;padding:.7em 1.2em;border:1px solid currentColor;border-radius:.3rem;text-decoration:none}
` + b + v), D$5(b$9`<div class="canvas-frame">
          <div class="canvas-viewport">
            <div class="canvas-page">${o$10(g.html)}</div>
          </div>
        </div>`, this.#t);
			let x = this.#t.querySelector(`.canvas-page`);
			if (x === null) throw Error(`The local canvas has no rendered page.`);
			p.roots.length || h.editingRegion || x.querySelector(`slot`) || x.insertBefore(x.ownerDocument.createElement(`slot`), x.querySelector(`footer[data-studio-bar]`)), this.#d = o$4(p.roots);
			let S = [...x.querySelectorAll(`[data-studio-node]`)], C = S.map((e) => e.dataset.studioNode ?? ``);
			if (C.length !== this.#d.size || new Set(C).size !== C.length || C.some((e) => !this.#d.has(e))) throw Error(`The local canvas renderer did not preserve the exact node inventory.`);
			if (this.#n.fieldLabel) for (let e of S) {
				let t = e.querySelector(`:scope > [data-studio-part="value"]`);
				if (!t) continue;
				let n = t.hasChildNodes() ? void 0 : this.#n.fieldLabel(e.dataset.studioNode ?? ``);
				n ? t.dataset.studioFieldHint = n : delete t.dataset.studioFieldHint;
			}
			let w = await enhanceStudioWeb(x, {
				...g,
				enhancements: g.enhancements.filter((e) => e.kind !== `motion`)
			}, { signal: f.signal });
			if (!this.#v(d, f)) {
				w.dispose();
				return;
			}
			this.#s = w, this.#u = _, this.#a?.disconnect(), this.#a?.observe(this.#e), this.#a?.observe(x), this.#S(), this.#n.onState(`current`), this.#x();
		} catch {
			if (!this.#v(d, f)) return;
			this.#u = void 0, this.#s?.dispose(), this.#s = void 0, D$5(null, this.#t), this.#n.onGeometry(void 0), this.#n.onState(`unavailable`);
		}
	}
	#v(e, t) {
		return !this.#c && !t.signal.aborted && e === this.#l;
	}
	#y = (e) => {
		e.preventDefault();
	};
	#b = (e) => {
		let t = e.composedPath();
		t.some((e) => e instanceof Element && e.matches(`a,form`)) && e.preventDefault();
		let n = t.find((e) => e instanceof HTMLElement && e.dataset.studioNode !== void 0);
		if (n instanceof HTMLElement && n.dataset.studioNode !== void 0 && this.#d.has(n.dataset.studioNode)) this.#n.onActivated(n.dataset.studioNode);
		else if (!t.some((e) => e instanceof Element && e.matches(`summary, input, select, textarea, button`))) {
			let e = t.find((e) => e instanceof HTMLElement && e.hasAttribute(`data-studio-bar`));
			e instanceof HTMLElement && (e.localName === `header` || e.localName === `footer`) && this.#n.onRegion?.(e.localName);
		}
	};
	#x = () => {
		if (this.#c || this.#m !== void 0) return;
		let e = this.#e.ownerDocument.defaultView;
		e !== null && (this.#m = e.requestAnimationFrame(() => {
			this.#m = void 0, this.#S();
		}));
	};
	#S() {
		if (this.#c || this.#u === void 0 || !this.#e.isConnected) return;
		let e = this.#t.querySelector(`.canvas-page`);
		if (e === null) return;
		let t = e.querySelector(`[data-studio-play]`);
		t?.setAttribute(`data-studio-measure`, ``);
		try {
			this.#C(e, this.#u);
		} finally {
			t?.removeAttribute(`data-studio-measure`);
		}
	}
	#C(e, t) {
		let n = this.#e.clientWidth, r = n > 0 ? Math.min(1, n / this.#f) : 1, i = Math.max(320, e.scrollHeight, e.offsetHeight), a = `.canvas-viewport{inline-size:${this.#f}px;--studio-slot-height:${Math.ceil(52 / r)}px;transform:scale(${r})}.canvas-frame{block-size:${Math.ceil(i * r)}px}`;
		a !== this.#p && (this.#p = a, this.#i.replaceSync(a));
		let o = this.#e.getBoundingClientRect();
		if (o.width <= 0 || o.height <= 0) return;
		let s = {}, c = [];
		for (let t of e.querySelectorAll(`[data-studio-node]`)) {
			let e = t.dataset.studioNode;
			if (e === void 0 || !this.#d.has(e)) continue;
			let n = [...t.getClientRects()].filter((e) => e.width > 0 && e.height > 0).map((e) => ({
				height: e.height,
				width: e.width,
				x: e.x - o.x,
				y: e.y - o.y
			}));
			n.length === 0 ? c.push(e) : s[e] = n;
		}
		this.#n.onGeometry({
			draftDigest: t,
			measurements: s,
			unknownNodeIds: c,
			viewport: {
				devicePixelRatio: this.#e.ownerDocument.defaultView?.devicePixelRatio ?? 1,
				height: o.height,
				scrollX: 0,
				scrollY: 0,
				width: o.width
			}
		});
	}
};
function o$4(e) {
	let t = /* @__PURE__ */ new Set(), n = [...e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e !== void 0) {
			if (t.has(e.id)) throw TypeError(`The canvas draft contains duplicate node identities.`);
			t.add(e.id);
			for (let t of Object.values(e.slots)) n.push(...t);
		}
	}
	return t;
}
function s$5(e, t, n) {
	let r = e.bindings[t];
	if (r === void 0) return;
	if (r.transforms.length !== 0) return r.onError === `fallback` ? r.fallback : void 0;
	if (r.source.kind === `static-value`) return r.source.value;
	if (r.source.kind !== `entry-field`) return r.onError === `fallback` ? r.fallback : void 0;
	let i = n?.values;
	for (let e of r.source.fieldPath) {
		if (typeof i != `object` || !i || Array.isArray(i) || !Object.hasOwn(i, e)) return r.onNull === `fallback` ? r.fallback : void 0;
		i = i[e];
	}
	return i ?? (r.onNull === `fallback` ? r.fallback : void 0);
}
// node_modules/@kumwe/studio/dist/scalar-controls.js
function isScalarControlSchema(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = e;
	return typeof t.type == `string` && [
		`string`,
		`boolean`,
		`number`,
		`integer`
	].includes(t.type) || Array.isArray(t.enum) && t.enum.length > 0 && t.enum.length <= 200 && t.enum.every((e) => e === null || typeof e == `string` || typeof e == `boolean` || typeof e == `number` && Number.isFinite(e));
}
function renderScalarControl(i) {
	let { label: a, key: o, schema: s, value: c, readOnly: l, onChange: u } = i, d = Array.isArray(s.enum) ? s.enum.filter(r$6) : void 0;
	if (d !== void 0) return b$9`<label class="scalar-control" data-scalar-key=${o}>
      <span>${a}</span>
      <select
        ?disabled=${l}
        @change=${(e) => {
		let t = e.currentTarget;
		if (!(t instanceof HTMLSelectElement) || l) return;
		let n = d[Number(t.value)];
		n !== void 0 && u(n);
	}}
      >
        <option value="" disabled .selected=${!d.some((e) => e === c)}>
          —
        </option>
        ${d.map((t, n) => b$9`<option value=${String(n)} .selected=${t === c}>
              ${i.optionLabel?.(t) ?? String(t)}
            </option>`)}
      </select>
    </label>`;
	if (s.type === `boolean`) return b$9`<label class="scalar-control scalar-checkbox" data-scalar-key=${o}>
      <input
        type="checkbox"
        .checked=${c === !0}
        ?disabled=${l}
        @change=${(e) => {
		e.currentTarget instanceof HTMLInputElement && !l && u(e.currentTarget.checked);
	}}
      />
      <span>${a}</span>
    </label>`;
	let f = (e) => {
		let t = e.currentTarget;
		if (l || !(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement)) return;
		let n = t.checkValidity();
		if (t.setAttribute(`aria-invalid`, n ? `false` : `true`), n) {
			if (s.type === `number` || s.type === `integer`) {
				if (t.value.trim() === ``) return;
				let e = Number(t.value);
				Number.isFinite(e) && (s.type !== `integer` || Number.isSafeInteger(e)) && u(e);
			} else u(t.value);
		}
	};
	if (i.multiline === !0) return b$9`<label class="scalar-control" data-scalar-key=${o}>
      <span>${a}</span>
      <textarea
        rows="4"
        .value=${typeof c == `string` ? c : ``}
        ?disabled=${l}
        minlength=${n$6(s.minLength)}
        maxlength=${n$6(s.maxLength)}
        @input=${f}
      ></textarea>
    </label>`;
	let p = s.type === `integer` || s.type === `number`;
	return b$9`<label class="scalar-control" data-scalar-key=${o}>
    <span>${a}</span>
    <input
      type=${p ? `number` : `text`}
      .value=${typeof c == `string` || typeof c == `number` ? String(c) : ``}
      ?disabled=${l}
      step=${p ? s.type === `integer` ? `1` : `any` : A$5}
      min=${n$6(s.minimum)}
      max=${n$6(s.maximum)}
      minlength=${n$6(s.minLength)}
      maxlength=${n$6(s.maxLength)}
      @input=${f}
    />
  </label>`;
}
function n$6(e) {
	return typeof e == `number` && Number.isFinite(e) ? String(e) : A$5;
}
function r$6(e) {
	return e === null || typeof e == `string` || typeof e == `boolean` || typeof e == `number` && Number.isFinite(e);
}
// node_modules/@kumwe/studio/dist/block-preview.js
var r$5 = [
	`#dce3ff`,
	`#5364db`,
	`#354569`,
	`#15998f`,
	`#fff`
];
function i$5(e, t, n, r) {
	return `M${e} ${t}h${n}v${r}H${e}Z`;
}
function a$3(e, t, n) {
	let r = n * 2;
	return `M${e - n} ${t}a${n} ${n} 0 1 0 ${r} 0a${n} ${n} 0 1 0 -${r} 0`;
}
var o$3 = i$5(21, 10, 66, 32);
var s$4 = [
	o$3,
	`M21 42l23-23 24 23Z`,
	`M49 42l21-17 17 17Z`,
	a$3(60, 19, 3)
];
var c$5 = [o$3, `M46 26h16M54 18v16`];
var l$6 = /* @__PURE__ */ new Map([
	[CORE_PRODUCTION_BLOCK_TYPES.accordion, [
		`M22 9h64v8H22ZM22 22h64v8H22ZM22 35h64v8H22Z`,
		`M72 13h7M72 26h7M72 39h7`,
		`M29 13h22M29 26h29M29 39h24`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.accordionItem, [
		o$3,
		`M70 18h8`,
		`M29 18h26M29 27h46M29 33h33`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.article, [
		i$5(31, 6, 46, 40),
		i$5(38, 13, 24, 4),
		`M38 24h31M38 30h31M38 36h21`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.attachment, [o$3, `M65 25l-10 10a7 7 0 0 1-10-10l10-10a4 4 0 0 1 6 6L51 31l-1-1 10-10a3 3 0 0 0-4-4l-10 10a6 6 0 0 0 8 8l10-10Z`]],
	[CORE_PRODUCTION_BLOCK_TYPES.audio, [
		``,
		a$3(30, 26, 10),
		`M49 24v4M55 18v16M61 12v28M67 19v14M73 16v20M79 21v10M85 24v4`,
		``,
		`M28 22v8l6-4Z`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.badge, [
		`M40 16h28a10 10 0 0 1 0 20H40a10 10 0 0 1 0-20`,
		`M49 26h18`,
		``,
		a$3(40, 26, 3)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.callToAction, [
		``,
		i$5(23, 14, 62, 24),
		``,
		``,
		`M33 26h22M63 26h8M67 21l5 5-5 5-1-1 4-4-4-4Z`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.callout, [
		o$3,
		i$5(21, 10, 3, 32),
		`M33 20h23M33 27h42M33 33h32`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.card, [
		i$5(30, 5, 48, 42),
		`M30 24l15-12 11 9 10-6 12 9Z`,
		`M37 31h30M37 38h19`,
		a$3(59, 12, 2)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.chart, [
		i$5(26, 27, 10, 14) + i$5(71, 21, 10, 20),
		i$5(41, 17, 10, 24),
		``,
		i$5(56, 9, 10, 32)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.code, [
		``,
		`M60 11l-12 30`,
		`M41 16 29 26l12 10-3 1-13-11 13-11ZM67 16l12 10-12 10 3 1 13-11-13-11Z`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.columns, [i$5(57, 10, 30, 32), i$5(21, 10, 30, 32)]],
	[CORE_PRODUCTION_BLOCK_TYPES.contentCollection, [
		i$5(22, 9, 15, 14) + i$5(22, 29, 15, 14),
		`M44 13h26M44 33h26`,
		`M44 20h41M44 40h41`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.contentReference, [
		i$5(22, 10, 45, 32),
		`M58 26h24M76 20l7 6-7 6-1-1 5-5-5-5Z`,
		`M29 18h19M29 25h14M29 32h18`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.countdown, [
		o$3,
		a$3(54, 26, 13),
		``,
		``,
		`M53 17v10l7 3-1 1-8-3V17Z`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.cover, [...s$4, `M38 26h32M46 32h16`]],
	[CORE_PRODUCTION_BLOCK_TYPES.descriptionItem, [
		``,
		i$5(24, 15, 25, 5),
		`M24 28h60M24 35h42`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.descriptionList, [
		``,
		`M24 8h25M24 30h25`,
		`M24 15h60M24 21h42M24 37h60M24 43h42`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.diagram, [
		i$5(42, 7, 24, 12),
		i$5(24, 32, 20, 12),
		`M54 20v6M34 26h40M34 26v6M74 26v6`,
		i$5(64, 32, 20, 12)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.dialog, [
		o$3,
		i$5(38, 14, 32, 24),
		``,
		``,
		`M44 21h19M44 27h13M57 33h7`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.divider, [
		``,
		`M20 26h68`,
		``,
		a$3(54, 26, 3)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.drawing, [``, `M28 37c15 9 26-9 37 0t16-1q-5 10-16 3t-20 0q-12 5-17-2ZM32 33l2-9L53 5l7 7-19 19Z`]],
	[CORE_PRODUCTION_BLOCK_TYPES.embed, [
		o$3,
		`M39 17 28 26l11 9M69 17l11 9-11 9`,
		``,
		i$5(47, 19, 14, 14)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.gallery, [
		i$5(21, 10, 41, 32) + i$5(68, 10, 19, 13) + i$5(68, 29, 19, 13),
		`M21 42l15-16 9 8 8-5 9 13Z`,
		``,
		a$3(47, 21, 3)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.grid, [i$5(21, 29, 30, 13) + i$5(57, 10, 30, 13) + i$5(57, 29, 30, 13), i$5(21, 10, 30, 13)]],
	[CORE_PRODUCTION_BLOCK_TYPES.heading, [
		``,
		i$5(22, 18, 49, 9),
		`M22 34h65`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.icon, [``, `M54 7l6 12 14 2-10 10 2 13-12-6-12 6 2-13-10-10 14-2Z`]],
	[CORE_PRODUCTION_BLOCK_TYPES.image, s$4],
	[CORE_PRODUCTION_BLOCK_TYPES.label, [
		`M26 16h42l12 10-12 10H26Z`,
		`M34 26h22`,
		``,
		a$3(67, 26, 2)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.math, [``, `M39 12h30v3H45l11 11-11 11h24v3H39v-3l12-11-12-11Z`]],
	[CORE_PRODUCTION_BLOCK_TYPES.money, [
		i$5(23, 10, 62, 32),
		a$3(54, 26, 10),
		``,
		a$3(33, 26, 2) + a$3(75, 26, 2)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.navigation, [
		i$5(16, 16, 76, 20),
		`M41 26h10M58 26h10M75 26h10`,
		``,
		a$3(27, 26, 4)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.navigationItem, [
		``,
		`M30 26h34M30 34h34`,
		`M72 23l5 6 5-6Z`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.notice, [
		o$3,
		`M43 22h32M43 30h22`,
		``,
		a$3(32, 26, 6),
		`M32 23v3M32 29h0`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.popover, [
		`M29 8h50v21H60l-6 6-6-6H29Z`,
		`M44 42h20`,
		`M37 16h34M37 22h21`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.progress, [
		i$5(20, 22, 68, 8),
		i$5(20, 22, 42, 8),
		``,
		a$3(62, 26, 6)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.richText, [
		``,
		`M23 13h45`,
		`M23 22h62M23 30h62M23 38h34`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.search, [
		i$5(19, 14, 70, 24),
		a$3(32, 25, 5),
		`M36 29l4 4M47 26h30`,
		``,
		a$3(32, 25, 2)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.section, [o$3, i$5(28, 16, 52, 20)]],
	[CORE_PRODUCTION_BLOCK_TYPES.stack, [i$5(21, 22, 66, 8) + i$5(21, 35, 66, 8), i$5(21, 9, 66, 8)]],
	[CORE_PRODUCTION_BLOCK_TYPES.spinner, [
		a$3(54, 26, 16),
		`M54 10a16 16 0 0 1 16 16H54Z`,
		``,
		``,
		a$3(54, 26, 10)
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.tab, [
		o$3,
		i$5(21, 10, 23, 7),
		`M28 26h48M28 33h29`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.table, [
		o$3,
		i$5(21, 10, 66, 8),
		``,
		``,
		`M21 20h66M21 31h66M43 10v32M65 10v32`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.tabs, [
		o$3,
		i$5(21, 10, 20, 8),
		`M47 14h14M68 14h14M28 26h48M28 33h29`
	]],
	[CORE_PRODUCTION_BLOCK_TYPES.video, [
		o$3,
		a$3(54, 26, 11),
		``,
		``,
		`M51 21v10l8-5Z`
	]]
]);
var u$4 = /* @__PURE__ */ new Map([
	[`studio.pattern/article`, [
		``,
		i$5(27, 12, 89, 9),
		`M27 32h155M27 41h155M27 50h155M27 59h91`
	]],
	[`studio.pattern/collection-index`, [
		i$5(25, 24, 33, 16) + i$5(25, 46, 33, 16),
		i$5(25, 9, 64, 6),
		`M67 29h69M67 36h117M67 51h69M67 58h117`
	]],
	[`studio.pattern/document-header`, [
		i$5(26, 14, 56, 44),
		i$5(98, 31, 86, 10),
		`M26 58l23-21 33 21Z`,
		a$3(65, 26, 4)
	]],
	[`studio.pattern/faq`, [
		i$5(23, 11, 164, 50),
		i$5(32, 19, 83, 6),
		`M32 36h133M32 45h147M32 54h94`,
		`M165 22h12`
	]],
	[`studio.pattern/feature-grid`, [
		i$5(19, 13, 52, 46) + i$5(79, 13, 52, 46) + i$5(139, 13, 52, 46),
		`M29 40h32M89 40h32M149 40h32`,
		``,
		a$3(45, 27, 5) + a$3(105, 27, 5) + a$3(165, 27, 5)
	]],
	[`studio.pattern/hero`, [
		i$5(10, 5, 190, 62),
		i$5(46, 15, 118, 10) + i$5(80, 46, 50, 12),
		`M67 35h76`,
		``,
		`M92 52h26`
	]],
	[`studio.pattern/media-gallery`, [
		i$5(16, 8, 100, 56) + i$5(124, 8, 70, 24) + i$5(124, 40, 70, 24),
		`M16 64l41-34 24 20 11-8 24 22Z`,
		`M124 32l39-16 31 16ZM124 64l24-17 46 17Z`,
		a$3(77, 22, 5)
	]],
	[`studio.pattern/pricing`, [
		i$5(55, 5, 100, 62),
		i$5(77, 47, 56, 12),
		`M88 16h34M82 27h46v9H82Z`,
		``,
		`M90 53h30`
	]],
	[`studio.pattern/product`, [
		i$5(19, 9, 78, 54),
		i$5(108, 14, 57, 8) + `M19 63l32-28 46 28Z`,
		`M108 32h82M108 40h55`,
		a$3(73, 26, 5) + i$5(108, 51, 33, 6)
	]],
	[`studio.pattern/tabbed-content`, [
		i$5(21, 25, 168, 38) + i$5(78, 9, 50, 16),
		i$5(21, 9, 50, 16),
		`M90 17h26M31 36h144M31 45h144M31 54h94`,
		``,
		`M33 17h26`
	]]
]);
function d$3(n, i = `0 0 108 52`) {
	return b$9`<svg
    class="block-symbol"
    aria-hidden="true"
    focusable="false"
    viewBox=${i}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${n.map((e, n) => e ? w$9`<path fill=${r$5[n]} stroke=${r$5[n]} d=${e}></path>` : null)}
  </svg>`;
}
function renderBlockPreview(e) {
	return d$3(l$6.get(e) ?? c$5);
}
function renderPatternPreview(e) {
	let t = u$4.get(e);
	return t ? d$3(t, `0 0 210 72`) : d$3(c$5);
}
function renderColumnsPreview(e) {
	let t = 72 / e;
	return d$3([Array.from({ length: e }, (e, n) => i$5(21 + n * t, 10, t - 6, 32)).join(``), `M21 10h66`]);
}
// node_modules/@kumwe/studio/dist/builder-icon.js
var n$5 = `M2 4h20v16H2Z`;
var r$4 = `a.7 .7 0 1 1 1.4 0a.7 .7 0 1 1-1.4 0Z`;
var i$4 = `M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6`;
var a$2 = /* @__PURE__ */ new Map([
	[CORE_PRODUCTION_BLOCK_TYPES.accordion, `M2 3h20v7H2ZM2 14h20v7H2ZM6 6.5h5M16 6l1 1 1-1M6 17.5h5M16 17l1 1 1-1`],
	[CORE_PRODUCTION_BLOCK_TYPES.accordionItem, n$5 + `M2 10h20M6 7h5M16 7h2M6 14h12M6 17h7`],
	[CORE_PRODUCTION_BLOCK_TYPES.article, `M4 2h16v20H4ZM8 6h5M8 10h8M8 14h8M8 18h5`],
	[CORE_PRODUCTION_BLOCK_TYPES.attachment, `M20 11 11 20a5.7 5.7 0 0 1-8-8l9-9a4 4 0 0 1 5.6 5.6l-9 9a2.1 2.1 0 0 1-3-3L14 6`],
	[CORE_PRODUCTION_BLOCK_TYPES.audio, `M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4`],
	[CORE_PRODUCTION_BLOCK_TYPES.badge, `M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6ZM7 12h.2M11 12h6`],
	[CORE_PRODUCTION_BLOCK_TYPES.callToAction, `M2 6h20v12H2ZM6 12h11M14 9l3 3-3 3`],
	[CORE_PRODUCTION_BLOCK_TYPES.callout, n$5 + `M6 4v16M10 9h5M10 13h8M10 16h6`],
	[CORE_PRODUCTION_BLOCK_TYPES.card, `M4 2h16v20H4ZM4 12h16M4 12l5-5 4 4 3-2 4 3M8 15.5h8M8 19h5`],
	[CORE_PRODUCTION_BLOCK_TYPES.chart, `M3 21V11h4v10ZM10 21V3h4v18ZM17 21V7h4v14Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.code, `M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16`],
	[CORE_PRODUCTION_BLOCK_TYPES.columns, `M2 4h8v16H2ZM14 4h8v16h-8Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.contentCollection, `M2 4h6v6H2ZM2 14h6v6H2ZM12 5h7M12 9h10M12 15h7M12 19h10`],
	[CORE_PRODUCTION_BLOCK_TYPES.contentReference, `M16 7V3H3v18h13v-4M7 7h4M7 17h3M10 12h12M19 9l3 3-3 3`],
	[CORE_PRODUCTION_BLOCK_TYPES.countdown, `M20.5 13a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0ZM10 2h4M12 2v2.5M12 8v5l3 2M18 7l2-2`],
	[CORE_PRODUCTION_BLOCK_TYPES.cover, n$5 + `M2 17l4-4 4 4M12 20l6-6 4 4M8 9h8`],
	[CORE_PRODUCTION_BLOCK_TYPES.descriptionItem, `M3 6h8M6 12h15M6 17h10`],
	[CORE_PRODUCTION_BLOCK_TYPES.descriptionList, `M2 3h8M6 7h16M6 10h11M2 14h8M6 18h16M6 21h11`],
	[CORE_PRODUCTION_BLOCK_TYPES.diagram, `M8 2h8v6H8ZM2 16h7v6H2ZM15 16h7v6h-7ZM12 8v4M5.5 16v-4h13v4`],
	[CORE_PRODUCTION_BLOCK_TYPES.dialog, n$5 + `M6 8h12v8H6ZM9 11h5M13 14h2`],
	[CORE_PRODUCTION_BLOCK_TYPES.divider, `M2 12h7M15 12h7M12 9l3 3-3 3-3-3Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.drawing, `M3 16l1-4 9-9a2.8 2.8 0 0 1 4 4l-9 9-5 1ZM10 6l4 4M3 21c7-5 10 3 18-3`],
	[CORE_PRODUCTION_BLOCK_TYPES.embed, n$5 + `M10 9l-4 3 4 3M14 9l4 3-4 3`],
	[CORE_PRODUCTION_BLOCK_TYPES.gallery, `M2 4h12v16H2ZM17 4h5v6h-5ZM17 14h5v6h-5ZM2 17l5-5 7 7M10 8h.2`],
	[CORE_PRODUCTION_BLOCK_TYPES.grid, `M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.heading, `M5 5h4M7 5v14M5 19h4M15 5h4M17 5v14M15 19h4M7 12h10`],
	[CORE_PRODUCTION_BLOCK_TYPES.icon, `M12 2l3 6.5 7 1-5 5 1 7-6-3.5-6 3.5 1-7-5-5 7-1Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.image, n$5 + `M2 17l6-6 6 6M12 15l5-5 5 5M14 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.label, `M2 5h12l8 7-8 7H2ZM8 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.math, `M19 7V4H5l8 8-8 8h14v-3`],
	[CORE_PRODUCTION_BLOCK_TYPES.money, `M2 5h20v14H2ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM5 12h.2M19 12h.2`],
	[CORE_PRODUCTION_BLOCK_TYPES.navigation, `M2 7h20v10H2ZM5 11h2v2H5ZM11 12h3M17 12h2`],
	[CORE_PRODUCTION_BLOCK_TYPES.navigationItem, `M3 11h10M3 15h10M16 10l2.5 3 2.5-3`],
	[CORE_PRODUCTION_BLOCK_TYPES.notice, `M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v6M12 17v-.2`],
	[CORE_PRODUCTION_BLOCK_TYPES.popover, `M3 3h18v12h-6l-3 3-3-3H3ZM7 7h10M7 11h6M8 21h8`],
	[CORE_PRODUCTION_BLOCK_TYPES.progress, `M2 9h20v6H2ZM14 9v6M5 12h6`],
	[CORE_PRODUCTION_BLOCK_TYPES.richText, `M3 5h14M3 10h18M3 15h18M3 20h10`],
	[CORE_PRODUCTION_BLOCK_TYPES.search, i$4],
	[CORE_PRODUCTION_BLOCK_TYPES.section, n$5 + `M6 8h12v8H6Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.spinner, `M12 2v4M12 18v4M2 12h4M18 12h4M19 5l-3 3M8 16l-3 3M5 5l3 3`],
	[CORE_PRODUCTION_BLOCK_TYPES.stack, `M3 3h18v7H3ZM3 14h18v7H3Z`],
	[CORE_PRODUCTION_BLOCK_TYPES.tab, `M2 4h8v4h12v12H2ZM6 12h12M6 16h7`],
	[CORE_PRODUCTION_BLOCK_TYPES.table, n$5 + `M2 9h20M2 14.5h20M9 4v16M15 4v16`],
	[CORE_PRODUCTION_BLOCK_TYPES.tabs, n$5 + `M2 9h20M9 4v5M16 4v5M6 13h12M6 17h7`],
	[CORE_PRODUCTION_BLOCK_TYPES.video, n$5 + `M10 8v8l6-4Z`],
	[`edit`, `M3 21l1-5L17 3a2.8 2.8 0 0 1 4 4L8 20ZM14 6l4 4`],
	[`duplicate`, `M8 8h13v13H8ZM4 16H3V3h13v1`],
	[`delete`, `M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7`],
	[`plus`, `M4 12h16M12 4v16`],
	[`up`, `M12 20V4m-6 6 6-6 6 6`],
	[`down`, `M12 4v16m-6-6 6 6 6-6`],
	[`right`, `M4 12h16m-6-6 6 6-6 6`],
	[`left`, `M20 12H4m6-6-6 6 6 6`],
	[`more`, `M4 12${r$4}M11.3 12${r$4}M18.6 12${r$4}`],
	[`close`, `M5 5l14 14M19 5 5 19`],
	[`search`, i$4],
	[`desktop`, `M2 4h20v13H2ZM12 17v4M8 21h8`],
	[`tablet`, `M4 2h16v20H4ZM11 19h2`],
	[`mobile`, `M7 3h10v18H7ZM11 18h2`],
	[`laptop`, `M4 5h16v11H4ZM4 16l-2 3h20l-2-3`],
	[`website`, `M3 12a9 9 0 1 1 18 0 9 9 0 1 1-18 0ZM3 12h18M12 3c-5 4-5 14 0 18 5-4 5-14 0-18Z`],
	[`next`, `M9 6l6 6-6 6`],
	[`library`, `M3 4h5v16H3ZM8 4h5v16H8ZM14 5l4-1 4 15-4 1Z`],
	[`layout`, n$5 + `M2 9h20M9 9v11`],
	[`layers`, `M12 2l10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5`],
	[`settings`, `M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 4v4h4V4ZM14 10v4h4v-4ZM6 16v4h4v-4Z`],
	[`undo`, `M9 4 3 10l6 6M3 10h10a8 8 0 0 1 8 8v1`],
	[`redo`, `M15 4l6 6-6 6M21 10H11a8 8 0 0 0-8 8v1`],
	[`preview`, `M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z`],
	[`collapse`, n$5 + `M9 4v16M17 9l-3 3 3 3`],
	[`expand`, n$5 + `M9 4v16M14 9l3 3-3 3`],
	[`check`, `M3 12l6 6L21 6`],
	[`link`, `M9 15l6-6M10 6l2-2a5.7 5.7 0 0 1 8 8l-2 2M14 18l-2 2a5.7 5.7 0 0 1-8-8l2-2`],
	[`page`, `M4 2h10l6 6v14H4ZM14 2v6h6M8 13h8M8 17h5`]
]);
function builderIcon(e, n) {
	return w$9`<svg
    class=${n ? `builder-icon block-symbol` : `builder-icon`}
    aria-hidden="true"
    focusable="false"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d=${a$2.get(e) ?? `M12 2l9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5M12 12v10`}></path>
  </svg>`;
}
// node_modules/@kumwe/studio/dist/builder-styles.js
var builderStyles = i$19`
  :host {
    --studio-primary: #0967bd;
    --studio-muted: #536174;
  }
  .builder-icon {
    flex: none;
    pointer-events: none;
    vertical-align: middle;
  }
  .library,
  .library-tools,
  .panel-header,
  .outline,
  .inspector {
    background: #f6f6f6;
  }
  .library,
  .outline,
  .inspector {
    border-block: 0;
    border-inline-start: 0;
    scrollbar-width: thin;
  }
  .outline,
  .inspector {
    padding-inline: clamp(0.75rem, 1.6cqi, 1.625rem);
    scroll-padding-block-start: 4rem;
    padding-block-start: 0;
  }
  .panel-header {
    position: sticky;
    inset-block-start: 0;
    z-index: 2;
    align-items: center;
    display: flex;
    gap: 0.5rem;
    justify-content: space-between;
    padding-block: 0.75rem;
    margin: 0;
  }
  .panel-header button,
  .library-heading button,
  .canvas-toolbar button,
  .selection-actions button {
    align-items: center;
    display: inline-flex;
    gap: 0.4rem;
    justify-content: center;
    line-height: 1.4;
  }
  .panel-header .add-blocks-toggle {
    background: white;
    color: var(--studio-primary);
    border-color: transparent;
    border-radius: 2rem;
    min-block-size: 2.125rem;
  }
  .panel-header .panel-back {
    background: transparent;
    border-color: transparent;
    color: var(--studio-primary);
    padding-inline-start: 0;
  }
  .panel-header .panel-back:hover {
    text-decoration: underline;
  }
  .panel-header .add-blocks-toggle:is(:hover, [aria-expanded='true']) {
    background: var(--studio-primary);
    color: white;
  }
  .breadcrumb[data-single='true'] {
    clip-path: inset(50%);
    position: absolute;
    block-size: 1px;
    inline-size: 1px;
    overflow: hidden;
  }
  .selection-actions .outline-move-up::before,
  .selection-actions .outline-move-down::before {
    content: none;
  }
  .selection-actions .builder-icon,
  .library-heading .builder-icon,
  .panel-header .builder-icon {
    font-size: 1rem;
  }
  .library-heading {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    flex-wrap: wrap;
    padding-block-end: 0.5rem;
  }
  .library-heading h2 {
    margin: 0;
  }
  .library-heading button,
  .canvas-toolbar button {
    background: transparent;
    border-color: transparent;
    padding: 0.375rem;
    min-block-size: 2rem;
    font-size: 0.8125rem;
    color: var(--studio-muted);
  }
  .library-heading .chooser-toggle {
    margin-inline-start: auto;
    color: var(--studio-primary);
  }
  .library-search {
    position: relative;
    display: flex;
    align-items: center;
  }
  .library-search .builder-icon {
    position: absolute;
    inset-inline-start: 0.75rem;
    font-size: 1.125rem;
    color: var(--studio-muted);
  }
  .library-search input {
    padding-inline-start: 2.375rem;
    border-radius: 0;
    font-size: 0.875rem;
    min-block-size: 2.5rem;
  }
  .library-destination {
    margin-block: 0.5rem 0;
    background: #e5f1fd;
    color: #164779;
    font-size: 0.8125rem;
    padding: 0.5rem 0.75rem;
    overflow-wrap: anywhere;
  }
  .library-filters button {
    border-radius: 0;
    background: transparent;
    border-block-end: 2px solid var(--studio-border);
  }
  .library-filters button[aria-pressed='true'] {
    background: transparent;
    border-block-end-color: currentColor;
  }
  .palette button {
    background: transparent;
    border-color: transparent;
    color: #49505a;
    border-radius: 0;
    font-weight: 400;
  }
  .palette button:hover:enabled {
    color: var(--studio-primary);
    border-color: transparent;
    background: #ebedf0;
    box-shadow: none;
  }
  .canvas-toolbar {
    justify-content: flex-start;
    gap: 0.5rem;
    padding-block: 0.375rem;
    min-block-size: 2.375rem;
    flex-shrink: 0;
  }
  .canvas-toolbar .viewport-switcher {
    gap: 0.25rem;
    flex-wrap: wrap;
  }
  .canvas-toolbar .toolbar {
    gap: 0.125rem;
  }
  .canvas-toolbar .command-palette-toggle {
    margin-inline-start: auto;
  }
  .canvas-toolbar .builder-icon {
    font-size: 1.125rem;
  }
  .canvas-toolbar button {
    min-inline-size: 2.125rem;
  }
  .canvas-toolbar button[aria-pressed='true'],
  .canvas-toolbar button:enabled:hover,
  .library-heading button:enabled:hover,
  .library-filters button:hover {
    background: #e4eef9;
    color: #07579e;
  }
  .canvas-toolbar button:disabled {
    opacity: 0.45;
  }
  .preview-canvas-region[data-hovered='true'] {
    fill: transparent;
    stroke: var(--studio-primary);
  }
  .preview-canvas-region[data-selected='true'] {
    fill: #1275e009;
  }
  .canvas-tool-layer {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    pointer-events: none;
    z-index: 1;
  }
  .canvas-tools {
    display: flex;
    align-items: center;
    background: var(--studio-primary);
    color: white;
    border-radius: 0.3125rem;
    pointer-events: auto;
  }
  .canvas-tools button {
    color: inherit;
    background: transparent;
    border: none;
    padding: 0;
    display: grid;
    place-items: center;
    height: 34px;
    width: 35px;
    font-size: 17px;
  }
  .canvas-tools .add-glyph {
    margin: 0;
    font-size: 21px;
  }
  .canvas-tools .add-label {
    display: none;
  }
  .canvas-tools button:focus-visible {
    outline: 2px solid white;
    outline-offset: -3px;
  }
  .canvas-tools button:hover:enabled {
    background: #093f88;
  }
  .canvas-tools button:disabled {
    opacity: 0.5;
  }
  @container studio-workspace (width >= 56rem) {
    .workspace[data-panel-view='structure'][data-library='open']:has(.canvas[data-empty='false']) {
      grid-template-rows: minmax(14rem, 0.85fr) minmax(11rem, 1.15fr) 0 auto auto;
    }
  }
  .command-palette {
    z-index: 7;
  }
  .carry-label {
    z-index: 8;
  }
  .chooser-shade {
    display: none;
  }
  @container studio-workspace (width >= 56rem) {
    .workspace[data-sidebar='hidden'] {
      grid-template-columns: 0 minmax(0, 1fr);
    }
    .workspace[data-sidebar='hidden'] > .panel {
      display: none;
    }
    .workspace[data-chooser='expanded'] .chooser-shade {
      background: #14243852;
      display: block;
      position: absolute;
      inset: 0;
      z-index: 4;
    }
    .workspace[data-chooser='expanded'] > .library {
      position: absolute;
      grid-area: auto;
      inset: 4% max(5%, (100% - 82rem) / 2);
      padding-inline: 2rem;
      border: 0;
      border-radius: 0;
      box-shadow: 0 1.25rem 4rem #11264133;
      z-index: 5;
      scroll-padding-block-start: 11rem;
    }
    /* Keep pointer capture on the same card, exposing the page beneath it. */
    .workspace[data-chooser='expanded'][data-carrying='true'] > :is(.library, .chooser-shade) {
      opacity: 0;
      pointer-events: none;
    }
    .workspace[data-chooser='expanded'] .library-heading {
      padding-block-end: 0.75rem;
    }
    .workspace[data-chooser='expanded'] .library-tools {
      padding-block: 1rem 0.5rem;
      display: grid;
      align-items: center;
      column-gap: 2rem;
      grid-template-columns: minmax(14rem, 1fr) minmax(20rem, 1fr);
    }
    .workspace[data-chooser='expanded'] :is(.library-heading, .library-destination) {
      grid-column: 1 / -1;
    }
    .chooser-count {
      color: var(--studio-muted);
      font-size: 0.8125rem;
      margin-inline-start: 0.625rem;
    }
    .workspace[data-chooser='expanded'] .palette {
      grid-template-columns: repeat(auto-fill, minmax(8.75rem, 1fr));
      gap: 0.5rem;
    }
    .workspace[data-chooser='expanded'] .pattern-palette {
      grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
    }
    .chooser-group {
      grid-column: 1 / -1;
      border-block-end: 1px solid var(--studio-border);
      margin-block: 1rem 0.5rem;
    }
    .chooser-group h3 {
      font-size: 0.8125rem;
      font-weight: 550;
      text-transform: uppercase;
      margin: 0 0 0.625rem;
    }
    .workspace[data-chooser='expanded'] .palette button {
      min-block-size: 6.5rem;
      gap: 0.625rem;
      scroll-margin-block-start: 1rem;
    }

    .palette .builder-icon.block-symbol {
      inline-size: 1.875rem;
      block-size: 1.875rem;
    }
  }
  @container studio-workspace (width < 82rem) {
    .toolbar-label {
      clip-path: inset(50%);
      block-size: 1px;
      inline-size: 1px;
      overflow: hidden;
      position: absolute;
      white-space: nowrap;
    }
  }
  @container studio-workspace (width < 56rem) {
    .canvas-toolbar .sidebar-toggle,
    .library-heading :is(.chooser-toggle, .chooser-close) {
      display: none;
    }
    .library-heading {
      padding-block-end: 0.25rem;
    }
  }
`;
// node_modules/lit-html/directives/keyed.js
/**
* @license
* Copyright 2021 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/ var i$3 = e$12(class extends i$17 {
	constructor() {
		super(...arguments), this.key = A$5;
	}
	render(r, t) {
		return this.key = r, t;
	}
	update(r, [t, e]) {
		return t !== this.key && (p$8(r), this.key = t), e;
	}
});
// node_modules/@kumwe/studio/dist/text-style.js
var roles = {
	default: `studio.shell/type-default`,
	secondary: `studio.shell/type-secondary`,
	tertiary: `studio.shell/type-tertiary`
};
var roleNames = [
	`default`,
	`secondary`,
	`tertiary`
];
var s$3 = {
	system: `studio.shell/text-style-system`,
	sans: `studio.shell/text-style-sans`,
	serif: `studio.shell/text-style-serif`,
	classic: `studio.shell/text-style-classic`,
	mono: `studio.shell/text-style-mono`
};
function fontName(e, r) {
	if (!STUDIO_FONTS.includes(e)) return r(`studio.shell/type-base`);
	let i = s$3[e];
	return i ? r(i) : STUDIO_FONT_STACKS[e].split(`,`)[0]?.replaceAll(/["']/gu, ``) ?? e;
}
var c$4 = {
	decoration: {
		none: `studio.shell/text-style-none`,
		underline: `studio.shell/text-style-underline`,
		"line-through": `studio.shell/text-style-strike`,
		overline: `studio.shell/text-style-overline`,
		line: `studio.shell/type-line`,
		bullet: `studio.shell/type-bullet`
	},
	weight: {
		regular: `studio.shell/text-style-regular`,
		medium: `studio.shell/text-style-medium`,
		bold: `studio.shell/text-style-bold`
	},
	style: {
		normal: `studio.shell/text-style-normal`,
		italic: `studio.shell/text-style-italic`
	}
};
function optionLabels(e, n, r = !0) {
	return e === `font` ? STUDIO_FONTS.filter((e) => r || s$3[e]).map((e) => [e, fontName(e, n)]) : Object.entries(c$4[e]).filter(([e]) => r || e !== `line` && e !== `bullet`).map(([e, t]) => [e, n(t)]);
}
function renderColor({ id: e, label: t, message: n, value: r, fallback: a, inherited: o, disabled: s = !1, change: c, clear: l }) {
	function u(e) {
		let t = e.currentTarget;
		if (!(t instanceof HTMLInputElement) || s) return;
		let n = t.value.trim(), i = n.replace(/^#/u, ``).toLowerCase();
		if (n !== `` && !/^(?:[a-f0-9]{3}|[a-f0-9]{6})$/u.test(i)) {
			t.value = n, t.setAttribute(`data-checked`, ``);
			return;
		}
		t.removeAttribute(`data-checked`);
		let a = i.length === 3 ? i.replace(/./gu, `$&$&`) : i, o = a === `` ? `` : `#` + a;
		t.value = o, o !== (r ?? ``).toLowerCase() && c(o);
	}
	return b$9`<div class="text-color">
    <label for=${e}>${t}</label>
    <div class="text-color-value">
      <input
        id=${e}
        type="color"
        ?disabled=${s}
        ?data-theme=${!r && !o}
        .value=${r ?? o ?? `#3754ba`}
        @change=${u}
      />
      <input
        class="text-hex"
        type="text"
        pattern="#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})"
        dir="ltr"
        spellcheck="false"
        autocomplete="off"
        aria-label=${n(`studio.shell/text-style-hex`) + ` · ` + t}
        aria-describedby=${e + `-help`}
        placeholder=${o ?? a}
        .value=${r ?? ``}
        ?disabled=${s}
        @change=${u}
        @input=${(e) => {
		let t = e.currentTarget;
		t instanceof HTMLInputElement && t.removeAttribute(`data-checked`);
	}}
        @keydown=${(e) => {
		let t = e.currentTarget;
		t instanceof HTMLInputElement && !e.isComposing && (e.key === `Enter` ? (e.preventDefault(), u(e)) : e.key === `Escape` && (t.value = r ?? ``, t.removeAttribute(`data-checked`)));
	}}
      />
      <button
        type="button"
        aria-label=${l ?? n(`studio.shell/type-reset-color`)}
        title=${l ?? n(`studio.shell/type-reset-color`)}
        ?disabled=${s || !r}
        @click=${() => {
		!s && r && c(``);
	}}
      >
        ×
      </button>
    </div>
    <small id=${e + `-help`} role="alert">${n(`studio.shell/text-style-invalid`)}</small>
  </div>`;
}
function l$5(e) {
	return !!e && Object.hasOwn(roles, e);
}
function renderTextStyle({ node: t, page: n, site: s, baseFont: c, baseColor: u, parts: d, part: f, disabled: p, message: m, onPart: h, onChange: g, onSite: _ }) {
	if (!d[0]) return A$5;
	let v = d.includes(f) ? f : d[0], y = (t ? t.typography : n)?.[v] ?? {}, b = t ? n?.[v] : void 0, x = studioTextLevel(t, v), S = !t && v === `heading`, C = S ? void 0 : s?.typography?.[x], w = s?.typography?.body, T = {
		font: C?.default?.font ?? w?.default?.font ?? c,
		color: C?.default?.color ?? w?.default?.color ?? u,
		decoration: C?.default?.decoration ?? (c ? `none` : void 0)
	}, E = m(s ? `studio.shell/type-base` : `studio.shell/text-style-theme`);
	function D(e, t) {
		if (p || (y[e] ?? ``) === t) return;
		let n = { ...y };
		t === `` ? Reflect.deleteProperty(n, e) : Object.assign(n, { [e]: t }), g(n);
	}
	function O(e, t) {
		let n = e === `color` ? [] : optionLabels(e, m, !!s), r = !!s && (e === `font` || e === `decoration` || e === `color`), o = (t) => {
			let r = S || e === `weight` || e === `style` ? void 0 : C?.[t]?.[e] ?? T[e], i = n.find(([e]) => e === r)?.[1] ?? r;
			return m(roles[t]) + ` · ` + (i ?? (S ? m(`studio.shell/type-levels`) : E));
		}, c = b?.[e], u = e === `weight` ? C?.weight : e === `style` ? C?.style ?? w?.style : void 0, d = n.find(([e]) => e === u)?.[1], f = c ? m(`studio.shell/style-page`) + ` · ` + (l$5(c) ? o(c) : n.find(([e]) => e === c)?.[1] ?? c) : r ? o(`default`) : d ? m(`studio.shell/type-site`) + ` · ` + d : S && s ? m(`studio.shell/type-levels`) : E, h = y[e] ?? ``, g = n.map(([e, t]) => b$9`<option value=${e} .selected=${h === e}>${t}</option>`);
		return b$9`<label>
      <span>${m(t)}</span>
      <select
        data-style=${e}
        ?disabled=${p}
        @change=${(t) => {
			let i = t.currentTarget;
			if (!(i instanceof HTMLSelectElement)) return;
			let a = i.value;
			(a === `` || r && l$5(a) || n.some(([e]) => e === a)) && D(e, a);
		}}
      >
        <option value="" .selected=${!h}>${f}</option>
        ${r ? roleNames.filter((e) => e !== "default" || c !== void 0 || h === "default").map((e) => b$9`<option value=${e} .selected=${h === e}>${o(e)}</option>`) : A$5}
        ${e === `color` && h && !l$5(h) ? b$9`<option value=${h} selected>${m(`studio.shell/type-custom`)} · ${h}</option>` : A$5}
        ${r && n.length ? b$9`<optgroup label=${m(`studio.shell/type-custom`)}>${g}</optgroup>` : g}
      </select>
    </label>`;
	}
	let k = y.color ?? b?.color, A = l$5(k) ? k : `default`, j = k && !l$5(k) ? k : S ? void 0 : C?.[A]?.color ?? T.color;
	return b$9`<section
    class="text-style"
    aria-labelledby=${t ? `text-style-heading` : `page-type-heading`}
  >
    <div class="text-style-header">
      <h3 id=${t ? `text-style-heading` : `page-type-heading`} tabindex="-1">
        ${m(t ? `studio.shell/text-style-heading` : `studio.shell/page-styles`)}
      </h3>
      <button
        type="button"
        ?disabled=${p || Object.keys(y).length === 0}
        @click=${() => {
		p || g({});
	}}
      >
        ${m(`studio.shell/text-style-reset`)}
      </button>
    </div>
    ${d.length > 1 ? b$9`<div class="text-style-parts">
            ${d.map((n) => b$9`<button
                  type="button"
                  aria-pressed=${String(n === v)}
                  @click=${() => h(n)}
                >
                  ${m(n === `heading` ? t ? `studio.shell/text-style-title` : `studio.shell/style-headings` : t ? t.type === CORE_PRODUCTION_BLOCK_TYPES.card ? `studio.shell/text-style-summary` : `studio.shell/text-style-body` : `studio.shell/style-other-text`)}
                </button>`)}
          </div>` : A$5}
    ${t ? A$5 : b$9`<p class="hint">${m(`studio.shell/page-style-help`)}</p>`}
    ${O(`font`, `studio.shell/text-style-font`)}
    ${s ? O(`color`, `studio.shell/text-style-color`) : A$5}
    ${i$3(JSON.stringify([t?.id, v]), renderColor({
		id: t ? `color-picker` : `page-color-picker`,
		label: m(s ? `studio.shell/type-custom-color` : `studio.shell/text-style-color`),
		message: m,
		value: l$5(y.color) ? void 0 : y.color,
		inherited: j,
		fallback: E,
		disabled: p,
		change: (e) => D(`color`, e),
		...s ? {} : { clear: m(`studio.shell/text-style-clear`) }
	}))}
    ${O(`decoration`, `studio.shell/text-style-decoration`)}
    ${O(`weight`, `studio.shell/text-style-weight`)}
    ${O(`style`, `studio.shell/text-style-style`)}
    ${s && _ ? b$9`<button
            type="button"
            class="edit-global-type"
            @click=${() => _(S ? `h1` : x)}
          >
            ${m(`studio.shell/type-edit`)}${!S && v === `heading` ? ` · ` + x.toUpperCase() : ``}
          </button>` : A$5}
  </section>`;
}
// node_modules/@kumwe/studio/dist/motion-controls.js
var n$4 = [
	[`up`, `studio.shell/move-upward`],
	[`down`, `studio.shell/move-downward`],
	[`left`, `studio.shell/move-leftward`],
	[`right`, `studio.shell/move-rightward`]
];
var r$3 = [
	[`linear`, `studio.shell/motion-linear`],
	[`ease`, `studio.shell/motion-ease`],
	[`ease-in`, `studio.shell/motion-in`],
	[`ease-out`, `studio.shell/motion-out`],
	[`ease-in-out`, `studio.shell/motion-in-out`]
];
function renderMotionControls(i) {
	let { kind: a, motion: o = {}, disabled: s, message: c, change: l, replay: u } = i, d = (t, n, r, a, u) => {
		let d = o[t] ?? i.defaults?.[t] ?? r;
		return b$9`<label class="scalar-control">
      <span>${c(n)}</span>
      <input
        type="number"
        name=${t}
        min=${a}
        max=${u}
        required
        .value=${String(d)}
        ?disabled=${s}
        @change=${(e) => {
			let n = e.currentTarget;
			n instanceof HTMLInputElement && !s && (n.reportValidity() ? d !== n.valueAsNumber && l({
				...o,
				[t]: n.valueAsNumber
			}) : n.value = String(d));
		}}
      />
    </label>`;
	}, f = (t, n, r, a) => {
		let u = o[t] ?? i.defaults?.[t] ?? a;
		return b$9`<label class="scalar-control">
      <span>${c(n)}</span>
      <select
        name=${t}
        ?disabled=${s}
        @change=${(e) => {
			let n = e.currentTarget;
			n instanceof HTMLSelectElement && !s && u !== n.value && r.some(([e]) => e === n.value) && l({
				...o,
				[t]: n.value
			});
		}}
      >
        ${r.map(([t, n]) => b$9`<option value=${t} .selected=${u === t}>${c(n)}</option>`)}
      </select>
    </label>`;
	};
	return b$9`<div class="motion-controls">
    ${a === `slide` || a === `parallax` ? b$9`
            <h3>${c(`studio.shell/motion-movement`)}</h3>
            ${f(`direction`, `studio.shell/motion-direction`, n$4, `up`)}
            ${d(`distance`, `studio.shell/motion-distance`, 24, 1, 150)}
          ` : A$5}
    ${a === `parallax` ? b$9`<p class="hint">${c(`studio.shell/motion-scroll`)}</p>` : b$9`
            <h3>${c(`studio.shell/motion-timing`)}</h3>
            ${d(`duration`, `studio.shell/motion-duration`, 450, 100, 5e3)}
            ${d(`delay`, `studio.shell/motion-delay`, 0, 0, 5e3)}
            ${f(`easing`, `studio.shell/motion-easing`, r$3, `ease-out`)}
          `}
    ${u ? b$9`<button type="button" class="motion-replay" @click=${u}>
              ${c(`studio.shell/motion-replay`)}
            </button>
            <p class="motion-reduced hint">${c(`studio.shell/motion-reduced`)}</p>` : A$5}
  </div>`;
}
// node_modules/@kumwe/studio/dist/site-controls.js
function o$2(e, t, n) {
	let r = { ...e };
	return n === void 0 ? Reflect.deleteProperty(r, t) : r[t] = n, r;
}
var s$2 = [
	[`header`, `studio.shell/site-control-top`],
	[`footer`, `studio.shell/site-control-bottom`],
	[`both`, `studio.shell/site-control-both`]
];
function c$3(t, n, r) {
	let i = t.parentElement?.querySelector(`[role=alert]`);
	i && (i.textContent = ``);
	try {
		return parseStudioSiteStyle(n), !0;
	} catch {
		return i && (i.textContent = r), t.focus(), !1;
	}
}
function siteNumber(e, t, r, i, a, o, s) {
	return b$9` <label class="site-field">
    ${t}
    <input
      type="number"
      name=${e}
      min=${i}
      max=${a}
      step=${e === `letterSpacing` || e === `lineHeight` ? `any` : `1`}
      placeholder=${s}
      .value=${String(r ?? ``)}
      @change=${(e) => {
		let t = e.currentTarget;
		if (!(t instanceof HTMLInputElement)) return;
		if (!t.reportValidity()) {
			t.value = String(r ?? ``);
			return;
		}
		let n = t.value === `` ? void 0 : t.valueAsNumber;
		n !== r && o(n);
	}}
    />
  </label>`;
}
function renderSiteControls(e) {
	let { section: t, site: l, message: d, onChange: f } = e, p = d(`studio.shell/site-control-auto`), m = d(`studio.shell/text-style-reset`);
	function h(e, t, i, a, o) {
		return b$9`<label class="site-field">
      ${d(t)}
      <select
        name=${e}
        @change=${(e) => {
			let t = e.currentTarget;
			if (!(t instanceof HTMLSelectElement)) return;
			let n = a.find(([e]) => e === t.value)?.[0];
			n !== i && o(n);
		}}
      >
        ${e !== `menuPosition` && e !== `mobileMenu` ? b$9`<option value="" .selected=${!i}>${p}</option>` : A$5}
        ${a.map(([e, t]) => b$9`<option value=${e} .selected=${i === e}>${d(t)}</option>`)}
      </select>
    </label>`;
	}
	function g(e, t, n, r) {
		let a = d(t);
		return renderColor({
			id: `site-` + e,
			label: a,
			message: (e) => d(e),
			value: n,
			fallback: p,
			clear: m + ` · ` + a,
			change: (e) => r(e === `` ? void 0 : e)
		});
	}
	return b$9`<div class="site-fields">${function() {
		let i = (t, r) => b$9`<details ?open=${!!l[t] || !l[`${t}Blocks`]?.length}>
          <summary>${d(r)}</summary>
          <input
            aria-label=${d(r)}
            maxlength="500"
            name=${t}
            .value=${l[t] ?? ``}
            @change=${(e) => {
			let n = e.currentTarget;
			if (!(n instanceof HTMLInputElement)) return;
			let r = n.value.trim() || void 0, i = o$2(l, t, r);
			c$3(n, i, d(`studio.shell/site-control-invalid`)) ? (n.value = r ?? ``, r !== l[t] && f(i)) : n.value = l[t] ?? ``;
		}}
          />
          <small role="alert"></small>
        </details>
        ${u$3(e, t)}`;
		if (t === `layout`) return siteNumber(`contentWidth`, d(`studio.shell/site-control-width`), l.contentWidth, 320, 2560, (e) => f(o$2(l, `contentWidth`, e)), p);
		if (t === `menus`) return b$9`${l.menu?.length ? b$9`
              ${h(`menuPosition`, `studio.shell/site-control-menu`, l.menuPosition ?? `header`, s$2, (e) => f(o$2(l, `menuPosition`, e)))}
              ${h(`mobileMenu`, `studio.shell/site-control-mobile`, l.mobileMenu ?? `collapse`, [[`collapse`, `studio.shell/site-control-collapse`], [`wrap`, `studio.shell/site-control-wrap`]], (e) => f(o$2(l, `mobileMenu`, e)))}
            ` : b$9`<p class="hint">${d(`studio.shell/site-control-no-menu`)}</p>`}${u$3(e)}`;
		if (t === `motion`) return b$9` <p class="hint">${d(`studio.shell/site-control-motion`)}</p>
        ${renderMotionControls({
			kind: `slide`,
			motion: l.motion,
			message: d,
			disabled: !1,
			replay: void 0,
			change: (e) => f({
				...l,
				motion: e
			})
		})}
        <button
          class="site-motion-reset"
          type="button"
          ?disabled=${!l.motion}
          @click=${() => f(o$2(l, `motion`, void 0))}
        >
          ${m}
        </button>`;
		if (t === `global`) return b$9`<h3>${d(`studio.shell/site-control-colors`)}</h3>
        ${g(`background`, `studio.shell/site-control-background`, l.background, (e) => f(o$2(l, `background`, e)))}
        ${g(`link`, `studio.shell/site-control-links`, l.link, (e) => f(o$2(l, `link`, e)))}
        <h3>${d(`studio.shell/site-control-spacing-title`)}</h3>
        ${siteNumber(`spacing`, d(`studio.shell/site-control-spacing`), l.spacing, 0, 128, (e) => f(o$2(l, `spacing`, e)), p)}
        <p class="hint">${d(`studio.shell/site-control-gap-help`)}</p>`;
		let _ = l[t] ?? {}, v = (e) => (n) => {
			let r = o$2(_, e, n);
			f(o$2(l, t, Object.keys(r).length ? r : void 0));
		};
		return b$9`<div class="text-style-header">
        <h3>${d(`studio.shell/site-control-chrome`)}</h3>
        <button
          type="button"
          ?disabled=${!l[t]}
          @click=${() => f(o$2(l, t, void 0))}
        >
          ${m}
        </button>
      </div>
      ${g(`color`, `studio.shell/text-style-color`, _.color, v(`color`))}
      ${g(`background`, `studio.shell/site-control-background`, _.background, v(`background`))}
      ${siteNumber(`padding`, d(`studio.shell/site-control-padding`), _.padding, 0, 128, v(`padding`), p)}
      ${siteNumber(`radius`, d(`studio.shell/site-control-corners`), _.radius, 0, 100, v(`radius`), p)}
      <details>
        <summary>${d(`studio.shell/site-control-edges`)}</summary>
        ${siteNumber(`borderWidth`, d(`studio.shell/site-control-thickness`), _.borderWidth, 0, 12, v(`borderWidth`), p)}
        ${_.borderWidth === 0 ? A$5 : g(`borderColor`, `studio.shell/site-control-border`, _.borderColor, v(`borderColor`))}
        ${_.borderWidth === 0 ? A$5 : h(`borderStyle`, `studio.shell/site-control-border-style`, _.borderStyle, [
			[`solid`, `studio.shell/site-control-solid`],
			[`dashed`, `studio.shell/site-control-dashed`],
			[`dotted`, `studio.shell/site-control-dotted`]
		], v(`borderStyle`))}
        ${h(`shadow`, `studio.shell/site-control-shadow`, _.shadow, [
			[`none`, `studio.shell/text-style-none`],
			[`soft`, `studio.shell/site-control-soft`],
			[`strong`, `studio.shell/site-control-strong`]
		], v(`shadow`))}
      </details>
      <details>
        <summary>${d(`studio.shell/site-control-advanced`)}</summary>
        ${h(`align`, `studio.shell/site-control-align`, _.align, [
			[`start`, `studio.shell/site-control-start`],
			[`center`, `studio.shell/site-control-center`],
			[`end`, `studio.shell/site-control-end`]
		], v(`align`))}
        ${h(`transform`, `studio.shell/site-control-case`, _.transform, [
			[`none`, `studio.shell/text-style-none`],
			[`uppercase`, `studio.shell/site-control-upper`],
			[`lowercase`, `studio.shell/site-control-lower`],
			[`capitalize`, `studio.shell/site-control-capitalize`]
		], v(`transform`))}
        ${siteNumber(`letterSpacing`, d(`studio.shell/site-control-tracking`), _.letterSpacing, -5, 30, v(`letterSpacing`), p)}
      </details>
      ${t === `headerStyle` ? i(`header`, `studio.shell/site-control-header`) : t === `footerStyle` ? i(`footer`, `studio.shell/site-control-footer`) : A$5}`;
	}()}</div>`;
}
var l$4 = {
	text: `studio.shell/site-control-text`,
	heading: `studio.shell/site-control-heading`,
	link: `studio.shell/site-control-link`,
	button: `studio.shell/site-control-button`,
	divider: `studio.shell/site-control-divider`
};
function u$3({ site: e, region: t, message: i, onChange: a }, u) {
	let d = u ? `modules` : `menu`, f = e[d] ?? [], p = f.map((e, t) => ({
		item: e,
		index: t
	})).filter(({ item: e }) => !(`kind` in e) || e.position === u || e.position === `both`);
	if (u && !p.length) return A$5;
	let m = i(`studio.shell/site-control-invalid`), h = i(`studio.shell/site-control-addresses`), g = (n) => {
		let r = !u && !f.length && !e.menuPosition && t === `footer` ? {
			...e,
			menuPosition: t
		} : e;
		a(n.length ? {
			...r,
			[d]: n
		} : o$2(e, d, void 0));
	}, _ = (e) => {
		let t = p[e]?.index ?? f.length, a = f[t], o = a && `kind` in a ? a : void 0;
		function l(e, r) {
			return b$9`<label
        >${i(r)}
        <input
          required
          name=${e}
          dir=${e === `url` ? `ltr` : `auto`}
          .value=${a?.[e] ?? ``}
          @change=${(n) => {
				let r = n.currentTarget;
				if (!a || !(r instanceof HTMLInputElement)) return;
				let i = r.value.trim(), o = f.with(t, {
					...a,
					[e]: i
				});
				c$3(r, { [d]: o }, e === `label` ? m : h) ? (r.value = i, i !== a[e] && g(o)) : r.value = a[e] ?? ``;
			}}
        />
        <small role="alert"></small>
      </label>`;
		}
		return b$9`
      ${o ? b$9`<label class="site-field"
              >${i(`studio.shell/site-control-position`)}
              <select
                name="position"
                @change=${(n) => {
			if (!(n.currentTarget instanceof HTMLSelectElement)) return;
			let r = n.currentTarget.value, i = s$2.find(([e]) => e === r)?.[0];
			if (!i || i === o.position) return;
			let a = n.currentTarget.closest(`.site-fields`);
			g(f.with(t, {
				...o,
				position: i
			})), i !== u && i !== `both` && v(a, e);
		}}
              >
                ${s$2.map(([e, t]) => b$9`<option value=${e} .selected=${o.position === e}>${i(t)}</option>`)}
              </select>
            </label>` : A$5}
      ${o?.kind === `divider` ? A$5 : l(`label`, o ? `studio.shell/site-control-text` : `studio.shell/site-control-label`)}
      ${o && !o.url ? A$5 : l(`url`, `studio.shell/site-control-url`)}
    `;
	};
	function v(e, t) {
		queueMicrotask(() => {
			if (!e) return;
			let n = e.querySelectorAll(`details[name=site-item]`), r = n[Math.min(t, n.length - 1)];
			for (let e of n) e.open = e === r;
			(r?.querySelector(`summary`) ?? e.querySelector(`form input, details:last-of-type > summary`))?.focus();
		});
	}
	function y(e, t, n) {
		let r = p[t];
		if (!r || !(e.currentTarget instanceof Element)) return;
		let i = e.currentTarget.closest(`.site-fields`), a = n === void 0 ? void 0 : p[n];
		if (n === void 0) g(f.toSpliced(r.index, 1));
		else if (!a) return;
		else if (`kind` in r.item && r.item.position === `both` && `kind` in a.item && a.item.position === `both`) g(f.with(r.index, a.item).with(a.index, r.item));
		else {
			let [e, t] = `kind` in r.item && r.item.position === `both` ? [a, r] : [r, a], n = f.toSpliced(e.index, 1);
			n.splice(t.index, 0, e.item), g(n);
		}
		v(i, n ?? t);
	}
	let b = p.map(({ item: e }, t) => b$9`<details name="site-item">
        <summary>
          ${`kind` in e ? b$9`${e.label ?? i(l$4[e.kind])}
                  <span
                    >${e.label ? i(l$4[e.kind]) + ` · ` : ``}
                    ${i(s$2.find(([t]) => t === e.position)?.[1] ?? s$2[0][1])}</span
                  >` : e.label}
        </summary>
        ${_(t)}
        <div class="site-menu-actions">
          <button type="button" ?disabled=${!t} @click=${(e) => y(e, t, t - 1)}>
            ${i(`studio.shell/move-up`)}
          </button>
          <button
            type="button"
            ?disabled=${t === p.length - 1}
            @click=${(e) => y(e, t, t + 1)}
          >
            ${i(`studio.shell/move-down`)}
          </button>
          <button type="button" @click=${(e) => y(e, t)}>
            ${i(`studio.shell/delete`)}
          </button>
        </div>
      </details>`);
	return u ? b$9`<details class="site-shared">
      <summary>${i(`studio.shell/site-shared-items`)}</summary>
      <p class="hint">${i(`studio.shell/site-control-module-help`)}</p>
      ${b}
    </details>` : b$9`${b}${f.length === 32 ? b$9`<p class="hint">${i(`studio.shell/site-control-limit`)}</p>` : b$9` <form @submit=${function(e) {
		e.preventDefault();
		let t = e.currentTarget;
		if (!(t instanceof HTMLFormElement) || f.length >= 32) return;
		let n = t.querySelector(`[name=label]`), r = t.querySelector(`[name=url]`);
		if (!n || !r) return;
		let i = n.value.trim(), a = r.value.trim();
		c$3(n, { menu: [{
			label: i,
			url: `/`
		}] }, m) && c$3(r, { menu: [{
			label: i,
			url: a
		}] }, h) && (g([...f, {
			label: i,
			url: a
		}]), n.value = ``, r.value = ``, n.focus());
	}}>
          ${_(f.length)}
          <p class="hint">${h}</p>
          <button type="submit">+ ${i(`studio.shell/site-control-add`)}</button>
        </form>`}`;
}
var siteControlStyles = i$19`
  .site-fields,
  .type-fields,
  .site-fields :is(label, form) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.375rem;
    font-size: 0.8125rem;
  }
  .site-fields :is(.site-field, .scalar-control),
  .type-fields > label {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.48fr);
    align-items: center;
    gap: 0.5rem;
  }
  .site-fields h3,
  .type-fields h3,
  .motion-controls h3 {
    text-transform: uppercase;
    font-size: 0.75rem;
    font-weight: 550;
    margin: 0.375rem 0;
  }
  .site-fields > h3:not(:first-child),
  .motion-controls h3:not(:first-child) {
    margin-block-start: 1.5rem;
  }
  .site-motion-reset,
  .type-fields .reset-role {
    justify-self: end;
  }
  .site-panel :is(.site-motion-reset, .text-style-header button, .reset-role) {
    padding: 0.25rem;
    border-color: transparent;
    background: transparent;
    color: var(--studio-primary);
  }
  .site-fields :is(input, select) {
    width: 100%;
    box-sizing: border-box;
    min-block-size: 2.25rem;
  }
  /* Let the value and the swatch stand out. Reveal the editable area on hover or focus. */
  .site-panel :is(input, select) {
    border-radius: 0;
    min-inline-size: 0;
  }
  .site-panel :is(input[type='number'], select, .text-hex) {
    padding: 0.25rem;
    text-align: end;
    min-block-size: 1.875rem;
  }
  .site-panel :is(input[type='number'], select, .text-hex):not(:hover, :focus, :invalid) {
    background: transparent;
    border-color: transparent;
    color: var(--studio-muted);
  }
  .site-panel input::placeholder {
    color: var(--studio-muted);
  }
  .site-panel .text-color-value {
    justify-self: end;
    width: min(100%, 9rem);
  }
  .site-panel input[type='color'] {
    border-radius: 50%;
    inline-size: 1.625rem;
    block-size: 1.625rem;
    min-block-size: 0;
    place-self: center end;
    padding: 0;
    overflow: hidden;
  }
  .site-panel input[type='color']::-webkit-color-swatch-wrapper {
    padding: 0;
  }
  .site-panel input[type='color']::-webkit-color-swatch {
    border: 0;
  }
  .site-panel input[data-theme] {
    background: linear-gradient(-45deg, white 47%, var(--studio-border) 47% 53%, white 53%);
  }
  .site-fields small[role='alert'] {
    color: #922535;
  }
  .site-fields :is(.hint, .motion-controls, .scalar-control) {
    margin: 0;
  }
  .site-panel details {
    border-block-start: 1px solid var(--studio-border);
    min-inline-size: 0;
  }
  .site-panel summary {
    padding-block: 0.5rem;
    font-weight: 500;
    display: flow-root list-item;
  }
  .site-panel details[open] > summary,
  .site-panel summary:hover {
    color: var(--studio-primary);
  }
  .site-fields summary span {
    display: block;
    color: var(--studio-muted);
    font-size: 0.75rem;
    font-weight: 400;
  }
  .site-fields small:empty {
    display: none;
  }
  .site-fields details > :is(label, .text-color),
  .site-menu-actions {
    margin-block-end: 0.375rem;
  }
  .site-menu-actions {
    display: flex;
    gap: 0.375rem;
    flex-wrap: wrap;
  }
  .site-fields form {
    gap: 0.625rem;
    border-block-start: 1px solid var(--studio-border);
    padding-block-start: 0.875rem;
  }
  .site-fields form button {
    background: var(--studio-primary);
    color: white;
    text-align: center;
  }
`;
// node_modules/@kumwe/studio/dist/site-typography.js
var c$2 = [
	`h1`,
	`h2`,
	`h3`,
	`h4`,
	`h5`,
	`h6`,
	`body`
];
function l$3(e, t, n) {
	let r = { ...e };
	return n === `` || typeof n == `object` && n && !Object.keys(n).length ? Reflect.deleteProperty(r, t) : Object.assign(r, { [t]: n }), r;
}
function renderSiteTypography({ site: u, level: d, baseFont: f, baseColor: p, message: m, onLevel: h, onChange: g }) {
	let _ = u.typography?.[d] ?? {}, v = m(`studio.shell/type-base`), y = d === `body` ? void 0 : u.typography?.body?.default, b = y?.font ?? f, x = y?.color ?? p, S = (e) => {
		g(l$3(u, `typography`, l$3(u.typography ?? {}, d, e)));
	};
	function C(e, t, r, i, a) {
		return siteNumber(e, m(t), _[e], r, i, (t) => S(l$3(_, e, t ?? ``)), a ?? v);
	}
	function w(t, n, a) {
		let o = optionLabels(t, m), c = t === `font` || t === `decoration` ? a && _[a]?.[t] : _[t], u = a && a !== "default" && (t === `font` || t === `decoration`) ? o.find(([e]) => e === _.default?.[t])?.[1] : void 0, d = t === `font` && b ? fontName(b, m) : t === `decoration` && f ? m(`studio.shell/text-style-none`) : void 0;
		return b$9`<label>
      <span>${m(n)}</span>
      <select
        name=${t}
        data-face=${t === `font` ? c ?? _.default?.font ?? b ?? `` : ``}
        @change=${(e) => {
			let n = e.currentTarget;
			n instanceof HTMLSelectElement && (n.value === `` || o.some(([e]) => e === n.value)) && (a && (t === `font` || t === `decoration`) ? S(l$3(_, a, l$3(_[a] ?? {}, t, n.value))) : (t === `weight` || t === `style`) && S(l$3(_, t, n.value)));
		}}
      >
        <option value="" .selected=${c === void 0}>
          ${u ? m(roles.default) + ` · ` + u : d ? v + ` · ` + d : v}
        </option>
        ${o.map(([t, n]) => b$9`<option value=${t} .selected=${t === c}>${n}</option>`)}
      </select>
    </label>`;
	}
	return b$9`<div class="text-style site-typography">
    <div class="text-style-header">
      <label>
        ${m(`studio.shell/type-level`)}
        <select
          name="level"
          @change=${(e) => {
		let t = e.currentTarget;
		if (!(t instanceof HTMLSelectElement)) return;
		let n = c$2.find((e) => e === t.value);
		n && n !== d && h(n);
	}}
        >
          ${c$2.map((t) => b$9`<option value=${t} .selected=${d === t}>${t === `body` ? m(`studio.shell/text-style-body`) : t.toUpperCase()}</option>`)}
        </select>
      </label>
      <button type="button" ?disabled=${!Object.keys(_).length} @click=${() => S({})}>
        ${m(`studio.shell/text-style-reset`)}
      </button>
    </div>
    ${i$3(d, b$9`
        <div class="type-roles">${roleNames.map(function(t) {
		let n = _[t] ?? {}, o = t === "default" ? void 0 : _.default, c = n.font ?? o?.font ?? b, u = m(roles[t]), d = (e, r) => S(l$3(_, t, l$3(n, e, r)));
		return b$9`<details name="type-role" data-role=${t} ?open=${t === "default"}>
      <summary>
        ${u}
        <span data-face=${c ?? ``}>${c ? fontName(c, m) : v}</span>
      </summary>
      <div class="type-fields">
        ${w(`font`, `studio.shell/text-style-font`, t)}
        <details class="type-library">
          <summary>${m(`studio.shell/type-browse`)}</summary>
          <input
            type="search"
            placeholder=${m(`studio.shell/type-search`)}
            aria-label=${m(`studio.shell/type-search`)}
            @input=${(e) => {
			let t = e.currentTarget;
			if (!(t instanceof HTMLInputElement)) return;
			let n = t.value.trim().toLowerCase();
			t.parentElement?.querySelectorAll(`button`).forEach((e) => {
				e.hidden = !e.textContent.toLowerCase().includes(n);
			});
		}}
          />
          <div>
            ${optionLabels(`font`, m).map(([t, r]) => b$9`<button
                  type="button"
                  data-face=${t}
                  aria-pressed=${String(t === n.font)}
                  @click=${(e) => {
			if (!(e.currentTarget instanceof HTMLButtonElement)) return;
			let r = e.currentTarget.closest(`details`);
			r && (r.open = !1, r.querySelector(`summary`)?.focus()), n.font !== t && d(`font`, t);
		}}
                >
                  ${r}
                </button>`)}
            <p role="status">${m(`studio.shell/type-empty`)}</p>
          </div>
          <p class="hint">${m(`studio.shell/type-faces`)}</p>
        </details>
        ${renderColor({
			id: `type-` + t,
			label: m(`studio.shell/text-style-color`),
			message: m,
			value: n.color,
			inherited: o?.color ?? x,
			fallback: v,
			change: (e) => d(`color`, e)
		})}
        ${w(`decoration`, `studio.shell/text-style-decoration`, t)}
        ${Object.keys(n).length ? b$9`<button
                type="button"
                class="reset-role"
                @click=${(e) => {
			e.currentTarget instanceof HTMLElement && e.currentTarget.closest(`details`)?.querySelector(`summary`)?.focus(), S(l$3(_, t, ``));
		}}
              >
                ${m(`studio.shell/text-style-reset`)} · ${u}
              </button>` : ``}
      </div>
    </details>`;
	})}</div>
        <p class="hint">${m(`studio.shell/type-roles`)}</p>
        <div class="type-fields">
          <h3>${m(`studio.shell/type-appearance`)}</h3>
          ${C(`size`, `studio.shell/type-size`, 8, 256)}
          ${w(`weight`, `studio.shell/text-style-weight`)}
          ${w(`style`, `studio.shell/text-style-style`)}
        </div>
        <details>
          <summary>${m(`studio.shell/type-spacing`)}</summary>
          <div class="type-fields">
            ${C(`tabletSize`, `studio.shell/type-tablet`, 8, 256, _.size)}
            ${C(`mobileSize`, `studio.shell/type-mobile`, 8, 256, _.size)}
            ${C(`lineHeight`, `studio.shell/type-height`, .8, 4)}
            ${C(`letterSpacing`, `studio.shell/type-letter`, -5, 30)}
          </div>
        </details>
        <details>
          <summary>${m(`studio.shell/type-rule`)}</summary>
          <div class="type-fields">
            <p class="hint">${m(`studio.shell/type-rule-help`)}</p>
            ${renderColor({
		id: `type-rule`,
		label: m(`studio.shell/type-rule-color`),
		message: m,
		value: _.ruleColor,
		fallback: m(`studio.shell/text-style-color`),
		change: (e) => S(l$3(_, `ruleColor`, e))
	})}
            ${C(`ruleWidth`, `studio.shell/type-width`, 1, 16, 2)}
            ${C(`ruleGap`, `studio.shell/type-gap`, 0, 100, 12)}
            ${C(`ruleLength`, `studio.shell/type-length`, 1, 100, 100)}
          </div>
        </details>
      `)}
  </div>`;
}
// node_modules/@kumwe/studio/dist/site-panel.js
var l$2 = {
	website: `studio.shell/site-website`,
	layout: `studio.shell/site-layout`,
	headerStyle: `studio.shell/site-control-top`,
	footerStyle: `studio.shell/site-control-bottom`,
	style: `studio.shell/site-style`,
	pages: `studio.shell/site-pages`,
	templates: `studio.shell/site-templates`,
	menus: `studio.shell/site-menus`,
	settings: `studio.shell/site-settings`,
	global: `studio.shell/site-global`,
	typography: `studio.shell/site-typography`,
	button: `studio.shell/site-buttons`,
	card: `studio.shell/site-cards`,
	form: `studio.shell/site-forms`,
	navigation: `studio.shell/site-navigation`,
	motion: `studio.shell/site-motion`
};
function renderSitePanel(t) {
	let { design: u, level: d, view: f, message: p, open: m, back: h, exit: g, report: _, parent: v, buildRegion: y } = t, b = u.style, x = u.status === `saving`, S = t.edit ?? ((e) => u.edit(e)), C = (e) => {
		let t = p(l$2[e]), i = e === `headerStyle` ? `header` : e === `footerStyle` ? `footer` : void 0, a = i && y;
		return b$9`<button
      type="button"
      class="site-row"
      data-site-open=${e}
      data-build-region=${a ? i : A$5}
      title=${a ? p(i === `header` ? `studio.shell/site-build-header` : `studio.shell/site-build-footer`) : A$5}
      @click=${() => i && y ? y(i) : m(e)}
    >
      ${t}
    </button>`;
	};
	function w() {
		let e = (e, t, i) => b$9`<button
        type="button"
        class="site-row"
        data-site-open=${e}
        aria-labelledby="site-label-${e}"
        aria-describedby="site-hint-${e}"
        @click=${() => m(e)}
      >
        ${t}
        <span>
          <strong id="site-label-${e}">${p(l$2[e])}</strong>
          <small id="site-hint-${e}">${p(i)}</small>
        </span>
        ${e === `layout` || e === `style` ? A$5 : builderIcon(`next`)}
      </button>`, a = b$9`<svg class="site-art" viewBox="0 0 54 36" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="52"
        height="34"
        rx="4"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
      />
      <path d="M1 9h52M1 27h52M21 9v18" stroke="currentColor" stroke-width="1.5" />
      <path
        d="M6 5h9m23 0h2m3 0h2m3 0h1"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-width="2"
      />
      <rect x="25" y="13" width="24" height="10" rx="1" fill="currentColor" opacity=".2" />
    </svg>`, s = b$9`<svg class="site-art" viewBox="0 0 54 36" aria-hidden="true">
      <text x="0" y="28" font-size="29" font-family="Georgia,serif" fill="currentColor">Aa</text>
      ${[
			b.link ?? `#3157d5`,
			b.button?.background ?? `#28ac9d`,
			b.background ?? `#f6b974`
		].map((e, t) => w$9`<circle cx="46" cy=${6 + t * 12} r="5" fill=${e} stroke="currentColor" stroke-opacity=".18" />`)}
    </svg>`;
		return b$9`<div class="site-home">
      <div class="site-design">
        ${e(`layout`, a, `studio.shell/site-layout-hint`)}
        ${e(`style`, s, `studio.shell/site-style-hint`)}
      </div>
      ${e(`menus`, builderIcon(`link`), `studio.shell/site-menus-hint`)}
      ${u.pages.length || t.pageOptions !== A$5 ? e(`pages`, builderIcon(`page`), u.pages.length ? `studio.shell/site-pages-hint` : `studio.shell/site-current-hint`) : A$5}
      ${t.templates ? e(`templates`, builderIcon(`library`), `studio.shell/site-templates-hint`) : A$5}
      ${e(`settings`, builderIcon(`settings`), u.downloadable ? `studio.shell/site-settings-hint` : `studio.shell/site-reset`)}
    </div>`;
	}
	async function T(t) {
		let n = t.currentTarget;
		if (!(n instanceof HTMLInputElement)) return;
		let r = n.files?.[0];
		if (n.value = ``, r) try {
			if (r.size > 524288) throw RangeError();
			u.importJson(await r.text()), _(`studio.shell/site-loaded`);
		} catch {
			_(`studio.shell/site-invalid`);
		}
	}
	let E = v ? p(l$2[v]) : t.region ? p(l$2[t.region === `header` ? `headerStyle` : `footerStyle`]) : p(`studio.shell/site-builder`);
	return b$9`<div class="panel-header site-head">
      <button type="button" class="panel-back" @click=${h}>
        ${builderIcon(`left`)}${p(`studio.shell/panel-back-to`, { label: E })}
      </button>
      <h2 tabindex="-1">${p(l$2[f])}</h2>
      <div
        class="site-history"
        ?hidden=${!!t.region || f === `website` && !u.canUndo && !u.canRedo}
      >
        ${[`undo`, `redo`].map((e) => {
		let t = p(e === `undo` ? `studio.shell/site-undo` : `studio.shell/site-redo`);
		return b$9`<button
            type="button"
            title=${t}
            aria-label=${t}
            ?disabled=${x || !(e === `undo` ? u.canUndo : u.canRedo)}
            @click=${() => u[e]()}
          >
            ${builderIcon(e)}
          </button>`;
	})}
      </div>
    </div>
    <div class="site-panel" data-site-view=${f}>
      <div class="site-scope" ?hidden=${!!t.region || !u.hosted && f !== `style`}>
        ${u.hosted ? b$9`<button
                  type="button"
                  ?disabled=${!u.dirty || x}
                  @click=${() => u.save()}
                >
                  ${p(`studio.shell/site-save`)}
                </button>
                <span role="status"
                  >${p(u.status === `failed` ? `studio.shell/site-failed` : x ? `studio.shell/site-saving` : u.dirty ? `studio.shell/site-draft` : `studio.shell/site-saved`)}</span
                >` : p(`studio.shell/site-all`)}
      </div>
      <fieldset ?disabled=${x}>${i$3(f, function() {
		switch (f) {
			case `website`: return w();
			case `style`: return b$9`<h3>${p(`studio.shell/site-general`)}</h3>
          ${C(`global`)}${C(`typography`)}
          <h3>${p(`studio.shell/site-components`)}</h3>
          ${C(`button`)}${C(`card`)}${C(`form`)}${C(`navigation`)}${C(`motion`)}`;
			case `pages`: {
				let e = t.query.trim().toLocaleLowerCase(), i = u.pages.filter((t) => t.label.toLocaleLowerCase().includes(e)), a = p(`studio.shell/site-search`);
				return b$9` ${u.pages.length ? b$9`<input
                type="search"
                aria-label=${a}
                placeholder=${a}
                .value=${t.query}
                @input=${(e) => t.search(e.currentTarget.value)}
              />` : A$5}
        ${e ? A$5 : b$9`<button type="button" class="site-row current-page" @click=${g}>
                  ${p(`studio.shell/site-current`)}
                </button>
                ${t.pageOptions}`}
        ${i.map((e) => b$9`<button type="button" class="site-row" @click=${() => u.openPage(e.id)}>
              ${e.label}
            </button>`)}
        ${e && !i.length ? b$9`<p role="status">${p(`studio.shell/site-no-pages`)}</p>` : A$5}`;
			}
			case `settings`: return b$9` ${u.downloadable ? b$9`<h3>${p(`studio.shell/site-design-file`)}</h3>
                  <button type="button" @click=${() => u.download()}>
                    ${p(`studio.shell/site-download`)}
                  </button>
                  <label
                    >${p(`studio.shell/site-import`)}<input
                      type="file"
                      accept=".json,application/json"
                      @change=${T}
                  /></label>` : A$5}
          <p class="hint">${p(`studio.shell/site-reset-hint`)}</p>
          <button
            class="site-reset"
            type="button"
            ?disabled=${!Object.keys(b).length}
            @click=${() => S({})}
          >
            ${p(`studio.shell/site-reset`)}
          </button>`;
			case `typography`: return renderSiteTypography({
				site: b,
				level: d,
				...u.baseFont ? { baseFont: u.baseFont } : {},
				baseColor: u.baseColors?.[d === `body` ? `body` : `heading`],
				onLevel: t.onLevel,
				onChange: S,
				message: (e) => p(e)
			});
			case `templates`: return A$5;
			default: return b$9` ${f === `layout` ? b$9`<p class="hint">${p(`studio.shell/site-region-info`)}</p>
                ${C(`headerStyle`)}${C(`footerStyle`)}` : A$5}
        ${renderSiteControls({
				section: f,
				site: b,
				region: t.region,
				onChange: S,
				message: p
			})}`;
		}
	}())}</fieldset>
    </div>`;
}
var sitePanelStyles = i$19`
  .site-launch,
  .site-history,
  .site-scope {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    flex-wrap: wrap;
  }
  .site-launch button,
  .site-history button,
  .site-head button.panel-back {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    min-block-size: 2.5rem;
    padding: 0.4rem;
    color: inherit;
    background: transparent;
    border: 0;
    font-size: 0.75rem;
    font-weight: 500;
  }
  .site-launch button:first-child,
  .site-head button.panel-back {
    padding-inline-start: 0;
  }
  .panel-header.site-head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    padding-block: 0.65rem;
    overflow-wrap: anywhere;
  }
  .site-head .panel-back {
    justify-self: start;
    text-align: start;
  }
  .site-history[hidden],
  .site-scope[hidden] {
    display: none;
  }
  .site-head h2 {
    grid-area: 2/1/3/-1;
    margin-block: 1rem 0.5rem;
    font-size: 1.075rem;
    font-weight: 550;
    letter-spacing: 0.01em;
    text-transform: uppercase;
  }
  [data-site-panel='website'] .site-head h2 {
    font-size: 1.25rem;
    letter-spacing: -0.02em;
    text-transform: none;
  }
  .site-head:dir(rtl) .panel-back svg {
    transform: scaleX(-1);
  }
  .site-panel,
  .page-options {
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
  }
  .site-panel fieldset {
    padding: 0;
    border: 0;
    margin: 0;
    min-inline-size: 0;
  }
  .site-scope {
    font-size: 0.78rem;
    color: var(--studio-muted);
    padding-block: 0.125rem 0.875rem;
  }
  .site-panel h3 {
    margin-block: 1.5rem 0.5rem;
    font-size: 0.75rem;
    font-weight: 550;
    text-transform: uppercase;
  }
  .site-panel .site-row,
  .page-options > summary {
    display: flex;
    align-items: center;
    inline-size: 100%;
    text-align: start;
    border: none;
    border-radius: 0;
    color: inherit;
    background: transparent;
    font-size: 0.825rem;
    font-weight: 450;
    padding: 0.65rem 0.4rem;
    min-block-size: 2.7rem;
    box-sizing: border-box;
    line-height: 1.4;
  }
  .site-launch [data-site-open='website'] {
    color: var(--studio-primary);
    gap: 0.5rem;
    font-size: 0.825rem;
  }
  .site-home .site-row {
    gap: 0.8rem;
    padding: 0.9rem 0.6rem;
    border-radius: 0.55rem;
  }
  .site-home .site-row > span {
    flex: 1;
    min-inline-size: 0;
  }
  .site-home strong,
  .site-home small {
    display: block;
  }
  .site-home strong {
    font-size: 0.875rem;
    font-weight: 550;
  }
  .site-home small {
    color: var(--studio-muted);
    margin-block-start: 0.2rem;
    font-size: 0.75rem;
    font-weight: 400;
  }
  .site-home .builder-icon,
  .site-launch [data-site-open='website'] svg {
    font-size: 1.125rem;
  }
  .site-home .builder-icon:last-child,
  .site-launch [data-site-open='website'] svg:last-child {
    font-size: 0.875rem;
    color: var(--studio-muted);
  }
  .site-home:dir(rtl) .builder-icon:last-child,
  .site-launch:dir(rtl) [data-site-open='website'] svg:last-child {
    transform: scaleX(-1);
  }
  .site-design {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(7rem, 100%), 1fr));
    gap: 0.625rem;
    margin-block-end: 0.75rem;
  }
  .site-design .site-row {
    align-items: flex-start;
    flex-direction: column;
    background: var(--studio-panel);
    border: 1px solid var(--studio-border);
    padding: 0.875rem 0.75rem;
  }
  .site-art {
    width: 2.875rem;
    color: var(--studio-primary);
    direction: ltr;
  }
  .site-design .site-row:last-child .site-art {
    color: inherit;
  }
  .site-panel .site-home .site-row:is(:hover, :focus-visible) {
    background: color-mix(in srgb, var(--studio-primary) 6%, var(--studio-panel));
    color: var(--studio-primary);
    border-color: var(--studio-primary);
  }
  .site-panel .current-page {
    font-weight: 550;
  }
  .site-panel input[type='search'] {
    box-sizing: border-box;
    width: 100%;
    padding: 0.7rem;
    margin-block-end: 1rem;
    font: inherit;
    border: 1px solid var(--studio-border);
    border-radius: 0;
  }
  .page-options > summary::after {
    content: '+';
    margin-inline-start: auto;
    font-size: 1rem;
  }
  .page-options[open] > summary::after {
    content: '−';
  }
  .site-panel .site-row:hover,
  .page-options > summary:hover,
  .site-launch button:hover,
  .site-history button:enabled:hover {
    background: #e8e8e8;
    color: var(--studio-primary);
  }
  [data-site-view='settings'] fieldset {
    display: grid;
    gap: 1rem;
  }
  [data-site-view='settings'] .hint {
    margin: 0;
    border-top: 1px solid var(--studio-border);
    padding-top: 1rem;
  }
  [data-site-view='settings'] h3 {
    font-size: 0.86rem;
    margin: 0;
  }
  .site-panel .site-reset {
    color: #ab2636;
  }
  .site-panel input[type='file'] {
    max-inline-size: 100%;
    box-sizing: border-box;
    width: 100%;
    display: block;
    margin-block: 0.4rem;
  }
  .site-history button {
    min-inline-size: 1.75rem;
    justify-content: center;
  }
`;
// node_modules/@kumwe/studio/dist/site-typography-styles.js
var r$2 = Object.entries(STUDIO_FONT_STACKS).map(([e, t]) => `.site-typography [data-face="${e}"]{font-family:${t}}`).join(``);
var siteTypographyStyles = i$19`
  ${r$19(r$2)}
  .text-style, .site-fields {
    container: settings / inline-size;
  }
  @container settings (width < 14.75rem) {
    :is(.site-fields, .text-style)
      :is(.text-color, .site-field, .scalar-control, .type-fields label),
    .text-style > label {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .site-typography .text-style-header label {
    display: grid;
    grid-template-columns: minmax(0, max-content) auto;
    flex: 1;
    align-items: center;
    gap: 0.75rem;
  }
  .site-typography .text-style-header select {
    inline-size: auto;
  }
  .site-typography.text-style {
    border: 0;
  }
  .site-typography [open] > summary span {
    display: none;
  }
  .site-typography summary span {
    float: inline-end;
    max-inline-size: 55%;
    font-weight: 400;
    color: var(--studio-muted);
    text-align: end;
  }
  .text-style .edit-global-type,
  .site-typography .type-library summary {
    color: var(--studio-primary);
  }
  .site-typography .type-fields {
    padding-block-end: 0.75rem;
  }
  .type-fields .type-library,
  .text-style .edit-global-type {
    border: none;
    background: transparent;
  }
  .text-style .edit-global-type {
    text-align: start;
    padding-inline: 0;
  }
  .type-fields .type-library summary {
    font-size: 0.75rem;
    text-align: end;
    padding: 0;
  }
  .type-library div {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    max-block-size: 14rem;
    overflow: auto;
    margin-block: 0.5rem;
    background: white;
  }
  .type-library div button {
    font-size: 1rem;
    text-align: start;
    border: 0;
    border-radius: 0;
  }
  .type-library button:is([aria-pressed='true'], :hover) {
    background: color-mix(in srgb, var(--studio-primary) 10%, white);
    color: var(--studio-primary);
  }
  .type-library button:not([hidden]) ~ p,
  .type-library button[hidden] {
    display: none;
  }
`;
// node_modules/@kumwe/studio/dist/media-styles.js
var mediaStyles = i$19`
  .studio-media-control {
    overflow-wrap: anywhere;
    font-size: 0.8125rem;

    &,
    section,
    label {
      display: grid;
      gap: 0.625rem;
      grid-template-columns: minmax(0, 1fr);
    }
    label {
      gap: 0.5rem;
    }
    p {
      margin: 0;
    }
    small,
    p[data-media-asset] {
      color: var(--studio-muted);
      font-size: 0.75rem;
    }
    :is(select, textarea, input:not([type='checkbox'])) {
      box-sizing: border-box;
      inline-size: 100%;
      min-inline-size: 0;
    }
    .media-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    label:has(input[type='checkbox']) {
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
    }
    input[type='checkbox'] {
      margin: 0;
      inline-size: 1rem;
      block-size: 1rem;
    }
    details {
      border-block-start: 1px solid var(--studio-border);
      margin-block-start: 0.5rem;
    }
    summary {
      cursor: pointer;
      padding-block: 0.625rem;
      &:hover {
        color: var(--studio-primary);
      }
    }
    details label {
      margin-block: 0.625rem 0.25rem;
    }
    @container inspector (width >= 18rem) {
      label:has(> select) {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.85fr);
        align-items: center;
      }
    }
    .media-focal:not([hidden]) {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
    }
  }
`;
// node_modules/@kumwe/studio/dist/inspector-styles.js
var inspectorStyles = i$19`
  .inspector-default {
    container: inspector / inline-size;
  }
  .inspector-selection {
    text-transform: uppercase;
    font-weight: 550;
    overflow-wrap: anywhere;
  }
  .inspector-sections {
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
    accent-color: var(--studio-primary);
    summary {
      cursor: pointer;
    }

    > details {
      margin: 0;
      padding: 0;
      border: 0;
      min-inline-size: 0;
      > summary {
        border-block-end: 2px solid transparent;
        color: var(--studio-muted);
        font-weight: 400;
        list-style: none;
        margin: 0 0 1rem;
        padding: 0.5rem 0;
        text-align: center;
        &:focus-visible {
          outline: 2px solid var(--studio-primary);
          outline-offset: -2px;
        }
      }
      &[open] > summary,
      > summary:hover {
        color: var(--studio-primary);
        border-color: currentColor;
      }
    }
  }

  /* Share a row with the block name only when all the labels fit. Subgrid
     lets long translations grow the entire row instead of obscuring fields. */
  @supports (grid-template-columns: subgrid) and selector(details::details-content) {
    .inspector-default:not([hidden]):has(> .inspector-selection + .inspector-sections) {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
    }
    @container inspector (width >= 20rem) {
      .inspector-selection:has(+ .inspector-sections) {
        grid-area: 1 / 1;
        margin: 0 0 1rem;
        margin-inline-end: 14rem;
        align-self: center;
      }
      .inspector-selection + .inspector-sections {
        grid-area: 1 / 1 / 3 / 2;
        grid-template-rows: subgrid;
        grid-template-columns: minmax(0, 1fr) repeat(3, 4.5rem);
      }
    }
    .inspector-sections {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      > details {
        display: grid;
        grid-area: 1 / 1 / 3 / -1;
        grid-template-columns: subgrid;
        grid-template-rows: subgrid;
        pointer-events: none;
        > summary {
          display: grid;
          place-items: center;
          grid-area: 1 / -4;
          pointer-events: auto;
        }
        &.inspector-settings > summary {
          grid-column: -3;
        }
        &.inspector-advanced > summary {
          grid-column: -2;
        }
        &:not([open])::details-content {
          display: none;
        }
        &[open]::details-content {
          grid-area: 2 / 1 / 3 / -1;
          min-inline-size: 0;
          pointer-events: auto;
        }
      }
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    .inspector-sections > details[open]::details-content {
      animation: studio-section-in 150ms ease-out;
    }
    @keyframes studio-section-in {
      from {
        opacity: 0.55;
        transform: translateY(0.2rem);
      }
    }
  }

  .inspector
    .inspector-default
    :is(input, textarea, select, button, .inspector-authoring-control, [contenteditable]) {
    border-radius: 2px;
  }
  .inspector-default :is(select:enabled, [contenteditable='true']) {
    background: white;
  }
  .inspector-sections :is(h3, dt, .inspector-name, .card-icon-title > span),
  .inspector-content .scalar-control:not(.scalar-checkbox) > span {
    text-transform: uppercase;
    font-size: 0.75rem;
    font-weight: 550;
    letter-spacing: 0.03em;
  }
  .inspector-sections .scalar-control {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.5rem;
    margin-block-end: 1.25rem;
  }
  .inspector-sections dd {
    color: var(--studio-muted);
    margin: 0.125rem 0 0.75rem;
  }

  .inspector-items .inspector-rows {
    gap: 0;
    grid-template-columns: minmax(0, 1fr);
  }

  .inspector-items li + li {
    border-block-start: 1px solid var(--studio-border);
  }

  .inspector-content :is(.inspector-items .inspector-item, .inspector-dynamic, .text-style-link) {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: transparent;
    border: 0;
    inline-size: 100%;
    min-block-size: 2.75rem;
    padding: 0.5rem 0;
    text-align: start;
    &:hover {
      background: color-mix(in srgb, var(--studio-primary) 6%, transparent);
    }
  }

  .inspector-item > span[dir] {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .inspector-item small {
    flex-shrink: 0;
    max-inline-size: 45%;
    color: var(--studio-muted);
    font-size: 0.75rem;
  }

  .inspector-content .inspector-next {
    font-size: 1.25rem;
    line-height: 1;
    margin-inline-start: auto;
  }

  .inspector-content :is(.inspector-dynamic, .text-style-link) {
    margin-block: 0.5rem 1rem;
    color: var(--studio-primary);
  }

  .inspector-item > svg {
    flex: none;
    color: var(--studio-primary);
  }

  .text-style-link > span:first-child {
    font:
      1.2rem/1 Georgia,
      serif;
  }

  .text-style {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 0.625rem;
    font-size: 0.8125rem;
    margin: 0 0 1.125rem;
    padding-block-end: 1.125rem;
    border-block-end: 1px solid var(--studio-border);
  }

  .text-style-header,
  .text-style-parts {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.375rem;
  }

  .text-style h3 {
    margin: 0;
    scroll-margin-block-start: 1rem;
  }

  .text-style-header button {
    background: transparent;
    border-color: transparent;
    color: var(--studio-primary);
  }

  .text-style-parts button {
    min-inline-size: 0;
    flex: 1;
    text-align: center;
    &[aria-pressed='true'] {
      color: var(--studio-primary);
      border-color: currentColor;
      box-shadow: none;
    }
  }

  .text-style > label,
  .text-color {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.85fr);
    align-items: center;
    gap: 0.5rem;
  }

  :is(.text-style, .motion-controls) :is(input, select) {
    box-sizing: border-box;
    inline-size: 100%;
    min-inline-size: 0;
    min-block-size: 2.25rem;
  }

  .text-color-value {
    display: grid;
    grid-template-columns: 2.25rem minmax(0, 1fr) 1.875rem;
    gap: 0.25rem;
  }

  .text-color-value button {
    padding: 0;
    font-size: 1.125rem;
    text-align: center;
    border-color: transparent;
    background: transparent;
  }

  .text-color-value input[type='color'] {
    padding: 0.1875rem;
    cursor: pointer;
  }

  .text-color-value input[data-theme] {
    background: linear-gradient(135deg, #ffda79, #ff8282, #8085fd, #60d4be);
  }

  .text-color-value input[data-theme]::-webkit-color-swatch {
    opacity: 0;
  }

  .text-color-value input[data-theme]::-moz-color-swatch {
    opacity: 0;
  }

  .text-color .text-hex {
    padding-inline: 0.375rem;
    text-transform: uppercase;
  }

  .text-hex::placeholder {
    text-transform: none;
    color: var(--studio-muted);
  }

  .text-color small {
    display: none;
    grid-column: 1/-1;
    color: #922535;
    font-size: 0.8125rem;
  }

  .text-color .text-hex[data-checked]:invalid {
    border-color: #922535;
  }

  .text-color:has(.text-hex[data-checked]:invalid) small {
    display: block;
  }

  .card-icon-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .card-icon-title small {
    color: var(--studio-muted);
    font-weight: 400;
  }
  .card-icon-choices {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.18rem;
    margin-block: 0.5rem 1.25rem;
  }
  .inspector .card-icon-choices button {
    display: grid;
    place-items: center;
    min-inline-size: 0;
    min-block-size: 2.15rem;
    padding: 0;
    color: var(--studio-muted);
    background: transparent;
    border: 1px solid transparent;
  }
  .inspector .card-icon-choices button:is([aria-pressed='true'], :hover) {
    background: color-mix(in srgb, var(--studio-primary) 7%, transparent);
    color: var(--studio-primary);
    border-color: currentColor;
    box-shadow: none;
    opacity: 1;
  }
  .inspector-authoring .inspector-rows {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }
  .inspector-authoring-row:has(.studio-media-control) .inspector-authoring-control {
    border: none;
    padding: 0;
    overflow: visible;
  }
  .inspector-technical {
    border-block-start: 1px solid var(--studio-border);
    margin: 0;
    padding: 0;
  }
  .inspector-technical > summary {
    padding-block: 0.8rem;
    font-size: inherit;
    font-weight: 500;
  }
  .inspector-bindings .inspector-binding-model {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 0.5rem;
    border: none;
    padding: 0.5rem 0;
    min-inline-size: 0;
  }
  .inspector-binding-model :is(select, .inspector-binding-status, .inspector-binding-remove),
  .inspector-field-details[open] {
    grid-column: 1 / -1;
  }
  .inspector-field-details > summary {
    color: var(--studio-muted);
    font-size: 0.78rem;
    padding-block: 0.4rem;
  }
  .inspector-field-details:not([open]) {
    grid-area: 1 / 2;
  }
  .inspector-field-details .inspector-binding-path {
    display: block;
  }
  .inspector-binding-model .inspector-binding-remove {
    font-size: 0.78rem;
    border-color: transparent;
    background: transparent;
    color: var(--studio-primary);
    justify-self: end;
  }

  .inspector .breadcrumb button {
    border-color: transparent;
    background: transparent;
    padding-inline: 0;
    color: var(--studio-muted);
  }
  .inspector .breadcrumb button:hover {
    color: var(--studio-primary);
    text-decoration: underline;
  }
  .inspector .scalar-properties :is(select, option) {
    text-transform: capitalize;
  }
  .outline-tools {
    margin-block-end: 0.5rem;
  }
  .text-style > .hint {
    margin: 0 0 0.25rem;
    line-height: 1.5;
  }
  @container inspector (width >= 15rem) {
    .inspector-settings .scalar-control:has(select, input[type='number']) {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.85fr);
      align-items: center;
      margin-block-end: 0.625rem;
    }
  }
  .inspector-settings .motion-controls .scalar-control {
    margin: 0;
  }
  .motion-controls {
    margin-block: 0.375rem 1rem;
    display: grid;
    gap: 0.5rem;
  }
  .motion-replay {
    justify-self: start;
    color: var(--studio-primary);
  }
  .motion-reduced {
    display: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .motion-replay {
      display: none;
    }
    .motion-reduced {
      display: block;
    }
  }
  .inspector .inspector-content .inspector-items > button {
    border-radius: 2rem;
    min-block-size: 2.25rem;
    margin-block-start: 0.375rem;
    margin-inline-end: 0.25rem;
    &:hover {
      border-color: var(--studio-primary);
    }
  }
  .inspector-content .selection-actions {
    padding-block-start: 0.75rem;
    border-block-start: 1px solid var(--studio-border);
    button {
      border-color: transparent;
      background: transparent;
    }
  }
  .inspector .inspector-authoring .visually-hidden,
  .inspector .breadcrumb li:last-child,
  .inspector .panel-header:not(.site-head) > h2 {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .inspector .breadcrumb[data-single='true'] {
    display: none;
  }
`;
// node_modules/@kumwe/studio/dist/section-columns.js
function columnOperations(n) {
	let { allocateId: r, catalog: i, section: a, row: o, viewport: s, viewports: c, across: l, append: u, previous: d } = n, f = (n, a = []) => ({
		authoring: { mode: `structural` },
		bindings: {},
		id: r(n),
		properties: coreLayoutInitialProperties(CORE_LAYOUT_BLOCK_TYPES[n]),
		slots: { items: a },
		type: CORE_LAYOUT_BLOCK_TYPES[n],
		version: i[n].version
	}), p = [];
	if (o === void 0) {
		let t = a.slots.content ?? [], n = t.length === 1 && t[0]?.type === CORE_LAYOUT_BLOCK_TYPES.stack ? void 0 : f(`stack`), r = f(`columns`, [...n ? [n] : [], ...Array.from({ length: l - 1 }, () => f(`stack`))]);
		if (s && !s.base) {
			let e = { [s.id]: l };
			s.id === `expanded` && c.some((e) => e.id === `medium`) && (e.medium = Math.min(2, l)), r.responsive = { columns: e };
		} else r.properties.columns = l;
		p.push({
			type: `studio.command/insert-node`,
			payload: {
				destination: {
					parentNodeId: a.id,
					position: 0,
					slot: `content`
				},
				node: r
			}
		});
		for (let [e, i] of t.entries()) p.push({
			type: `studio.command/move-node`,
			payload: {
				nodeId: i.id,
				destination: {
					parentNodeId: n?.id ?? r.id,
					position: e,
					slot: `items`
				}
			}
		});
		return p;
	}
	if (l !== d) {
		let e = o.responsive?.columns, t = s ? !s.base || e?.[s.id] !== void 0 ? s.id : void 0 : e ? `expanded` : void 0;
		p.push({
			type: `studio.command/set-property`,
			payload: {
				nodeId: o.id,
				property: `columns`,
				value: l,
				...t ? { viewport: t } : {}
			}
		});
	}
	let m = o.slots.items?.length ?? 0, h = u ? m + 1 : l;
	for (let e = m; e < h; e++) p.push({
		type: `studio.command/insert-node`,
		payload: {
			destination: {
				parentNodeId: o.id,
				position: e,
				slot: `items`
			},
			node: f(`stack`)
		}
	});
	return p;
}
var sectionColumnStyles = i$19`
  .section-columns {
    display: grid;
    gap: 0.5rem;
    margin-block-end: 1rem;
    min-inline-size: 0;
  }

  .column-controls,
  .column-controls label {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  .column-controls label {
    flex: 1 1 8rem;
    justify-content: space-between;
  }

  .column-controls select {
    background: var(--studio-surface, white);
    color: inherit;
    font: inherit;
    border-radius: 0.375rem;
    border: 1px solid var(--studio-border);
    min-block-size: 2.25rem;
    min-inline-size: 3.5rem;
    padding-inline: 0.5rem;
  }

  .column-add {
    color: var(--studio-primary);
  }

  .column-cells {
    display: grid;
    gap: 0.25rem;
    grid-template-columns: repeat(var(--studio-columns, 1), minmax(2.75rem, 1fr));
    overflow-x: auto;
    padding: 0.25rem;
    margin: -0.25rem;
  }

  .column-cells button {
    text-align: center;
    padding: 0.5rem 0.25rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .column-cells button:hover,
  .column-add:enabled:hover {
    border-color: var(--studio-primary);
    background: color-mix(in srgb, var(--studio-primary) 6%, transparent);
  }

  .section-columns p {
    color: var(--studio-muted);
    font-size: 0.8125rem;
    margin: 0;
  }
`;
// node_modules/@kumwe/studio/dist/map-styles.js
var mapStyles = i$19`
  .panel-header > h2 {
    margin: 0;
  }

  .add-blocks-toggle,
  .panel-back,
  .outline-whole-tree {
    font-size: 0.8125rem;
  }

  .panel-back-glyph {
    margin-inline-end: 0.25rem;
  }

  /* An opened level lays its header out as two lines: the way back beside
     the disclosure, then the level's name beside the way to the whole tree. */
  .panel-header[data-scope] {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    justify-items: start;
  }

  .panel-header[data-scope] > :is(.add-blocks-toggle, .outline-whole-tree) {
    justify-self: end;
  }

  .outline-scope-heading {
    overflow-wrap: anywhere;
  }

  /* The inset ring is mirrored on the page. The selection bar remains
     visible when a selected row is also hovered. */
  .outline-entry[data-hovered='true'] {
    box-shadow: inset 0 0 0 1px var(--studio-primary);
  }
  .outline-entry[data-hovered='true'][aria-pressed='true'] {
    box-shadow:
      inset 3px 0 var(--studio-primary),
      inset 0 0 0 1px var(--studio-primary);
  }
  .outline-move-destination-label {
    flex-basis: 100%;
    font-size: 0.75rem;
    min-inline-size: 0;
    color: var(--studio-muted);
  }
  .outline-move-destination {
    border: 1px solid var(--studio-border);
    border-radius: 0;
    box-sizing: border-box;
    font: inherit;
    inline-size: 100%;
    min-inline-size: 0;
    color: inherit;
    background: white;
    text-overflow: ellipsis;
    padding: 0.375rem 0.5rem;
  }

  .outline .tree {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
  .outline > .tree {
    gap: 1.25rem;
    padding-block: 0.5rem;
  }
  .map-slot,
  .map-item {
    container-type: inline-size;
    min-inline-size: 0;
  }
  .map-item {
    display: flex;
    flex-direction: column;
    position: relative;
  }
  .map-slot {
    border: 0;
    margin: 0;
    padding: 0;
  }
  .map-slot .outline-slot-label {
    display: block;
    padding: 0.25rem 0.5rem;
    font-size: 0.6875rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .map-slot[data-level='true'] {
    margin-block: 0.875rem;
  }
  .map-slot[data-level='true'] > .outline-slot-label {
    padding: 0.625rem;
    font-size: 0.8125rem;
    font-weight: 550;
  }
  [data-columns='2'] {
    --studio-columns: 2;
  }
  [data-columns='3'] {
    --studio-columns: 3;
  }
  [data-columns='4'] {
    --studio-columns: 4;
  }
  [data-columns='5'] {
    --studio-columns: 5;
  }
  [data-columns='6'] {
    --studio-columns: 6;
  }
  [data-columns='7'] {
    --studio-columns: 7;
  }
  [data-columns='8'] {
    --studio-columns: 8;
  }
  [data-columns='9'] {
    --studio-columns: 9;
  }
  [data-columns='10'] {
    --studio-columns: 10;
  }
  [data-columns='11'] {
    --studio-columns: 11;
  }
  [data-columns='12'] {
    --studio-columns: 12;
  }

  .map-slot > .tree:not([data-columns='1']) {
    grid-template-columns: repeat(var(--studio-columns), minmax(3.75rem, 1fr));
    overflow-x: auto;
    /* Allow the last row's insert button to straddle the edge without clipping. */
    padding-block-end: 0.75rem;
    margin-block-end: -0.75rem;
    row-gap: 0.75rem;
  }
  .map-row {
    position: relative;
    display: flex;
    flex: 1;
  }
  .map-item:has(> .map-slot) > .map-row {
    flex: none;
  }
  .map-slot:has(> .outline-level-add),
  .map-slot .outline-level-add {
    display: flex;
    flex-direction: column;
    flex: 1;
    margin: 0;
  }
  .map-slot .outline-level-add button {
    flex: 1;
  }
  .map-row > .outline-entry {
    background: #f1f2f4;
    border: 1px solid white;
    border-radius: 0;
    color: #49505a;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    padding: 0.375rem 1.75rem;
    min-block-size: 3rem;
    min-inline-size: 0;
    line-height: 1.35;
    font-size: 0.8125rem;
    text-align: center;
    scroll-margin-block-start: 6rem;
  }
  .map-row .outline-entry:has(.map-handle) {
    cursor: grab;
  }
  .map-row .outline-entry[data-carrying] {
    cursor: grabbing;
    opacity: 0.55;
  }
  .map-row .map-handle {
    position: absolute;
    inset-inline-start: 0;
    inset-block: 0;
    display: grid;
    place-items: center;
    inline-size: 1.5rem;
    touch-action: none;
    visibility: hidden;
    pointer-events: none;
  }
  .map-handle::before {
    content: '';
    inline-size: 10px;
    block-size: 15px;
    background: radial-gradient(circle, currentColor 1.1px, transparent 1.5px) 0 0 / 5px 5px;
  }
  @media (forced-colors: active) {
    .map-handle::before {
      forced-color-adjust: none;
      color: ButtonText;
    }
  }
  /* Only a visible grip claims a touch gesture. A mouse can drag the entire row. */
  .map-row:hover > .outline-entry .map-handle,
  .map-row .outline-entry[data-carrying] .map-handle,
  .outline:not(:has(.map-row:hover)) .outline-entry:focus-visible .map-handle {
    visibility: visible;
    pointer-events: auto;
  }
  @media (any-pointer: coarse) {
    .outline:not(:has(.map-row:hover, .outline-entry:focus-visible))
      .outline-entry[aria-pressed='true']
      .map-handle {
      visibility: visible;
      pointer-events: auto;
    }
  }
  .outline
    .map-row
    > .outline-entry:is([data-hovered='true'], :focus-visible, [aria-pressed='true']) {
    border-color: var(--studio-primary);
    color: var(--studio-primary);
    background: color-mix(in srgb, var(--studio-primary) 6%, white);
  }
  .map-row .builder-icon,
  .outline-controls .builder-icon {
    flex: none;
    font-size: 1rem;
  }
  .map-link {
    display: flex;
    position: absolute;
    inset-inline-end: 0.375rem;
    inset-block-start: 0.3125rem;
    color: var(--studio-primary);
  }
  .map-link .builder-icon {
    font-size: 0.875rem;
  }
  .map-label,
  .map-caption {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    min-inline-size: 0;
  }
  .map-caption {
    color: var(--studio-muted);
    font-size: 0.75rem;
  }
  .map-row:has(.map-caption) .map-label {
    flex-shrink: 0;
    max-inline-size: 50%;
  }
  /* Layout controls read as labels, not another stack of content tiles. */
  :is([data-section='true'], [data-columns-block]) > .map-row > .outline-entry,
  .map-row > .outline-entry[aria-label] {
    min-block-size: 2.25rem;
    font-size: 0.75rem;
    background: none;
    border-color: transparent;
    padding-block: 0.125rem;
  }
  [data-section='true'] > .map-row > .outline-entry {
    justify-content: start;
    padding-inline: 0.375rem min(5rem, 40%);
    font-weight: 550;
    letter-spacing: 0.025em;
    text-transform: uppercase;
  }
  [data-section='true'] > .map-row .map-handle {
    inset-inline: auto 3.125rem;
  }
  [data-section='true'] > .map-row .map-caption {
    color: inherit;
  }
  [data-section='true'] > .map-row .outline-entry > .builder-icon,
  .map-row > .outline-entry[aria-label] > .builder-icon {
    display: none;
  }
  .map-row .unresolved {
    overflow-wrap: anywhere;
    min-inline-size: 0;
  }
  .map-shortcuts,
  .map-row .map-after {
    position: absolute;
    background: white;
    border: 1px solid var(--studio-border);
    z-index: 1;
  }
  .map-shortcuts {
    display: flex;
    inset-block-start: 0;
    inset-inline-end: 0;
  }
  .map-row .map-after {
    border-radius: 100%;
    inset-block-end: -0.75rem;
    inset-inline-start: calc(50% - 0.75rem);
    color: var(--studio-primary);
  }
  .map-shortcuts button,
  .map-row .map-after,
  .outline-controls button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    min-block-size: 1.5rem;
    min-inline-size: 1.5rem;
    padding: 0.1875rem;
    font-size: 0.75rem;
  }
  .map-shortcuts button,
  .outline-controls button {
    border-color: transparent;
  }
  .map-row .map-after .add-glyph,
  .outline-controls .add-glyph {
    margin: 0;
    line-height: 1;
    font-size: 1rem;
  }
  .map-shortcuts button:hover,
  .map-row .map-after:hover,
  .outline-controls button:enabled:hover {
    color: var(--studio-primary);
    border-color: currentColor;
  }
  .map-row:not(:hover, :focus-within) :is(.map-after, .map-shortcuts) {
    display: none;
  }

  /* Keep the complete command set at the selected row. Names stay in the
     accessibility tree when a narrow column only has room for the icons. */
  .outline-controls {
    display: flex;
    flex-wrap: wrap;
    background: white;
    align-items: center;
    gap: 0.125rem;
    margin: 0;
    padding: 0.25rem;
    border-block-end: 1px solid var(--studio-border);
  }
  .outline-controls .outline-edit {
    color: var(--studio-primary);
  }
  .map-inserts {
    flex-basis: 100%;
    min-inline-size: 0;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.25rem;
  }
  .outline-controls .outline-delete:hover:enabled {
    color: #b91c1c;
  }
  .outline-controls :is(.outline-add-before, .outline-add-after, .outline-add-into) {
    color: var(--studio-primary);
    flex-wrap: wrap;
    overflow-wrap: anywhere;
    max-inline-size: 100%;
  }
  [data-section='true'] > .map-row:has(.map-caption) .map-label,
  .outline-controls
    :is(.outline-move-up, .outline-move-down, .outline-duplicate, .outline-delete)
    .action-label,
  .map-slot[data-simple='true'] > .outline-slot-label,
  .map-row .map-after .add-label,
  .map-add-empty .add-label {
    position: absolute;
    clip-path: inset(50%);
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    white-space: nowrap;
  }
  .outline .outline-level-add button {
    inline-size: 100%;
    min-block-size: 2.75rem;
    color: var(--studio-primary);
    text-align: center;
    border-radius: 0;
    border-color: transparent;
    overflow-wrap: anywhere;
  }
  .outline .outline-level-add button:enabled:hover {
    border-color: var(--studio-primary);
  }
  .outline-level-add .map-add-empty .add-glyph {
    margin: 0;
    font-size: 1.375rem;
    line-height: 1;
  }
  @container (max-width: 15rem) {
    [data-section='false'] > .map-row .map-caption {
      display: none;
    }
    .map-row:has(.map-caption) .map-label {
      flex-shrink: 1;
      max-inline-size: 100%;
    }
    .map-row .map-duplicate {
      display: none;
    }
    .outline-controls .action-label,
    .outline-controls :is(.outline-add-before, .outline-add-after) .add-label {
      position: absolute;
      clip-path: inset(50%);
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      white-space: nowrap;
    }
    .outline-controls .outline-add-before::after {
      content: '↑';
    }
    .outline-controls .outline-add-after::after {
      content: '↓';
    }
  }
  /* Keep each section's title at the top. Scoped views keep the item captions. */
  [data-section='true'] [data-section='false'] > .map-row .map-caption {
    display: none;
  }
  @container (max-width: 11rem) {
    .map-row .map-label {
      white-space: normal;
      text-wrap: balance;
      overflow-wrap: anywhere;
    }
    .map-item > .outline-controls {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(max(1.5rem, 30%), 1fr));
      padding-inline: 0;
    }
    .outline-controls > .map-inserts,
    .outline-controls > .outline-move-destination-label {
      grid-column: 1 / -1;
      justify-content: center;
    }
  }
  @container (max-width: 8.5rem) {
    .map-row .outline-entry {
      flex-direction: column;
      gap: 0.1875rem;
      padding: 0.5625rem 0.25rem;
      font-size: 0.75rem;
    }
    .map-row .map-label {
      max-inline-size: 100%;
    }
    .map-row .map-handle {
      inset-block-end: auto;
      block-size: 1.5rem;
    }
    .map-slot .outline-slot-label {
      text-align: center;
      padding-inline: 0.0625rem;
    }
  }
  @container (max-width: 7rem) {
    .map-row > .outline-entry[aria-label] {
      min-block-size: 3.25rem;
      padding-block-start: 1.375rem;
    }
  }
  .map-item[data-drop='before']::before,
  .map-item[data-drop='after']::after {
    content: '';
    pointer-events: none;
    position: absolute;
    z-index: 1;
    inset-inline: 0;
    border-block-start: 0.1875rem solid var(--studio-primary);
  }
  .map-item[data-drop='before']::before {
    inset-block-start: 0;
  }
  .map-item[data-drop='after']::after {
    inset-block-end: 0;
  }
  .map-slot[data-drop='inside'] {
    outline: 0.125rem dashed var(--studio-primary);
  }
`;
// node_modules/@kumwe/studio/dist/workspace-styles.js
var canvasWorkspaceStyles = i$19`
  :host {
    container: studio-workspace / inline-size;
    min-inline-size: 0;
    --studio-border: #dfe3eb;
    --studio-panel: #ffffff;
    --studio-primary: #3157d5;
    --studio-muted: #596579;
    --studio-panel-width: clamp(22rem, 31cqi, 31.25rem);
  }

  /* The library shares the first column with the outline. The inspector
     takes over that same space while the page remains mounted. */
  .workspace {
    background: #eef1f6;
    position: relative;
    block-size: var(--studio-workspace-height, clamp(32rem, 74vh, 62rem));
    grid-template-columns: var(--studio-panel-width) minmax(0, 1fr);
    grid-template-rows: 0 minmax(8rem, 1fr) minmax(10rem, 1fr) auto auto;
    min-block-size: 28rem;
    overflow: hidden;
  }

  .workspace[data-library='open'] {
    grid-template-rows: minmax(8rem, 0.9fr) minmax(8rem, 1.1fr) minmax(10rem, 0.8fr) auto auto;
  }

  .panel,
  .canvas {
    box-sizing: border-box;
    min-block-size: 0;
    padding: 0.875rem;
  }

  .library {
    border-block: 1px solid var(--studio-border);
    grid-column: 1;
    grid-row: 1;
    overflow: auto;
    scrollbar-gutter: stable;
    padding-block-start: 0;
  }

  .outline {
    grid-column: 1;
    grid-row: 2;
    overflow: auto;
    scrollbar-gutter: stable;
  }

  .outline:focus-visible {
    outline: 0.1875rem solid var(--studio-primary);
    outline-offset: -0.1875rem;
  }

  .canvas {
    background: #eef1f6;
    display: flex;
    flex-direction: column;
    grid-column: 2;
    grid-row: 1 / 4;
    scroll-padding-block-start: 3.5rem;
    overflow: auto;
    padding: 0;
    scrollbar-gutter: stable;
  }

  .inspector {
    grid-column: 1;
    grid-row: 3;
    overflow: auto;
    scrollbar-gutter: stable;
  }

  .pane-switcher {
    display: none;
  }

  /* The command palette is a workspace-level layer: Ctrl+K reaches it from
     any pane, and it never depends on the canvas pane being visible. */
  .command-palette {
    align-self: start;
    box-shadow: 0 0.5rem 2rem #18202a26;
    grid-column: 1 / -1;
    grid-row: 1 / -1;
    inline-size: min(100% - 2rem, 36rem);
    justify-self: center;
    margin: 3rem 1rem 0;
    max-block-size: calc(100% - 4rem);
    overflow: auto;
    position: relative;
    z-index: 3;
  }

  .carry-label {
    position: absolute;
    inset: 0;
    z-index: 4;
    pointer-events: none;
    fill: #253b83;
    font-size: 0.8125rem;
    font-weight: 550;
  }
  .carry-label text {
    fill: white;
  }
  .outline-keys {
    font-size: 0.75rem;
    color: var(--studio-muted);
    margin-block: 0.375rem;
  }
  summary {
    min-block-size: 1.5rem;
    line-height: 1.5rem;
    cursor: pointer;
  }

  .library-tools {
    position: sticky;
    inset-block-start: 0;
    padding-block: 0.75rem 0.5rem;
    background: var(--studio-panel);
    z-index: 1;
  }

  .library-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
  }

  .library-filters button {
    font-size: 0.75rem;
    font-weight: 550;
    padding: 0.3rem 0.375rem;
    min-block-size: 1.9rem;
    border-color: transparent;
    flex: 1 0 auto;
    text-align: center;
  }

  .library-filters button[aria-pressed='true'] {
    color: var(--studio-primary);
    background: color-mix(in srgb, var(--studio-primary), transparent 91%);
    box-shadow: none;
  }

  .library-guide {
    margin: 0 0 0.625rem;
    font-size: 0.75rem;
  }

  .palette button:not(:disabled),
  .preview-canvas-overlay[data-interactive='true'] .preview-canvas-region {
    cursor: grab;
  }

  .palette button:active:not(:disabled),
  .preview-canvas-overlay[data-interactive='true'] .preview-canvas-region:active {
    cursor: grabbing;
  }

  .library-search {
    display: grid;
    font-size: 0.8125rem;
    gap: 0.375rem;
    margin-block-end: 0.5rem;
  }

  .library-search input {
    border: 1px solid var(--studio-border);
    border-radius: 0.375rem;
    box-sizing: border-box;
    font: inherit;
    inline-size: 100%;
    min-inline-size: 0;
    padding: 0.625rem;
  }

  .palette {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.5rem;
  }

  .palette button {
    align-items: center;
    block-size: 100%;
    display: flex;
    flex-direction: column;
    font-size: 0.8125rem;
    scroll-margin-block-start: 7rem;
    user-select: none;
    gap: 0.25rem;
    inline-size: 100%;
    justify-content: center;
    min-block-size: 4.5rem;
    overflow-wrap: break-word;
    padding: 0.5rem 0.375rem;
    border-radius: 0.6rem;
    background: var(--studio-panel);
    font-weight: 550;
    text-align: center;
  }

  .palette button:hover:not(:disabled) {
    background: #f2f5ff;
    border-color: var(--studio-primary);
  }

  .block-symbol {
    inline-size: 100%;
    block-size: 2.625rem;
    pointer-events: none;
    display: block;
  }
  .pattern-palette .block-symbol {
    block-size: 4.25rem;
  }
  .palette button:hover:not(:disabled),
  .canvas-starters button:hover:not(:disabled) {
    border-color: var(--studio-primary);
    box-shadow: 0 2px 5px #2437691a;
  }

  .pattern-heading {
    margin-block-start: 1.25rem;
  }

  .pattern-palette {
    grid-template-columns: minmax(0, 1fr);
  }

  .studio-rich-text-strict-surface [role='toolbar'],
  .studio-rich-text-strict-toolbar > span {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin-block-end: 0.375rem;
    font-size: 0.8125rem;
  }

  .studio-rich-text-strict-toolbar > span {
    flex: auto;
    min-inline-size: 0;
    margin: 0;
  }
  .studio-rich-text-strict-surface > details {
    color: var(--studio-muted);
    margin-block-start: 0.375rem;
    font-size: 0.8125rem;
  }
  .studio-rich-text-strict-block-controls,
  .studio-rich-text-strict-insert {
    justify-content: end;
    margin-block: 0.375rem;
  }

  .studio-rich-text-strict-surface :is([role='toolbar'] button, [role='toolbar'] select) {
    min-inline-size: 2rem;
    min-block-size: 2rem;
    padding: 0.25rem 0.375rem;
    font-size: inherit;
    text-align: center;
    max-inline-size: 100%;
  }

  .studio-rich-text-strict-surface [role='toolbar'] select {
    flex: auto;
    text-transform: capitalize;
  }
  .studio-rich-text-strict-toolbar > button[data-format] {
    background: none;
    border-color: transparent;
  }
  .studio-rich-text-strict-toolbar button:hover {
    color: var(--studio-primary);
  }

  .studio-rich-text-strict-toolbar [data-format='bold'] {
    font-weight: 650;
  }
  .studio-rich-text-strict-toolbar [data-format='italic'] {
    font-style: italic;
  }
  .studio-rich-text-strict-toolbar [data-format='strike'] {
    text-decoration: line-through;
  }

  .studio-rich-text-strict-blocks .studio-rich-text-field[contenteditable='true'] {
    padding: 0.625rem;
    border: 1px solid var(--studio-border);
    border-radius: 0.375rem;
    min-block-size: 2.5rem;
    overflow-wrap: anywhere;
    white-space: pre-wrap;
  }

  .selection-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.375rem;
    margin-block: 1rem;
  }
  .selection-actions button,
  .page-actions button {
    font-size: 0.8125rem;
    padding: 0.375rem 0.5rem;
    text-align: center;
    overflow-wrap: anywhere;
  }
  .selection-actions .outline-delete {
    color: #ad233b;
  }
  .selection-actions button:hover:not(:disabled),
  .canvas-edit-block:hover {
    border-color: var(--studio-primary);
  }
  .selection-actions .outline-move-up::before {
    content: '↑ ' / '';
  }
  .selection-actions .outline-move-down::before {
    content: '↓ ' / '';
  }
  .inspector-sizing,
  .inspector-advanced {
    font-size: 0.8125rem;
    border-block-start: 1px solid var(--studio-border);
    padding-block-start: 0.75rem;
  }
  .inspector-sizing summary {
    font-weight: 550;
  }
  .inspector-sizing .inspector-layout > h3 {
    display: none;
  }
  .inspector input:not([type='checkbox'], [type='radio'], [type='file']),
  .inspector select,
  .inspector textarea {
    padding: 0.5rem;
    border: 1px solid var(--studio-border);
    border-radius: 0.375rem;
    font: inherit;
    color: inherit;
  }

  .local-canvas-region .preview-status,
  .page-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .page-actions .canvas-add-end,
  .canvas-add-zone .canvas-add-page {
    border-color: transparent;
    background: var(--studio-primary);
    color: white;
    font-weight: 550;
  }
  .local-canvas-region .preview-stage[hidden] {
    display: none;
  }
  .local-canvas-region .preview-stage:has(> .canvas-add-zone) {
    background: var(--studio-panel);
    display: grid;
    align-content: start;
  }
  .local-canvas-region .preview-stage:has(> .canvas-add-zone) .local-canvas-host {
    grid-area: 1 / 1;
    visibility: hidden;
  }
  .local-canvas-region .canvas-add-zone {
    grid-area: 1 / 1;
    z-index: 2;
    align-self: center;
    pointer-events: none;
    border-width: 1px;
    padding: 1.25rem 0.75rem;
    font-size: 0.875rem;
  }
  .canvas-add-zone button {
    pointer-events: auto;
  }
  .canvas-add-zone h2 {
    font-size: 1.125rem;
    text-transform: none;
    letter-spacing: normal;
  }
  .canvas-starters {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
    gap: 0.75rem;
    max-inline-size: 36rem;
    margin-inline: auto;
  }
  .local-canvas-region > .canvas-add-zone .canvas-starters {
    max-inline-size: 46rem;
  }
  .canvas-starters button {
    display: grid;
    justify-items: center;
    text-align: center;
    font-size: 0.8125rem;
    gap: 0.375rem;
  }
  .canvas-starters .block-symbol {
    block-size: 3.5rem;
  }

  .canvas-toolbar {
    align-items: center;
    background: white;
    border-block-end: 1px solid var(--studio-border);
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    inset-block-start: 0;
    justify-content: space-between;
    margin: 0;
    padding: 0.5rem 0.75rem;
    position: sticky;
    z-index: 2;
  }

  .canvas-toolbar :is(.toolbar, .viewport-switcher, .command-palette-toggle) {
    margin: 0;
  }

  .canvas-toolbar button {
    font-size: 0.8125rem;
  }

  .preview-region {
    background: transparent;
    border: 0;
    margin: 0;
    padding: 0;
  }

  .canvas-add-zone {
    border: 2px dashed var(--studio-primary);
    border-radius: 0.5rem;
    margin: 0.75rem;
    padding: 1rem;
    text-align: center;
  }

  .add-glyph {
    margin-inline-end: 0.25rem;
  }

  .outline-level-add {
    margin-block-start: 0.5rem;
  }

  .library-destination {
    border: 1px dashed var(--studio-primary);
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
    padding: 0.375rem 0.5rem;
  }

  .canvas-add-zones {
    display: flex;
    flex-wrap: wrap;
    gap: 0.375rem;
    padding: 0.5rem 0.75rem;
  }

  .preview-canvas-add-zone :is(rect, text) {
    pointer-events: none;
  }

  .preview-canvas-add-zone :is(rect, circle) {
    stroke: var(--studio-primary);
    stroke-width: 2;
    vector-effect: non-scaling-stroke;
  }

  .preview-canvas-add-zone rect {
    fill: color-mix(in srgb, var(--studio-primary), transparent 94%);
    stroke-dasharray: 6 4;
  }

  .preview-canvas-add-zone circle {
    cursor: pointer;
    fill: white;
  }

  .preview-canvas-add-zone text {
    dominant-baseline: central;
    fill: var(--studio-primary);
    font-size: 1.25rem;
    text-anchor: middle;
  }

  .preview-status {
    font-size: 0.75rem;
  }

  .preview-stage {
    background: white;
    border: 0;
    box-shadow: none;
    min-block-size: 20rem;
  }

  .outline .tree {
    gap: 0.25rem;
  }

  .outline-entry {
    font-size: 0.8125rem;
    inline-size: 100%;
  }

  .node-children {
    margin-inline-start: 0.25rem;
    padding-inline-start: 0.5rem;
  }

  .outline-slot-label {
    color: var(--studio-muted);
    font-size: 0.75rem;
  }

  .inspector-slot {
    display: block;
    min-inline-size: 0;
  }

  .inspector-default[hidden] {
    display: none;
  }

  .scalar-control {
    display: grid;
    font-size: 0.8125rem;
    gap: 0.375rem;
    margin-block-end: 0.875rem;
  }
  .scalar-control :is(input, select, textarea) {
    box-sizing: border-box;
    inline-size: 100%;
    max-inline-size: 100%;
    min-inline-size: 0;
  }
  .scalar-checkbox {
    display: flex;
    align-items: center;
  }
  .scalar-checkbox input {
    inline-size: 1.125rem;
    block-size: 1.125rem;
    flex: 0 0 auto;
  }
  .scalar-control [aria-invalid='true'] {
    border-color: #a32929;
  }

  .inspector-selection {
    font-size: 1rem;
    margin: 0 0 0.75rem;
  }

  /* The selection path sits under the details header, above the sections. */
  .inspector .breadcrumb ol {
    margin: 0 0 0.75rem;
  }

  .inspector-advanced {
    border-block-start: 1px solid var(--studio-border);
    margin-block-start: 1rem;
    padding-block-start: 0.75rem;
  }

  .inspector-advanced > summary {
    cursor: pointer;
    font-size: 0.8125rem;
    font-weight: 550;
    margin-block-end: 0.75rem;
  }

  .diagnostics {
    grid-column: 1 / -1;
    grid-row: 4;
    max-block-size: 8rem;
    overflow: auto;
    padding-block: 0.5rem;
  }

  .diagnostics[data-empty='true'] {
    display: none;
  }

  .statusbar {
    background: white;
    font-size: 0.75rem;
    grid-column: 1 / -1;
    grid-row: 5;
    min-block-size: 2rem;
    padding: 0.375rem 0.875rem;
  }

  .workspace[data-contextual='true'] > .statusbar {
    display: none;
  }

  /* The closed disclosure hides the palette only at wide widths; the narrow
     Blocks sheet always shows it, so the landmark survives every sheet path. */
  @container studio-workspace (width >= 56rem) {
    .workspace:is(
      [data-site-panel='website'],
      [data-site-panel='style'],
      [data-site-panel='pages'],
      [data-site-panel='layout'],
      [data-site-panel='settings']
    ) {
      grid-template-columns: 19rem minmax(0, 1fr);
    }
    .library-tap[data-measured='true'] {
      display: none;
    }
    .palette button {
      touch-action: none;
    }
    .workspace[data-library='closed'] > .library {
      display: none;
    }

    /* One layer at a time: the structure view (outline and its disclosure)
       or the details view (inspector). Hidden regions keep their DOM, so
       imperatively mounted authoring controls keep their holders; the row
       tracks collapse because a hidden grid item does not shrink minmax(). */
    .workspace[data-panel-view='structure'] > .inspector,
    .workspace[data-panel-view='details'] > .outline,
    .workspace[data-panel-view='details'] > .library {
      display: none;
    }

    .workspace[data-panel-view='structure'] {
      grid-template-rows: 0 minmax(8rem, 1fr) 0 auto auto;
    }

    .workspace[data-panel-view='structure'][data-library='open'] {
      grid-template-rows: minmax(12rem, 1fr) clamp(8rem, 29%, 16rem) 0 auto auto;
    }

    .workspace[data-panel-view='details'],
    .workspace[data-panel-view='details'][data-library='open'] {
      grid-template-rows: 0 0 minmax(10rem, 1fr) auto auto;
    }
  }

  @container studio-workspace (width < 56rem) {
    .canvas {
      /* Account for the second row of the sticky toolbar when controls wrap. */
      scroll-padding-block-start: 5.5rem;
    }

    .library-drag,
    .page-guide {
      display: none;
    }
    .palette button:not(:disabled) {
      cursor: pointer;
    }
    .workspace,
    .workspace[data-library='open'] {
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto minmax(0, 1fr) auto auto;
      min-block-size: 28rem;
    }

    .diagnostics {
      grid-row: 3;
    }

    .statusbar {
      grid-row: 4;
    }

    .pane-switcher {
      background: white;
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      grid-column: 1;
      grid-row: 1;
      padding: 0.5rem;
    }

    .command-palette {
      grid-column: 1;
      grid-row: 1 / -1;
      margin-block-start: 3.5rem;
    }

    .pane-switcher button {
      flex: 1 1 auto;
      font-size: 0.8125rem;
      text-align: center;
    }

    .library,
    .outline,
    .inspector,
    .canvas {
      grid-column: 1;
      grid-row: 2;
      min-inline-size: 0;
    }

    .workspace:not([data-pane='library']) > .library,
    .workspace:not([data-pane='outline']) > .outline,
    .workspace:not([data-pane='inspector']) > .inspector,
    .workspace:not([data-pane='canvas']) > .canvas {
      display: none;
    }

    .palette {
      grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr));
    }

    .pattern-palette {
      grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
    }
  }
`;
var en_default = {
	$schema: "https://schemas.kumwe.org/studio/v1/authoring-message-catalog.schema.json",
	kind: "authoring-message-catalog",
	contractVersion: "0.1-draft",
	catalogVersion: "1.21.0",
	locale: "en",
	messages: /* @__PURE__ */ JSON.parse("{\"studio.contextual/add-field\":{\"defaultMessage\":\"Add field\",\"parameters\":[]},\"studio.contextual/add-typed-field\":{\"defaultMessage\":\"Add typed field\",\"parameters\":[]},\"studio.contextual/all-saved\":{\"defaultMessage\":\"All local changes saved\",\"parameters\":[]},\"studio.contextual/announce-field-added\":{\"defaultMessage\":\"Field {label} added.\",\"parameters\":[\"label\"]},\"studio.contextual/announce-mode\":{\"defaultMessage\":\"{mode} mode selected.\",\"parameters\":[\"mode\"]},\"studio.contextual/announce-presentation\":{\"defaultMessage\":\"{presentation} presentation selected.\",\"parameters\":[\"presentation\"]},\"studio.contextual/announce-save-requested\":{\"defaultMessage\":\"{outcome} requested. The host must confirm and accept it.\",\"parameters\":[\"outcome\"]},\"studio.contextual/authoring-mode\":{\"defaultMessage\":\"Authoring mode\",\"parameters\":[]},\"studio.contextual/bind-in-blueprint\":{\"defaultMessage\":\"Bind in Blueprint\",\"parameters\":[]},\"studio.contextual/binding-heading\":{\"defaultMessage\":\"Field binding\",\"parameters\":[]},\"studio.contextual/binding-help\":{\"defaultMessage\":\"Choose Blueprint mode, select a block, and bind one of these exact Model fields to a compatible block port. Studio keeps the Model definition, Blueprint binding, and Entry value separate while they remain in this resource session.\",\"parameters\":[]},\"studio.contextual/blueprint-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact Blueprint revision.\",\"parameters\":[]},\"studio.contextual/blueprint-model-mismatch\":{\"defaultMessage\":\"The Blueprint does not lock the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/cardinality\":{\"defaultMessage\":\"Cardinality\",\"parameters\":[]},\"studio.contextual/cardinality-many\":{\"defaultMessage\":\"Multiple values\",\"parameters\":[]},\"studio.contextual/cardinality-one\":{\"defaultMessage\":\"One value\",\"parameters\":[]},\"studio.contextual/choose-start\":{\"defaultMessage\":\"Choose how to start\",\"parameters\":[]},\"studio.contextual/choose-value\":{\"defaultMessage\":\"Choose a value\",\"parameters\":[]},\"studio.contextual/collection-item-type\":{\"defaultMessage\":\"Collection item type (used only for a collection field)\",\"parameters\":[]},\"studio.contextual/configuration-generation-mismatch\":{\"defaultMessage\":\"The Studio configuration and contextual session generations do not match.\",\"parameters\":[]},\"studio.contextual/control-unavailable\":{\"defaultMessage\":\"This field control is unavailable.\",\"parameters\":[]},\"studio.contextual/diagnostic-count\":{\"defaultMessage\":\"{count} diagnostics\",\"parameters\":[\"count\"]},\"studio.contextual/diagnostic-count-one\":{\"defaultMessage\":\"1 diagnostic\",\"parameters\":[]},\"studio.contextual/dirty-artifacts\":{\"defaultMessage\":\"Model {model} · Blueprint {blueprint} · Content {entry}\",\"parameters\":[\"blueprint\",\"entry\",\"model\"]},\"studio.contextual/entry-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact Entry revision.\",\"parameters\":[]},\"studio.contextual/entry-model-mismatch\":{\"defaultMessage\":\"The Entry does not lock the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/entry-resource-mismatch\":{\"defaultMessage\":\"The existing-item target does not identify the supplied Entry.\",\"parameters\":[]},\"studio.contextual/enum-values\":{\"defaultMessage\":\"Enum choices (one identifier per line; used only for an enum field)\",\"parameters\":[]},\"studio.contextual/field-identifier\":{\"defaultMessage\":\"Field identifier\",\"parameters\":[]},\"studio.contextual/field-kind-boolean\":{\"defaultMessage\":\"Boolean\",\"parameters\":[]},\"studio.contextual/field-kind-collection\":{\"defaultMessage\":\"Collection\",\"parameters\":[]},\"studio.contextual/field-kind-date\":{\"defaultMessage\":\"Date\",\"parameters\":[]},\"studio.contextual/field-kind-date-time\":{\"defaultMessage\":\"Date and time\",\"parameters\":[]},\"studio.contextual/field-kind-decimal\":{\"defaultMessage\":\"Decimal\",\"parameters\":[]},\"studio.contextual/field-kind-enum\":{\"defaultMessage\":\"Choice\",\"parameters\":[]},\"studio.contextual/field-kind-integer\":{\"defaultMessage\":\"Integer\",\"parameters\":[]},\"studio.contextual/field-kind-media\":{\"defaultMessage\":\"Media\",\"parameters\":[]},\"studio.contextual/field-kind-money\":{\"defaultMessage\":\"Money\",\"parameters\":[]},\"studio.contextual/field-kind-object\":{\"defaultMessage\":\"Object\",\"parameters\":[]},\"studio.contextual/field-kind-resource\":{\"defaultMessage\":\"Resource\",\"parameters\":[]},\"studio.contextual/field-kind-rich-text\":{\"defaultMessage\":\"Rich text\",\"parameters\":[]},\"studio.contextual/field-kind-string\":{\"defaultMessage\":\"Text\",\"parameters\":[]},\"studio.contextual/field-label\":{\"defaultMessage\":\"Label\",\"parameters\":[]},\"studio.contextual/field-optional\":{\"defaultMessage\":\"optional\",\"parameters\":[]},\"studio.contextual/field-required\":{\"defaultMessage\":\"required\",\"parameters\":[]},\"studio.contextual/field-summary\":{\"defaultMessage\":\"{path} · {kind} · {cardinality} · {requirement}\",\"parameters\":[\"cardinality\",\"kind\",\"path\",\"requirement\"]},\"studio.contextual/field-type\":{\"defaultMessage\":\"Field type\",\"parameters\":[]},\"studio.contextual/json-array\":{\"defaultMessage\":\"JSON array\",\"parameters\":[]},\"studio.contextual/json-value\":{\"defaultMessage\":\"Canonical JSON value\",\"parameters\":[]},\"studio.contextual/load-more-types\":{\"defaultMessage\":\"Load more types\",\"parameters\":[]},\"studio.contextual/localized\":{\"defaultMessage\":\"Localized\",\"parameters\":[]},\"studio.contextual/mode-blueprint\":{\"defaultMessage\":\"Blueprint\",\"parameters\":[]},\"studio.contextual/mode-content\":{\"defaultMessage\":\"Content\",\"parameters\":[]},\"studio.contextual/mode-model\":{\"defaultMessage\":\"Model\",\"parameters\":[]},\"studio.contextual/model-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/model-fields\":{\"defaultMessage\":\"Model fields\",\"parameters\":[]},\"studio.contextual/model-status\":{\"defaultMessage\":\"This Model is {status}. The host must open a draft successor before fields can change.\",\"parameters\":[\"status\"]},\"studio.contextual/no-authorable-fields\":{\"defaultMessage\":\"This Model exposes no authorable fields.\",\"parameters\":[]},\"studio.contextual/no-canonical-value\":{\"defaultMessage\":\"No canonical value is available for this field yet.\",\"parameters\":[]},\"studio.contextual/no-fields\":{\"defaultMessage\":\"No fields have been defined.\",\"parameters\":[]},\"studio.contextual/presentation-fullscreen\":{\"defaultMessage\":\"Fullscreen\",\"parameters\":[]},\"studio.contextual/presentation-inline\":{\"defaultMessage\":\"Inline\",\"parameters\":[]},\"studio.contextual/presentation-maximized\":{\"defaultMessage\":\"Maximized\",\"parameters\":[]},\"studio.contextual/presentation-minimized\":{\"defaultMessage\":\"Minimized\",\"parameters\":[]},\"studio.contextual/presentation-not-authorized\":{\"defaultMessage\":\"The current presentation is not authorized by this contextual session.\",\"parameters\":[]},\"studio.contextual/required\":{\"defaultMessage\":\"Required\",\"parameters\":[]},\"studio.contextual/return\":{\"defaultMessage\":\"Return to {destination}\",\"parameters\":[\"destination\"]},\"studio.contextual/return-destination\":{\"defaultMessage\":\"the host\",\"parameters\":[]},\"studio.contextual/save-as-new-type\":{\"defaultMessage\":\"Save as new type\",\"parameters\":[]},\"studio.contextual/save-confirmation-cancel\":{\"defaultMessage\":\"Cancel\",\"parameters\":[]},\"studio.contextual/save-confirmation-confirm\":{\"defaultMessage\":\"Confirm and save\",\"parameters\":[]},\"studio.contextual/save-confirmation-explanation\":{\"defaultMessage\":\"The configured server requires confirmation of these consequences before saving.\",\"parameters\":[]},\"studio.contextual/save-confirmation-heading\":{\"defaultMessage\":\"Confirm save\",\"parameters\":[]},\"studio.contextual/save-item\":{\"defaultMessage\":\"Save item\",\"parameters\":[]},\"studio.contextual/save-new-type-version\":{\"defaultMessage\":\"Save new type version\",\"parameters\":[]},\"studio.contextual/save-outcome\":{\"defaultMessage\":\"Save outcome\",\"parameters\":[]},\"studio.contextual/save-plan-help\":{\"defaultMessage\":\"The authoritative host will plan and show affected artifacts and consequences before confirmation.\",\"parameters\":[]},\"studio.contextual/search\":{\"defaultMessage\":\"Search\",\"parameters\":[]},\"studio.contextual/session-generation-missing\":{\"defaultMessage\":\"The contextual session has no authoritative generation.\",\"parameters\":[]},\"studio.contextual/start\":{\"defaultMessage\":\"Start Studio\",\"parameters\":[]},\"studio.contextual/start-blank\":{\"defaultMessage\":\"Blank start\",\"parameters\":[]},\"studio.contextual/start-blank-help\":{\"defaultMessage\":\"Create a new layout and content structure for this resource.\",\"parameters\":[]},\"studio.contextual/start-existing\":{\"defaultMessage\":\"Existing item\",\"parameters\":[]},\"studio.contextual/start-from-type\":{\"defaultMessage\":\"Reusable type · {type}\",\"parameters\":[\"type\"]},\"studio.contextual/start-source\":{\"defaultMessage\":\"Starting point\",\"parameters\":[]},\"studio.contextual/starting\":{\"defaultMessage\":\"Starting…\",\"parameters\":[]},\"studio.contextual/state-changed\":{\"defaultMessage\":\"changed\",\"parameters\":[]},\"studio.contextual/state-unchanged\":{\"defaultMessage\":\"unchanged\",\"parameters\":[]},\"studio.contextual/type-blueprint-mismatch\":{\"defaultMessage\":\"The reusable type does not identify the supplied exact Blueprint revision.\",\"parameters\":[]},\"studio.contextual/type-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact reusable type version.\",\"parameters\":[]},\"studio.contextual/type-model-mismatch\":{\"defaultMessage\":\"The reusable type does not identify the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/type-search\":{\"defaultMessage\":\"Find a reusable type\",\"parameters\":[]},\"studio.contextual/types-empty\":{\"defaultMessage\":\"No authorized reusable types match this search.\",\"parameters\":[]},\"studio.contextual/types-loading\":{\"defaultMessage\":\"Loading authorized reusable types…\",\"parameters\":[]},\"studio.contextual/unavailable\":{\"defaultMessage\":\"Load one authorized content resource to open Studio.\",\"parameters\":[]},\"studio.contextual/unsaved\":{\"defaultMessage\":\"Unsaved changes\",\"parameters\":[]},\"studio.contextual/value-coordinate\":{\"defaultMessage\":\"Values belong to {entry}; they are not part of the reusable type.\",\"parameters\":[\"entry\"]},\"studio.contextual/values-heading\":{\"defaultMessage\":\"Content values\",\"parameters\":[]},\"studio.contextual/workspace-size\":{\"defaultMessage\":\"Workspace size\",\"parameters\":[]},\"studio.shell/add-block-after\":{\"defaultMessage\":\"Add block after\",\"parameters\":[]},\"studio.shell/add-block-before\":{\"defaultMessage\":\"Add block before\",\"parameters\":[]},\"studio.shell/add-block-into\":{\"defaultMessage\":\"Add block into {slot}\",\"parameters\":[\"slot\"]},\"studio.shell/add-blocks-toggle\":{\"defaultMessage\":\"Add blocks\",\"parameters\":[]},\"studio.shell/add-columns\":{\"defaultMessage\":\"{count} columns\",\"parameters\":[\"count\"]},\"studio.shell/add-destination\":{\"defaultMessage\":\"Adding to {destination}\",\"parameters\":[\"destination\"]},\"studio.shell/add-to-page\":{\"defaultMessage\":\"Add to page\",\"parameters\":[]},\"studio.shell/announce-binding-removed\":{\"defaultMessage\":\"Removed the {port} binding\",\"parameters\":[\"port\"]},\"studio.shell/announce-binding-set\":{\"defaultMessage\":\"Set the {port} binding\",\"parameters\":[\"port\"]},\"studio.shell/announce-canvas-mode\":{\"defaultMessage\":\"Canvas mode: {state}\",\"parameters\":[\"state\"]},\"studio.shell/announce-command-failed\":{\"defaultMessage\":\"Command failed: {message}\",\"parameters\":[\"message\"]},\"studio.shell/announce-conflict\":{\"defaultMessage\":\"The change was rejected: {message} The document is unchanged; refresh the session or undo before retrying.\",\"parameters\":[\"message\"]},\"studio.shell/announce-deleted\":{\"defaultMessage\":\"Deleted {label} block\",\"parameters\":[\"label\"]},\"studio.shell/announce-drag-cancelled\":{\"defaultMessage\":\"Reorder cancelled. {label} kept its position.\",\"parameters\":[\"label\"]},\"studio.shell/announce-dropped\":{\"defaultMessage\":\"Moved {label} to position {position} of {count}\",\"parameters\":[\"count\",\"label\",\"position\"]},\"studio.shell/announce-duplicated\":{\"defaultMessage\":\"Duplicated {label}\",\"parameters\":[\"label\"]},\"studio.shell/announce-edit-cancelled\":{\"defaultMessage\":\"Edit cancelled. {property} kept its value.\",\"parameters\":[\"property\"]},\"studio.shell/announce-field-bound\":{\"defaultMessage\":\"Bound {port} to the {field} model field\",\"parameters\":[\"field\",\"port\"]},\"studio.shell/announce-inheritance-reset\":{\"defaultMessage\":\"Reset every responsive override for {property}; all viewports now inherit the base value\",\"parameters\":[\"property\"]},\"studio.shell/announce-inserted\":{\"defaultMessage\":\"Inserted {label}\",\"parameters\":[\"label\"]},\"studio.shell/announce-invalid-value\":{\"defaultMessage\":\"The {label} value is not valid JSON. Nothing was changed.\",\"parameters\":[\"label\"]},\"studio.shell/announce-moved-down\":{\"defaultMessage\":\"Moved {label} down\",\"parameters\":[\"label\"]},\"studio.shell/announce-moved-to\":{\"defaultMessage\":\"Moved {label} to {destination}\",\"parameters\":[\"destination\",\"label\"]},\"studio.shell/announce-moved-up\":{\"defaultMessage\":\"Moved {label} up\",\"parameters\":[\"label\"]},\"studio.shell/announce-name-required\":{\"defaultMessage\":\"Enter a name before applying the change.\",\"parameters\":[]},\"studio.shell/announce-override-removed\":{\"defaultMessage\":\"Removed the {property} override for the {viewport} viewport\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/announce-override-set\":{\"defaultMessage\":\"Set the {property} override for the {viewport} viewport\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/announce-panel-layer\":{\"defaultMessage\":\"Showing {layer} for {label}\",\"parameters\":[\"label\",\"layer\"]},\"studio.shell/announce-pattern-applied\":{\"defaultMessage\":\"Applied the {pattern} pattern\",\"parameters\":[\"pattern\"]},\"studio.shell/announce-preview-reloaded\":{\"defaultMessage\":\"The preview reloaded ({reason}). The document is unchanged.\",\"parameters\":[\"reason\"]},\"studio.shell/announce-preview-torn-down\":{\"defaultMessage\":\"The preview closed ({reason}). The document is unchanged.\",\"parameters\":[\"reason\"]},\"studio.shell/announce-property-set\":{\"defaultMessage\":\"Set {property}\",\"parameters\":[\"property\"]},\"studio.shell/announce-property-unset\":{\"defaultMessage\":\"Unset {property}\",\"parameters\":[\"property\"]},\"studio.shell/announce-recipe-applied\":{\"defaultMessage\":\"Applied the {recipe} recipe\",\"parameters\":[\"recipe\"]},\"studio.shell/announce-redid\":{\"defaultMessage\":\"Redid change\",\"parameters\":[]},\"studio.shell/announce-restored\":{\"defaultMessage\":\"Restored {label} block\",\"parameters\":[\"label\"]},\"studio.shell/announce-selection-cleared\":{\"defaultMessage\":\"Selection cleared\",\"parameters\":[]},\"studio.shell/announce-size-role-invalid\":{\"defaultMessage\":\"The {axis} role must be a lower-case identifier such as half or full-width. Nothing was changed.\",\"parameters\":[\"axis\"]},\"studio.shell/announce-size-role-removed\":{\"defaultMessage\":\"Removed the {axis} role\",\"parameters\":[\"axis\"]},\"studio.shell/announce-size-role-removed-viewport\":{\"defaultMessage\":\"Removed the {axis} role for the {viewport} viewport\",\"parameters\":[\"axis\",\"viewport\"]},\"studio.shell/announce-size-role-set\":{\"defaultMessage\":\"Set the {axis} role to {role}\",\"parameters\":[\"axis\",\"role\"]},\"studio.shell/announce-size-role-set-viewport\":{\"defaultMessage\":\"Set the {axis} role to {role} for the {viewport} viewport\",\"parameters\":[\"axis\",\"role\",\"viewport\"]},\"studio.shell/announce-undid\":{\"defaultMessage\":\"Undid change\",\"parameters\":[]},\"studio.shell/announce-viewport-changed\":{\"defaultMessage\":\"Previewing the {label} viewport\",\"parameters\":[\"label\"]},\"studio.shell/block-actions\":{\"defaultMessage\":\"Block actions\",\"parameters\":[]},\"studio.shell/block-animation\":{\"defaultMessage\":\"Animation\",\"parameters\":[]},\"studio.shell/block-animation-fade\":{\"defaultMessage\":\"Fade\",\"parameters\":[]},\"studio.shell/block-animation-none\":{\"defaultMessage\":\"None\",\"parameters\":[]},\"studio.shell/block-animation-parallax\":{\"defaultMessage\":\"Parallax\",\"parameters\":[]},\"studio.shell/block-animation-scale\":{\"defaultMessage\":\"Scale\",\"parameters\":[]},\"studio.shell/block-animation-slide\":{\"defaultMessage\":\"Slide\",\"parameters\":[]},\"studio.shell/breadcrumb-label\":{\"defaultMessage\":\"Selection path\",\"parameters\":[]},\"studio.shell/canvas-add-into\":{\"defaultMessage\":\"Add block into {slot} of {parent}\",\"parameters\":[\"parent\",\"slot\"]},\"studio.shell/canvas-add-zones\":{\"defaultMessage\":\"Empty containers\",\"parameters\":[]},\"studio.shell/canvas-edit-block\":{\"defaultMessage\":\"Edit {label}\",\"parameters\":[\"label\"]},\"studio.shell/canvas-edit-guide\":{\"defaultMessage\":\"Select a block to edit it. Drag to move it.\",\"parameters\":[]},\"studio.shell/canvas-edit-toggle\":{\"defaultMessage\":\"Select and move rendered blocks\",\"parameters\":[]},\"studio.shell/canvas-empty\":{\"defaultMessage\":\"Or choose a block to start from scratch.\",\"parameters\":[]},\"studio.shell/canvas-label\":{\"defaultMessage\":\"Blueprint structure\",\"parameters\":[]},\"studio.shell/canvas-mode-editing\":{\"defaultMessage\":\"selecting and moving blocks\",\"parameters\":[]},\"studio.shell/canvas-mode-interacting\":{\"defaultMessage\":\"interacting with the rendered preview\",\"parameters\":[]},\"studio.shell/canvas-pane\":{\"defaultMessage\":\"Canvas\",\"parameters\":[]},\"studio.shell/canvas-start\":{\"defaultMessage\":\"Start with a layout\",\"parameters\":[]},\"studio.shell/canvas-start-with\":{\"defaultMessage\":\"Start with {label}\",\"parameters\":[\"label\"]},\"studio.shell/card-arrow\":{\"defaultMessage\":\"Arrow\",\"parameters\":[]},\"studio.shell/card-boxes\":{\"defaultMessage\":\"Boxes\",\"parameters\":[]},\"studio.shell/card-check\":{\"defaultMessage\":\"Check\",\"parameters\":[]},\"studio.shell/card-code\":{\"defaultMessage\":\"Code\",\"parameters\":[]},\"studio.shell/card-cube\":{\"defaultMessage\":\"Cube\",\"parameters\":[]},\"studio.shell/card-globe\":{\"defaultMessage\":\"Globe\",\"parameters\":[]},\"studio.shell/card-heart\":{\"defaultMessage\":\"Heart\",\"parameters\":[]},\"studio.shell/card-no-icon\":{\"defaultMessage\":\"No icon\",\"parameters\":[]},\"studio.shell/card-puzzle\":{\"defaultMessage\":\"Puzzle\",\"parameters\":[]},\"studio.shell/card-star\":{\"defaultMessage\":\"Star\",\"parameters\":[]},\"studio.shell/chooser-basic\":{\"defaultMessage\":\"Content\",\"parameters\":[]},\"studio.shell/chooser-close\":{\"defaultMessage\":\"Close block chooser\",\"parameters\":[]},\"studio.shell/chooser-common\":{\"defaultMessage\":\"Essentials\",\"parameters\":[]},\"studio.shell/chooser-count\":{\"defaultMessage\":\"{count} results\",\"parameters\":[\"count\"]},\"studio.shell/chooser-dock\":{\"defaultMessage\":\"Dock in sidebar\",\"parameters\":[]},\"studio.shell/chooser-expand\":{\"defaultMessage\":\"Browse all blocks\",\"parameters\":[]},\"studio.shell/chooser-groups\":{\"defaultMessage\":\"Collections\",\"parameters\":[]},\"studio.shell/chooser-page\":{\"defaultMessage\":\"the page\",\"parameters\":[]},\"studio.shell/columns-add\":{\"defaultMessage\":\"Add column\",\"parameters\":[]},\"studio.shell/columns-cell\":{\"defaultMessage\":\"Column {number}\",\"parameters\":[\"number\"]},\"studio.shell/columns-changed\":{\"defaultMessage\":\"Layout updated to fit {count} across.\",\"parameters\":[\"count\"]},\"studio.shell/columns-first\":{\"defaultMessage\":\"Choose up to 12 columns. Existing blocks stay together in the first column.\",\"parameters\":[]},\"studio.shell/columns-full\":{\"defaultMessage\":\"This section has too many blocks to wrap in a single edit. Group some blocks first.\",\"parameters\":[]},\"studio.shell/columns-group\":{\"defaultMessage\":\"Column group {number}\",\"parameters\":[\"number\"]},\"studio.shell/columns-per-row\":{\"defaultMessage\":\"Columns per row\",\"parameters\":[]},\"studio.shell/columns-wrap\":{\"defaultMessage\":\"Up to 12 across. Fewer columns move the extra items to the next row.\",\"parameters\":[]},\"studio.shell/command-apply-pattern\":{\"defaultMessage\":\"Apply pattern {pattern}\",\"parameters\":[\"pattern\"]},\"studio.shell/command-clear-selection\":{\"defaultMessage\":\"Clear selection\",\"parameters\":[]},\"studio.shell/command-insert\":{\"defaultMessage\":\"Insert {label}\",\"parameters\":[\"label\"]},\"studio.shell/command-move-to\":{\"defaultMessage\":\"Move to {destination}\",\"parameters\":[\"destination\"]},\"studio.shell/command-palette-empty\":{\"defaultMessage\":\"No commands match the filter.\",\"parameters\":[]},\"studio.shell/command-palette-hint\":{\"defaultMessage\":\"Type to filter commands. Arrow Down moves into the results, Arrow Up returns to the filter, Enter runs a command, Escape closes.\",\"parameters\":[]},\"studio.shell/command-palette-input-label\":{\"defaultMessage\":\"Filter commands\",\"parameters\":[]},\"studio.shell/command-palette-label\":{\"defaultMessage\":\"Command palette\",\"parameters\":[]},\"studio.shell/command-palette-results-label\":{\"defaultMessage\":\"Matching commands\",\"parameters\":[]},\"studio.shell/command-palette-toggle\":{\"defaultMessage\":\"Commands\",\"parameters\":[]},\"studio.shell/delete\":{\"defaultMessage\":\"Delete\",\"parameters\":[]},\"studio.shell/diagnostics-empty\":{\"defaultMessage\":\"No issues\",\"parameters\":[]},\"studio.shell/diagnostics-heading\":{\"defaultMessage\":\"Diagnostics\",\"parameters\":[]},\"studio.shell/document-roots\":{\"defaultMessage\":\"document roots\",\"parameters\":[]},\"studio.shell/drag-drop-position\":{\"defaultMessage\":\"Moving {label} to position {position} of {count}\",\"parameters\":[\"count\",\"label\",\"position\"]},\"studio.shell/duplicate\":{\"defaultMessage\":\"Duplicate\",\"parameters\":[]},\"studio.shell/fields-help\":{\"defaultMessage\":\"Link a field to show its value from Kumwe. Changes to the source will follow automatically.\",\"parameters\":[]},\"studio.shell/grid-across\":{\"defaultMessage\":\"Items per row\",\"parameters\":[]},\"studio.shell/grid-arrange\":{\"defaultMessage\":\"Arrange items\",\"parameters\":[]},\"studio.shell/heading-level\":{\"defaultMessage\":\"Heading level\",\"parameters\":[]},\"studio.shell/history-label\":{\"defaultMessage\":\"History\",\"parameters\":[]},\"studio.shell/inspector-add-action\":{\"defaultMessage\":\"Add action\",\"parameters\":[]},\"studio.shell/inspector-add-item\":{\"defaultMessage\":\"Add item\",\"parameters\":[]},\"studio.shell/inspector-add-override\":{\"defaultMessage\":\"Add override\",\"parameters\":[]},\"studio.shell/inspector-add-override-name-label\":{\"defaultMessage\":\"Override property name\",\"parameters\":[]},\"studio.shell/inspector-add-override-value-label\":{\"defaultMessage\":\"Override value as JSON\",\"parameters\":[]},\"studio.shell/inspector-add-property\":{\"defaultMessage\":\"Add property\",\"parameters\":[]},\"studio.shell/inspector-add-property-name-label\":{\"defaultMessage\":\"New property name\",\"parameters\":[]},\"studio.shell/inspector-add-property-value-label\":{\"defaultMessage\":\"New property value as JSON\",\"parameters\":[]},\"studio.shell/inspector-advanced\":{\"defaultMessage\":\"Advanced properties and bindings\",\"parameters\":[]},\"studio.shell/inspector-advanced-short\":{\"defaultMessage\":\"Advanced\",\"parameters\":[]},\"studio.shell/inspector-binding-accepts\":{\"defaultMessage\":\"Accepts {cardinality} {value-type} value\",\"parameters\":[\"cardinality\",\"value-type\"]},\"studio.shell/inspector-binding-control-label\":{\"defaultMessage\":\"Declared {control} control for {field}\",\"parameters\":[\"control\",\"field\"]},\"studio.shell/inspector-binding-control-preview\":{\"defaultMessage\":\"Control preview\",\"parameters\":[]},\"studio.shell/inspector-binding-control-unavailable\":{\"defaultMessage\":\"The declared {control} control requires a host field-adapter contribution.\",\"parameters\":[\"control\"]},\"studio.shell/inspector-binding-control-undeclared\":{\"defaultMessage\":\"This field declares no authoring control.\",\"parameters\":[]},\"studio.shell/inspector-binding-field-placeholder\":{\"defaultMessage\":\"Choose a model field\",\"parameters\":[]},\"studio.shell/inspector-binding-invalid\":{\"defaultMessage\":\"This binding no longer resolves and requires migration.\",\"parameters\":[]},\"studio.shell/inspector-binding-model\":{\"defaultMessage\":\"Fields from locked model {model}\",\"parameters\":[\"model\"]},\"studio.shell/inspector-binding-model-mismatch\":{\"defaultMessage\":\"The projected model does not match the Blueprint lock. Binding choices are disabled; see diagnostics.\",\"parameters\":[]},\"studio.shell/inspector-binding-model-unavailable\":{\"defaultMessage\":\"The session advertises model reads, but no active model projection is loaded. Binding choices are disabled.\",\"parameters\":[]},\"studio.shell/inspector-binding-no-compatible-fields\":{\"defaultMessage\":\"No matching fields available\",\"parameters\":[]},\"studio.shell/inspector-binding-non-field-source\":{\"defaultMessage\":\"Choosing a field replaces the current content source.\",\"parameters\":[]},\"studio.shell/inspector-binding-port-label\":{\"defaultMessage\":\"Binding port name\",\"parameters\":[]},\"studio.shell/inspector-binding-required\":{\"defaultMessage\":\" (required)\",\"parameters\":[]},\"studio.shell/inspector-binding-static\":{\"defaultMessage\":\"Linking replaces the current value.\",\"parameters\":[]},\"studio.shell/inspector-binding-value-label\":{\"defaultMessage\":\"Binding value as JSON\",\"parameters\":[]},\"studio.shell/inspector-bindings-empty\":{\"defaultMessage\":\"No bindings\",\"parameters\":[]},\"studio.shell/inspector-bindings-heading\":{\"defaultMessage\":\"Bindings\",\"parameters\":[]},\"studio.shell/inspector-clear-label\":{\"defaultMessage\":\"Clear content for {port}\",\"parameters\":[\"port\"]},\"studio.shell/inspector-clear-value\":{\"defaultMessage\":\"Clear content\",\"parameters\":[]},\"studio.shell/inspector-content\":{\"defaultMessage\":\"Content\",\"parameters\":[]},\"studio.shell/inspector-design-heading\":{\"defaultMessage\":\"Design\",\"parameters\":[]},\"studio.shell/inspector-design-placeholder\":{\"defaultMessage\":\"Choose a token\",\"parameters\":[]},\"studio.shell/inspector-design-unset\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-devices\":{\"defaultMessage\":\"Screen size overrides\",\"parameters\":[]},\"studio.shell/inspector-devices-help\":{\"defaultMessage\":\"Change a setting for this screen size only. Remove an override to use the default again.\",\"parameters\":[]},\"studio.shell/inspector-dynamic\":{\"defaultMessage\":\"Dynamic content\",\"parameters\":[]},\"studio.shell/inspector-empty\":{\"defaultMessage\":\"Select a block to inspect its contract.\",\"parameters\":[]},\"studio.shell/inspector-field-details\":{\"defaultMessage\":\"Field details\",\"parameters\":[]},\"studio.shell/inspector-heading\":{\"defaultMessage\":\"Inspector\",\"parameters\":[]},\"studio.shell/inspector-hint\":{\"defaultMessage\":\"Inputs hold JSON values. Enter applies the edit, Escape reverts it.\",\"parameters\":[]},\"studio.shell/inspector-identifier\":{\"defaultMessage\":\"Identifier\",\"parameters\":[]},\"studio.shell/inspector-items\":{\"defaultMessage\":\"Items\",\"parameters\":[]},\"studio.shell/inspector-layout-axis-block\":{\"defaultMessage\":\"Block size\",\"parameters\":[]},\"studio.shell/inspector-layout-axis-inline\":{\"defaultMessage\":\"Inline size\",\"parameters\":[]},\"studio.shell/inspector-layout-base-none\":{\"defaultMessage\":\"Base: none\",\"parameters\":[]},\"studio.shell/inspector-layout-base-role\":{\"defaultMessage\":\"Base: {role}\",\"parameters\":[\"role\"]},\"studio.shell/inspector-layout-fallback-hint\":{\"defaultMessage\":\"This theme lists no size options. Only enter a size name if your site defines it. Press Enter to apply or Escape to cancel.\",\"parameters\":[]},\"studio.shell/inspector-layout-heading\":{\"defaultMessage\":\"Layout\",\"parameters\":[]},\"studio.shell/inspector-layout-no-roles\":{\"defaultMessage\":\"The active theme declares no size roles, so none can be assigned.\",\"parameters\":[]},\"studio.shell/inspector-layout-role-label-base\":{\"defaultMessage\":\"{axis} role (base)\",\"parameters\":[\"axis\"]},\"studio.shell/inspector-layout-role-label-viewport\":{\"defaultMessage\":\"{axis} role override for the {viewport} viewport\",\"parameters\":[\"axis\",\"viewport\"]},\"studio.shell/inspector-layout-role-placeholder\":{\"defaultMessage\":\"Choose a role\",\"parameters\":[]},\"studio.shell/inspector-layout-unset\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-layout-unset-label-base\":{\"defaultMessage\":\"Remove the {axis} base role\",\"parameters\":[\"axis\"]},\"studio.shell/inspector-layout-unset-label-viewport\":{\"defaultMessage\":\"Remove the {axis} role override for the {viewport} viewport\",\"parameters\":[\"axis\",\"viewport\"]},\"studio.shell/inspector-override-value-label\":{\"defaultMessage\":\"Override of {property} for the {viewport} viewport as JSON\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/inspector-overrides-empty\":{\"defaultMessage\":\"No overrides for the {viewport} viewport\",\"parameters\":[\"viewport\"]},\"studio.shell/inspector-overrides-heading\":{\"defaultMessage\":\"Overrides for the {viewport} viewport\",\"parameters\":[\"viewport\"]},\"studio.shell/inspector-properties\":{\"defaultMessage\":\"Properties\",\"parameters\":[]},\"studio.shell/inspector-properties-empty\":{\"defaultMessage\":\"No properties\",\"parameters\":[]},\"studio.shell/inspector-property-value-label\":{\"defaultMessage\":\"Value of {property} as JSON\",\"parameters\":[\"property\"]},\"studio.shell/inspector-provenance-base\":{\"defaultMessage\":\"Base value\",\"parameters\":[]},\"studio.shell/inspector-provenance-inherited\":{\"defaultMessage\":\"Inherited from base: {value}\",\"parameters\":[\"value\"]},\"studio.shell/inspector-provenance-inherited-none\":{\"defaultMessage\":\"Inherited from base: none\",\"parameters\":[]},\"studio.shell/inspector-provenance-overridden\":{\"defaultMessage\":\"Overridden for the {viewport} viewport: {value}\",\"parameters\":[\"value\",\"viewport\"]},\"studio.shell/inspector-read-only\":{\"defaultMessage\":\"Editing is disabled because this session is read-only.\",\"parameters\":[]},\"studio.shell/inspector-recipe-label\":{\"defaultMessage\":\"Recipe\",\"parameters\":[]},\"studio.shell/inspector-recipe-placeholder\":{\"defaultMessage\":\"Choose a recipe\",\"parameters\":[]},\"studio.shell/inspector-recipes-heading\":{\"defaultMessage\":\"Recipes\",\"parameters\":[]},\"studio.shell/inspector-remove-binding\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-remove-binding-label\":{\"defaultMessage\":\"Remove the {port} binding\",\"parameters\":[\"port\"]},\"studio.shell/inspector-remove-override\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-remove-override-label\":{\"defaultMessage\":\"Remove the {property} override for the {viewport} viewport\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/inspector-reset-inheritance\":{\"defaultMessage\":\"Reset all viewport overrides\",\"parameters\":[]},\"studio.shell/inspector-set-binding\":{\"defaultMessage\":\"Set binding\",\"parameters\":[]},\"studio.shell/inspector-settings\":{\"defaultMessage\":\"Settings\",\"parameters\":[]},\"studio.shell/inspector-technical\":{\"defaultMessage\":\"Block details and code\",\"parameters\":[]},\"studio.shell/inspector-type\":{\"defaultMessage\":\"Type\",\"parameters\":[]},\"studio.shell/inspector-unlink\":{\"defaultMessage\":\"Unlink field\",\"parameters\":[]},\"studio.shell/inspector-unlink-label\":{\"defaultMessage\":\"Unlink field for {port}\",\"parameters\":[\"port\"]},\"studio.shell/inspector-unset\":{\"defaultMessage\":\"Unset\",\"parameters\":[]},\"studio.shell/inspector-unset-label\":{\"defaultMessage\":\"Unset {property}\",\"parameters\":[\"property\"]},\"studio.shell/library-all\":{\"defaultMessage\":\"All\",\"parameters\":[]},\"studio.shell/library-button-keywords\":{\"defaultMessage\":\"button link\",\"parameters\":[]},\"studio.shell/library-filter\":{\"defaultMessage\":\"Filter the library\",\"parameters\":[]},\"studio.shell/library-hide\":{\"defaultMessage\":\"Hide blocks\",\"parameters\":[]},\"studio.shell/library-hint\":{\"defaultMessage\":\"Drag onto the page or click to add.\",\"parameters\":[]},\"studio.shell/library-hint-small\":{\"defaultMessage\":\"Choose a card to add it to the page.\",\"parameters\":[]},\"studio.shell/library-image-keywords\":{\"defaultMessage\":\"photo picture\",\"parameters\":[]},\"studio.shell/library-layout\":{\"defaultMessage\":\"Layout\",\"parameters\":[]},\"studio.shell/library-media\":{\"defaultMessage\":\"Media\",\"parameters\":[]},\"studio.shell/library-no-results\":{\"defaultMessage\":\"No matches. Try another word or clear the search.\",\"parameters\":[]},\"studio.shell/library-reset\":{\"defaultMessage\":\"Show all\",\"parameters\":[]},\"studio.shell/library-rich-text-keywords\":{\"defaultMessage\":\"paragraph body copy\",\"parameters\":[]},\"studio.shell/library-search\":{\"defaultMessage\":\"Search blocks and patterns\",\"parameters\":[]},\"studio.shell/local-canvas-description\":{\"defaultMessage\":\"Local rendering · not an authoritative host preview.\",\"parameters\":[]},\"studio.shell/local-canvas-label\":{\"defaultMessage\":\"Page canvas\",\"parameters\":[]},\"studio.shell/local-canvas-unavailable\":{\"defaultMessage\":\"The local canvas could not render this draft. The document and structural controls remain available.\",\"parameters\":[]},\"studio.shell/map-drag\":{\"defaultMessage\":\"Drag to move\",\"parameters\":[]},\"studio.shell/map-linked\":{\"defaultMessage\":\"Uses dynamic content\",\"parameters\":[]},\"studio.shell/media-service-required\":{\"defaultMessage\":\"To choose media, open Studio with a connected media library.\",\"parameters\":[]},\"studio.shell/missing-content\":{\"defaultMessage\":\"{block} needs a value for “{field}”.\",\"parameters\":[\"block\",\"field\"]},\"studio.shell/motion-delay\":{\"defaultMessage\":\"Start delay (ms)\",\"parameters\":[]},\"studio.shell/motion-direction\":{\"defaultMessage\":\"Move toward\",\"parameters\":[]},\"studio.shell/motion-distance\":{\"defaultMessage\":\"Distance (px)\",\"parameters\":[]},\"studio.shell/motion-duration\":{\"defaultMessage\":\"Duration (ms)\",\"parameters\":[]},\"studio.shell/motion-ease\":{\"defaultMessage\":\"Smooth\",\"parameters\":[]},\"studio.shell/motion-easing\":{\"defaultMessage\":\"Speed curve\",\"parameters\":[]},\"studio.shell/motion-in\":{\"defaultMessage\":\"Start slowly\",\"parameters\":[]},\"studio.shell/motion-in-out\":{\"defaultMessage\":\"Start and finish slowly\",\"parameters\":[]},\"studio.shell/motion-linear\":{\"defaultMessage\":\"Constant speed\",\"parameters\":[]},\"studio.shell/motion-movement\":{\"defaultMessage\":\"Movement\",\"parameters\":[]},\"studio.shell/motion-out\":{\"defaultMessage\":\"Finish slowly\",\"parameters\":[]},\"studio.shell/motion-reduced\":{\"defaultMessage\":\"Your device is set to reduce motion.\",\"parameters\":[]},\"studio.shell/motion-replay\":{\"defaultMessage\":\"Replay animation\",\"parameters\":[]},\"studio.shell/motion-scroll\":{\"defaultMessage\":\"Parallax follows the page as you scroll. Replay previews the movement.\",\"parameters\":[]},\"studio.shell/motion-timing\":{\"defaultMessage\":\"Timing\",\"parameters\":[]},\"studio.shell/motion-updated\":{\"defaultMessage\":\"Animation updated.\",\"parameters\":[]},\"studio.shell/move-destination-label\":{\"defaultMessage\":\"Move block to another position or slot\",\"parameters\":[]},\"studio.shell/move-destination-option\":{\"defaultMessage\":\"{collection}, position {position} of {count}\",\"parameters\":[\"collection\",\"count\",\"position\"]},\"studio.shell/move-destination-placeholder\":{\"defaultMessage\":\"Choose a destination\",\"parameters\":[]},\"studio.shell/move-down\":{\"defaultMessage\":\"Move down\",\"parameters\":[]},\"studio.shell/move-downward\":{\"defaultMessage\":\"Down\",\"parameters\":[]},\"studio.shell/move-leftward\":{\"defaultMessage\":\"Left\",\"parameters\":[]},\"studio.shell/move-rightward\":{\"defaultMessage\":\"Right\",\"parameters\":[]},\"studio.shell/move-slot-collection\":{\"defaultMessage\":\"{parent}: {slot} slot\",\"parameters\":[\"parent\",\"slot\"]},\"studio.shell/move-up\":{\"defaultMessage\":\"Move up\",\"parameters\":[]},\"studio.shell/move-upward\":{\"defaultMessage\":\"Up\",\"parameters\":[]},\"studio.shell/outline-column-of\":{\"defaultMessage\":\"{label}, column {position} of {count}\",\"parameters\":[\"count\",\"label\",\"position\"]},\"studio.shell/outline-edit\":{\"defaultMessage\":\"Edit\",\"parameters\":[]},\"studio.shell/outline-empty\":{\"defaultMessage\":\"The outline lists blocks once the document has content.\",\"parameters\":[]},\"studio.shell/outline-heading\":{\"defaultMessage\":\"Outline\",\"parameters\":[]},\"studio.shell/outline-hint\":{\"defaultMessage\":\"Enter edits the block. Space selects it. Arrow keys move focus. Alt+Arrow moves the block. Delete removes it. Ctrl+D or Cmd+D duplicates it. Arrow Right opens a container or block details. Arrow Left, Back or Escape returns.\",\"parameters\":[]},\"studio.shell/outline-keys\":{\"defaultMessage\":\"Keyboard shortcuts\",\"parameters\":[]},\"studio.shell/outline-open\":{\"defaultMessage\":\"Open\",\"parameters\":[]},\"studio.shell/outline-slot\":{\"defaultMessage\":\"Slot: {slot}\",\"parameters\":[\"slot\"]},\"studio.shell/outline-whole-tree\":{\"defaultMessage\":\"Show whole tree\",\"parameters\":[]},\"studio.shell/page-only\":{\"defaultMessage\":\"This page only\",\"parameters\":[]},\"studio.shell/page-style-help\":{\"defaultMessage\":\"Applies to this page, including new blocks. Styles set on individual blocks take priority.\",\"parameters\":[]},\"studio.shell/page-styles\":{\"defaultMessage\":\"Typography\",\"parameters\":[]},\"studio.shell/page-styles-updated\":{\"defaultMessage\":\"Page typography updated.\",\"parameters\":[]},\"studio.shell/palette-heading\":{\"defaultMessage\":\"Blocks\",\"parameters\":[]},\"studio.shell/palette-label\":{\"defaultMessage\":\"Block palette\",\"parameters\":[]},\"studio.shell/panel-back\":{\"defaultMessage\":\"Back\",\"parameters\":[]},\"studio.shell/panel-back-to\":{\"defaultMessage\":\"Back to {label}\",\"parameters\":[\"label\"]},\"studio.shell/panel-page\":{\"defaultMessage\":\"Page\",\"parameters\":[]},\"studio.shell/patterns-heading\":{\"defaultMessage\":\"Patterns\",\"parameters\":[]},\"studio.shell/preview-closed\":{\"defaultMessage\":\"Preview is disconnected. Editing remains available.\",\"parameters\":[]},\"studio.shell/preview-connecting\":{\"defaultMessage\":\"Preview is connecting.\",\"parameters\":[]},\"studio.shell/preview-current\":{\"defaultMessage\":\"Preview is current.\",\"parameters\":[]},\"studio.shell/preview-heading\":{\"defaultMessage\":\"Preview\",\"parameters\":[]},\"studio.shell/preview-label\":{\"defaultMessage\":\"Rendered preview\",\"parameters\":[]},\"studio.shell/preview-rendering\":{\"defaultMessage\":\"Preview is updating.\",\"parameters\":[]},\"studio.shell/preview-stale\":{\"defaultMessage\":\"Preview is stale. Editing remains available.\",\"parameters\":[]},\"studio.shell/preview-unavailable\":{\"defaultMessage\":\"Preview is unavailable for this session. Editing remains available.\",\"parameters\":[]},\"studio.shell/redo\":{\"defaultMessage\":\"Redo\",\"parameters\":[]},\"studio.shell/region-add-footer\":{\"defaultMessage\":\"Add to footer\",\"parameters\":[]},\"studio.shell/region-add-header\":{\"defaultMessage\":\"Add to header\",\"parameters\":[]},\"studio.shell/region-discard\":{\"defaultMessage\":\"Leave without the last edit\",\"parameters\":[]},\"studio.shell/region-done\":{\"defaultMessage\":\"Back to page\",\"parameters\":[]},\"studio.shell/region-empty\":{\"defaultMessage\":\"Choose a layout on the canvas or add your first block here.\",\"parameters\":[]},\"studio.shell/region-footer-starter\":{\"defaultMessage\":\"Copyright and link\",\"parameters\":[]},\"studio.shell/region-guide\":{\"defaultMessage\":\"Shared across all pages\",\"parameters\":[]},\"studio.shell/region-header-starter\":{\"defaultMessage\":\"Site title and link\",\"parameters\":[]},\"studio.shell/region-home\":{\"defaultMessage\":\"Home\",\"parameters\":[]},\"studio.shell/region-invalid\":{\"defaultMessage\":\"This edit could not be added to the website. Undo it or correct the block before leaving.\",\"parameters\":[]},\"studio.shell/region-one\":{\"defaultMessage\":\"1 column\",\"parameters\":[]},\"studio.shell/region-site-name\":{\"defaultMessage\":\"Site name\",\"parameters\":[]},\"studio.shell/region-unsupported\":{\"defaultMessage\":\"This website design requires a host that supports shared layouts.\",\"parameters\":[]},\"studio.shell/restore-last-deleted\":{\"defaultMessage\":\"Restore last deleted block\",\"parameters\":[]},\"studio.shell/save-state-saved\":{\"defaultMessage\":\"Saved\",\"parameters\":[]},\"studio.shell/save-state-unsaved\":{\"defaultMessage\":\"Unsaved changes\",\"parameters\":[]},\"studio.shell/selection-actions\":{\"defaultMessage\":\"Edit selected block\",\"parameters\":[]},\"studio.shell/selection-add-after\":{\"defaultMessage\":\"Add after\",\"parameters\":[]},\"studio.shell/selection-add-before\":{\"defaultMessage\":\"Add before\",\"parameters\":[]},\"studio.shell/severity-blocking\":{\"defaultMessage\":\"Blocking\",\"parameters\":[]},\"studio.shell/severity-error\":{\"defaultMessage\":\"Error\",\"parameters\":[]},\"studio.shell/severity-information\":{\"defaultMessage\":\"Information\",\"parameters\":[]},\"studio.shell/severity-warning\":{\"defaultMessage\":\"Warning\",\"parameters\":[]},\"studio.shell/side-hide\":{\"defaultMessage\":\"Hide sidebar\",\"parameters\":[]},\"studio.shell/side-show\":{\"defaultMessage\":\"Show sidebar\",\"parameters\":[]},\"studio.shell/site-all\":{\"defaultMessage\":\"Defaults for every page. Local choices take priority.\",\"parameters\":[]},\"studio.shell/site-build-footer\":{\"defaultMessage\":\"Build footer\",\"parameters\":[]},\"studio.shell/site-build-header\":{\"defaultMessage\":\"Build header\",\"parameters\":[]},\"studio.shell/site-builder\":{\"defaultMessage\":\"Builder\",\"parameters\":[]},\"studio.shell/site-buttons\":{\"defaultMessage\":\"Buttons\",\"parameters\":[]},\"studio.shell/site-cards\":{\"defaultMessage\":\"Cards\",\"parameters\":[]},\"studio.shell/site-changed\":{\"defaultMessage\":\"Website design changed\",\"parameters\":[]},\"studio.shell/site-components\":{\"defaultMessage\":\"Components\",\"parameters\":[]},\"studio.shell/site-control-add\":{\"defaultMessage\":\"Add link\",\"parameters\":[]},\"studio.shell/site-control-addresses\":{\"defaultMessage\":\"Use a path like /news, a section like #contact or a full HTTPS address.\",\"parameters\":[]},\"studio.shell/site-control-advanced\":{\"defaultMessage\":\"Text and alignment\",\"parameters\":[]},\"studio.shell/site-control-align\":{\"defaultMessage\":\"Alignment\",\"parameters\":[]},\"studio.shell/site-control-auto\":{\"defaultMessage\":\"Auto\",\"parameters\":[]},\"studio.shell/site-control-background\":{\"defaultMessage\":\"Background\",\"parameters\":[]},\"studio.shell/site-control-border\":{\"defaultMessage\":\"Border color\",\"parameters\":[]},\"studio.shell/site-control-border-style\":{\"defaultMessage\":\"Border style\",\"parameters\":[]},\"studio.shell/site-control-both\":{\"defaultMessage\":\"Both\",\"parameters\":[]},\"studio.shell/site-control-bottom\":{\"defaultMessage\":\"Footer\",\"parameters\":[]},\"studio.shell/site-control-button\":{\"defaultMessage\":\"Button\",\"parameters\":[]},\"studio.shell/site-control-capitalize\":{\"defaultMessage\":\"Capitalize words\",\"parameters\":[]},\"studio.shell/site-control-case\":{\"defaultMessage\":\"Text case\",\"parameters\":[]},\"studio.shell/site-control-center\":{\"defaultMessage\":\"Center\",\"parameters\":[]},\"studio.shell/site-control-chrome\":{\"defaultMessage\":\"Appearance\",\"parameters\":[]},\"studio.shell/site-control-collapse\":{\"defaultMessage\":\"Collapse\",\"parameters\":[]},\"studio.shell/site-control-colors\":{\"defaultMessage\":\"Colors\",\"parameters\":[]},\"studio.shell/site-control-corners\":{\"defaultMessage\":\"Corner radius (px)\",\"parameters\":[]},\"studio.shell/site-control-dashed\":{\"defaultMessage\":\"Dashed\",\"parameters\":[]},\"studio.shell/site-control-divider\":{\"defaultMessage\":\"Divider\",\"parameters\":[]},\"studio.shell/site-control-dotted\":{\"defaultMessage\":\"Dotted\",\"parameters\":[]},\"studio.shell/site-control-edges\":{\"defaultMessage\":\"Borders and shadow\",\"parameters\":[]},\"studio.shell/site-control-end\":{\"defaultMessage\":\"End\",\"parameters\":[]},\"studio.shell/site-control-footer\":{\"defaultMessage\":\"Text above footer blocks\",\"parameters\":[]},\"studio.shell/site-control-gap-help\":{\"defaultMessage\":\"The gap separates columns, grid items and stacked blocks.\",\"parameters\":[]},\"studio.shell/site-control-header\":{\"defaultMessage\":\"Text above header blocks\",\"parameters\":[]},\"studio.shell/site-control-heading\":{\"defaultMessage\":\"Heading\",\"parameters\":[]},\"studio.shell/site-control-invalid\":{\"defaultMessage\":\"Enter plain text without angle brackets.\",\"parameters\":[]},\"studio.shell/site-control-label\":{\"defaultMessage\":\"Link text\",\"parameters\":[]},\"studio.shell/site-control-limit\":{\"defaultMessage\":\"You can add up to 32 items.\",\"parameters\":[]},\"studio.shell/site-control-link\":{\"defaultMessage\":\"Link\",\"parameters\":[]},\"studio.shell/site-control-links\":{\"defaultMessage\":\"Link color\",\"parameters\":[]},\"studio.shell/site-control-lower\":{\"defaultMessage\":\"Lowercase\",\"parameters\":[]},\"studio.shell/site-control-menu\":{\"defaultMessage\":\"Menu location\",\"parameters\":[]},\"studio.shell/site-control-mobile\":{\"defaultMessage\":\"Mobile menu\",\"parameters\":[]},\"studio.shell/site-control-module-help\":{\"defaultMessage\":\"Changes to an item shown in both places affect the header and footer. Use blocks for new content.\",\"parameters\":[]},\"studio.shell/site-control-motion\":{\"defaultMessage\":\"These settings apply to blocks with an animation. Only slide and parallax use movement.\",\"parameters\":[]},\"studio.shell/site-control-no-menu\":{\"defaultMessage\":\"Add a link to choose where the menu appears.\",\"parameters\":[]},\"studio.shell/site-control-padding\":{\"defaultMessage\":\"Inner spacing (px)\",\"parameters\":[]},\"studio.shell/site-control-position\":{\"defaultMessage\":\"Show in\",\"parameters\":[]},\"studio.shell/site-control-shadow\":{\"defaultMessage\":\"Shadow\",\"parameters\":[]},\"studio.shell/site-control-soft\":{\"defaultMessage\":\"Soft\",\"parameters\":[]},\"studio.shell/site-control-solid\":{\"defaultMessage\":\"Solid\",\"parameters\":[]},\"studio.shell/site-control-spacing\":{\"defaultMessage\":\"Layout gap (px)\",\"parameters\":[]},\"studio.shell/site-control-spacing-title\":{\"defaultMessage\":\"Spacing\",\"parameters\":[]},\"studio.shell/site-control-start\":{\"defaultMessage\":\"Start\",\"parameters\":[]},\"studio.shell/site-control-strong\":{\"defaultMessage\":\"Strong\",\"parameters\":[]},\"studio.shell/site-control-text\":{\"defaultMessage\":\"Text\",\"parameters\":[]},\"studio.shell/site-control-thickness\":{\"defaultMessage\":\"Border width (px)\",\"parameters\":[]},\"studio.shell/site-control-top\":{\"defaultMessage\":\"Header\",\"parameters\":[]},\"studio.shell/site-control-tracking\":{\"defaultMessage\":\"Letter spacing (px)\",\"parameters\":[]},\"studio.shell/site-control-upper\":{\"defaultMessage\":\"Uppercase\",\"parameters\":[]},\"studio.shell/site-control-url\":{\"defaultMessage\":\"Destination\",\"parameters\":[]},\"studio.shell/site-control-width\":{\"defaultMessage\":\"Max width (px)\",\"parameters\":[]},\"studio.shell/site-control-wrap\":{\"defaultMessage\":\"Wrap links\",\"parameters\":[]},\"studio.shell/site-current\":{\"defaultMessage\":\"Edit current page\",\"parameters\":[]},\"studio.shell/site-current-hint\":{\"defaultMessage\":\"Typography for this page\",\"parameters\":[]},\"studio.shell/site-design-file\":{\"defaultMessage\":\"Website design file\",\"parameters\":[]},\"studio.shell/site-download\":{\"defaultMessage\":\"Download website design\",\"parameters\":[]},\"studio.shell/site-draft\":{\"defaultMessage\":\"Unsaved website changes\",\"parameters\":[]},\"studio.shell/site-failed\":{\"defaultMessage\":\"Save failed. Your website changes are still in this draft.\",\"parameters\":[]},\"studio.shell/site-forms\":{\"defaultMessage\":\"Forms\",\"parameters\":[]},\"studio.shell/site-general\":{\"defaultMessage\":\"General\",\"parameters\":[]},\"studio.shell/site-global\":{\"defaultMessage\":\"Global colors and spacing\",\"parameters\":[]},\"studio.shell/site-import\":{\"defaultMessage\":\"Import website design\",\"parameters\":[]},\"studio.shell/site-invalid\":{\"defaultMessage\":\"Could not open this design. Choose a valid Studio site style JSON file.\",\"parameters\":[]},\"studio.shell/site-layout\":{\"defaultMessage\":\"Layout\",\"parameters\":[]},\"studio.shell/site-layout-hint\":{\"defaultMessage\":\"Header, footer and width\",\"parameters\":[]},\"studio.shell/site-loaded\":{\"defaultMessage\":\"Website design imported.\",\"parameters\":[]},\"studio.shell/site-menus\":{\"defaultMessage\":\"Menus\",\"parameters\":[]},\"studio.shell/site-menus-hint\":{\"defaultMessage\":\"Manage navigation links\",\"parameters\":[]},\"studio.shell/site-motion\":{\"defaultMessage\":\"Animations\",\"parameters\":[]},\"studio.shell/site-navigation\":{\"defaultMessage\":\"Navigation\",\"parameters\":[]},\"studio.shell/site-no-pages\":{\"defaultMessage\":\"No pages found. Try another name.\",\"parameters\":[]},\"studio.shell/site-pages\":{\"defaultMessage\":\"Pages\",\"parameters\":[]},\"studio.shell/site-pages-hint\":{\"defaultMessage\":\"Switch pages\",\"parameters\":[]},\"studio.shell/site-redo\":{\"defaultMessage\":\"Redo website change\",\"parameters\":[]},\"studio.shell/site-region-info\":{\"defaultMessage\":\"Arrange sections, columns and blocks once for every page.\",\"parameters\":[]},\"studio.shell/site-reset\":{\"defaultMessage\":\"Reset website design\",\"parameters\":[]},\"studio.shell/site-reset-hint\":{\"defaultMessage\":\"Remove shared styles, header, footer and menus. Page content stays in place.\",\"parameters\":[]},\"studio.shell/site-save\":{\"defaultMessage\":\"Save website design\",\"parameters\":[]},\"studio.shell/site-saved\":{\"defaultMessage\":\"Website design up to date\",\"parameters\":[]},\"studio.shell/site-saving\":{\"defaultMessage\":\"Saving website design…\",\"parameters\":[]},\"studio.shell/site-search\":{\"defaultMessage\":\"Search pages\",\"parameters\":[]},\"studio.shell/site-settings\":{\"defaultMessage\":\"Settings\",\"parameters\":[]},\"studio.shell/site-settings-hint\":{\"defaultMessage\":\"Import, export or reset\",\"parameters\":[]},\"studio.shell/site-shared-items\":{\"defaultMessage\":\"Shared items\",\"parameters\":[]},\"studio.shell/site-style\":{\"defaultMessage\":\"Style\",\"parameters\":[]},\"studio.shell/site-style-hint\":{\"defaultMessage\":\"Fonts, colors and effects\",\"parameters\":[]},\"studio.shell/site-templates\":{\"defaultMessage\":\"Templates\",\"parameters\":[]},\"studio.shell/site-templates-hint\":{\"defaultMessage\":\"Insert a ready-made layout\",\"parameters\":[]},\"studio.shell/site-typography\":{\"defaultMessage\":\"Typography\",\"parameters\":[]},\"studio.shell/site-undo\":{\"defaultMessage\":\"Undo website change\",\"parameters\":[]},\"studio.shell/site-website\":{\"defaultMessage\":\"Website\",\"parameters\":[]},\"studio.shell/size-roles\":{\"defaultMessage\":\"Theme size roles\",\"parameters\":[]},\"studio.shell/stack-block\":{\"defaultMessage\":\"One below another\",\"parameters\":[]},\"studio.shell/stack-flow\":{\"defaultMessage\":\"Arrange blocks\",\"parameters\":[]},\"studio.shell/stack-inline\":{\"defaultMessage\":\"Side by side\",\"parameters\":[]},\"studio.shell/status-label\":{\"defaultMessage\":\"Status\",\"parameters\":[]},\"studio.shell/style-headings\":{\"defaultMessage\":\"Headings\",\"parameters\":[]},\"studio.shell/style-other-text\":{\"defaultMessage\":\"Other text\",\"parameters\":[]},\"studio.shell/style-page\":{\"defaultMessage\":\"Page\",\"parameters\":[]},\"studio.shell/text-style-body\":{\"defaultMessage\":\"Body\",\"parameters\":[]},\"studio.shell/text-style-bold\":{\"defaultMessage\":\"Bold\",\"parameters\":[]},\"studio.shell/text-style-classic\":{\"defaultMessage\":\"Times New Roman\",\"parameters\":[]},\"studio.shell/text-style-clear\":{\"defaultMessage\":\"Use theme color\",\"parameters\":[]},\"studio.shell/text-style-color\":{\"defaultMessage\":\"Text color\",\"parameters\":[]},\"studio.shell/text-style-decoration\":{\"defaultMessage\":\"Decoration\",\"parameters\":[]},\"studio.shell/text-style-font\":{\"defaultMessage\":\"Font\",\"parameters\":[]},\"studio.shell/text-style-heading\":{\"defaultMessage\":\"Text style\",\"parameters\":[]},\"studio.shell/text-style-hex\":{\"defaultMessage\":\"Hex color\",\"parameters\":[]},\"studio.shell/text-style-invalid\":{\"defaultMessage\":\"Use a hex color such as #2670CA.\",\"parameters\":[]},\"studio.shell/text-style-italic\":{\"defaultMessage\":\"Italic\",\"parameters\":[]},\"studio.shell/text-style-link\":{\"defaultMessage\":\"Font, color & decoration\",\"parameters\":[]},\"studio.shell/text-style-medium\":{\"defaultMessage\":\"Medium\",\"parameters\":[]},\"studio.shell/text-style-mono\":{\"defaultMessage\":\"Monospace\",\"parameters\":[]},\"studio.shell/text-style-none\":{\"defaultMessage\":\"None\",\"parameters\":[]},\"studio.shell/text-style-normal\":{\"defaultMessage\":\"Normal\",\"parameters\":[]},\"studio.shell/text-style-overline\":{\"defaultMessage\":\"Overline\",\"parameters\":[]},\"studio.shell/text-style-regular\":{\"defaultMessage\":\"Regular\",\"parameters\":[]},\"studio.shell/text-style-reset\":{\"defaultMessage\":\"Reset\",\"parameters\":[]},\"studio.shell/text-style-sans\":{\"defaultMessage\":\"Arial\",\"parameters\":[]},\"studio.shell/text-style-serif\":{\"defaultMessage\":\"Georgia\",\"parameters\":[]},\"studio.shell/text-style-strike\":{\"defaultMessage\":\"Strikethrough\",\"parameters\":[]},\"studio.shell/text-style-style\":{\"defaultMessage\":\"Style\",\"parameters\":[]},\"studio.shell/text-style-summary\":{\"defaultMessage\":\"Summary\",\"parameters\":[]},\"studio.shell/text-style-system\":{\"defaultMessage\":\"System UI\",\"parameters\":[]},\"studio.shell/text-style-theme\":{\"defaultMessage\":\"Theme\",\"parameters\":[]},\"studio.shell/text-style-title\":{\"defaultMessage\":\"Title\",\"parameters\":[]},\"studio.shell/text-style-underline\":{\"defaultMessage\":\"Underline\",\"parameters\":[]},\"studio.shell/text-style-updated\":{\"defaultMessage\":\"Text style updated.\",\"parameters\":[]},\"studio.shell/text-style-weight\":{\"defaultMessage\":\"Weight\",\"parameters\":[]},\"studio.shell/type-appearance\":{\"defaultMessage\":\"Size and weight\",\"parameters\":[]},\"studio.shell/type-base\":{\"defaultMessage\":\"Base style\",\"parameters\":[]},\"studio.shell/type-browse\":{\"defaultMessage\":\"Browse fonts\",\"parameters\":[]},\"studio.shell/type-bullet\":{\"defaultMessage\":\"Bullet\",\"parameters\":[]},\"studio.shell/type-custom\":{\"defaultMessage\":\"Custom\",\"parameters\":[]},\"studio.shell/type-custom-color\":{\"defaultMessage\":\"Custom color\",\"parameters\":[]},\"studio.shell/type-default\":{\"defaultMessage\":\"Default\",\"parameters\":[]},\"studio.shell/type-edit\":{\"defaultMessage\":\"Edit global typography\",\"parameters\":[]},\"studio.shell/type-empty\":{\"defaultMessage\":\"No matching fonts.\",\"parameters\":[]},\"studio.shell/type-faces\":{\"defaultMessage\":\"Fonts must be installed or supplied by your site. The preview uses the same fallback as the page.\",\"parameters\":[]},\"studio.shell/type-gap\":{\"defaultMessage\":\"Gap (px)\",\"parameters\":[]},\"studio.shell/type-height\":{\"defaultMessage\":\"Line height\",\"parameters\":[]},\"studio.shell/type-length\":{\"defaultMessage\":\"Length (%)\",\"parameters\":[]},\"studio.shell/type-letter\":{\"defaultMessage\":\"Letter spacing (px)\",\"parameters\":[]},\"studio.shell/type-level\":{\"defaultMessage\":\"Text level\",\"parameters\":[]},\"studio.shell/type-levels\":{\"defaultMessage\":\"Each heading level\",\"parameters\":[]},\"studio.shell/type-line\":{\"defaultMessage\":\"Line\",\"parameters\":[]},\"studio.shell/type-mobile\":{\"defaultMessage\":\"Mobile (px)\",\"parameters\":[]},\"studio.shell/type-reset-color\":{\"defaultMessage\":\"Clear color override\",\"parameters\":[]},\"studio.shell/type-roles\":{\"defaultMessage\":\"Default applies across the site. Choose Secondary or Tertiary on individual blocks.\",\"parameters\":[]},\"studio.shell/type-rule\":{\"defaultMessage\":\"Line and bullet\",\"parameters\":[]},\"studio.shell/type-rule-color\":{\"defaultMessage\":\"Line color\",\"parameters\":[]},\"studio.shell/type-rule-help\":{\"defaultMessage\":\"Line fills the space beside the text. Center the text for a line on both sides. Bullet adds a vertical bar.\",\"parameters\":[]},\"studio.shell/type-search\":{\"defaultMessage\":\"Search fonts\",\"parameters\":[]},\"studio.shell/type-secondary\":{\"defaultMessage\":\"Secondary\",\"parameters\":[]},\"studio.shell/type-site\":{\"defaultMessage\":\"Site\",\"parameters\":[]},\"studio.shell/type-size\":{\"defaultMessage\":\"Size (px)\",\"parameters\":[]},\"studio.shell/type-spacing\":{\"defaultMessage\":\"Spacing and screen sizes\",\"parameters\":[]},\"studio.shell/type-tablet\":{\"defaultMessage\":\"Tablet (px)\",\"parameters\":[]},\"studio.shell/type-tertiary\":{\"defaultMessage\":\"Tertiary\",\"parameters\":[]},\"studio.shell/type-width\":{\"defaultMessage\":\"Thickness (px)\",\"parameters\":[]},\"studio.shell/undo\":{\"defaultMessage\":\"Undo\",\"parameters\":[]},\"studio.shell/unresolved-block\":{\"defaultMessage\":\"(unresolved)\",\"parameters\":[]},\"studio.shell/viewport-label\":{\"defaultMessage\":\"Preview width\",\"parameters\":[]},\"studio.shell/visual-drop-target\":{\"defaultMessage\":\"Moving {label} to {destination}\",\"parameters\":[\"destination\",\"label\"]},\"studio.shell/visual-insert-target\":{\"defaultMessage\":\"Inserting {label} at {destination}\",\"parameters\":[\"destination\",\"label\"]},\"studio.shell/workspace-panels\":{\"defaultMessage\":\"Workspace panels\",\"parameters\":[]},\"studio.standalone/change-local\":{\"defaultMessage\":\"{artifact} changed in this browser session only.\",\"parameters\":[\"artifact\"]},\"studio.standalone/current-in-memory-draft\":{\"defaultMessage\":\"Current in-memory draft\",\"parameters\":[]},\"studio.standalone/download-project\":{\"defaultMessage\":\"Download project JSON\",\"parameters\":[]},\"studio.standalone/download-save-intent\":{\"defaultMessage\":\"Download save-intent JSON\",\"parameters\":[]},\"studio.standalone/heading\":{\"defaultMessage\":\"Local Studio workspace\",\"parameters\":[]},\"studio.standalone/import-failed\":{\"defaultMessage\":\"Project import failed: {message}\",\"parameters\":[\"message\"]},\"studio.standalone/import-project\":{\"defaultMessage\":\"Import project JSON\",\"parameters\":[]},\"studio.standalone/imported\":{\"defaultMessage\":\"Project imported into this browser session.\",\"parameters\":[]},\"studio.standalone/json-actions\":{\"defaultMessage\":\"Local project import and download actions\",\"parameters\":[]},\"studio.standalone/no-in-memory-edits\":{\"defaultMessage\":\"No in-memory edits\",\"parameters\":[]},\"studio.standalone/no-persistence\":{\"defaultMessage\":\"Nothing is sent to or saved by a server. Changes live only in this page and are lost when it closes or reloads unless you download project JSON.\",\"parameters\":[]},\"studio.standalone/project-downloaded\":{\"defaultMessage\":\"The complete Studio project JSON was downloaded.\",\"parameters\":[]},\"studio.standalone/save-button-announcement\":{\"defaultMessage\":\"{outcome} intent downloaded. No save occurred.\",\"parameters\":[\"outcome\"]},\"studio.standalone/save-button-help\":{\"defaultMessage\":\"Downloads the selected host save-intent JSON. Nothing is sent or saved.\",\"parameters\":[]},\"studio.standalone/save-intent-downloaded\":{\"defaultMessage\":\"The {outcome} host save-intent JSON was downloaded. No save occurred.\",\"parameters\":[\"outcome\"]},\"studio.standalone/save-intent-outcome\":{\"defaultMessage\":\"Save-intent outcome\",\"parameters\":[]}}")
};
// node_modules/@kumwe/studio/dist/messages.js
var studioMessages = en_default.messages;
function messageText(t, n, r) {
	let i = (n?.[t] ?? studioMessages[t]).defaultMessage;
	if (r === void 0) return i;
	for (let n of en_default.messages[t].parameters) {
		let e = r[n];
		e !== void 0 && (i = i.replaceAll(`{${n}}`, e));
	}
	return i;
}
// node_modules/@kumwe/studio/dist/outline.js
function findOutlineLocation(t, n) {
	return e$2(t, n, void 0, void 0);
}
function findAncestry(e, t) {
	for (let n of e) {
		if (n.id === t) return [n];
		for (let e of Object.values(n.slots)) {
			let r = findAncestry(e, t);
			if (r.length > 0) return [n, ...r];
		}
	}
	return [];
}
function collectDocumentIds(e) {
	let t = /* @__PURE__ */ new Set(), n = [...e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		t.add(e.id);
		for (let t of Object.values(e.slots)) n.push(...t);
	}
	return t;
}
function allocateDuplicateIdMap(e, t) {
	let n = collectDocumentIds(e), r = {}, i = [t];
	for (; i.length > 0;) {
		let e = i.shift();
		if (e === void 0) break;
		let t = 1, a = `${e.id}-copy-${t}`;
		for (; n.has(a);) t += 1, a = `${e.id}-copy-${t}`;
		n.add(a), Object.defineProperty(r, e.id, {
			configurable: !0,
			enumerable: !0,
			value: a,
			writable: !0
		});
		for (let t of Object.values(e.slots)) i.push(...t);
	}
	return r;
}
function e$2(t, n, r, i) {
	for (let [a, o] of t.entries()) {
		if (o.id === n) {
			let e = {
				collection: t,
				index: a,
				node: o
			};
			return r !== void 0 && i !== void 0 && (e.parentNodeId = r, e.slot = i), e;
		}
		for (let [t, r] of Object.entries(o.slots)) {
			let i = e$2(r, n, o.id, t);
			if (i !== void 0) return i;
		}
	}
}
// node_modules/@kumwe/studio/dist/insertion-destinations.js
function pageEndDestination(e) {
	return { position: e.length };
}
function slotEndDestination(e, t) {
	return {
		parentNodeId: e.id,
		position: e.slots[t]?.length ?? 0,
		slot: t
	};
}
function beforeDestination(e, t) {
	return n$3(e, t, 0);
}
function afterDestination(e, t) {
	return n$3(e, t, 1);
}
function isDestinationCurrent(e, n) {
	let { parentNodeId: r, position: i, slot: a } = n;
	if (!Number.isInteger(i) || i < 0) return !1;
	if (r === void 0) return a === void 0 && i <= e.length;
	if (a === void 0) return !1;
	let o = findOutlineLocation(e, r)?.node;
	return o !== void 0 && i <= (o.slots[a]?.length ?? 0);
}
function destinationEntries(e, n) {
	let { parentNodeId: r, slot: i } = n;
	if (r === void 0) return i === void 0 ? e.map((e) => e.id) : void 0;
	if (i === void 0) return;
	let a = findOutlineLocation(e, r)?.node;
	return a === void 0 ? void 0 : (a.slots[i] ?? []).map((e) => e.id);
}
function insertedRootIds(e, t) {
	let n = [], r = (t) => {
		for (let i of t) if (!e.has(i.id)) n.push(i.id);
		else for (let e of Object.values(i.slots)) r(e);
	};
	return r(t), n;
}
function columnPosition(n, r) {
	let i = findOutlineLocation(n, r);
	if (i?.node.type === CORE_LAYOUT_BLOCK_TYPES.stack && i.parentNodeId !== void 0 && i.slot === `items` && findOutlineLocation(n, i.parentNodeId)?.node?.type === CORE_LAYOUT_BLOCK_TYPES.columns) return {
		count: i.collection.length,
		position: i.index + 1
	};
}
function levelSlots(e, t) {
	let n = t?.slots.map((e) => e.id) ?? [], r = n.map((t) => ({
		children: e.slots[t] ?? [],
		slot: t
	}));
	for (let [t, i] of Object.entries(e.slots)) !n.includes(t) && i.length > 0 && r.push({
		children: i,
		slot: t
	});
	return r;
}
function emptySlots(e, t) {
	let n = [], r = (e) => {
		for (let i of e) {
			let e = t(i);
			for (let t of e?.slots ?? []) (i.slots[t.id] ?? []).length === 0 && n.push({
				node: i,
				slot: t.id
			});
			for (let { children: t } of levelSlots(i, e)) r(t);
		}
	};
	return r(e), n;
}
function emptySlotBand(e, t, n) {
	let r = e.height / Math.max(1, n);
	return {
		height: Math.max(4, r - 8),
		width: Math.max(4, e.width - 8),
		x: e.x + 4,
		y: e.y + t * r + 4
	};
}
function n$3(e, n, r) {
	let i = findOutlineLocation(e, n);
	if (i === void 0) return;
	let a = i.index + r;
	return i.parentNodeId === void 0 || i.slot === void 0 ? { position: a } : {
		parentNodeId: i.parentNodeId,
		position: a,
		slot: i.slot
	};
}
// node_modules/@kumwe/studio/dist/panel-navigation.js
function scopeChildren(e, t) {
	let r = findOutlineLocation(e, t)?.node;
	return r === void 0 ? [] : Object.entries(r.slots).filter(([, e]) => e.length > 0).map(([e, t]) => ({
		children: t,
		slot: e
	}));
}
function hasListedChildren(e) {
	return Object.values(e.slots).some((e) => e.length > 0);
}
function parentScopeOf(e, t) {
	return findOutlineLocation(e, t)?.parentNodeId;
}
function listingScopeFor(e, t) {
	return findOutlineLocation(e, t)?.parentNodeId;
}
function isNodeListed(e, t, r) {
	let i = findOutlineLocation(e, r);
	return i === void 0 ? !1 : t === void 0 ? listedAncestorOf(e, t, r) === r : i.parentNodeId === t;
}
function listedAncestorOf(n, r, i) {
	let a = findAncestry(n, i);
	if (a.length === 0) return;
	if (r === void 0) return a.find((t) => t.type === CORE_PRODUCTION_BLOCK_TYPES.grid)?.id ?? i;
	let o = a.findIndex((e) => e.id === r);
	if (o !== -1 && o !== a.length - 1) return a[o + 1]?.id;
}
// node_modules/@kumwe/studio/dist/preview-surface.js
var StudioPreviewSurface = class {
	#e;
	#t;
	#n = /* @__PURE__ */ new Set();
	#r;
	#i;
	#a = !1;
	#o;
	#s = !1;
	#c = 0;
	#l;
	#u;
	#d = {};
	#f;
	#p = 0;
	#m;
	#h;
	#g = 0;
	#_ = 0;
	#v = !1;
	#y;
	#b = `connecting`;
	constructor(e, t) {
		this.#e = e, this.#t = t, this.#i = e.client.onMessage((e) => {
			this.#O(e);
		}), this.#r = e.client.onActivated((e) => {
			let t = this.#d[e.marker];
			t !== void 0 && (this.#y = t, this.#t.onActivated(t));
		}), t.onState(this.#b);
	}
	get state() {
		return this.#b;
	}
	update(e, t) {
		if (this.#s) return;
		let n;
		try {
			n = structuredClone(e);
		} catch {
			this.#j(`stale`);
			return;
		}
		this.#c += 1;
		let r = {
			draft: n,
			generation: this.#c,
			viewport: t
		};
		if (this.#u = r, this.#m = r, this.#o !== void 0) try {
			this.#e.client.disposeDraft({
				draftDigest: this.#o,
				reason: `studio.preview/draft-superseded`
			});
		} catch {}
		this.#a = !1, this.#o = void 0, this.#d = {}, this.#h = void 0, this.#E();
		for (let e of this.#n) e.abort(`Preview render was superseded by newer authoring state.`);
		this.#A();
	}
	selectNode(e) {
		if (this.#y = e, e !== void 0 && Object.values(this.#d).includes(e)) try {
			this.#e.client.select({
				nodeId: e,
				reveal: !0
			});
		} catch {
			this.#j(`stale`);
		}
	}
	refreshGeometry() {
		let e = this.#h;
		e !== void 0 && this.#a && this.#w(e);
	}
	teardown(e) {
		if (!this.#s) {
			try {
				this.#e.client.teardown(e);
			} catch {}
			this.#x();
		}
	}
	#x() {
		if (!this.#s) {
			this.#s = !0, this.#c += 1, this.#m = void 0, this.#a = !1, this.#o = void 0, this.#d = {}, this.#h = void 0, this.#E();
			for (let e of this.#n) e.abort(`Preview channel closed.`);
			this.#n.clear(), this.#r(), this.#i(), this.#j(`closed`);
		}
	}
	async #S(t) {
		let n = new AbortController();
		this.#n.add(n);
		try {
			this.#j(`connecting`);
			let r = await this.#e.client.ready({ signal: n.signal });
			if (!this.#D(t, n)) return;
			let i = this.#k(t, r);
			if (i === void 0) {
				this.#j(`stale`);
				return;
			}
			let a = await computePreviewDraftDigest(t.draft);
			if (!this.#D(t, n)) return;
			let o = await this.#e.stage(t.draft, { signal: n.signal });
			if (!this.#D(t, n)) return;
			if (o.artifactId !== t.draft.id || o.draftRevision !== t.draft.revision || o.draftDigest !== a) throw TypeError(`The host staged a different preview draft identity.`);
			this.#l !== i && (this.#e.client.setViewport({ viewport: i }), this.#l = i), this.#_ += 1, this.#j(`rendering`);
			let s = await this.#e.client.render({
				artifactId: o.artifactId,
				draftDigest: o.draftDigest,
				draftRevision: o.draftRevision,
				requestId: `renders/studio-shell-${this.#_}`,
				viewport: i
			}, { signal: n.signal });
			if (!this.#D(t, n)) return;
			this.#C(s);
		} catch {
			this.#D(t, n) && (this.#a = !1, this.#o = void 0, this.#d = {}, this.#h = void 0, this.#E(), this.#j(`stale`));
		} finally {
			this.#n.delete(n);
		}
	}
	#C(e) {
		this.#d = structuredClone(e.markerMap), this.#a = !0, this.#o = e.draftDigest, this.#h = structuredClone(e), this.#j(`current`), this.selectNode(this.#y), this.#w(e);
	}
	async #w(e) {
		let t = Object.entries(e.markerMap);
		if (t.length === 0) {
			this.#E();
			return;
		}
		this.#f?.abort(`Preview geometry was superseded by a newer measurement.`), this.#p += 1;
		let n = this.#p, r = new AbortController();
		this.#f = r, this.#n.add(r);
		let i = {}, a = [], o;
		try {
			for (let s = 0; s < t.length; s += 1e3) {
				let c = t.slice(s, s + 1e3);
				this.#g += 1;
				let l = await this.#e.client.measure({
					markers: c.map(([e]) => e),
					requestId: `measurements/studio-shell-${this.#g}`
				}, { signal: r.signal });
				if (!this.#T(e, r, n) || l.status !== `measured`) return;
				o ??= structuredClone(l.geometry.viewport);
				for (let [t, n] of Object.entries(l.geometry.measurements)) {
					let r = e.markerMap[t];
					r !== void 0 && (i[r] = structuredClone(n));
				}
				for (let t of l.geometry.unknown) {
					let n = e.markerMap[t];
					n !== void 0 && a.push(n);
				}
			}
			o !== void 0 && this.#T(e, r, n) && this.#t.onGeometry?.({
				draftDigest: e.draftDigest,
				measurements: i,
				unknownNodeIds: a,
				viewport: o
			});
		} catch {
			this.#T(e, r, n) && this.#t.onGeometry?.(void 0);
		} finally {
			this.#n.delete(r), this.#f === r && (this.#f = void 0);
		}
	}
	#T(e, t, n) {
		return !this.#s && !t.signal.aborted && n === this.#p && this.#a && this.#o === e.draftDigest && this.#h?.requestId === e.requestId;
	}
	#E() {
		this.#p += 1, this.#f?.abort(`Preview geometry authority was revoked.`), this.#f = void 0, this.#t.onGeometry?.(void 0);
	}
	#D(e, t) {
		return !this.#s && !t.signal.aborted && e.generation === this.#c && this.#u?.generation === e.generation;
	}
	#O(e) {
		if (this.#t.onMessage(e), e.type === `studio.preview/reload`) {
			this.#a = !1, this.#o = void 0, this.#l = void 0, this.#d = {}, this.#h = void 0, this.#E(), this.#j(`stale`);
			let e = this.#u;
			e !== void 0 && this.update(e.draft, e.viewport);
		} else if (e.type === `studio.preview/ready`) {
			if (!this.#a && this.#n.size === 0 && this.#m === void 0) {
				let e = this.#u;
				e !== void 0 && this.update(e.draft, e.viewport);
			}
		} else e.type === `studio.preview/teardown` ? this.#x() : e.type === `studio.preview/error` && e.payload.correlationId === void 0 && (this.#a = !1, this.#o = void 0, this.#d = {}, this.#h = void 0, this.#E(), this.#j(`stale`));
	}
	#k(e, t) {
		let n = e.viewport ?? t.viewports[0];
		return n !== void 0 && t.viewports.includes(n) ? n : void 0;
	}
	#A() {
		this.#v || (this.#v = !0, queueMicrotask(() => {
			this.#v = !1;
			let e = this.#m;
			this.#m = void 0, e !== void 0 && !this.#s && this.#S(e);
		}));
	}
	#j(e) {
		e !== this.#b && (this.#b = e, this.#t.onState(e));
	}
};
// node_modules/@kumwe/studio-media/dist/media-library.js
var MEDIA_PROVIDER_FAILURE = Object.freeze({
	defaultMessage: `The media library could not be loaded.`,
	key: `studio.media/provider-failed`
});
var MediaLibrary = class {
	#e = /* @__PURE__ */ new Set();
	#t;
	#n;
	#r = {
		assets: [],
		status: `idle`
	};
	constructor(e) {
		this.#t = e;
	}
	get state() {
		return structuredClone(this.#r);
	}
	dispose() {
		this.#n?.abort(), this.#e.clear();
	}
	async loadNext() {
		return this.#r.query === void 0 || this.#r.nextCursor === void 0 ? this.state : this.#i({
			...this.#r.query,
			cursor: this.#r.nextCursor
		}, [...this.#r.assets]);
	}
	async search(e) {
		let t = { limit: Math.max(1, Math.min(100, Math.trunc(e.limit))) };
		return e.mediaTypes !== void 0 && (t.mediaTypes = [...e.mediaTypes]), e.search !== void 0 && (t.search = e.search), this.#i(t, []);
	}
	subscribe(e) {
		return this.#e.add(e), e(this.state), () => {
			this.#e.delete(e);
		};
	}
	async #i(e, t) {
		this.#n?.abort();
		let n = new AbortController();
		this.#n = n, this.#a({
			assets: t,
			query: e,
			status: `loading`
		});
		try {
			let r = await this.#t.list(e, n.signal);
			if (n.signal.aborted) return this.state;
			let i = {
				assets: [...t, ...r.assets],
				query: e,
				status: `ready`
			};
			r.nextCursor !== void 0 && (i.nextCursor = r.nextCursor), this.#a(i);
		} catch {
			n.signal.aborted || this.#a({
				assets: t,
				error: { ...MEDIA_PROVIDER_FAILURE },
				query: e,
				status: `error`
			});
		}
		return this.state;
	}
	#a(e) {
		this.#r = e;
		for (let e of this.#e) e(this.state);
	}
};
// node_modules/@kumwe/studio-media/dist/upload-controller.js
var MEDIA_UPLOAD_FAILURE = Object.freeze({
	defaultMessage: `The upload could not be completed.`,
	key: `studio.media/upload-failed`
});
var MEDIA_UPLOAD_TOO_LARGE = Object.freeze({
	defaultMessage: `The file is larger than the host allows for this upload.`,
	key: `studio.media/upload-too-large`
});
var t$1 = /* @__PURE__ */ new Set([
	`authorized`,
	`requested`,
	`transferring`,
	`verifying`
]);
var MediaUploadController = class {
	#e = /* @__PURE__ */ new Set();
	#t;
	#n;
	#r;
	#i;
	#a;
	constructor(e, t) {
		this.#n = e, this.#t = t?.sessionId ?? (() => crypto.randomUUID());
	}
	get session() {
		if (this.#a === void 0) throw Error(`No upload session has been started.`);
		return structuredClone(this.#a);
	}
	cancel() {
		let e = this.#a;
		e !== void 0 && t$1.has(e.state) && (this.#r?.abort(), this.#c({
			...structuredClone(e),
			state: `cancelled`
		}), this.#n.abort(e.id).catch(() => void 0));
	}
	async retry() {
		let e = this.#a, t = this.#i;
		if (e?.state !== `failed` || t === void 0) throw Error(`Only a failed upload session can be retried.`);
		return this.#s(t, structuredClone(e.request));
	}
	subscribe(e) {
		return this.#e.add(e), this.#a !== void 0 && e(this.session), () => {
			this.#e.delete(e);
		};
	}
	async upload(e, n) {
		if (this.#a !== void 0 && t$1.has(this.#a.state)) throw Error(`An upload session is already in progress.`);
		if (e.size < 1) throw Error(`Cannot upload an empty file.`);
		let r = {
			byteSize: e.size,
			filename: n.filename,
			mediaType: n.mediaType,
			purpose: n.purpose
		};
		return n.checksum !== void 0 && (r.checksum = n.checksum), this.#i = e, this.#s(e, r);
	}
	#o() {
		let e = this.#a;
		if (e === void 0) return;
		let t = {
			contractVersion: e.contractVersion,
			failure: {
				code: `studio.media/upload-failed`,
				message: { ...MEDIA_UPLOAD_FAILURE },
				severity: `error`
			},
			id: e.id,
			kind: `media-upload-session`,
			progress: { ...e.progress },
			request: { ...e.request },
			state: `failed`
		};
		e.plan !== void 0 && (t.plan = { ...e.plan }), this.#c(t);
	}
	async #s(t, r) {
		let i = new AbortController();
		this.#r = i;
		let a = r.byteSize, o = {
			contractVersion: STUDIO_CONTRACT_VERSION,
			id: this.#t(r),
			kind: `media-upload-session`,
			request: r
		};
		this.#c({
			...o,
			progress: {
				totalBytes: a,
				transferredBytes: 0
			},
			state: `requested`
		});
		try {
			let e = await this.#n.authorize(r, i.signal);
			if (i.signal.aborted) return this.session;
			let s = n$2(e);
			if (a > s.maximumBytes) return this.#c({
				...o,
				failure: {
					code: `studio.media/upload-too-large`,
					message: { ...MEDIA_UPLOAD_TOO_LARGE },
					parameters: {
						byteSize: a,
						maximumBytes: s.maximumBytes
					},
					severity: `error`
				},
				plan: s,
				progress: {
					totalBytes: a,
					transferredBytes: 0
				},
				state: `failed`
			}), this.session;
			this.#c({
				...o,
				plan: s,
				progress: {
					totalBytes: a,
					transferredBytes: 0
				},
				state: `authorized`
			}), this.#c({
				...o,
				plan: s,
				progress: {
					totalBytes: a,
					transferredBytes: 0
				},
				state: `transferring`
			});
			let c = s.chunkBytes ?? a, l = 0;
			for (; l < a;) {
				let e = t.slice(l, Math.min(l + c, a));
				if (await this.#n.transfer({
					data: e,
					offset: l,
					sessionId: o.id
				}, i.signal), i.signal.aborted) return this.session;
				l = Math.min(l + e.size, a), this.#c({
					...o,
					plan: s,
					progress: {
						totalBytes: a,
						transferredBytes: l
					},
					state: `transferring`
				});
			}
			this.#c({
				...o,
				plan: s,
				progress: {
					totalBytes: a,
					transferredBytes: a
				},
				state: `verifying`
			});
			let u = await this.#n.finalize(o.id, i.signal);
			if (i.signal.aborted) return this.session;
			this.#c({
				...o,
				asset: u,
				plan: s,
				progress: {
					totalBytes: a,
					transferredBytes: a
				},
				state: `complete`
			});
		} catch {
			i.signal.aborted || this.#o();
		}
		return this.session;
	}
	#c(e) {
		this.#a = e;
		for (let e of this.#e) e(this.session);
	}
};
function n$2(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) throw TypeError(`The host returned an invalid bounded upload plan.`);
	let t = Object.getPrototypeOf(e);
	if (t !== Object.prototype && t !== null || Object.getOwnPropertySymbols(e).length !== 0) throw TypeError(`The host returned an invalid bounded upload plan.`);
	let n = Object.getOwnPropertyDescriptors(e);
	if (!Object.hasOwn(n, `maximumBytes`) || !Object.hasOwn(n, `resumable`) || Object.keys(n).some((e) => ![
		`chunkBytes`,
		`maximumBytes`,
		`resumable`
	].includes(e)) || Object.values(n).some((e) => !(`value` in e) || !e.enumerable)) throw TypeError(`The host returned an invalid bounded upload plan.`);
	let r = n.maximumBytes?.value, i = n.resumable?.value, a = Object.hasOwn(n, `chunkBytes`) ? n.chunkBytes?.value : void 0;
	if (typeof r != `number` || !Number.isInteger(r) || r < 1 || r > 0x10000000000 || typeof i != `boolean` || Object.hasOwn(n, `chunkBytes`) && (typeof a != `number` || !Number.isInteger(a) || a < 1024 || a > 0x40000000)) throw TypeError(`The host returned an invalid bounded upload plan.`);
	return {
		maximumBytes: r,
		resumable: i,
		...typeof a == `number` ? { chunkBytes: a } : {}
	};
}
// node_modules/@kumwe/studio-media/dist/validate-media-reference.js
function validateMediaReference(e) {
	let t = [], n = e.cropIntent;
	return n?.mode === `rectangle` && (n.x + n.width > 1 || n.y + n.height > 1) && t.push({
		code: `studio.media/crop-out-of-bounds`,
		location: { artifactId: e.assetId },
		message: {
			defaultMessage: `The crop rectangle extends beyond the source media bounds.`,
			key: `studio.media/crop-out-of-bounds`
		},
		severity: `error`
	}), t;
}
// node_modules/@kumwe/studio-media/dist/media-field.js
var StudioMediaFieldController = class {
	#e;
	#t = /* @__PURE__ */ new Set();
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u = {
		assets: [],
		status: `idle`
	};
	#d;
	#f;
	#p;
	constructor(e) {
		this.#i = e.provider, this.#s = e.usage, this.#n = e.mediaTypes === void 0 ? void 0 : [...e.mediaTypes], this.#r = e.onChange, this.#a = e.readOnly === !0 || e.binding !== void 0 && e.binding.source.kind !== `static-value`, this.#p = e.value === void 0 ? void 0 : structuredClone(e.value), this.#o = e.uploadTransport === void 0 ? void 0 : new MediaUploadController(e.uploadTransport), this.#d = this.#p === void 0 ? `empty` : `browsing`, this.#e = new MediaLibrary(e.provider), this.#e.subscribe((e) => {
			this.#u = e, e.status === `error` && (this.#d = `error`), this.#_(!1);
		}), this.#o !== void 0 && this.#o.subscribe((e) => {
			this.#f = e, this.#d = e.state === `failed` ? `error` : e.state === `complete` ? `browsing` : `uploading`, this.#_(!1);
		});
	}
	get state() {
		let e = {
			diagnostics: this.#p === void 0 ? [] : validateMediaReference(this.#p),
			library: structuredClone(this.#u),
			readOnly: this.#a,
			status: this.#d
		};
		return this.#c !== void 0 && (e.asset = structuredClone(this.#c)), this.#f !== void 0 && (e.upload = structuredClone(this.#f)), this.#p !== void 0 && (e.value = structuredClone(this.#p)), e;
	}
	cancelUpload() {
		this.#h(), this.#o?.cancel();
	}
	clear() {
		this.#h(), this.#c = void 0, this.#p = void 0, this.#l = void 0, this.#d = `empty`, this.#_(!0);
	}
	dispose() {
		this.#e.dispose(), this.#t.clear();
	}
	async drop(e) {
		return this.#y([...e]);
	}
	async loadNext() {
		return this.#d = `browsing`, await this.#e.loadNext(), this.state;
	}
	async open() {
		return this.search(``);
	}
	async paste(e) {
		let t = [...e].filter((e) => e.kind === `file`).map((e) => e.getAsFile()).filter((e) => e !== null);
		return this.#y(t);
	}
	async resolve() {
		if (this.#p === void 0) return this.state;
		let e = this.#p.assetId;
		this.#d = `browsing`, this.#_(!1);
		try {
			let t = await this.#i.get(e);
			if (this.#p?.assetId !== e) return this.state;
			t === null ? (this.#c = void 0, this.#d = `orphaned`) : (this.#c = t, this.#d = t.state === `rejected` || t.state === `quarantined` ? `error` : `ready`);
		} catch {
			if (this.#p?.assetId !== e) return this.state;
			this.#d = `error`;
		}
		return this.#_(!1), this.state;
	}
	async retryUpload() {
		if (this.#h(), this.#o === void 0) throw Error(`This media field has no upload transport.`);
		let e = await this.#o.retry();
		return await this.#g(e), this.state;
	}
	async search(e) {
		return this.#d = `browsing`, await this.#e.search({
			limit: 40,
			...this.#n === void 0 ? {} : { mediaTypes: this.#n },
			...e.trim().length === 0 ? {} : { search: e.trim().slice(0, 500) }
		}), this.state;
	}
	select(e) {
		this.#h(), this.#c = structuredClone(e);
		let t = e.metadata.altText?.trim();
		this.#m(e, {
			altText: t === void 0 || t.length === 0 ? e.filename : t,
			...e.metadata.caption === void 0 ? {} : { caption: e.metadata.caption },
			mode: `informative`
		}), this.#d = e.state === `ready` ? `ready` : e.state === `processing` ? `uploading` : `error`, this.#_(!0);
	}
	#m(t, n) {
		let r = this.#p;
		r?.assetId !== t.id && (this.#l = void 0), this.#p = {
			...r,
			accessibility: r !== void 0 && (r.assetId === t.id || r.accessibility.mode !== `informative`) ? r.accessibility : n,
			assetId: t.id,
			assetRevision: t.revision,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `media-reference`,
			usage: r?.usage ?? this.#s
		};
	}
	setAltText(e) {
		this.#h();
		let t = this.#v(), n = t.accessibility.mode === `informative` ? t.accessibility.caption : void 0;
		t.accessibility = {
			altText: e.trim().slice(0, 5e3),
			...n === void 0 ? {} : { caption: n },
			mode: `informative`
		}, this.#_(!0);
	}
	setCaption(e) {
		this.#h();
		let t = this.#v();
		t.accessibility.mode === `informative` && (t.accessibility = {
			mode: `informative`,
			altText: t.accessibility.altText,
			...e === void 0 || e.length === 0 ? {} : { caption: e.slice(0, 2e4) }
		}, this.#_(!0));
	}
	setDecorative(e) {
		this.#h();
		let t = this.#v();
		if (e) t.accessibility.mode === `informative` && (this.#l = t.accessibility), t.accessibility = { mode: `decorative` };
		else {
			let e = this.#c?.metadata.altText?.trim() ?? ``, n = this.#c?.filename ?? ``, r = e.length > 0 ? e : n.length > 0 ? n : `Media`;
			t.accessibility = this.#l ?? {
				altText: r,
				mode: `informative`
			};
		}
		this.#_(!0);
	}
	setFocalPoint(e) {
		this.#h();
		let t = this.#v();
		e === void 0 ? delete t.focalPoint : t.focalPoint = {
			x: i$2(e.x),
			y: i$2(e.y)
		}, this.#_(!0);
	}
	setRenditionIntent(e) {
		this.#h();
		let t = this.#v();
		e === void 0 ? delete t.renditionIntent : t.renditionIntent = structuredClone(e), this.#_(!0);
	}
	subscribe(e) {
		return this.#t.add(e), e(this.state), () => {
			this.#t.delete(e);
		};
	}
	async upload(e) {
		return this.#y([e]);
	}
	#h() {
		if (this.#a) throw Error(`Dynamic and read-only media fields cannot be mutated.`);
	}
	async #g(e) {
		if (e.state !== `complete` || e.asset === void 0) return;
		let t = await this.#i.get(e.asset.id);
		t === null ? (this.#m(e.asset, {
			altText: e.request.filename,
			mode: `informative`
		}), this.#c = void 0, this.#d = `orphaned`, this.#_(!0)) : this.select(t);
	}
	#_(e) {
		let t = this.state;
		e && this.#r?.(t);
		for (let e of this.#t) e(t);
	}
	#v() {
		if (this.#p === void 0) throw Error(`Select media before editing its usage.`);
		return this.#p;
	}
	async #y(e) {
		this.#h();
		let t = e[0];
		if (t === void 0) return this.state;
		if (this.#n !== void 0 && !this.#n.includes(t.type)) throw TypeError(`Media type "${t.type}" is not accepted by this field.`);
		if (this.#d = `uploading`, this.#_(!1), this.#o === void 0) {
			let e = await this.#i.upload({
				alt: t.name,
				file: t
			});
			return this.select(e), this.state;
		}
		let n = await this.#o.upload(t, {
			filename: t.name,
			mediaType: t.type || `application/octet-stream`,
			purpose: this.#s
		});
		return await this.#g(n), this.state;
	}
};
function i$2(e) {
	if (!Number.isFinite(e)) throw TypeError(`Focal coordinates must be finite numbers.`);
	return Math.max(0, Math.min(1, e));
}
// node_modules/@kumwe/studio/dist/media-authoring-control.js
function mountStudioMediaReferenceControl(e, t) {
	return new n$1(e, t);
}
function mountStudioMediaCollectionControl(e, t) {
	return new r$1(e, t);
}
var n$1 = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	readOnly;
	#a;
	#o;
	#s;
	#c;
	#l = !1;
	constructor(t, n, r = `single`) {
		this.#t = v$1(t.holder, `Media picker`), this.#s = r, this.#n = t.onChange, this.#i = n.uploadsEnabled !== !1, this.#o = i$1(t.value);
		let a = typeof r == `number` ? void 0 : n.uploadTransportFactory?.() ?? n.uploadTransport;
		this.#e = new StudioMediaFieldController({
			...t.binding === void 0 ? {} : { binding: t.binding },
			...t.mediaTypes === void 0 ? {} : { mediaTypes: [...t.mediaTypes] },
			onChange: (e) => this.#u(e),
			provider: n.provider,
			...t.readOnly === void 0 ? {} : { readOnly: t.readOnly },
			...a === void 0 ? {} : { uploadTransport: a },
			usage: t.usage ?? this.#o?.usage ?? `studio.media/content`,
			...this.#o === void 0 ? {} : { value: this.#o }
		}), this.readOnly = this.#e.state.readOnly, this.#c = !this.readOnly && this.#o === void 0 && !t.holder.hasAttribute(`data-optional-media`), this.#r = this.#e.subscribe(() => {
			this.#l || this.#f();
		}), typeof r != `number` && (this.#t.addEventListener(`dragover`, (e) => {
			!this.readOnly && this.#i && e.preventDefault();
		}), this.#t.addEventListener(`drop`, (e) => {
			!this.readOnly && this.#i && e.dataTransfer !== null && (e.preventDefault(), this.#_(() => this.#e.drop(e.dataTransfer?.files ?? [])));
		}), this.#t.addEventListener(`paste`, (e) => {
			!this.readOnly && this.#i && e.clipboardData !== null && this.#_(() => this.#e.paste(e.clipboardData?.items ?? []));
		}), this.#c ? this.#_(() => this.#e.open()) : this.#o !== void 0 && this.#_(() => this.#e.resolve()));
	}
	destroy() {
		this.#r(), this.#e.dispose(), this.#t.remove();
	}
	focus() {
		this.#t.querySelector(`input:enabled,button:enabled`)?.focus();
	}
	value() {
		return this.#o === void 0 ? void 0 : structuredClone(this.#o);
	}
	#u(e) {
		let t = !e.diagnostics.some((e) => e.severity === `error`);
		if (t && e.value !== void 0) try {
			this.#o = o$1(e.value);
		} catch {
			t = !1;
		}
		else t && (this.#o = void 0);
		this.#c = this.#s === `collection`, this.#n?.({
			valid: t,
			value: this.value()
		});
	}
	#d(e) {
		this.#l = !0;
		try {
			e();
		} finally {
			this.#l = !1;
		}
	}
	#f() {
		let e = this.#e.state, t = this.#t.matches(`:focus-within`);
		this.#t.replaceChildren(this.#c ? this.#m(e) : this.#p(e));
		let n = document.createElement(`p`);
		n.setAttribute(`role`, e.status === `error` ? `alert` : `status`), n.setAttribute(`aria-live`, `polite`), n.textContent = this.#v(e), n.textContent && this.#t.append(n), e.upload?.state === `failed` && this.#t.append(w$1(`Retry media upload`, () => {
			this.#_(() => this.#e.retryUpload());
		}, this.readOnly)), e.upload !== void 0 && ![
			`cancelled`,
			`complete`,
			`failed`
		].includes(e.upload.state) && this.#t.append(w$1(`Cancel media upload`, () => this.#e.cancelUpload())), t && this.focus();
	}
	#p(e) {
		let t = document.createElement(`section`);
		t.setAttribute(`aria-label`, `Selected media usage`);
		let n = e.value;
		if (typeof this.#s == `number` && n !== void 0) return this.#h(t, n), t;
		let r = document.createElement(`div`);
		if (r.className = `media-actions`, r.append(w$1(n === void 0 ? `Choose media` : `Replace media`, () => {
			this.#c = !0, this.#_(() => this.#e.open()), this.focus();
		}, this.readOnly)), n !== void 0) {
			let i = document.createElement(`p`);
			i.textContent = e.asset?.filename ?? n.assetId, e.asset?.state === `ready` && e.asset.id === n.assetId && (i.dataset.mediaAsset = n.assetId), t.append(i), r.append(w$1(`Clear media`, () => this.#e.clear(), this.readOnly));
		}
		return t.append(r), n !== void 0 && !this.#t.parentElement?.hasAttribute(`data-media-source-only`) && this.#h(t, n), t;
	}
	#m(e) {
		let t = document.createElement(`section`);
		t.setAttribute(`aria-label`, `Media library`);
		let n = x$1(`Search media`, this.#t.querySelector(`[aria-label="Search media"]`)?.value ?? ``, this.readOnly), r = document.createElement(`div`);
		r.className = `media-actions`;
		let i = w$1(`Search media library`, () => {
			this.#_(() => this.#e.search(n.value));
		}, this.readOnly);
		i.textContent = `Search`, n.addEventListener(`keydown`, (e) => {
			e.key === `Enter` && !e.isComposing && (e.preventDefault(), i.click());
		}), r.append(i), t.append(b$1(`Search media`, n), r), this.#s !== `collection` && e.status !== `uploading` && r.append(w$1(`Cancel`, () => {
			this.#c = !1, this.#a = void 0, e.value !== void 0 && e.asset === void 0 ? this.#_(() => this.#e.resolve()) : this.#f();
		}));
		for (let n of e.library.assets) t.append(w$1(`Select ${T$1(n)}`, () => this.#e.select(n), this.readOnly));
		e.library.nextCursor !== void 0 && t.append(w$1(`Load more media`, () => {
			this.#_(() => this.#e.loadNext());
		}, this.readOnly));
		let a = document.createElement(`input`);
		return a.type = `file`, a.setAttribute(`aria-label`, `Upload media`), a.disabled = this.readOnly || !this.#i, e.library.query?.mediaTypes !== void 0 && (a.accept = e.library.query.mediaTypes.join(`,`)), a.addEventListener(`change`, () => {
			if (!this.#i) return;
			let e = a.files?.[0];
			e !== void 0 && this.#_(() => this.#e.upload(e));
		}), a.hidden = !this.#i, t.append(a.hidden ? a : b$1(`Upload media`, a)), t;
	}
	#h(e, t) {
		let n = this.#t.parentElement?.hasAttribute(`data-media-background`), r = typeof this.#s == `number` ? `Media ${this.#s}` : `Media`, i = t.accessibility, a = document.createElement(`details`), o = document.createElement(`summary`);
		if (o.textContent = !n && i.mode === `informative` ? `Caption and display` : `Display settings`, a.open = this.#t.querySelector(`details`)?.open ?? !1, a.append(o), !n && i.mode === `bound`) e.append(`Alternative text comes from linked content.`);
		else if (!n) {
			if (i.mode === `informative`) {
				let t = x$1(r + ` alternative text`, i.altText, this.readOnly, `textarea`);
				t.rows = 3, t.maxLength = 5e3, t.required = !0, t.placeholder = `Describe the image for screen readers`, t.addEventListener(typeof this.#s == `number` ? `change` : `input`, () => this.#d(() => this.#e.setAltText(t.value))), e.append(b$1(`Alternative text`, t));
				let n = x$1(r + ` caption`, i.caption ?? ``, this.readOnly, `textarea`);
				n.maxLength = 2e4, n.addEventListener(`input`, () => this.#d(() => this.#e.setCaption(n.value))), a.append(b$1(`Caption`, n));
			}
			let t = x$1(r + ` is decorative`, ``, this.readOnly);
			t.type = `checkbox`, t.checked = i.mode === `decorative`, t.addEventListener(`change`, () => {
				this.#e.setDecorative(t.checked), this.#t.querySelector(`input[type=checkbox]`)?.focus();
			}), e.append(b$1(`Decorative image (skip in screen readers)`, t));
		}
		let s = x$1(r + ` rendition role`, t.renditionIntent?.role ?? `content`, this.readOnly);
		s.maxLength = 100, s.pattern = `[a-z][a-z0-9]*(?:[._\\-][a-z0-9]+)*`;
		let c = this.#t.parentElement?.dataset.mediaFit, l = c ? y$1[c] : void 0, u = C$1(r + ` rendition fit`, {
			"": l === void 0 ? `Automatic` : `Block default · ` + l,
			...y$1
		}, t.renditionIntent?.fit ?? ``, this.readOnly), d = this.#g(t), f = () => {
			d.hidden = (u.value || c) === `fill`;
		}, p = () => {
			if (f(), !s.reportValidity()) return;
			let e = {
				...t.renditionIntent,
				role: s.value.trim() || `content`
			};
			u.value === `` ? delete e.fit : e.fit = u.value, this.#d(() => this.#e.setRenditionIntent(e));
		};
		f(), s.addEventListener(`change`, p), u.addEventListener(`change`, p);
		let m = document.createElement(`details`), h = document.createElement(`summary`);
		h.textContent = `Image delivery`, m.append(h, b$1(`Media role`, s), `Your site can use this name to choose an image size.`), a.append(b$1(`Image fit`, u), d, m), e.append(a);
	}
	#g(e) {
		let t = document.createElement(`div`), n = S$1(`Media focal point x`, e.focalPoint?.x ?? .5, this.readOnly), r = S$1(`Media focal point y`, e.focalPoint?.y ?? .5, this.readOnly), i = {
			"50,50": `Center`,
			"0,0": `Top left`,
			"50,0": `Top center`,
			"100,0": `Top right`,
			"0,50": `Center left`,
			"100,50": `Center right`,
			"0,100": `Bottom left`,
			"50,100": `Bottom center`,
			"100,100": `Bottom right`,
			custom: `Custom`
		}, a = n.value + `,` + r.value, o = C$1(typeof this.#s == `number` ? `Focal point ${this.#s}` : `Focal point`, i, a in i ? a : `custom`, this.readOnly), s = document.createElement(`div`);
		s.className = `media-focal`, s.hidden = o.value !== `custom`, s.append(b$1(`From left (%)`, n), b$1(`From top (%)`, r));
		let c = () => {
			n.reportValidity() && r.reportValidity() && this.#d(() => this.#e.setFocalPoint({
				x: n.valueAsNumber / 100,
				y: r.valueAsNumber / 100
			}));
		};
		n.addEventListener(`change`, c), r.addEventListener(`change`, c), o.addEventListener(`change`, () => {
			if (s.hidden = o.value !== `custom`, !s.hidden) return;
			let [e, t] = o.value.split(`,`);
			e !== void 0 && t !== void 0 && (n.value = e, r.value = t, c());
		});
		let l = document.createElement(`small`);
		return l.textContent = `Choose the area to keep visible when the image is cropped.`, t.append(b$1(`Focal point`, o), l, s), t;
	}
	async #_(e) {
		try {
			this.#a = void 0, await e();
		} catch (e) {
			this.#a = e instanceof Error ? e.message : `Media operation failed.`, this.#f();
		}
	}
	#v(e) {
		if (this.#a !== void 0) return this.#a;
		if (e.upload !== void 0 && e.status === `uploading`) {
			let { totalBytes: t, transferredBytes: n } = e.upload.progress;
			return `Uploading media: ${n} of ${t} bytes.`;
		}
		switch (e.status) {
			case `browsing`: return this.#c && e.library.status === `ready` && !e.library.assets.length ? `No media found.` : ``;
			case `empty`:
			case `ready`: return ``;
			case `error`: return `The media operation needs attention.`;
			case `orphaned`: return `The stored media reference is missing. Select a replacement.`;
			case `uploading`: return `Media is processing.`;
		}
	}
};
var r$1 = class {
	#e;
	#t;
	#n;
	#r;
	#i = [];
	#a;
	readOnly;
	#o;
	constructor(e, t) {
		this.#a = t, this.#e = v$1(e.holder, `Media collection editor`), this.#t = document.createElement(`ol`), this.#t.setAttribute(`aria-label`, `Selected media order`), this.#n = e.onChange, this.#o = a$1(e.value), this.readOnly = _$1(e);
		let r = document.createElement(`div`);
		this.#r = new n$1({
			...e.binding === void 0 ? {} : { binding: e.binding },
			holder: r,
			...e.mediaTypes === void 0 ? {} : { mediaTypes: e.mediaTypes },
			onChange: (e) => {
				e.valid && e.value !== void 0 && this.#s(o$1(e.value));
			},
			readOnly: this.readOnly,
			usage: e.usage ?? `studio.media/collection`,
			value: void 0
		}, t, `collection`), this.#e.append(r, this.#t), this.#d();
	}
	destroy() {
		this.#r.destroy(), this.#u(), this.#e.remove();
	}
	focus() {
		this.#r.focus();
	}
	value() {
		return structuredClone(this.#o);
	}
	#s(e) {
		this.readOnly || this.#o.length >= 100 || this.#o.some((t) => t.assetId === e.assetId) || this.#c([...this.#o, o$1(e)]);
	}
	#c(e) {
		try {
			this.#o = a$1(e), this.#n?.({
				valid: !0,
				value: this.value()
			}), this.#d();
		} catch {
			this.#n?.({
				valid: !1,
				value: this.value()
			});
		}
	}
	#l(e, t) {
		let n = e + t;
		if (this.readOnly || n < 0 || n >= this.#o.length) return;
		let r = [...this.#o], i = r[e], a = r[n];
		i !== void 0 && a !== void 0 && (r[e] = a, r[n] = i, this.#c(r));
	}
	#u() {
		for (let e of this.#i.splice(0)) e.destroy();
	}
	#d() {
		this.#u(), this.#t.replaceChildren();
		for (let [e, t] of this.#o.entries()) {
			let r = document.createElement(`li`), i = document.createElement(`p`);
			i.textContent = `${e + 1}. ${t.assetId}`, r.append(i), this.#i.push(new n$1({
				holder: r,
				readOnly: this.readOnly,
				value: t,
				onChange: ({ valid: t, value: n }) => {
					t && (this.#o[e] = o$1(n)), this.#n?.({
						valid: t,
						value: this.value()
					});
				}
			}, this.#a, e + 1)), r.append(w$1(`Move media ${e + 1} up`, () => this.#l(e, -1), this.readOnly || e === 0), w$1(`Move media ${e + 1} down`, () => this.#l(e, 1), this.readOnly || e === this.#o.length - 1), w$1(`Remove media ${e + 1}`, () => this.#c(this.#o.filter((t, n) => n !== e)), this.readOnly)), this.#t.append(r);
		}
	}
};
function i$1(e) {
	if (e != null) return o$1(e);
}
function a$1(e) {
	if (!Array.isArray(e) || e.length > 100) throw RangeError(`Media collection must contain at most 100 references.`);
	return e.map(o$1);
}
function o$1(e) {
	let n = d$2(e, [
		`accessibility`,
		`assetId`,
		`assetRevision`,
		`contractVersion`,
		`cropIntent`,
		`focalPoint`,
		`kind`,
		`renditionIntent`,
		`usage`
	], `Media reference`);
	if (n.contractVersion !== `0.1-draft` || n.kind !== `media-reference`) throw TypeError(`Media reference has an unsupported contract or kind.`);
	let r = p$1(n.assetId, /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u, 240, `asset id`), i = p$1(n.usage, /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u, 160, `usage`), a = {
		accessibility: s$1(n.accessibility),
		assetId: r,
		contractVersion: `0.1-draft`,
		kind: `media-reference`,
		usage: i
	};
	if (n.assetRevision !== void 0 && (a.assetRevision = p$1(n.assetRevision, /^.{1,200}$/u, 200, `revision`)), n.focalPoint !== void 0 && (a.focalPoint = function(e) {
		let t = d$2(e, [`x`, `y`], `Media focal point`);
		return {
			x: g$1(t.x, `Focal x`),
			y: g$1(t.y, `Focal y`)
		};
	}(n.focalPoint)), n.cropIntent !== void 0 && (a.cropIntent = c$1(n.cropIntent)), n.renditionIntent !== void 0 && (a.renditionIntent = l$1(n.renditionIntent)), validateMediaReference(a).some((e) => e.severity === `error`)) throw TypeError(`Media value must be a canonical Studio media reference.`);
	return a;
}
function s$1(e) {
	let t = d$2(e, [
		`altFieldPath`,
		`altText`,
		`caption`,
		`captionFieldPath`,
		`mode`
	], `Media accessibility`);
	switch (t.mode) {
		case `decorative`: return f$1(t, [`mode`], `Decorative media accessibility`), { mode: `decorative` };
		case `informative`: {
			f$1(t, [
				`altText`,
				`caption`,
				`mode`
			], `Informative media accessibility`);
			let e = m$1(t.altText, 1, 5e3, `Media alternative text`), n = t.caption === void 0 ? void 0 : m$1(t.caption, 0, 2e4, `Media caption`);
			return {
				altText: e,
				...n === void 0 ? {} : { caption: n },
				mode: `informative`
			};
		}
		case `bound`: {
			f$1(t, [
				`altFieldPath`,
				`captionFieldPath`,
				`mode`
			], `Bound media accessibility`);
			let e = u$2(t.altFieldPath, `Alternative-text field path`), n = t.captionFieldPath === void 0 ? void 0 : u$2(t.captionFieldPath, `Caption field path`);
			return {
				altFieldPath: e,
				...n === void 0 ? {} : { captionFieldPath: n },
				mode: `bound`
			};
		}
		default: throw TypeError(`Media accessibility mode is invalid.`);
	}
}
function c$1(e) {
	let t = d$2(e, [
		`height`,
		`mode`,
		`width`,
		`x`,
		`y`
	], `Media crop intent`);
	if (t.mode === `aspect-ratio`) return f$1(t, [
		`height`,
		`mode`,
		`width`
	], `Aspect-ratio crop`), {
		height: h$1(t.height, 1, 1e4, `Crop height`),
		mode: `aspect-ratio`,
		width: h$1(t.width, 1, 1e4, `Crop width`)
	};
	if (t.mode === `rectangle`) {
		f$1(t, [
			`height`,
			`mode`,
			`width`,
			`x`,
			`y`
		], `Rectangle crop`);
		let e = g$1(t.width, `Crop width`), n = g$1(t.height, `Crop height`);
		if (e === 0 || n === 0) throw RangeError(`Crop dimensions must be positive.`);
		return {
			height: n,
			mode: `rectangle`,
			width: e,
			x: g$1(t.x, `Crop x`),
			y: g$1(t.y, `Crop y`)
		};
	}
	throw TypeError(`Media crop mode is invalid.`);
}
function l$1(e) {
	let t = d$2(e, [
		`fit`,
		`preferredMediaTypes`,
		`role`
	], `Media rendition intent`), n = p$1(t.role, /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u, 100, `rendition role`), r = t.fit, i;
	if (r !== void 0 && r !== `contain` && r !== `cover` && r !== `fill` && r !== `scale-down`) throw TypeError(`Media rendition fit is invalid.`);
	if (t.preferredMediaTypes !== void 0) {
		if (!Array.isArray(t.preferredMediaTypes) || t.preferredMediaTypes.length > 10) throw RangeError(`Preferred media types exceed their item limit.`);
		if (i = t.preferredMediaTypes.map((e) => p$1(e, /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/u, 200, `preferred media type`)), new Set(i).size !== i.length) throw TypeError(`Preferred media types must be unique.`);
	}
	return {
		...r === void 0 ? {} : { fit: r },
		...i === void 0 ? {} : { preferredMediaTypes: i },
		role: n
	};
}
function u$2(e, t) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 32) throw RangeError(`${t} must have 1 through 32 segments.`);
	return e.map((e) => p$1(e, /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u, 100, `${t} segment`));
}
function d$2(e, t, n) {
	if (typeof e != `object` || !e || Array.isArray(e) || Object.getPrototypeOf(e) !== Object.prototype) throw TypeError(`${n} must be a plain JSON object.`);
	let r = e;
	return f$1(r, t, n), r;
}
function f$1(e, t, n) {
	let r = new Set(t), i = Object.keys(e).find((e) => !r.has(e));
	if (i !== void 0) throw TypeError(`${n} contains unknown member ${i}.`);
}
function p$1(e, t, n, r) {
	if (typeof e != `string` || e.length > n || [
		`__proto__`,
		`constructor`,
		`prototype`
	].includes(e) || !t.test(e)) throw TypeError(`Media ${r} is invalid.`);
	return e;
}
function m$1(e, t, n, r) {
	if (typeof e != `string` || e.length < t || e.length > n) throw RangeError(`${r} must contain ${t} through ${n} characters.`);
	return e;
}
function h$1(e, t, n, r) {
	if (typeof e != `number` || !Number.isInteger(e) || e < t || e > n) throw RangeError(`${r} must be an integer from ${t} through ${n}.`);
	return e;
}
function g$1(e, t) {
	if (typeof e != `number` || !Number.isFinite(e) || e < 0 || e > 1) throw RangeError(`${t} must be a finite number from 0 through 1.`);
	return e;
}
function _$1(e) {
	return e.readOnly === !0 || e.binding !== void 0 && e.binding.source.kind !== `static-value`;
}
function v$1(e, t) {
	let n = document.createElement(`section`);
	return n.className = `studio-authoring-control studio-media-control`, n.setAttribute(`aria-label`, t), e.append(n), n;
}
var y$1 = {
	contain: `Show whole image`,
	cover: `Crop to fill`,
	fill: `Stretch to fill`,
	"scale-down": `Shrink only`
};
function b$1(e, t) {
	let n = document.createElement(`label`);
	return t instanceof HTMLInputElement && t.type === `checkbox` ? n.append(t, e) : n.append(e, t), n;
}
function x$1(e, t, n, r = `input`) {
	let i = document.createElement(r);
	return i.value = t, i.disabled = n, i.setAttribute(`aria-label`, e), i;
}
function S$1(e, t, n) {
	let r = x$1(e, String(Number((t * 100).toFixed(8))), n);
	return r.type = `number`, r.min = `0`, r.max = `100`, r.step = `any`, r.required = !0, r;
}
function C$1(e, t, n, r) {
	let i = document.createElement(`select`);
	i.disabled = r, i.setAttribute(`aria-label`, e);
	for (let [e, r] of Object.entries(t)) {
		let t = document.createElement(`option`);
		t.value = e, t.textContent = r, t.selected = e === n, i.append(t);
	}
	return i;
}
function w$1(e, t, n = !1) {
	let r = document.createElement(`button`);
	return r.type = `button`, r.textContent = e, r.disabled = n, r.setAttribute(`aria-label`, e), r.addEventListener(`click`, t), r;
}
function T$1(e) {
	return `${e.filename} (${e.mediaKind})`;
}
// node_modules/@kumwe/studio/dist/authoring-controls.js
var STUDIO_AUTHORING_CONTROL_IDS = Object.freeze({
	chart: `studio.control/chart`,
	drawing: `studio.control/drawing`,
	mediaCollection: `studio.control/media-collection`,
	mediaReference: `studio.control/media-reference`,
	money: `studio.control/money`,
	richText: `studio.control/rich-text`,
	scopedCss: `studio.control/scoped-css`,
	source: `studio.control/source`,
	table: `studio.control/table`
});
var MediaServicesRequiredError = class extends Error {};
var StudioAuthoringControlRegistry = class StudioAuthoringControlRegistry {
	#e;
	#t;
	#n;
	#r;
	#i;
	constructor(e = {}) {
		this.#e = e.codeField ?? new u$1(), this.#n = e.media, this.#r = e.richTextFactory ?? new StudioRichTextEditorFactory(e.strictContentSecurityPolicy === !0 ? new StudioStrictCspRichTextSurfaceAdapter() : void 0), this.#i = e.sourcePreview;
		let t = /* @__PURE__ */ new Map();
		for (let n of e.extensionControls ?? []) {
			if (isStudioAuthoringControlId(n.control)) throw TypeError(`Extension control ${n.control} cannot replace a first-party Studio control.`);
			if (t.has(n.control)) throw TypeError(`Extension control ${n.control} is registered more than once.`);
			t.set(n.control, n);
		}
		this.#t = t;
	}
	supports(e) {
		return isStudioAuthoringControlId(e) || this.#t.has(e);
	}
	forAdmittedExtensionControls(e) {
		let t = new Set(e);
		return new StudioAuthoringControlRegistry({
			codeField: this.#e,
			extensionControls: [...this.#t.values()].filter((e) => t.has(e.control)),
			...this.#n === void 0 ? {} : { media: this.#n },
			richTextFactory: this.#r,
			...this.#i === void 0 ? {} : { sourcePreview: this.#i }
		});
	}
	withMediaServices(e) {
		return new StudioAuthoringControlRegistry({
			codeField: this.#e,
			extensionControls: [...this.#t.values()],
			media: e,
			richTextFactory: this.#r,
			...this.#i === void 0 ? {} : { sourcePreview: this.#i }
		});
	}
	async mount(e, t) {
		let n = this.#t.get(e);
		if (n !== void 0) return n.mount(t);
		switch (e) {
			case `studio.control/rich-text`: return this.#a(t);
			case `studio.control/source`: return new d$1(t, this.#e, this.#i);
			case `studio.control/chart`: return new f(t);
			case `studio.control/drawing`: return new m(t);
			case `studio.control/media-reference`: return mountStudioMediaReferenceControl(t, this.#o());
			case `studio.control/media-collection`: return mountStudioMediaCollectionControl(t, this.#o());
			case `studio.control/money`: return new g(t);
			case `studio.control/scoped-css`: return new _(t);
			case `studio.control/table`: return new h(t);
			default: throw Error(`Unknown Studio authoring control ${e}.`);
		}
	}
	async #a(e) {
		if (!j(e.value) || e.value.type !== `doc`) throw TypeError(`Rich-text control requires a canonical Studio document.`);
		let t = C(e.profile), n = structuredClone(e.value), r = await this.#r.create({
			...e.binding === void 0 ? {} : { binding: e.binding },
			holder: e.holder,
			onChange: (t) => {
				n = t.value, e.onChange?.({
					valid: t.valid,
					value: t.value
				});
			},
			...t === void 0 ? {} : { profile: t },
			readOnly: S(e),
			value: e.value
		});
		return n = await r.save(), {
			destroy: () => r.destroy(),
			focus: () => r.focus(),
			readOnly: r.readOnly,
			value: () => structuredClone(n)
		};
	}
	#o() {
		if (this.#n === void 0) throw new MediaServicesRequiredError(`Studio media controls require host-injected media services.`);
		return this.#n;
	}
};
function isStudioAuthoringControlId(e) {
	return Object.values(STUDIO_AUTHORING_CONTROL_IDS).some((t) => t === e);
}
var u$1 = class {
	mount(e) {
		let t = document.createElement(`textarea`);
		return t.className = `studio-source-editor`, t.setAttribute(`aria-label`, `${e.language} source`), t.disabled = e.readOnly, t.rows = 12, t.spellcheck = !1, t.value = e.source, t.addEventListener(`input`, () => e.onChange(t.value)), e.holder.append(t), {
			destroy: () => t.remove(),
			focus: () => t.focus(),
			source: () => t.value
		};
	}
};
var d$1 = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	readOnly;
	#a;
	#o;
	constructor(e, t, n) {
		this.readOnly = S(e), this.#n = e.onChange, this.#r = n, this.#o = y(e.value), this.#t = b(e.profile);
		let r = w(e.holder, `Source editor`), i = document.createElement(`div`), a = k(`Preview source`, () => void this.#c());
		a.disabled = n === void 0, this.#i = document.createElement(`div`), this.#i.setAttribute(`aria-live`, `polite`), this.#i.setAttribute(`aria-label`, `Trusted source preview`), r.append(i, a, this.#i), this.#e = t.mount({
			holder: i,
			language: this.#t,
			onChange: (e) => this.#s(e),
			readOnly: this.readOnly,
			source: this.#o
		});
	}
	destroy() {
		this.#a?.abort(), this.#e.destroy();
	}
	focus() {
		this.#e.focus();
	}
	value() {
		return this.#o;
	}
	#s(e) {
		if (!this.readOnly) try {
			this.#o = y(e), this.#n?.({
				valid: !0,
				value: this.value()
			});
		} catch {
			this.#n?.({
				valid: !1,
				value: this.value()
			});
		}
	}
	async #c() {
		if (this.#r === void 0) return;
		this.#a?.abort();
		let e = new AbortController();
		this.#a = e, this.#i.replaceChildren(document.createTextNode(`Rendering preview…`));
		try {
			let t = await this.#r.render({
				language: this.#t,
				source: this.value()
			}, e.signal);
			e.signal.aborted || this.#i.replaceChildren(t);
		} catch {
			e.signal.aborted || this.#i.replaceChildren(document.createTextNode(`Preview is unavailable.`));
		}
	}
};
var f = class {
	#e;
	#t;
	readOnly;
	#n;
	#r;
	constructor(t) {
		this.readOnly = S(t), this.#e = w(t.holder, `Chart editor`), this.#t = t.onChange, this.#n = parseStudioChartSpec(t.value), this.#r = structuredClone(this.#n), this.#a();
	}
	destroy() {
		this.#e.remove();
	}
	focus() {
		this.#e.querySelector(`input,select,button`)?.focus();
	}
	value() {
		return structuredClone(this.#n);
	}
	#i() {
		if (!this.readOnly) try {
			this.#n = parseStudioChartSpec(this.#r), this.#t?.({
				valid: !0,
				value: this.value()
			});
		} catch {
			this.#t?.({
				valid: !1,
				value: this.value()
			});
		}
	}
	#a() {
		this.#e.replaceChildren();
		let e = D(`Chart type`, [
			`bar`,
			`line`,
			`pie`,
			`doughnut`
		], this.#r.type, this.readOnly);
		e.addEventListener(`change`, () => {
			this.#r.type = e.value, this.#i();
		});
		let t = T(`Chart title`, this.#r.title ?? ``, this.readOnly);
		t.maxLength = 500, t.addEventListener(`input`, () => {
			let e = t.value;
			e.length === 0 ? delete this.#r.title : this.#r.title = e, this.#i();
		}), this.#e.append(e, t);
		let n = document.createElement(`table`);
		n.setAttribute(`aria-label`, `Chart data`);
		let r = document.createElement(`tr`);
		r.append(O(`Label`));
		for (let [e, t] of this.#r.datasets.entries()) {
			let n = O(`Dataset ${e + 1}`), i = T(`Dataset ${e + 1} label`, t.label, this.readOnly);
			i.addEventListener(`input`, () => {
				t.label = i.value.slice(0, 500), this.#i();
			}), n.replaceChildren(i), r.append(n);
		}
		n.append(r);
		for (let [e, t] of this.#r.labels.entries()) {
			let r = document.createElement(`tr`), i = document.createElement(`td`), a = T(`Chart label ${e + 1}`, t, this.readOnly);
			a.addEventListener(`input`, () => {
				this.#r.labels[e] = a.value.slice(0, 500), this.#i();
			}), i.append(a), r.append(i);
			for (let [t, n] of this.#r.datasets.entries()) {
				let i = document.createElement(`td`), a = T(`Value for label ${e + 1}, dataset ${t + 1}`, String(n.values[e] ?? 0), this.readOnly);
				a.inputMode = `decimal`, a.addEventListener(`input`, () => {
					let t = Number(a.value);
					Number.isFinite(t) ? (n.values[e] = t, this.#i()) : this.#t?.({
						valid: !1,
						value: this.value()
					});
				}), i.append(a), r.append(i);
			}
			n.append(r);
		}
		this.#e.append(n), this.readOnly || this.#e.append(k(`Add chart row`, () => this.#o(), this.#r.labels.length >= 200), k(`Remove chart row`, () => this.#s(), this.#r.labels.length <= 1), k(`Add chart dataset`, () => this.#c(), this.#r.datasets.length >= 20), k(`Remove chart dataset`, () => this.#l(), this.#r.datasets.length <= 1));
	}
	#o() {
		if (!(this.#r.labels.length >= 200)) {
			this.#r.labels.push(`Label ${this.#r.labels.length + 1}`);
			for (let e of this.#r.datasets) e.values.push(0);
			this.#i(), this.#a();
		}
	}
	#s() {
		if (!(this.#r.labels.length <= 1)) {
			this.#r.labels.pop();
			for (let e of this.#r.datasets) e.values.pop();
			this.#i(), this.#a();
		}
	}
	#c() {
		this.#r.datasets.length >= 20 || (this.#r.datasets.push({
			label: `Dataset ${this.#r.datasets.length + 1}`,
			values: this.#r.labels.map(() => 0)
		}), this.#i(), this.#a());
	}
	#l() {
		this.#r.datasets.length <= 1 || (this.#r.datasets.pop(), this.#i(), this.#a());
	}
};
var p = `http://www.w3.org/2000/svg`;
var m = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	readOnly;
	#f;
	#p;
	#m = [];
	#h;
	constructor(e) {
		x(e.profile, `studio.drawing/canonical`, `drawing`), this.readOnly = S(e), this.#p = parseStudioDrawingDocument(e.value), this.#h = structuredClone(this.#p), this.#a = e.onChange, this.#i = w(e.holder, `Drawing editor`);
		let n = document.createElement(`p`);
		n.textContent = this.readOnly ? `Drawing is read-only.` : `Draw with a pointer, or enter a point and use Add point. Arrow keys move the point; Space adds it and Enter commits the stroke.`, this.#e = document.createElement(`textarea`), this.#e.setAttribute(`aria-label`, `Drawing alternative text`), this.#e.disabled = this.readOnly, this.#e.maxLength = 5e3, this.#e.rows = 3, this.#e.value = this.#p.alt, this.#e.addEventListener(`input`, () => {
			this.#h.alt = this.#e.value, this.#x();
		}), this.#d = E(`Drawing width`, this.#p.width, this.readOnly, 1, 4096, 1), this.#r = E(`Drawing height`, this.#p.height, this.readOnly, 1, 4096, 1), this.#d.addEventListener(`input`, () => this.#b()), this.#r.addEventListener(`input`, () => this.#b()), this.#t = T(`Drawing color token`, `#000000`, this.readOnly), this.#t.maxLength = 127, this.#t.spellcheck = !1, this.#t.addEventListener(`input`, () => this.#N()), this.#l = E(`Drawing stroke width`, 2, this.readOnly, .25, 64, .25), this.#l.addEventListener(`input`, () => this.#N()), this.#u = document.createElementNS(p, `svg`), this.#u.classList.add(`studio-drawing-canvas`), this.#u.setAttribute(`role`, `img`), this.#u.setAttribute(`aria-label`, this.#p.alt), this.#u.setAttribute(`aria-description`, `Arrow keys move the drawing point. Space adds a point. Enter commits and Escape discards the current stroke.`), this.#u.setAttribute(`aria-keyshortcuts`, `ArrowUp ArrowDown ArrowLeft ArrowRight Space Enter Escape`), this.#u.setAttribute(`preserveAspectRatio`, `xMidYMid meet`), this.#u.tabIndex = this.readOnly ? -1 : 0, this.#u.addEventListener(`pointerdown`, (e) => this.#v(e)), this.#u.addEventListener(`pointermove`, (e) => this.#C(e)), this.#u.addEventListener(`pointerup`, (e) => this.#w(e)), this.#u.addEventListener(`pointercancel`, (e) => this.#y(e)), this.#u.addEventListener(`keydown`, (e) => this.#T(e)), this.#o = E(`Drawing point x`, 0, this.readOnly, 0, this.#p.width, 1), this.#s = E(`Drawing point y`, 0, this.readOnly, 0, this.#p.height, 1);
		let r = k(`Add drawing point`, () => this.#g());
		this.#n = k(`Commit drawing stroke`, () => this.#S(), !0);
		let i = k(`Discard current drawing stroke`, () => {
			this.#m = [], this.#A();
		}), a = k(`Remove last drawing stroke`, () => this.#k(), this.#p.strokes.length === 0);
		for (let e of [
			r,
			this.#n,
			i,
			a
		]) e.hidden = this.readOnly;
		this.#c = document.createElement(`p`), this.#c.setAttribute(`aria-live`, `polite`), this.#c.className = `studio-authoring-status`, this.#i.append(n, this.#e, this.#d, this.#r, this.#t, this.#l, this.#u, this.#o, this.#s, r, this.#n, i, a, this.#c), this.#A();
	}
	destroy() {
		this.#i.remove();
	}
	focus() {
		this.#u.focus();
	}
	value() {
		return structuredClone(this.#p);
	}
	#g() {
		if (this.readOnly) return;
		let e = {
			x: Number(this.#o.value),
			y: Number(this.#s.value)
		};
		this.#M(e) ? (this.#_(e), this.#A()) : this.#E();
	}
	#_(e) {
		if (this.#m.length >= 1e4) {
			this.#c.textContent = `A drawing stroke can contain at most 10000 points.`;
			return;
		}
		let t = this.#m.at(-1);
		(t?.x !== e.x || t.y !== e.y) && this.#m.push(e);
	}
	#v(e) {
		if (!(this.readOnly || e.button !== 0)) {
			e.preventDefault(), this.#f = e.pointerId, this.#m = [this.#O(e)];
			try {
				this.#u.setPointerCapture(e.pointerId);
			} catch {}
			this.#A();
		}
	}
	#y(e) {
		e.pointerId === this.#f && (this.#f = void 0, this.#m = [], this.#A());
	}
	#b() {
		this.readOnly || (this.#h.width = Number(this.#d.value), this.#h.height = Number(this.#r.value), this.#x() && (this.#o.max = String(this.#p.width), this.#s.max = String(this.#p.height), this.#o.value = String(A(Number(this.#o.value), 0, this.#p.width)), this.#s.value = String(A(Number(this.#s.value), 0, this.#p.height)), this.#A()));
	}
	#x() {
		if (this.readOnly) return !1;
		try {
			return this.#p = parseStudioDrawingDocument(this.#h), this.#h = structuredClone(this.#p), this.#a?.({
				valid: !0,
				value: this.value()
			}), this.#u.setAttribute(`aria-label`, this.#p.alt), !0;
		} catch {
			return this.#E(), !1;
		}
	}
	#S() {
		if (!(this.readOnly || this.#m.length === 0)) try {
			let e = this.#D(this.#m);
			if (this.#h.strokes = [...this.#p.strokes, e], !this.#x()) return;
			this.#m = [], this.#A();
		} catch {
			this.#E();
		}
	}
	#C(e) {
		e.pointerId === this.#f && (e.preventDefault(), this.#_(this.#O(e)), this.#A());
	}
	#w(e) {
		e.pointerId === this.#f && (e.preventDefault(), this.#_(this.#O(e)), this.#f = void 0, this.#S());
	}
	#T(e) {
		if (this.readOnly) return;
		let t = e.shiftKey ? 10 : 1, n = Number(this.#o.value), r = Number(this.#s.value);
		switch (e.key) {
			case `ArrowLeft`:
				n -= t;
				break;
			case `ArrowRight`:
				n += t;
				break;
			case `ArrowUp`:
				r -= t;
				break;
			case `ArrowDown`:
				r += t;
				break;
			case ` `:
				e.preventDefault(), this.#g();
				return;
			case `Enter`:
				e.preventDefault(), this.#S();
				return;
			case `Escape`:
				e.preventDefault(), this.#m = [], this.#A();
				return;
			default: return;
		}
		e.preventDefault(), this.#o.value = String(A(n, 0, this.#p.width)), this.#s.value = String(A(r, 0, this.#p.height));
	}
	#E() {
		this.#a?.({
			valid: !1,
			value: this.value()
		});
	}
	#D(e) {
		let n = parseStudioDrawingDocument({
			alt: this.#p.alt,
			height: this.#p.height,
			strokes: [{
				color: this.#t.value,
				points: structuredClone(e),
				width: Number(this.#l.value)
			}],
			width: this.#p.width
		}).strokes[0];
		if (n === void 0) throw TypeError(`Drawing stroke is unavailable.`);
		return n;
	}
	#O(e) {
		let t = this.#u.getBoundingClientRect(), n = t.width > 0 ? (e.clientX - t.left) / t.width * this.#p.width : e.offsetX, r = t.height > 0 ? (e.clientY - t.top) / t.height * this.#p.height : e.offsetY;
		return {
			x: A(Number.isFinite(n) ? n : 0, 0, this.#p.width),
			y: A(Number.isFinite(r) ? r : 0, 0, this.#p.height)
		};
	}
	#k() {
		this.readOnly || this.#p.strokes.length === 0 || (this.#h = structuredClone(this.#p), this.#h.strokes.pop(), this.#x() && this.#A());
	}
	#A() {
		this.#u.setAttribute(`viewBox`, `0 0 ${String(this.#p.width)} ${String(this.#p.height)}`), this.#u.replaceChildren();
		for (let e of this.#p.strokes) this.#u.append(this.#j(e));
		if (this.#m.length > 0) try {
			this.#u.append(this.#j(this.#D(this.#m)));
		} catch {}
		this.#n.disabled = this.#m.length === 0, this.#c.textContent = `${String(this.#p.strokes.length)} committed strokes; ${String(this.#m.length)} points in the current stroke.`;
		let e = this.#i.querySelector(`[aria-label="Remove last drawing stroke"]`);
		e !== null && (e.disabled = this.#p.strokes.length === 0);
	}
	#j(e) {
		let t = document.createElementNS(p, `polyline`);
		return t.setAttribute(`fill`, `none`), t.setAttribute(`points`, e.points.map((e) => `${e.x},${e.y}`).join(` `)), t.setAttribute(`stroke`, e.color.startsWith(`#`) ? e.color : `currentColor`), t.setAttribute(`stroke-linecap`, `round`), t.setAttribute(`stroke-linejoin`, `round`), t.setAttribute(`stroke-width`, String(e.width)), t;
	}
	#M(e) {
		try {
			return this.#D([e]), !0;
		} catch {
			return !1;
		}
	}
	#N() {
		if (!this.readOnly) {
			try {
				this.#D(this.#m.length === 0 ? [{
					x: 0,
					y: 0
				}] : this.#m);
			} catch {
				this.#E();
			}
			this.#A();
		}
	}
};
var h = class {
	#e;
	#t;
	readOnly;
	#n;
	#r;
	constructor(e) {
		x(e.profile, `studio.table/canonical`, `table`), this.readOnly = S(e), this.#n = parseStudioTableDocument(e.value), this.#r = structuredClone(this.#n), this.#t = e.onChange, this.#e = w(e.holder, `Table editor`), this.#l();
	}
	destroy() {
		this.#e.remove();
	}
	focus() {
		this.#e.querySelector(`input,textarea,button`)?.focus();
	}
	value() {
		return structuredClone(this.#n);
	}
	#i() {
		if (!(this.readOnly || this.#n.columns.length >= 50)) {
			this.#r = structuredClone(this.#n), this.#r.columns.push(`Column ${String(this.#r.columns.length + 1)}`);
			for (let e of this.#r.rows) e.push(``);
			this.#o() && this.#l();
		}
	}
	#a() {
		this.readOnly || this.#n.rows.length >= 1e3 || (this.#r = structuredClone(this.#n), this.#r.rows.push(this.#r.columns.map(() => ``)), this.#o() && this.#l());
	}
	#o() {
		if (this.readOnly) return !1;
		try {
			return this.#n = parseStudioTableDocument(this.#r), this.#r = structuredClone(this.#n), this.#t?.({
				valid: !0,
				value: this.value()
			}), !0;
		} catch {
			return this.#t?.({
				valid: !1,
				value: this.value()
			}), !1;
		}
	}
	#s() {
		if (!(this.readOnly || this.#n.columns.length <= 1)) {
			this.#r = structuredClone(this.#n), this.#r.columns.pop();
			for (let e of this.#r.rows) e.pop();
			this.#o() && this.#l();
		}
	}
	#c() {
		this.readOnly || this.#n.rows.length === 0 || (this.#r = structuredClone(this.#n), this.#r.rows.pop(), this.#o() && this.#l());
	}
	#l() {
		this.#e.replaceChildren();
		let e = document.createElement(`p`);
		e.textContent = `Table cells are text. HTML and executable content are not interpreted.`;
		let t = T(`Table caption`, this.#r.caption ?? ``, this.readOnly);
		t.maxLength = 500, t.addEventListener(`input`, () => {
			t.value.length === 0 ? delete this.#r.caption : this.#r.caption = t.value, this.#o();
		}), this.#e.append(e, t);
		let n = document.createElement(`table`);
		n.setAttribute(`aria-label`, `Table data`);
		let r = document.createElement(`thead`), i = document.createElement(`tr`);
		i.append(O(`Row`));
		for (let [e, t] of this.#r.columns.entries()) {
			let n = O(`Column ${String(e + 1)}`), r = T(`Table column ${String(e + 1)} heading`, t, this.readOnly);
			r.maxLength = 500, r.addEventListener(`input`, () => {
				this.#r.columns[e] = r.value, this.#o();
			}), n.replaceChildren(r), i.append(n);
		}
		r.append(i), n.append(r);
		let a = document.createElement(`tbody`);
		for (let [e, t] of this.#r.rows.entries()) {
			let n = document.createElement(`tr`), r = document.createElement(`th`);
			r.scope = `row`, r.textContent = String(e + 1), n.append(r);
			for (let [r, i] of t.entries()) {
				let t = document.createElement(`td`), a = document.createElement(`textarea`);
				a.setAttribute(`aria-label`, `Table row ${String(e + 1)}, column ${String(r + 1)}`), a.disabled = this.readOnly, a.maxLength = 5e3, a.rows = 2, a.value = i, a.addEventListener(`input`, () => {
					let t = this.#r.rows[e];
					t !== void 0 && (t[r] = a.value, this.#o());
				}), t.append(a), n.append(t);
			}
			a.append(n);
		}
		if (n.append(a), this.#e.append(n), !this.readOnly) {
			let e = document.createElement(`div`);
			e.className = `studio-authoring-actions`, e.append(k(`Add table row`, () => this.#a(), this.#r.rows.length >= 1e3), k(`Remove last table row`, () => this.#c(), this.#r.rows.length === 0), k(`Add table column`, () => this.#i(), this.#r.columns.length >= 50), k(`Remove last table column`, () => this.#s(), this.#r.columns.length <= 1)), this.#e.append(e);
		}
	}
};
var g = class {
	#e;
	#t;
	#n;
	#r;
	readOnly;
	#i;
	constructor(e) {
		this.readOnly = S(e), this.#i = parseStudioMoneyValue(e.value), this.#r = e.onChange, this.#n = w(e.holder, `Money editor`), this.#e = T(`Exact decimal amount`, this.#i.amount, this.readOnly), this.#e.inputMode = `decimal`, this.#t = T(`Three-letter currency`, this.#i.currency, this.readOnly), this.#t.maxLength = 3, this.#t.autocapitalize = `characters`, this.#e.addEventListener(`input`, () => this.#a()), this.#t.addEventListener(`input`, () => this.#a()), this.#n.append(this.#e, this.#t);
	}
	destroy() {
		this.#n.remove();
	}
	focus() {
		this.#e.focus();
	}
	value() {
		return structuredClone(this.#i);
	}
	#a() {
		if (!this.readOnly) try {
			this.#i = parseStudioMoneyValue({
				amount: this.#e.value,
				currency: this.#t.value.toUpperCase()
			}), this.#r?.({
				valid: !0,
				value: this.value()
			});
		} catch {
			this.#r?.({
				valid: !1,
				value: this.value()
			});
		}
	}
};
var _ = class {
	#e;
	#t;
	#n;
	readOnly;
	#r;
	constructor(e) {
		this.readOnly = S(e), this.#r = v(e.value), this.#t = e.onChange, this.#e = w(e.holder, `Scoped style editor`);
		let t = document.createElement(`p`);
		t.textContent = `Use only self, heading, content, media, or action targets and approved properties.`, this.#n = document.createElement(`textarea`), this.#n.setAttribute(`aria-label`, `Scoped CSS source`), this.#n.disabled = this.readOnly, this.#n.rows = 10, this.#n.value = serializeScopedCss(this.#r), this.#n.addEventListener(`input`, () => this.#i()), this.#e.append(t, this.#n);
	}
	destroy() {
		this.#e.remove();
	}
	focus() {
		this.#n.focus();
	}
	value() {
		return structuredClone(this.#r);
	}
	#i() {
		if (!this.readOnly) try {
			let e = parseScopedCss(this.#n.value);
			compileStudioScopedStyleSheet(`authoring-preview`, e), this.#r = e, this.#t?.({
				valid: !0,
				value: this.value()
			});
		} catch {
			this.#t?.({
				valid: !1,
				value: this.value()
			});
		}
	}
};
function parseScopedCss(e) {
	if (e.length > 1e5) throw RangeError(`Scoped CSS source exceeds 100000 characters.`);
	let t = [], n = /\s*(self|heading|content|media|action)\s*\{([^{}]*)\}\s*/guy, r = 0;
	for (; r < e.length;) {
		n.lastIndex = r;
		let i = n.exec(e);
		if (i?.index !== r) throw TypeError(`Scoped CSS is invalid near character ${r + 1}.`);
		let a = Object.create(null);
		for (let e of (i[2] ?? ``).split(`;`)) {
			if (e.trim().length === 0) continue;
			let t = e.indexOf(`:`);
			if (t < 1) throw TypeError(`Scoped CSS declaration requires property: value.`);
			let n = e.slice(0, t).trim().toLowerCase(), r = e.slice(t + 1).trim();
			if (Object.hasOwn(a, n)) throw TypeError(`Scoped CSS property ${n} is declared twice.`);
			a[n] = r;
		}
		t.push({
			declarations: a,
			target: i[1]
		}), r = n.lastIndex;
	}
	let a = { rules: t };
	return compileStudioScopedStyleSheet(`authoring-preview`, a), a;
}
function serializeScopedCss(e) {
	return e.rules.map((e) => {
		let t = Object.entries(e.declarations).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => `  ${e}: ${t};`).join(`
`);
		return `${e.target} {
${t}
}`;
	}).join(`

`);
}
function v(e) {
	if (!j(e) || !Array.isArray(e.rules)) throw TypeError(`Scoped styles require a structured rule collection.`);
	let t = structuredClone(e);
	return compileStudioScopedStyleSheet(`authoring-preview`, t), t;
}
function y(e) {
	if (typeof e != `string` || e.length > 1e6) throw RangeError(`Source text exceeds its 1000000-character limit.`);
	return e;
}
function b(e) {
	switch (e) {
		case `studio.source/code`: return `code`;
		case `studio.source/latex`: return `latex`;
		case `studio.source/mermaid`: return `mermaid`;
		default: throw TypeError(`Unknown Studio source profile "${String(e)}".`);
	}
}
function x(e, t, n) {
	if (e !== void 0 && e !== t) throw TypeError(`Unknown Studio ${n} profile "${e}".`);
}
function S(e) {
	return e.readOnly === !0 || e.binding !== void 0 && e.binding.source.kind !== `static-value`;
}
function C(e) {
	if (e !== void 0) {
		if (e === `studio.rich-text/documentation` || e === `studio.rich-text/marketing` || e === `studio.rich-text/portable`) return e;
		throw TypeError(`Unknown Studio rich-text profile "${e}".`);
	}
}
function w(e, t) {
	let n = document.createElement(`section`);
	return n.className = `studio-authoring-control`, n.setAttribute(`aria-label`, t), e.append(n), n;
}
function T(e, t, n) {
	let r = document.createElement(`input`);
	return r.type = `text`, r.setAttribute(`aria-label`, e), r.disabled = n, r.value = t, r;
}
function E(e, t, n, r, i, a) {
	let o = document.createElement(`input`);
	return o.type = `number`, o.setAttribute(`aria-label`, e), o.disabled = n, o.max = String(i), o.min = String(r), o.step = String(a), o.value = String(t), o;
}
function D(e, t, n, r) {
	let i = document.createElement(`select`);
	i.setAttribute(`aria-label`, e), i.disabled = r;
	for (let e of t) {
		let t = document.createElement(`option`);
		t.value = e, t.textContent = e, t.selected = e === n, i.append(t);
	}
	return i;
}
function O(e) {
	let t = document.createElement(`th`);
	return t.scope = `col`, t.textContent = e, t;
}
function k(e, t, n = !1) {
	let r = document.createElement(`button`);
	return r.type = `button`, r.textContent = e, r.setAttribute(`aria-label`, e), r.disabled = n, r.addEventListener(`click`, t), r;
}
function A(e, t, n) {
	return Math.min(n, Math.max(t, e));
}
function j(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
// node_modules/@kumwe/studio/dist/resource-authoring-control.js
function mountStudioResourceBindingControl(t) {
	return new e$1(t);
}
function isStudioResourceReference(e) {
	return !u(e) || !s(e, [
		`id`,
		`kind`,
		`resourceType`
	]) ? !1 : e.kind === `resource-reference` && d(e.id) && l(e.resourceType);
}
var e$1 = class {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s;
	#c;
	#l;
	#u;
	#d;
	#f;
	#p;
	readOnly;
	#m;
	#h;
	#g;
	#_ = !1;
	#v = [];
	#y;
	#b = 0;
	#x;
	constructor(e) {
		this.readOnly = e.readOnly || i(e.binding), this.#h = o(e.binding), this.#r = document.createElement(`section`), this.#r.className = `studio-resource-binding-control`, this.#r.setAttribute(`aria-label`, `Resource browser for ${e.label}`), this.#a = e.onChange, this.#u = e.service, this.#p = a(e.service.resourceTypes), this.#n = document.createElement(`p`), this.#n.className = `studio-resource-current`, this.#n.setAttribute(`aria-live`, `polite`), this.#f = document.createElement(`select`), this.#f.setAttribute(`aria-label`, `Resource type`);
		for (let e of this.#p) {
			let t = document.createElement(`option`);
			t.value = e.id, t.textContent = r(e.label), t.selected = e.id === this.#h?.resourceType, this.#f.append(t);
		}
		this.#f.disabled = this.#p.length === 0, this.#f.addEventListener(`change`, () => this.#E()), this.#c = document.createElement(`input`), this.#c.type = `search`, this.#c.maxLength = 160, this.#c.setAttribute(`aria-label`, `Search authorized resources`), this.#c.disabled = this.#p.length === 0, this.#c.addEventListener(`input`, () => this.#O()), this.#c.addEventListener(`keydown`, (e) => {
			e.key === `Enter` && (e.preventDefault(), this.#D(void 0, !1));
		}), this.#l = t(`Search resources`, () => {
			this.#D(void 0, !1);
		}), this.#l.disabled = this.#p.length === 0, this.#e = t(`Cancel resource search`, () => this.#S(!0)), this.#e.hidden = !0, this.#s = t(`Retry resource search`, () => {
			let e = this.#x;
			e !== void 0 && this.#D(e.cursor, e.cursor !== void 0);
		}), this.#s.hidden = !0, this.#t = t(`Clear selected resource`, () => this.#C()), this.#t.disabled = this.readOnly || this.#h === void 0, this.#d = document.createElement(`p`), this.#d.className = `studio-resource-status`, this.#d.setAttribute(`aria-live`, `polite`), this.#d.textContent = this.#p.length === 0 ? `No authorized resource types are available.` : `Enter a search term or browse all authorized resources.`, this.#o = document.createElement(`ul`), this.#o.className = `studio-resource-results`, this.#o.setAttribute(`aria-label`, `Authorized resource results`), this.#i = t(`Load more resources`, () => {
			this.#y !== void 0 && this.#D(this.#y, !0);
		}), this.#i.hidden = !0;
		let n = document.createElement(`div`);
		n.className = `studio-resource-search`, n.append(this.#f, this.#c, this.#l, this.#e, this.#s), this.#r.append(this.#n, n, this.#d, this.#o, this.#i, this.#t), e.holder.append(this.#r), this.#w(e.binding, e.multiple);
	}
	current() {
		return this.#h === void 0 ? void 0 : structuredClone(this.#h);
	}
	destroy() {
		this.#_ = !0, this.#S(!1), this.#r.remove();
	}
	focus() {
		this.#c.focus();
	}
	#S(e) {
		this.#g !== void 0 && (clearTimeout(this.#g), this.#g = void 0), this.#m?.abort(), this.#m = void 0, this.#b += 1, this.#A(!1), e && !this.#_ && (this.#d.textContent = `Resource search cancelled.`);
	}
	#C() {
		this.readOnly || this.#h === void 0 || (this.#h = void 0, this.#t.disabled = !0, this.#n.textContent = `No resource selected.`, this.#a?.({}));
	}
	#w(e, t) {
		this.#h === void 0 ? e === void 0 ? this.#n.textContent = `No resource selected.` : this.#n.textContent = `This ${e.source.kind} binding is host-managed.` : this.#n.textContent = `Selected ${this.#h.resourceType}: ${this.#h.id}.`, this.readOnly && this.#n.append(document.createTextNode(` Selection is read-only${t ? ` for this collection port` : ``}.`));
	}
	#T() {
		let e = this.#v.map((e) => {
			let n = document.createElement(`li`), i = r(e.label), a = document.createElement(`span`);
			return a.textContent = `${i} (${e.id})`, n.append(a), this.readOnly || n.append(t(this.#h?.id === e.id && this.#h.resourceType === e.resourceType ? `Selected ${i}` : this.#h === void 0 ? `Select ${i}` : `Replace with ${i}`, () => this.#k(e), this.#h?.id === e.id && this.#h.resourceType === e.resourceType)), n;
		});
		this.#o.replaceChildren(...e), this.#i.hidden = this.#y === void 0;
	}
	#E() {
		this.#S(!1), this.#v = [], this.#y = void 0, this.#x = void 0, this.#T(), this.#d.textContent = `Enter a search term or browse all authorized resources.`;
	}
	async #D(e, t) {
		if (this.#_ || this.#f.value === ``) return;
		this.#S(!1);
		let r = new AbortController();
		this.#m = r;
		let i = ++this.#b, a = {
			...e === void 0 ? {} : { cursor: e },
			limit: 20,
			resourceType: this.#f.value,
			...this.#c.value === `` ? {} : { search: this.#c.value }
		};
		Object.freeze(a), this.#x = a, this.#s.hidden = !0, this.#d.textContent = t ? `Loading more authorized resources…` : `Searching…`, this.#A(!0);
		try {
			let e = parseStudioResourceSearchPage(await this.#u.search(a, r.signal), a);
			if (r.signal.aborted || this.#_ || i !== this.#b) return;
			this.#v = t ? n(this.#v, e.items) : e.items, this.#y = e.nextCursor, this.#x = void 0, this.#T(), this.#d.textContent = this.#v.length === 0 ? `No authorized resources match this search.` : `${this.#v.length} authorized resource${this.#v.length === 1 ? `` : `s`} shown.`;
		} catch {
			if (r.signal.aborted || this.#_ || i !== this.#b) return;
			this.#s.hidden = !1, this.#d.textContent = `Resource search is unavailable. No selection was changed.`;
		} finally {
			i === this.#b && (this.#m = void 0, this.#A(!1));
		}
	}
	#O() {
		this.#g !== void 0 && clearTimeout(this.#g), this.#g = setTimeout(() => {
			this.#g = void 0, this.#D(void 0, !1);
		}, 300);
	}
	#k(e) {
		this.readOnly || (this.#h = {
			id: e.id,
			kind: `resource-reference`,
			resourceType: e.resourceType
		}, this.#t.disabled = !1, this.#n.textContent = `Selected ${e.resourceType}: ${e.id}.`, this.#T(), this.#a?.({ source: structuredClone(this.#h) }));
	}
	#A(e) {
		this.#e.hidden = !e, this.#l.disabled = this.#p.length === 0, this.#f.disabled = this.#p.length === 0, this.#c.disabled = this.#p.length === 0, this.#i.disabled = e, this.#o.setAttribute(`aria-busy`, String(e));
	}
};
function t(e, t, n = !1) {
	let r = document.createElement(`button`);
	return r.type = `button`, r.textContent = e, r.setAttribute(`aria-label`, e), r.disabled = n, r.addEventListener(`click`, t), r;
}
function n(e, t) {
	let n = new Set(e.map((e) => `${e.resourceType} ${e.id}`));
	for (let e of t) {
		let t = `${e.resourceType} ${e.id}`;
		if (n.has(t)) throw TypeError(`Resource search repeated an existing item.`);
		n.add(t);
	}
	return [...e, ...t];
}
function r(e) {
	return e.defaultMessage ?? e.key;
}
function i(e) {
	return e !== void 0 && e.source.kind !== `resource-reference`;
}
function parseStudioResourceSearchPage(e, t) {
	if (!u(e) || !s(e, [`items`, `nextCursor`]) || !Array.isArray(e.items)) throw TypeError(`Resource search returned an invalid page.`);
	if (e.items.length > t.limit) throw RangeError(`Resource search returned too many items.`);
	let n = e.items.map((e) => function(e, t) {
		if (!u(e) || !s(e, [
			`id`,
			`label`,
			`resourceType`
		]) || !d(e.id) || e.resourceType !== t || !c(e.label)) throw TypeError(`Resource search returned an invalid item.`);
		return {
			id: e.id,
			label: structuredClone(e.label),
			resourceType: t
		};
	}(e, t.resourceType));
	if (new Set(n.map((e) => `${e.resourceType} ${e.id}`)).size !== n.length) throw TypeError(`Resource search returned duplicate items.`);
	let r = e.nextCursor;
	if (r !== void 0 && (typeof r != `string` || r.length === 0 || r.length > 500)) throw TypeError(`Resource search returned an invalid cursor.`);
	return {
		items: n,
		...r === void 0 ? {} : { nextCursor: r }
	};
}
function a(e) {
	if (e.length > 100) throw RangeError(`Resource type inventory exceeds 100 entries.`);
	let t = /* @__PURE__ */ new Set();
	return e.map((e) => {
		if (!u(e) || !s(e, [`id`, `label`]) || !l(e.id) || !c(e.label) || t.has(e.id)) throw TypeError(`Resource type inventory is invalid or duplicated.`);
		return t.add(e.id), structuredClone(e);
	});
}
function o(e) {
	if (e?.source.kind === `resource-reference`) {
		if (!isStudioResourceReference(e.source)) throw TypeError(`Resource binding is not canonical.`);
		return structuredClone(e.source);
	}
}
function s(e, t) {
	let n = Object.keys(e);
	return n.length <= t.length && n.every((e) => t.includes(e));
}
function c(e) {
	return !u(e) || !s(e, [`key`, `defaultMessage`]) || !l(e.key) ? !1 : e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length >= 1 && e.defaultMessage.length <= 500;
}
function l(e) {
	return typeof e == `string` && e.length <= 160 && /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u.test(e);
}
function u(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function d(e) {
	return typeof e == `string` && e.length <= 240 && ![
		`__proto__`,
		`prototype`,
		`constructor`
	].includes(e) && /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u.test(e);
}
// node_modules/@kumwe/studio/dist/kumwe-studio.js
var e;
var ir = {
	all: `studio.shell/library-all`,
	layout: `studio.shell/library-layout`,
	media: `studio.shell/library-media`,
	patterns: `studio.shell/patterns-heading`
};
var ar = [
	CORE_PRODUCTION_BLOCK_TYPES.image,
	CORE_PRODUCTION_BLOCK_TYPES.gallery,
	CORE_PRODUCTION_BLOCK_TYPES.video,
	CORE_PRODUCTION_BLOCK_TYPES.audio,
	CORE_PRODUCTION_BLOCK_TYPES.icon,
	CORE_PRODUCTION_BLOCK_TYPES.attachment,
	CORE_PRODUCTION_BLOCK_TYPES.embed,
	CORE_PRODUCTION_BLOCK_TYPES.drawing
];
var W = [
	CORE_PRODUCTION_BLOCK_TYPES.heading,
	CORE_PRODUCTION_BLOCK_TYPES.richText,
	CORE_PRODUCTION_BLOCK_TYPES.image,
	CORE_PRODUCTION_BLOCK_TYPES.callToAction,
	CORE_PRODUCTION_BLOCK_TYPES.section,
	CORE_PRODUCTION_BLOCK_TYPES.divider
];
var or = /* @__PURE__ */ new Map([
	[CORE_PRODUCTION_BLOCK_TYPES.callToAction, `studio.shell/library-button-keywords`],
	[CORE_PRODUCTION_BLOCK_TYPES.image, `studio.shell/library-image-keywords`],
	[CORE_PRODUCTION_BLOCK_TYPES.richText, `studio.shell/library-rich-text-keywords`]
]);
var KumweStudioElement = class extends i$20 {
	static properties = {
		announcement: {
			attribute: !1,
			state: !0
		},
		authoringControlRegistry: { attribute: !1 },
		canvasDirectManipulation: {
			attribute: !1,
			state: !0
		},
		canvasGeometry: {
			attribute: !1,
			state: !0
		},
		commandSession: { attribute: !1 },
		configuration: { attribute: !1 },
		contentModel: { attribute: !1 },
		designControls: { attribute: !1 },
		document: { attribute: !1 },
		inspectorMode: { attribute: !1 },
		entryValues: { attribute: !1 },
		focusedEntryNodeId: {
			attribute: !1,
			state: !0
		},
		hoveredNodeId: {
			attribute: !1,
			state: !0
		},
		libraryOpen: {
			attribute: !1,
			state: !0
		},
		libraryQuery: {
			attribute: !1,
			state: !0
		},
		libraryFilter: {
			attribute: !1,
			state: !0
		},
		activePane: {
			attribute: !1,
			state: !0
		},
		localCanvasContext: { attribute: !1 },
		localCanvasState: {
			attribute: !1,
			state: !0
		},
		messages: { attribute: !1 },
		patterns: { attribute: !1 },
		paletteFilter: {
			attribute: !1,
			state: !0
		},
		paletteOpen: {
			attribute: !1,
			state: !0
		},
		panelScopeId: {
			attribute: !1,
			state: !0
		},
		panelView: {
			attribute: !1,
			state: !0
		},
		pendingInsertDestination: {
			attribute: !1,
			state: !0
		},
		previewBinding: { attribute: !1 },
		previewState: {
			attribute: !1,
			state: !0
		},
		resourceSearchService: { attribute: !1 },
		selectedNodeId: {
			attribute: !1,
			state: !0
		},
		siteDesign: { attribute: !1 },
		siteView: {
			attribute: !1,
			state: !0
		},
		theme: { attribute: !1 },
		viewports: { attribute: !1 }
	};
	static styles = i$19`
    :host {
      --studio-border: #d7dce2;
      --studio-panel: #f7f8fa;
      --studio-primary: #3157d5;
      color: #18202a;
      display: block;
      font:
        400 0.9375rem/1.45 system-ui,
        sans-serif;
      min-height: 30rem;
    }

    .workspace {
      display: grid;
      grid-template-columns:
        minmax(10rem, 13rem) minmax(18rem, 1fr) minmax(11rem, 15rem)
        minmax(12rem, 16rem);
      min-height: inherit;
    }

    .panel,
    .canvas {
      border: 1px solid var(--studio-border);
      min-inline-size: 0;
      padding: 1rem;
    }

    .panel {
      background: var(--studio-panel);
    }

    h2 {
      font-size: 0.8125rem;
      letter-spacing: 0.05em;
      margin: 0 0 0.75rem;
      text-transform: uppercase;
    }

    button {
      background: white;
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      color: inherit;
      cursor: pointer;
      font: inherit;
      padding: 0.5rem 0.625rem;
      text-align: left;
    }

    button:disabled {
      cursor: not-allowed;
      opacity: 0.55;
    }

    button:focus-visible {
      outline: 0.1875rem solid color-mix(in srgb, var(--studio-primary), transparent 55%);
      outline-offset: 0.125rem;
    }

    /* The structure panel's focused row is its cursor: after a pointer-driven
       layer change the row is focused by script, which the platform does not
       paint as :focus-visible, so it carries the same dashed focused
       indicator the page shows for it. */
    button.outline-entry:focus:not(:focus-visible) {
      outline: 0.125rem dashed var(--studio-primary);
      outline-offset: -0.125rem;
    }

    button[aria-pressed='true'] {
      border-color: var(--studio-primary);
      box-shadow: inset 0.1875rem 0 0 var(--studio-primary);
    }

    .palette,
    .tree {
      display: grid;
      gap: 0.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .toolbar {
      display: flex;
      gap: 0.5rem;
      justify-content: flex-end;
      margin-bottom: 1rem;
    }

    .command-palette-toggle {
      font-size: 0.8125rem;
      margin-bottom: 0.75rem;
      padding: 0.375rem 0.5rem;
    }

    .command-palette {
      background: var(--studio-panel);
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      display: grid;
      gap: 0.5rem;
      margin-bottom: 1rem;
      padding: 0.75rem;
    }

    .command-palette input {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      box-sizing: border-box;
      font: inherit;
      inline-size: 100%;
      min-inline-size: 0;
      padding: 0.5rem 0.625rem;
    }

    .command-palette .hint {
      margin: 0;
    }

    .command-results {
      display: grid;
      gap: 0.375rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .command-empty {
      color: #5d6671;
      margin: 0;
    }

    .canvas-chip {
      touch-action: none;
    }

    .drop-indicator {
      border: 1px dashed var(--studio-primary);
      border-radius: 0.375rem;
      font-weight: 550;
      margin: 0 0 0.75rem;
      padding: 0.375rem 0.5rem;
    }

    .node-children {
      border-inline-start: 1px solid var(--studio-border);
      margin: 0.5rem 0 0 0.75rem;
      padding-inline-start: 0.75rem;
    }

    .empty {
      color: #5d6671;
      padding: 3rem 1rem;
      text-align: center;
    }

    .hint {
      color: #5d6671;
      font-size: 0.75rem;
      margin: 0 0 0.75rem;
      overflow-wrap: anywhere;
    }

    .unresolved {
      background: #fbe9e9;
      border: 1px solid #e5b6b6;
      border-radius: 0.25rem;
      color: #7c1d1d;
      font-size: 0.75rem;
      padding: 0 0.25rem;
    }

    .canvas-add-zones button {
      font-size: 0.8125rem;
      padding: 0.375rem 0.5rem;
    }

    .viewport-switcher {
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      margin-bottom: 0.75rem;
    }

    .viewport-switcher button {
      font-size: 0.8125rem;
      padding: 0.375rem 0.5rem;
    }

    .preview-region {
      background: white;
      border: 0;
      border-radius: 0;
      display: flex;
      flex: 1 0 auto;
      flex-direction: column;
      margin: 0;
      padding: 0;
    }

    .preview-status {
      background: #f6f8fb;
      border-block-end: 1px solid var(--studio-border);
      color: var(--studio-muted, #5d6671);
      font-size: 0.75rem;
      margin: 0;
      padding: 0.25rem 0.75rem;
    }

    .preview-surface-slot {
      display: block;
      max-inline-size: 100%;
      overflow: visible;
    }

    .preview-stage {
      flex: 1 0 auto;
      isolation: isolate;
      overflow: auto;
      position: relative;
    }

    .preview-stage:focus-visible {
      outline: 0.1875rem solid color-mix(in srgb, var(--studio-primary), transparent 55%);
      outline-offset: 0.125rem;
    }

    .preview-surface-slot::slotted(iframe) {
      border: 0;
      display: block;
      inline-size: 100%;
      min-block-size: 20rem;
    }

    .preview-canvas-overlay {
      inset-block-start: 0;
      inset-inline-start: 0;
      max-inline-size: none;
      overflow: hidden;
      pointer-events: none;
      position: absolute;
      z-index: 1;
    }

    .preview-canvas-region {
      fill: transparent;
      pointer-events: all;
      stroke: transparent;
      stroke-width: 2;
      vector-effect: non-scaling-stroke;
    }

    .preview-canvas-overlay[data-interactive='false'] .preview-canvas-region {
      pointer-events: none;
    }

    .preview-canvas-overlay[data-interactive='true'] {
      pointer-events: auto;
    }

    /* Let pointer events reach shared areas between page hit targets. */
    .local-canvas-region[data-shared] .preview-canvas-overlay {
      pointer-events: none;
    }
    .preview-canvas-add-zone circle {
      pointer-events: all;
    }

    .canvas-edit-toggle {
      margin: 0;
    }

    .preview-canvas-region[data-hovered='true'] {
      fill: color-mix(in srgb, var(--studio-primary), transparent 92%);
      stroke: color-mix(in srgb, var(--studio-primary), transparent 35%);
    }

    .preview-canvas-region[data-focused='true'] {
      stroke: var(--studio-primary);
      stroke-dasharray: 6 4;
      stroke-width: 2;
    }

    /* Selection keeps its solid stroke while the entry also holds focus. */
    .preview-canvas-region[data-selected='true'] {
      fill: color-mix(in srgb, var(--studio-primary), transparent 88%);
      stroke: var(--studio-primary);
      stroke-dasharray: none;
      stroke-width: 3;
    }

    .preview-canvas-drop-indicator {
      fill: color-mix(in srgb, var(--studio-primary), transparent 72%);
      pointer-events: none;
      stroke: var(--studio-primary);
      stroke-width: 2;
      vector-effect: non-scaling-stroke;
    }

    .preview-canvas-status {
      background: white;
      border: 1px dashed var(--studio-primary);
      border-radius: 0.375rem;
      font-size: 0.8125rem;
      font-weight: 550;
      margin: 0.5rem 0 0;
      padding: 0.375rem 0.5rem;
    }

    .breadcrumb ol {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      list-style: none;
      margin: 0 0 0.75rem;
      padding: 0;
    }

    .breadcrumb li + li::before {
      content: '\\203A';
      margin-inline-end: 0.375rem;
    }

    .breadcrumb button {
      font-size: 0.8125rem;
      padding: 0.25rem 0.375rem;
    }

    .breadcrumb-current {
      font-weight: 550;
    }

    .diagnostics {
      grid-column: 1 / -1;
    }

    .diagnostics-list {
      display: grid;
      gap: 0.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .diagnostics-empty {
      color: #5d6671;
      margin: 0;
    }

    .diagnostic-severity {
      font-size: 0.75rem;
      font-weight: 550;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .diagnostic-severity::after {
      content: ':';
    }

    .statusbar {
      align-items: center;
      border: 1px solid var(--studio-border);
      display: flex;
      gap: 0.5rem;
      grid-column: 1 / -1;
      padding: 0.5rem 1rem;
    }

    .save-state[data-dirty='true'] {
      color: #7c4a03;
    }

    .assistive {
      block-size: 1px;
      clip-path: inset(50%);
      inline-size: 1px;
      margin: -1px;
      overflow: hidden;
      padding: 0;
      position: absolute;
      white-space: nowrap;
    }

    dl {
      display: grid;
      gap: 0.75rem;
      margin: 0;
    }

    dt {
      color: #5d6671;
      font-size: 0.75rem;
      text-transform: uppercase;
    }

    dd {
      margin: 0.125rem 0 0;
      overflow-wrap: anywhere;
    }

    .inspector-section {
      margin-top: 1rem;
    }

    .inspector-section h3 {
      font-size: 0.75rem;
      letter-spacing: 0.05em;
      margin: 0 0 0.5rem;
      text-transform: uppercase;
    }

    .inspector-rows {
      display: grid;
      gap: 0.5rem;
      list-style: none;
      margin: 0 0 0.5rem;
      padding: 0;
    }

    .inspector-row {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
    }

    .inspector-authoring-row {
      display: grid;
      gap: 0.375rem;
    }

    .inspector-authoring-control,
    .inspector-resource-control {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      min-inline-size: 0;
      overflow: auto;
      padding: 0.5rem;
    }

    .inspector-authoring-control :is(input, select, textarea, button),
    .inspector-resource-control :is(input, select, textarea, button) {
      font: inherit;
      max-inline-size: 100%;
    }

    .inspector-authoring-control textarea {
      box-sizing: border-box;
      inline-size: 100%;
    }

    .studio-resource-search {
      display: grid;
      gap: 0.375rem;
      grid-template-columns: minmax(0, 1fr);
    }

    .studio-resource-current,
    .studio-resource-status {
      color: #5d6671;
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }

    .studio-resource-results {
      display: grid;
      gap: 0.375rem;
      list-style: none;
      padding: 0;
    }

    .studio-resource-results li {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      justify-content: space-between;
      overflow-wrap: anywhere;
    }

    .inspector-name {
      font-size: 0.8125rem;
      font-weight: 550;
      overflow-wrap: anywhere;
    }

    .inspector input {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      flex: 1 1 6rem;
      font: inherit;
      min-inline-size: 0;
      padding: 0.375rem 0.5rem;
    }

    .inspector input:disabled {
      background: var(--studio-panel);
      cursor: not-allowed;
      opacity: 0.55;
    }

    .inspector select {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      flex: 1 1 6rem;
      font: inherit;
      min-inline-size: 0;
      padding: 0.375rem 0.5rem;
    }

    .inspector select:disabled {
      background: var(--studio-panel);
      cursor: not-allowed;
      opacity: 0.55;
    }

    .inspector textarea {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      flex: 1 1 6rem;
      font: inherit;
      min-block-size: 3rem;
      min-inline-size: 0;
      padding: 0.375rem 0.5rem;
      resize: vertical;
    }

    .inspector-binding-model {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      display: grid;
      gap: 0.375rem;
      padding: 0.5rem;
    }

    .inspector-binding-control {
      align-items: center;
      background: white;
      border-inline-start: 0.1875rem solid var(--studio-border);
      display: grid;
      flex-basis: 100%;
      gap: 0.25rem;
      padding: 0.375rem 0.5rem;
    }

    .inspector-binding-control > :is(input, select, textarea) {
      inline-size: 100%;
    }

    .inspector-binding-path,
    .inspector-binding-status {
      color: #5d6671;
      flex-basis: 100%;
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }

    .inspector-provenance {
      color: #5d6671;
      flex-basis: 100%;
      font-size: 0.75rem;
    }

    .outline-slot-label {
      color: #5d6671;
      display: block;
      font-size: 0.75rem;
      margin: 0.25rem 0;
    }

    .inspector button {
      font-size: 0.8125rem;
      padding: 0.375rem 0.5rem;
    }

    .inspector-binding-value {
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }

    .inspector-empty {
      color: #5d6671;
      margin: 0 0 0.5rem;
    }

    @media (max-width: 60rem) {
      .workspace {
        grid-template-columns: minmax(16rem, 1fr);
      }
    }

    ${canvasWorkspaceStyles}
    ${mapStyles}
    ${inspectorStyles}
    ${mediaStyles}
    ${sectionColumnStyles}
    ${builderStyles}
    .workspace[hidden] {
      display: none;
    }
    .region-workspace {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr);
      block-size: var(--studio-workspace-height, clamp(32rem, 74vh, 62rem));
    }
    .region-workspace:has([role='alert']) {
      grid-template-rows: auto auto minmax(0, 1fr);
    }
    .region-workspace > kumwe-studio {
      --studio-workspace-height: 100%;
      min-block-size: 0;
      min-inline-size: 0;
    }
    .region-toolbar,
    .region-heading {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      flex-wrap: wrap;
    }
    .region-heading {
      font: inherit;
      font-size: 0.92rem;
      font-weight: 550;
      margin: 0;
      color: var(--studio-primary);
    }
    .region-toolbar {
      padding: 0.5rem 0.875rem;
      border-block-end: 1px solid var(--studio-border);
      background: var(--studio-panel);
      font-size: 0.82rem;
      color: var(--studio-muted);
    }
    .region-toolbar button {
      margin-inline-start: auto;
      padding: 0.45rem 1rem;
      background: var(--studio-primary);
      color: white;
      border: 0;
    }
    .region-workspace > [role='alert'] {
      margin: 0.25rem 1rem;
      color: #942317;
    }
    ${sitePanelStyles}
    ${siteControlStyles}
    ${siteTypographyStyles}

    /* SR-019: no chrome motion is essential, so a reduced-motion preference
       zeroes every animation and transition the shell declares now or later. */
    @media (prefers-reduced-motion: reduce) {
      :host,
      *,
      *::before,
      *::after {
        animation-delay: 0s !important;
        animation-duration: 0s !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        transition-delay: 0s !important;
        transition-duration: 0s !important;
      }
    }
  `;
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o = /* @__PURE__ */ new Map();
	#s = Promise.resolve();
	#c = /* @__PURE__ */ new Map();
	#l = new StudioAuthoringControlRegistry();
	#u = !1;
	#d = 0;
	#f;
	#p = createCoreProductionBlockDefinitions();
	#m = createCoreProductionPatterns();
	#h = [];
	#g;
	#_ = !1;
	#v = !1;
	#y = !1;
	#b;
	#x;
	#S;
	#C;
	#w;
	#T = !1;
	#E = (e) => {
		e.key === `Escape` && (this.#g !== void 0 || this.#j !== void 0 || this.#M !== void 0) && this.#X() && (e.preventDefault(), e.stopPropagation());
	};
	#D = [];
	#O;
	#k;
	#A;
	#j;
	#M;
	#N;
	#P = !1;
	#F = [];
	#I;
	#L = /* @__PURE__ */ new Map();
	#R;
	#z = ``;
	constructor() {
		super(), this.libraryQuery = ``, this.libraryFilter = `all`, this.activePane = `canvas`, this.libraryOpen = !0, this.panelView = `structure`, this.panelScopeId = void 0, this.pendingInsertDestination = void 0;
	}
	get activeViewport() {
		let e = this.#et();
		if (e.length === 0) return;
		let t = e.find((e) => e.id === this.#i), n = e.find((e) => e.id === this.configuration?.session.preview.initialViewport);
		return t ?? n ?? e.find((e) => e.base) ?? e[0];
	}
	get stateVersion() {
		return this.#R?.stateVersion ?? 0;
	}
	get dirty() {
		return this.#R?.dirty ?? !1;
	}
	get diagnostics() {
		return [...this.#h, ...this.#c.values()].map((e) => structuredClone(e));
	}
	get selection() {
		return this.#R?.selection ?? [];
	}
	get authoringReady() {
		return this.#s;
	}
	get canvasReady() {
		return this.#t?.ready ?? Promise.resolve();
	}
	get sessionMode() {
		return this.#R?.mode;
	}
	execute(e) {
		if (this.configuration?.session.sessionState === `read-only`) {
			let e = `The current Studio session is read-only.`;
			throw this.#K(`studio.shell/announce-conflict`, { message: e }), Error(e);
		}
		let t = this.#R, n;
		if (t === void 0) throw Error(`Load a blueprint document before executing a command.`);
		try {
			n = t.execute(e);
		} catch (e) {
			throw e instanceof StudioCommandError && sr.has(e.code) ? this.#K(`studio.shell/announce-conflict`, { message: e.message }) : this.#K(`studio.shell/announce-command-failed`, { message: e instanceof Error ? e.message : String(e) }), e;
		}
		return this.#q(n), this.selectedNodeId = t.selection[0], this.#oe({
			command: e,
			document: n,
			source: `command`
		}), this.#$i(), n;
	}
	revealInspector() {
		let e = this.#Di();
		this.activePane = `inspector`, this.panelView = `details`, e && this.updateComplete.then(() => {
			this.panelView === `details` && this.#Oi();
		});
	}
	selectNode(e) {
		let t = this.#R;
		if (t === void 0) throw Error(`Load a blueprint document before selecting a node.`);
		e === void 0 ? t.clearSelection() : t.select([e]), e !== this.selectedNodeId && this.#Oe(), this.selectedNodeId = e, this.#A?.selectNode(e);
	}
	markSaved(e, t) {
		let n = this.#R;
		n !== void 0 && (n.markSaved(e ?? n.savedRevision, t), this.#q(n.document), this.#$i());
	}
	refreshPreviewGeometry() {
		this.#A?.refreshGeometry(), this.#t?.refreshGeometry();
	}
	teardownPreview(e) {
		this.#A !== void 0 && (this.#ft(`studio.shell/announce-preview-torn-down`, { reason: e }), this.#A.teardown(e));
	}
	disconnectedCallback() {
		this.siteDesign?.removeEventListener(`update`, this.#Ht), this.#Ri(), this.#vn(), this.#Tn(), this.ownerDocument.removeEventListener(`keydown`, this.#E, !0), this.teardownPreview(`studio.preview/surface-disconnected`), super.disconnectedCallback();
	}
	connectedCallback() {
		super.connectedCallback(), this.siteDesign?.addEventListener(`update`, this.#Ht), this.ownerDocument.addEventListener(`keydown`, this.#E, !0), this.requestUpdate();
	}
	notifyPreviewMessage(e) {
		e.type === `studio.preview/reload` ? this.#ft(`studio.shell/announce-preview-reloaded`, { reason: e.payload.reason }) : e.type === `studio.preview/teardown` && this.#ft(`studio.shell/announce-preview-torn-down`, { reason: e.payload.reason });
	}
	redo() {
		let e = this.#R;
		if (this.#he() || e?.canRedo !== !0) return this.document;
		this.#Z();
		let t = e.redo();
		return this.#q(t), this.selectedNodeId = e.selection[0], this.#oe({
			command: null,
			document: t,
			source: `redo`
		}), this.#$i(), this.#K(`studio.shell/announce-redid`), t;
	}
	undo() {
		let e = this.#R;
		if (this.#he() || e?.canUndo !== !0) return this.document;
		this.#Z();
		let t = e.undo();
		return this.#q(t), this.selectedNodeId = e.selection[0], this.#oe({
			command: null,
			document: t,
			source: `undo`
		}), this.#$i(), this.#K(`studio.shell/announce-undid`), t;
	}
	willUpdate(e) {
		e.has(`siteDesign`) && (e.get(`siteDesign`)?.removeEventListener(`update`, this.#Ht), this.isConnected && this.siteDesign?.addEventListener(`update`, this.#Ht), this.siteView = void 0), (this.#M?.cancelled === !1 || this.#j?.map !== void 0) && (e.has(`document`) || e.has(`configuration`) || e.has(`commandSession`) || e.has(`patterns`)) && this.#X(), (e.has(`viewports`) || e.has(`theme`)) && (this.#i = void 0), this.#Ci(), e.has(`inspectorMode`) && this.inspectorMode !== void 0 && (this.activePane = this.inspectorMode === `blueprint` ? `canvas` : `inspector`);
		let t = e;
		if (t.has(`selectedNodeId`) && (this.#wt = `heading`, this.#Gn !== this.selectedNodeId && (this.#Gn = void 0), this.#Tt = `content`), (this.panelView !== `details` || this.#li.at(-1)?.child !== this.selectedNodeId) && (this.#li = []), (this.#C !== void 0 || e.has(`inspectorMode`)) && (this.#mi = !1), t.has(`activePane`) || e.has(`inspectorMode`) && this.inspectorMode !== void 0) {
			let t = this.panelView;
			this.activePane === `outline` ? this.panelView = `structure` : this.activePane === `inspector` ? this.panelView = `details` : e.has(`inspectorMode`) && this.inspectorMode === `blueprint` && (this.panelView = `structure`), this.panelView !== t && (this.#b = void 0);
		}
		(this.panelView !== `details` || e.has(`inspectorMode`) || t.has(`selectedNodeId`)) && (this.siteView = void 0), e.has(`configuration`) && this.#pt(), (e.has(`configuration`) || e.has(`previewBinding`)) && this.#Vi(), (e.has(`document`) || e.has(`configuration`) || e.has(`commandSession`)) && (this.#_ ? this.#_ = !1 : this.#mt()), (e.has(`document`) || e.has(`configuration`) || e.has(`contentModel`)) && this.#Kr();
		let n = this.pendingInsertDestination;
		n !== void 0 && (this.panelView !== `structure` || !isDestinationCurrent(this.document?.roots ?? [], n) || e.has(`document`) && !this.#ke(n)) && this.#Oe(), this.siteView && !this.#Zt() && (this.siteView = void 0), this.#Bt && (!this.#Ut() || e.has(`siteDesign`)) && (this.#Bt = void 0), this.libraryOpen && this.panelView === `structure` || (this.#hi = !1);
	}
	updated(e) {
		this.#Li(e), this.#pi(e), this.selectedNodeId !== this.#e && (this.#e = this.selectedNodeId, this.dispatchEvent(new CustomEvent(`studio-selection-change`, {
			bubbles: !0,
			composed: !0,
			detail: { nodeId: this.selectedNodeId }
		}))), e.has(`authoringControlRegistry`) && this.#vn(), e.has(`resourceSearchService`) && this.#Tn();
		for (let e of this.shadowRoot?.querySelectorAll(`select[data-current-value]`) ?? []) {
			let t = e.dataset.currentValue;
			t !== void 0 && e.value !== t && (e.value = t);
		}
		this.#u = !1;
		let t = this.#D.shift();
		if (t !== void 0 && t !== this.announcement && (this.announcement = t, this.#u = !0), this.#T && (this.#T = !1, this.shadowRoot?.querySelector(`.command-palette input`)?.focus()), this.libraryOpen && !this.#y) {
			let e = this.shadowRoot?.querySelector(`aside.library`);
			e != null && (e.scrollTop = 0);
		}
		this.#y = this.libraryOpen;
		let n = this.#ai(), r = n instanceof HTMLElement && n.classList.contains(`outline-entry`) ? n.dataset.nodeId : void 0;
		r !== this.focusedEntryNodeId && (this.focusedEntryNodeId = r);
		for (let e of this.shadowRoot?.querySelectorAll(`select.layout-role-select`) ?? []) e.value = e.dataset.role ?? ``;
		(e.has(`document`) || e.has(`configuration`) || e.has(`previewBinding`) || e.has(`theme`) || e.has(`viewports`)) && this.#Bi(), this.#s = this.#s.catch(() => void 0).then(async () => {
			await this.#fn(), this.#xn();
		});
		let i = this.#C;
		i !== void 0 && (this.#C = void 0, this.activePane === `canvas` && this.#ji() ? (this.shadowRoot?.querySelector(`.preview-stage`) ?? this.shadowRoot?.querySelector(`.canvas-chip[aria-pressed="true"]`) ?? this.shadowRoot?.querySelector(`.pane-switcher button[aria-pressed="true"]`))?.focus() : this.#fe(i));
	}
	render() {
		this.#a = void 0;
		let e = this.#R, t = this.#he(), r = this.document?.roots ?? [], a = this.document === void 0 || this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(this.document.roots, this.selectedNodeId)?.node, o = [...this.#h, ...this.#c.values()].sort((e, t) => G[e.severity] - G[t.severity]), s = this.#ce(), c = this.#le(), u = this.libraryFilter === `patterns` || this.libraryFilter === `all` ? c.filter((e) => this.#U(Q(e.label))) : [], d = s.filter((e) => {
			if (this.libraryFilter === `patterns` || this.libraryFilter === `layout` && e.slots.length === 0 || this.libraryFilter === `media` && !ar.includes(e.type)) return !1;
			let t = or.get(e.type);
			return this.#U(Q(e.label)) || t !== void 0 && this.#U(this.#ea(t));
		});
		if (this.#Ni()) {
			let e = (e) => {
				let t = W.indexOf(e);
				return t < 0 ? W.length : t;
			};
			d.sort((t, n) => e(t.type) - e(n.type));
		}
		let f = this.libraryFilter === `all` || this.libraryFilter === `layout` ? this.#pr() : A$5, p = this.#hi && this.libraryOpen && this.panelView === `structure`, m = d.length + u.length + (f === A$5 ? 0 : f.length), h = (e) => this.libraryFilter === `all` && W.includes(e.type) ? `studio.shell/chooser-common` : ar.includes(e.type) ? `studio.shell/library-media` : e.slots.length === 0 ? `studio.shell/chooser-basic` : Object.values(CORE_LAYOUT_BLOCK_TYPES).includes(e.type) ? `studio.shell/library-layout` : `studio.shell/chooser-groups`, g = [
			`studio.shell/chooser-common`,
			`studio.shell/chooser-basic`,
			`studio.shell/library-media`,
			`studio.shell/library-layout`,
			`studio.shell/chooser-groups`
		];
		d.sort((e, t) => g.indexOf(h(e)) - g.indexOf(h(t)));
		let _ = d.length === 0 && u.length === 0 && (f === A$5 || f.length === 0);
		return b$9`
      <div
        class="workspace"
        ?hidden=${!!this.#Bt}
        data-pane=${this.activePane}
        data-chooser=${p ? `expanded` : `docked`}
        data-carrying=${String(this.#M?.active === !0 && !this.#M.cancelled)}
        data-sidebar=${this.#mi ? `hidden` : `shown`}
        data-contextual=${this.inspectorMode === void 0 ? `false` : `true`}
        data-library=${this.libraryOpen ? `open` : `closed`}
        data-panel-view=${this.panelView}
        data-site-panel=${this.siteView ?? A$5}
        data-panel-scope=${this.panelScopeId ?? A$5}
        @pointerdown=${(e) => {
			e.pointerId === this.#_i && (this.#_i = void 0);
		}}
        @keydown=${(e) => {
			this.#Qe(e);
		}}
      >
        <nav class="pane-switcher" aria-label=${this.#ea(`studio.shell/workspace-panels`)}>
          ${[
			`canvas`,
			`library`,
			`outline`,
			`inspector`
		].map((e) => b$9` <button
                type="button"
                aria-pressed=${this.activePane === e ? `true` : `false`}
                @click=${() => {
			this.activePane = e;
		}}
              >
                ${this.#ea(ai[e])}
              </button>`)}
        </nav>
        ${this.#xt()} ${this.#mr()}
        ${p ? b$9`<div class="chooser-shade" @click=${() => this.#V()}></div>` : A$5}
        <aside
          @focusout=${(e) => {
			this.#hi && e.relatedTarget instanceof Node && e.currentTarget instanceof HTMLElement && !e.currentTarget.contains(e.relatedTarget) && (this.#hi = !1, this.#gi = !1, this.requestUpdate());
		}}
          class="panel library"
          id="library"
          aria-label=${this.#ea(`studio.shell/palette-label`)}
          @pointermove=${(e) => {
			this.#Ar(e);
		}}
          @pointerup=${(e) => {
			this.#jr(e);
		}}
          @pointercancel=${(e) => {
			this.#Mr(e);
		}}
        >
          <div class="library-tools">
            <div class="library-heading">
              <h2>${this.#ea(`studio.shell/palette-heading`)}</h2>
              ${p ? b$9`<span class="chooser-count">${this.#ea(`studio.shell/chooser-count`, { count: String(m) })}</span>` : A$5}
              <button
                type="button"
                class="chooser-toggle"
                @click=${() => {
			p ? this.#V() : this.#B();
		}}
              >
                ${builderIcon(p ? `collapse` : `expand`)}
                ${this.#ea(p ? `studio.shell/chooser-dock` : `studio.shell/chooser-expand`)}
              </button>
              <button
                type="button"
                class="chooser-close"
                title=${this.#ea(`studio.shell/chooser-close`)}
                aria-label=${this.#ea(`studio.shell/chooser-close`)}
                @click=${() => this.#ki()}
              >
                ${builderIcon(`close`)}
              </button>
            </div>
            <label class="library-search">
              ${builderIcon(`search`)}
              <span class="assistive">${this.#ea(`studio.shell/library-search`)}</span>
              <input
                type="search"
                placeholder=${this.#ea(`studio.shell/library-search`)}
                aria-describedby=${this.pendingInsertDestination === void 0 ? A$5 : `library-destination`}
                .value=${this.libraryQuery}
                @input=${(e) => {
			e.currentTarget instanceof HTMLInputElement && (this.libraryQuery = e.currentTarget.value);
		}}
              />
            </label>
            <div
              class="library-filters"
              role="group"
              aria-label=${this.#ea(`studio.shell/library-filter`)}
            >
              ${Object.keys(ir).map((e) => e === `patterns` && c.length === 0 ? A$5 : b$9`<button
                      type="button"
                      aria-pressed=${this.libraryFilter === e ? `true` : `false`}
                      @click=${() => {
			this.#H(e);
		}}
                    >
                      ${this.#ea(ir[e])}
                    </button>`)}
            </div>
            ${this.#fr()}
          </div>
          ${_ ? b$9`<p class="hint" role="status">
                    ${this.#ea(`studio.shell/library-no-results`)}
                  </p>
                  <button
                    class="library-reset"
                    type="button"
                    @click=${() => {
			this.libraryQuery = ``, this.#H(`all`), this.shadowRoot?.querySelector(`.library-search input`)?.focus();
		}}
                  >
                    ${this.#ea(`studio.shell/library-reset`)}
                  </button>` : this.#he() ? A$5 : b$9`<p class="hint library-guide">
                    <span class="library-drag" ?hidden=${this.canvasGeometry === void 0}
                      >${this.#ea(`studio.shell/library-hint`)}</span
                    >
                    <span
                      class="library-tap"
                      data-measured=${String(this.canvasGeometry !== void 0)}
                      >${this.#ea(`studio.shell/library-hint-small`)}</span
                    >
                  </p>`}
          <ul class="palette">
            ${d.map((e, t) => b$9`
                ${p && (t === 0 || h(d[t - 1] ?? e) !== h(e)) ? b$9`<li class="chooser-group"><h3>${this.#ea(h(e))}</h3></li>` : A$5}
                <li>
                  <button
                    type="button"
                    class="palette-block"
                    data-block-type=${e.type}
                    ?disabled=${!this.#ge(e)}
                    @click=${() => this.#Br(e)}
                    @pointerdown=${(t) => {
			this.#kr(t, e);
		}}
                  >
                    ${p ? builderIcon(e.type, `block-symbol`) : renderBlockPreview(e.type)}
                    ${Q(e.label)}
                  </button>
                </li>
                ${e.type === CORE_LAYOUT_BLOCK_TYPES.columns ? f : A$5}
              `)}
            ${d.some((e) => e.type === CORE_LAYOUT_BLOCK_TYPES.columns) ? A$5 : f}
          </ul>
          ${u.length === 0 ? A$5 : b$9`
                  <h2 class="pattern-heading">${this.#ea(`studio.shell/patterns-heading`)}</h2>
                  <ul class="palette pattern-palette">
                    ${u.map((e) => b$9`
                        <li>
                          <button
                            type="button"
                            class="pattern-apply"
                            data-pattern-id=${e.id}
                            ?disabled=${this.#st(e) === void 0}
                            @click=${() => {
			this.#zr() || this.#at(e);
		}}
                            @pointerdown=${(t) => {
			let n = e.roots[0];
			n !== void 0 && this.#kr(t, this.#ue(n), {
				kind: `pattern`,
				pattern: e
			});
		}}
                          >
                            ${renderPatternPreview(e.id)}${Q(e.label)}
                          </button>
                        </li>
                      `)}
                  </ul>
                `}
        </aside>

        <aside
          class="panel outline"
          aria-label=${this.#ea(`studio.shell/outline-heading`)}
          tabindex="0"
        >
          ${this.#nn()} ${this.#Un(`structure`)}
          ${this.#Bn(r)}
          <div class="outline-tools">
            <details class="outline-keys">
              <summary>${this.#ea(`studio.shell/outline-keys`)}</summary>
              <p class="hint">${this.#ea(`studio.shell/outline-hint`)}</p>
            </details>
            ${this.#Zt() ? A$5 : this.#in()}
          </div>
        </aside>

        <aside
          class="panel inspector"
          aria-label=${this.#ea(`studio.shell/inspector-heading`)}
          tabindex="-1"
        >
          ${this.siteView ? this.#tn() : this.#Un(`details`)}
          ${this.siteView ? A$5 : this.#yt()}
          <slot class="inspector-slot" name="contextual-inspector"></slot>
          <div
            class="inspector-default"
            ?hidden=${this.siteView !== void 0 || this.inspectorMode !== void 0 && this.inspectorMode !== `blueprint`}
          >
            ${a === void 0 ? b$9`<p>${this.#ea(`studio.shell/inspector-empty`)}</p>` : this.#on(a)}
          </div>
        </aside>

        <main
          class="canvas"
          tabindex="-1"
          aria-label=${this.#ea(`studio.shell/canvas-label`)}
          data-empty=${r.length === 0 ? `true` : `false`}
          data-viewport=${this.activeViewport?.id ?? A$5}
          @pointermove=${(e) => {
			this.#Ue(e);
		}}
          @pointerup=${(e) => {
			this.#We(e);
		}}
          @pointercancel=${(e) => {
			this.#He(e);
		}}
        >
          <div class="canvas-toolbar">
            <button
              class="sidebar-toggle"
              type="button"
              aria-expanded=${String(!this.#mi)}
              aria-label=${this.#ea(this.#mi ? `studio.shell/side-show` : `studio.shell/side-hide`)}
              title=${this.#ea(this.#mi ? `studio.shell/side-show` : `studio.shell/side-hide`)}
              @click=${() => {
			this.#mi = !this.#mi, this.requestUpdate();
		}}
            >
              ${builderIcon(this.#mi ? `expand` : `collapse`)}
            </button>
            ${this.#Rr()}
            <button
              type="button"
              class="command-palette-toggle"
              aria-expanded=${this.paletteOpen === !0 ? `true` : `false`}
              @click=${(e) => {
			this.#ta(e);
		}}
            >
              ${builderIcon(`search`)} ${this.#ea(`studio.shell/command-palette-toggle`)}
            </button>
            <div
              class="toolbar"
              role="group"
              aria-label=${this.#ea(`studio.shell/history-label`)}
            >
              <button
                type="button"
                title=${this.#ea(`studio.shell/undo`)}
                ?disabled=${e?.canUndo !== !0 || t}
                @click=${() => {
			this.undo();
		}}
              >
                ${builderIcon(`undo`)}<span class="toolbar-label"
                  >${this.#ea(`studio.shell/undo`)}</span
                >
              </button>
              <button
                type="button"
                title=${this.#ea(`studio.shell/redo`)}
                ?disabled=${e?.canRedo !== !0 || t}
                @click=${() => {
			this.redo();
		}}
              >
                ${builderIcon(`redo`)}<span class="toolbar-label"
                  >${this.#ea(`studio.shell/redo`)}</span
                >
              </button>
            </div>
            ${this.#rr()}
          </div>
          ${r.length === 0 && !this.#Ni() ? this.#dr() : A$5}
          ${this.#ir()} ${this.#cr()} ${this.#Ct()}
          ${r.length === 0 || this.#Ni() || this.#zi() && this.previewBinding !== void 0 ? A$5 : b$9`<ul class="tree structural-canvas-fallback">
                    ${r.map((e) => this.#bt(e))}
                  </ul>`}
        </main>

        <section
          class="panel diagnostics"
          data-empty=${o.length === 0 ? `true` : `false`}
          aria-label=${this.#ea(`studio.shell/diagnostics-heading`)}
        >
          <h2>${this.#ea(`studio.shell/diagnostics-heading`)}</h2>
          ${o.length === 0 ? b$9`<p class="diagnostics-empty">
                  ${this.#ea(`studio.shell/diagnostics-empty`)}
                </p>` : b$9`<ul class="diagnostics-list">
                  ${o.map((e) => this.#St(e))}
                </ul>`}
        </section>

        <footer class="statusbar" aria-label=${this.#ea(`studio.shell/status-label`)}>
          ${e === void 0 ? A$5 : b$9`<span class="save-state" data-dirty=${e.dirty ? `true` : `false`}>
                  ${this.#ea(e.dirty ? `studio.shell/save-state-unsaved` : `studio.shell/save-state-saved`)}
                </span>`}
          <p class="assistive" aria-live="polite">${this.announcement ?? ``}</p>
        </footer>
      </div>
      ${this.#Jt()}
    `;
	}
	#B() {
		this.#hi = !this.#ji(), this.requestUpdate(), this.updateComplete.then(() => {
			this.#hi && this.shadowRoot?.querySelector(`.library-search input`)?.focus();
		});
	}
	#V() {
		this.#gi = !1, this.#hi = !1, this.requestUpdate(), this.updateComplete.then(() => {
			this.shadowRoot?.querySelector(`.library-search input`)?.focus();
		});
	}
	#H(e) {
		this.libraryFilter = e;
		let t = this.shadowRoot?.querySelector(`aside.library`);
		t && (t.scrollTop = 0);
	}
	#U(e) {
		return e.toLocaleLowerCase().includes(this.libraryQuery.trim().toLocaleLowerCase());
	}
	#W(e, t) {
		let n = this.shadowRoot?.querySelector(`input.inspector-add-override-name`) ?? null, r = this.shadowRoot?.querySelector(`input.inspector-add-override-value`) ?? null;
		if (n === null || r === null) return;
		let i = n.value.trim();
		if (i.length === 0) {
			this.#K(`studio.shell/announce-name-required`);
			return;
		}
		let a = this.#dt(r.value, i);
		a !== void 0 && this.#Ji(e, i, a.value, t) && (n.value = ``, r.value = ``);
	}
	#G(e) {
		let t = this.shadowRoot?.querySelector(`input.inspector-add-property-name`) ?? null, n = this.shadowRoot?.querySelector(`input.inspector-add-property-value`) ?? null;
		if (t === null || n === null) return;
		let r = t.value.trim();
		if (r.length === 0) {
			this.#K(`studio.shell/announce-name-required`);
			return;
		}
		let i = this.#dt(n.value, r);
		i !== void 0 && this.#Ji(e, r, i.value, void 0) && (t.value = ``, n.value = ``);
	}
	#K(e, t) {
		this.announcement = messageText(e, this.messages, t), this.#u = !0;
	}
	#q(e) {
		this.#_ = !0, this.document = e;
	}
	#J(e, t, n) {
		return n === void 0 ? e.sizeRoles?.[t] : e.responsiveSizeRoles?.[t]?.[n.id];
	}
	#Y(e) {
		return this.#ea(cr[e]);
	}
	#X() {
		let e = this.#j;
		if (e !== void 0) return this.#j = void 0, this.#_i = e.pointerId, this.#xr(e), e.active && this.#K(`studio.shell/announce-drag-cancelled`, { label: e.label }), this.requestUpdate(), !0;
		let t = this.#M;
		if (t !== void 0 && !t.cancelled) return this.#_i = t.pointerId, t.cancelled = !0, delete t.target, this.#Pr(t), t.active && this.#K(`studio.shell/announce-drag-cancelled`, { label: t.label }), this.requestUpdate(), !0;
		let n = this.#g;
		return n !== void 0 && (this.#g = void 0, this.#gt(n), n.active && this.#K(`studio.shell/announce-drag-cancelled`, { label: n.label }), this.requestUpdate(), !0);
	}
	#Z() {
		let e = this.shadowRoot?.activeElement;
		e instanceof HTMLElement && e.classList.contains(`outline-entry`) && e.dataset.nodeId !== void 0 && (this.#C = e.dataset.nodeId);
	}
	#Q(e) {
		this.paletteOpen = !1, this.paletteFilter = ``;
		let t = this.#S;
		this.#S = void 0, e && t?.isConnected === !0 && t.focus();
	}
	#$(e, t) {
		return this.#d += 1, {
			artifactId: e.id,
			baseStateVersion: t.stateVersion,
			contractVersion: e.contractVersion,
			id: `studio-shell-command-${this.#d}`,
			kind: `command`,
			sessionGeneration: this.#z
		};
	}
	#ee(e) {
		return this.document === void 0 ? void 0 : findOutlineLocation(this.document.roots, e)?.node;
	}
	#te(e, t = !1) {
		let n = this.#R, r = this.document;
		if (n === void 0 || r === void 0 || !this.#_e(e, `studio.command/remove-node`)) return;
		let i = findOutlineLocation(r.roots, e.id);
		if (i === void 0) return;
		let a = i.index > 0 ? i.collection[i.index - 1]?.id : void 0, o = i.parentNodeId, s = this.#Ve(e), c = { position: i.index };
		i.parentNodeId !== void 0 && i.slot !== void 0 && (c.parentNodeId = i.parentNodeId, c.slot = i.slot);
		let l = structuredClone(i.node), u = {
			...this.#$(r, n),
			payload: { nodeId: e.id },
			type: `studio.command/remove-node`
		};
		if (this.#Yr(u)) {
			this.#F.push({
				destination: c,
				label: s,
				node: l
			});
			let e = this.configuration?.session.limits.maxHistoryEntries ?? 100;
			this.#F.length > e && this.#F.splice(0, this.#F.length - e);
			let n = a ?? o ?? this.document?.roots[0]?.id;
			!t && n !== void 0 && (this.#Xr(n), this.#C = n), this.#K(`studio.shell/announce-deleted`, { label: s });
		}
	}
	#ne() {
		let e = this.#R, t = this.document, n = this.#re(), r = n === void 0 ? void 0 : this.#ie(n);
		if (e === void 0 || t === void 0 || n === void 0 || r === void 0 || !this.#ht(`studio.command/restore-node`)) return;
		let i = {
			...this.#$(t, e),
			payload: {
				destination: r,
				node: structuredClone(n.node)
			},
			type: `studio.command/restore-node`
		};
		this.#Yr(i) && (this.#F.splice(this.#F.lastIndexOf(n), 1), this.#Xr(n.node.id), this.#C = n.node.id, this.#K(`studio.shell/announce-restored`, { label: n.label }));
	}
	#re() {
		let e = this.document;
		if (e === void 0) return;
		let t = collectDocumentIds(e.roots);
		for (let e = this.#F.length - 1; e >= 0; --e) {
			let n = this.#F[e];
			if (!(n === void 0 || [...collectDocumentIds([n.node])].some((e) => t.has(e))) && this.#ie(n) !== void 0) return n;
		}
	}
	#ie(e) {
		let t = this.document;
		if (t === void 0) return;
		let n = e.destination.parentNodeId;
		if (n === void 0) return this.#R?.mode === `hybrid` ? void 0 : { position: Math.min(e.destination.position, t.roots.length) };
		let r = e.destination.slot, i = findOutlineLocation(t.roots, n)?.node, a = this.#ue(i ?? e.node)?.slots.find((e) => e.id === r);
		if (i === void 0 || r === void 0 || a?.accepts.types.includes(e.node.type) !== !0) return;
		let o = i.slots[r] ?? [];
		if (!(o.length >= a.maximum)) {
			if (this.#R?.mode === `hybrid`) {
				let t = i.authoring.slots?.[r]?.allowedBlocks ?? i.authoring.allowedBlocks;
				if (!this.#Me(i, r) || t?.includes(e.node.type) === !1) return;
			}
			return {
				parentNodeId: n,
				position: Math.min(e.destination.position, o.length),
				slot: r
			};
		}
	}
	#ae(e) {
		let t = this.#R, n = this.document;
		if (t === void 0 || n === void 0 || !this.#_e(e, `studio.command/duplicate-node`)) return;
		let r = allocateDuplicateIdMap(n.roots, e), i = r[e.id];
		if (i === void 0) return;
		let a = {
			...this.#$(n, t),
			payload: {
				idMap: r,
				nodeId: e.id
			},
			type: `studio.command/duplicate-node`
		};
		this.#Yr(a) && (this.#Xr(i), this.#C = i, this.#K(`studio.shell/announce-duplicated`, { label: this.#Ve(e) }));
	}
	#oe(e) {
		this.dispatchEvent(new CustomEvent(`studio-document-change`, {
			bubbles: !0,
			composed: !0,
			detail: e
		}));
	}
	#se() {
		let e = (this.paletteFilter ?? ``).trim().toLowerCase(), t = this.#lt();
		return e.length === 0 ? t : t.filter((t) => t.label.toLowerCase().includes(e));
	}
	#ce() {
		return this.configuration?.blockDefinitions ?? this.#p;
	}
	#le() {
		return this.patterns ?? (this.configuration?.blockDefinitions === void 0 ? this.#m : []);
	}
	#ue(e) {
		return this.#ce().find((t) => t.type === e.type && t.version === e.version);
	}
	#de;
	#fe(e) {
		let t = this.#de;
		this.#de = void 0;
		let n = this.shadowRoot?.querySelectorAll(`button.outline-entry`);
		if (n !== void 0) {
			for (let r of n) if (r.dataset.nodeId === e) {
				let n = r.closest(`aside.outline`);
				t?.nodeId === e && n && t.offset > 0 && t.offset + r.offsetHeight <= n.clientHeight ? (r.focus({ preventScroll: !0 }), n.scrollTop += r.getBoundingClientRect().top - n.getBoundingClientRect().top - t.offset) : (r.focus(), r.scrollIntoView?.({ block: `nearest` }));
				return;
			}
		}
	}
	#pe(e, t) {
		let n = this.#R, r = this.document, i = t ?? this.#Se(e);
		if (n === void 0 || r === void 0 || i === void 0) return;
		let a = e.type.slice(e.type.indexOf(`/`) + 1), o = this.#De(a, collectDocumentIds(r.roots)), s = {
			authoring: { mode: isCoreProductionBlockType(e.type) && e.slots.length > 0 ? `structural` : `content` },
			bindings: {},
			id: o,
			properties: isCoreProductionBlockType(e.type) ? coreProductionInitialProperties(e.type) : {},
			slots: Object.fromEntries(e.slots.map((e) => [e.id, []])),
			type: e.type,
			version: e.version
		}, c = {
			...this.#$(r, n),
			payload: {
				destination: i,
				node: s
			},
			type: `studio.command/insert-node`
		};
		this.#Yr(c) && this.#me(o, Q(e.label));
	}
	#me(e, t) {
		this.#gi && this.#hi && (this.libraryOpen = !1), this.#Xr(e), this.activePane = `canvas`, this.#C = e, this.#K(`studio.shell/announce-inserted`, { label: t }), this.#Oe();
	}
	#he() {
		return this.configuration?.session.sessionState === `read-only` || this.#R?.sessionState === `read-only`;
	}
	#ge(e) {
		return this.#Se(e) !== void 0;
	}
	#_e(e, t) {
		if (!this.#ht(t)) return !1;
		if (this.#R?.mode !== `hybrid`) return !0;
		let n = this.document;
		if (n === void 0) return !1;
		let r = findOutlineLocation(n.roots, e.id);
		if (r?.parentNodeId === void 0 || r.slot === void 0 || this.#Ne(e)) return !1;
		let i = findOutlineLocation(n.roots, r.parentNodeId)?.node;
		if (i === void 0 || !this.#Me(i, r.slot)) return !1;
		let a = i.authoring.slots?.[r.slot]?.allowedBlocks ?? i.authoring.allowedBlocks;
		return t !== `studio.command/duplicate-node` || a?.includes(e.type) !== !1;
	}
	#ve(e) {
		if (!this.#ht(`studio.command/insert-node`)) return;
		let t = this.document;
		if (t === void 0) return;
		let n = this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(t.roots, this.selectedNodeId)?.node, r = n === void 0 ? void 0 : this.#ue(n);
		if (n === void 0 || r === void 0) return this.#R?.mode === `hybrid` ? void 0 : { position: t.roots.length };
		for (let t of r.slots) if (t.accepts.types.includes(e.type) && (this.#R?.mode !== `hybrid` || this.#Me(n, t.id) && (n.authoring.slots?.[t.id]?.allowedBlocks ?? n.authoring.allowedBlocks)?.includes(e.type) !== !1)) return {
			parentNodeId: n.id,
			position: n.slots[t.id]?.length ?? 0,
			slot: t.id
		};
		return this.#R?.mode === `hybrid` ? void 0 : { position: t.roots.length };
	}
	#ye(e, t) {
		let n = this.document?.roots, r = this.#be(t);
		return n !== void 0 && this.#ht(`studio.command/insert-node`) && isDestinationCurrent(n, t) && (t.parentNodeId === void 0 ? this.#R?.mode !== `hybrid` : r !== void 0 && this.#xe(r.parent, r.slot, e));
	}
	#be(e) {
		let { parentNodeId: t } = e, n = t === void 0 ? void 0 : findOutlineLocation(this.document?.roots ?? [], t)?.node, r = n === void 0 ? void 0 : this.#ue(n)?.slots.find((t) => t.id === e.slot);
		return n === void 0 || r === void 0 ? void 0 : {
			parent: n,
			slot: r
		};
	}
	#xe(e, t, n) {
		if (!t.accepts.types.includes(n.type) || this.#R?.mode === `hybrid` && (!this.#Me(e, t.id) || (e.authoring.slots?.[t.id]?.allowedBlocks ?? e.authoring.allowedBlocks)?.includes(n.type) === !1)) return !1;
		let r = e.slots[t.id] ?? [];
		return typeof t.maximum != `number` || r.length < t.maximum;
	}
	#Se(e) {
		let t = this.pendingInsertDestination;
		return t === void 0 ? this.#ve(e) : this.#ye(e, t) ? t : void 0;
	}
	#Ce(e) {
		return e !== void 0 && this.inspectorMode !== `content` && this.inspectorMode !== `model` && this.#ce().some((t) => this.#ye(t, e)) ? e : void 0;
	}
	#we() {
		let e = this.document?.roots;
		return e === void 0 ? void 0 : this.#Ce(pageEndDestination(e));
	}
	#Te(e, t) {
		return this.#Ce(slotEndDestination(e, t));
	}
	#Ee() {
		return this.#a ??= emptySlots(this.document?.roots ?? [], (e) => this.#ue(e)).flatMap(({ node: e, slot: t }) => {
			let n = this.#Te(e, t);
			return n === void 0 ? [] : [{
				destination: n,
				node: e,
				slot: t
			}];
		}), this.#a;
	}
	#De(e, t) {
		let n = 1, r = `${e}-${n}`;
		for (; t.has(r);) n += 1, r = `${e}-${n}`;
		return t.add(r), r;
	}
	#Oe() {
		this.#gi = !1, this.#hi && (this.#hi = !1, this.requestUpdate()), this.pendingInsertDestination = void 0;
	}
	#ke(e) {
		let t = this.#w, n = destinationEntries(this.document?.roots ?? [], e);
		return t !== void 0 && n?.length === t.length && n.every((e, n) => e === t[n]);
	}
	#Ae(e) {
		let t = this.document?.roots, n, r;
		if (t !== void 0) {
			if (e.parentNodeId === void 0 || e.slot === void 0) n = this.#ea(`studio.shell/chooser-page`), r = t.length;
			else {
				let i = findOutlineLocation(t, e.parentNodeId)?.node;
				if (i === void 0) return;
				n = this.#ea(`studio.shell/move-slot-collection`, {
					parent: `${this.#Ve(i)} (${i.id})`,
					slot: this.#je(i, e.slot)
				}), r = i.slots[e.slot]?.length ?? 0;
			}
			return this.#ea(`studio.shell/move-destination-option`, {
				collection: n,
				count: String(r + 1),
				position: String(e.position + 1)
			});
		}
	}
	#je(e, t) {
		let n = this.#ue(e)?.slots.find((e) => e.id === t);
		return n === void 0 ? t : Q(n.label);
	}
	#Me(e, t) {
		return e.authoring.mode === `structural` || e.authoring.slots?.[t]?.composable === !0;
	}
	#Ne(e) {
		let t = [e];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e === void 0) break;
			if (e.authoring.mode === `locked`) return !0;
			for (let n of Object.values(e.slots)) t.push(...n);
		}
		return !1;
	}
	#Pe(e, t) {
		let n = this.#R, r = this.document;
		if (n === void 0 || r === void 0 || !this.#_e(e, `studio.command/reorder-children`)) return;
		let i = findOutlineLocation(r.roots, e.id);
		if (i === void 0) return;
		let a = i.index + t;
		if (a < 0 || a >= i.collection.length) return;
		let o = i.collection.map((e) => e.id), [s] = o.splice(i.index, 1);
		if (s === void 0) return;
		o.splice(a, 0, s);
		let c = { order: o };
		i.parentNodeId !== void 0 && i.slot !== void 0 && (c.parentNodeId = i.parentNodeId, c.slot = i.slot);
		let l = {
			...this.#$(r, n),
			payload: c,
			type: `studio.command/reorder-children`
		};
		this.#Yr(l) && (this.#C = e.id, this.#K(t === -1 ? `studio.shell/announce-moved-up` : `studio.shell/announce-moved-down`, { label: this.#Ve(e) }));
	}
	#Fe(e) {
		let t = this.document, n = t === void 0 ? void 0 : findOutlineLocation(t.roots, e.id);
		if (t === void 0 || n === void 0 || !this.#ht(`studio.command/move-node`)) return [];
		let r = [];
		for (let t of this.#Ie(e)) {
			let i = n.parentNodeId === t.parentNodeId && n.slot === t.slot, a = t.collection.filter((t) => t.id !== e.id);
			for (let o = 0; o <= a.length; o += 1) {
				if (i && o === n.index) continue;
				let s = { position: o };
				if (t.parentNodeId !== void 0 && t.slot !== void 0 && (s.parentNodeId = t.parentNodeId, s.slot = t.slot), !this.#Le(e, s)) continue;
				let c = {
					destination: s,
					id: `${t.parentNodeId ?? `document`}--${t.slot ?? `roots`}--${o}`,
					label: this.#ea(`studio.shell/move-destination-option`, {
						collection: t.label,
						count: String(a.length + 1),
						position: String(o + 1)
					})
				};
				if (i) {
					let t = a.map((e) => e.id);
					t.splice(o, 0, e.id), c.order = t;
				}
				r.push(c);
			}
		}
		return r;
	}
	#Ie(e) {
		let t = this.document;
		if (t === void 0) return [];
		let n = [{
			collection: t.roots,
			label: this.#ea(`studio.shell/document-roots`),
			specificity: 0
		}], r = t.roots.map((e) => ({
			node: e,
			specificity: 1
		}));
		for (; r.length > 0;) {
			let t = r.shift();
			if (t === void 0) break;
			let { node: i, specificity: a } = t, o = this.#ue(i);
			for (let e of Object.values(i.slots)) r.push(...e.map((e) => ({
				node: e,
				specificity: a + 1
			})));
			for (let t of o?.slots ?? []) t.accepts.types.includes(e.type) && n.push({
				collection: i.slots[t.id] ?? [],
				label: this.#ea(`studio.shell/move-slot-collection`, {
					parent: `${this.#Ve(i)} (${i.id})`,
					slot: Q(t.label)
				}),
				parentNodeId: i.id,
				slot: t.id,
				specificity: a
			});
		}
		return n;
	}
	#Le(e, t) {
		let n = this.document, r = n === void 0 ? void 0 : findOutlineLocation(n.roots, e.id);
		if (n === void 0 || r === void 0 || !this.#ht(`studio.command/move-node`)) return !1;
		let i = t.parentNodeId;
		if (i === e.id || i !== void 0 && findAncestry([e], i).length > 0) return !1;
		let a = r.parentNodeId === t.parentNodeId && r.slot === t.slot;
		if (!a && r.parentNodeId !== void 0 && r.slot !== void 0) {
			let t = findOutlineLocation(n.roots, r.parentNodeId)?.node, i = this.#ue(t ?? e)?.slots.find((e) => e.id === r.slot);
			if (t === void 0 || i === void 0 || r.collection.length - 1 < i.minimum) return !1;
		}
		if (i === void 0) {
			let e = n.roots.length - +(r.parentNodeId === void 0);
			return this.#R?.mode !== `hybrid` && t.position <= e;
		}
		if (t.slot === void 0) return !1;
		let o = findOutlineLocation(n.roots, i)?.node, s = (o === void 0 ? void 0 : this.#ue(o))?.slots.find((e) => e.id === t.slot);
		if (o === void 0 || s?.accepts.types.includes(e.type) !== !0) return !1;
		let c = (o.slots[t.slot] ?? []).length - +!!a;
		if (t.position > c || c + 1 > s.maximum) return !1;
		if (this.#R?.mode !== `hybrid`) return !0;
		if (r.parentNodeId === void 0 || r.slot === void 0 || this.#Ne(e) || !this.#Me(o, t.slot)) return !1;
		let l = findOutlineLocation(n.roots, r.parentNodeId)?.node;
		return l === void 0 || !this.#Me(l, r.slot) ? !1 : (o.authoring.slots?.[t.slot]?.allowedBlocks ?? o.authoring.allowedBlocks)?.includes(e.type) !== !1;
	}
	#Re(e, t) {
		let n = this.#R, r = this.document, i;
		if (n !== void 0 && r !== void 0 && this.#Le(e, t.destination)) {
			if (t.order === void 0) i = {
				...this.#$(r, n),
				payload: {
					destination: structuredClone(t.destination),
					nodeId: e.id
				},
				type: `studio.command/move-node`
			};
			else {
				let e = { order: [...t.order] };
				t.destination.parentNodeId !== void 0 && t.destination.slot !== void 0 && (e.parentNodeId = t.destination.parentNodeId, e.slot = t.destination.slot), i = {
					...this.#$(r, n),
					payload: e,
					type: `studio.command/reorder-children`
				};
			}
			this.#Yr(i) && (this.#Xr(e.id), this.#C = e.id, this.#K(`studio.shell/announce-moved-to`, {
				destination: t.label,
				label: this.#Ve(e)
			}));
		}
	}
	#ze(e, t) {
		let n = [...this.shadowRoot?.querySelectorAll(`button.outline-entry`) ?? []], r = n.findIndex((t) => t === e);
		r !== -1 && n[r + t]?.focus();
	}
	#Be(e) {
		let t = e.bindings.value?.source;
		if (t?.kind !== `entry-field` || !this.localCanvasContext?.renderContext?.localFields?.some(({ type: t, version: n }) => t === e.type && n === e.version)) return;
		let n = this.contentModel?.fields, r;
		for (let e of t.fieldPath) {
			if (!(r = n?.find((t) => t.id === e)) || r.authoring?.hidden) return;
			n = r.fields;
		}
		return r && Q(r.label);
	}
	#Ve(e) {
		let t = this.#Be(e);
		if (t) return t;
		let n = this.#ue(e), r = n === void 0 ? e.type : Q(n.label), i = columnPosition(this.document?.roots ?? [], e.id);
		return i === void 0 ? r : this.#ea(`studio.shell/outline-column-of`, {
			count: String(i.count),
			label: r,
			position: String(i.position)
		});
	}
	#He(e) {
		this.#g?.pointerId === e.pointerId && this.#X();
	}
	#Ue(e) {
		let t = this.#g;
		if (t === void 0 || e.pointerId !== t.pointerId) return;
		t.active = !0;
		let n = this.#Gr(e, t);
		n !== void 0 && (t.targetIndex = n), this.requestUpdate();
	}
	#We(e) {
		let t = this.#g;
		if (t === void 0 || e.pointerId !== t.pointerId || (this.#g = void 0, this.#gt(t), !t.active)) return;
		if (this.requestUpdate(), t.targetIndex === t.sourceIndex) {
			this.#K(`studio.shell/announce-drag-cancelled`, { label: t.label });
			return;
		}
		let n = this.#R, r = this.document, i = r === void 0 ? void 0 : findOutlineLocation(r.roots, t.nodeId)?.node;
		if (n === void 0 || r === void 0 || i === void 0 || !this.#_e(i, `studio.command/reorder-children`)) return;
		let a = [...t.order], [o] = a.splice(t.sourceIndex, 1);
		if (o === void 0) return;
		a.splice(t.targetIndex, 0, o);
		let s = { order: a };
		t.parentNodeId !== void 0 && t.slot !== void 0 && (s.parentNodeId = t.parentNodeId, s.slot = t.slot);
		let c = {
			...this.#$(r, n),
			payload: s,
			type: `studio.command/reorder-children`
		};
		this.#Yr(c) && (this.#Xr(t.nodeId), this.#K(`studio.shell/announce-dropped`, {
			count: String(t.order.length),
			label: t.label,
			position: String(t.targetIndex + 1)
		}));
	}
	#Ge(e, t) {
		let n = this.document;
		if (n === void 0 || this.#R === void 0 || !this.#_e(t, `studio.command/reorder-children`) || e.button !== 0 || this.#g !== void 0) return;
		let r = findOutlineLocation(n.roots, t.id);
		if (r === void 0 || r.collection.length < 2) return;
		let i = {
			active: !1,
			label: this.#Ve(t),
			nodeId: t.id,
			order: r.collection.map((e) => e.id),
			pointerId: e.pointerId,
			sourceIndex: r.index,
			targetIndex: r.index
		};
		r.parentNodeId !== void 0 && r.slot !== void 0 && (i.parentNodeId = r.parentNodeId, i.slot = r.slot);
		let a = e.currentTarget;
		if (a instanceof Element) {
			i.capture = a;
			try {
				a.setPointerCapture(e.pointerId);
			} catch {}
		}
		this.#g = i;
	}
	#Ke(e, t, n, r) {
		let i = e.currentTarget;
		if (i instanceof HTMLInputElement) {
			if (e.key === `Enter`) {
				e.preventDefault();
				let a = this.#dt(i.value, n);
				if (a === void 0) return;
				this.#Ji(t, n, a.value, r);
				let o = this.#ee(t.id) ?? t;
				i.value = this.#Hi(o, n, r);
			} else if (e.key === `Escape`) {
				e.preventDefault(), e.stopPropagation();
				let a = this.#ee(t.id) ?? t;
				i.value = this.#Hi(a, n, r), this.#K(`studio.shell/announce-edit-cancelled`, { property: n });
			}
		}
	}
	#qe(e, t, n) {
		let r = e.currentTarget;
		if (!(r instanceof HTMLSelectElement)) return;
		let i = r.value, a = this.#Xi();
		if (i.length !== 0 && i !== this.#J(t, n, a) && !this.#Yi(t, n, i)) {
			let e = this.#ee(t.id) ?? t;
			r.value = this.#J(e, n, a) ?? ``;
		}
	}
	#Je(e, t, n) {
		let r = e.currentTarget;
		if (!(r instanceof HTMLInputElement)) return;
		let i = this.#Xi();
		if (e.key === `Enter`) {
			e.preventDefault();
			let a = r.value.trim();
			if (!ii(a)) {
				this.#K(`studio.shell/announce-size-role-invalid`, { axis: this.#Y(n) });
				return;
			}
			this.#Yi(t, n, a);
			let o = this.#ee(t.id) ?? t;
			r.value = this.#J(o, n, i) ?? ``;
		} else if (e.key === `Escape`) {
			e.preventDefault(), e.stopPropagation();
			let a = this.#ee(t.id) ?? t;
			r.value = this.#J(a, n, i) ?? ``, this.#K(`studio.shell/announce-edit-cancelled`, { property: this.#Y(n) });
		}
	}
	#Ye(e, t) {
		if (e.key === ` `) {
			e.preventDefault(), this.#Wn = t.id, this.requestUpdate(), this.#Xr(t.id);
			return;
		}
		if (e.key === `ArrowUp` || e.key === `ArrowDown`) {
			e.preventDefault();
			let n = e.key === `ArrowUp` ? -1 : 1;
			e.altKey ? this.#Pe(t, n) : this.#ze(e.currentTarget, n);
			return;
		}
		let n = e.altKey || e.ctrlKey || e.metaKey || e.shiftKey;
		e.key === `ArrowRight` && !n ? (e.preventDefault(), hasListedChildren(t) ? this.#oi(t.id) : this.#Ir(t.id)) : e.key === `ArrowLeft` && !n ? this.panelScopeId !== void 0 && (e.preventDefault(), this.#si()) : e.key === `Delete` ? (e.preventDefault(), this.#te(t)) : (e.key === `d` || e.key === `D`) && (e.ctrlKey || e.metaKey) && (e.preventDefault(), this.#ae(t));
	}
	#Xe(e) {
		if (e.key !== `ArrowUp` && e.key !== `ArrowDown`) return;
		e.preventDefault();
		let t = this.#ut(), n = t.findIndex((t) => t === e.currentTarget);
		n !== -1 && (e.key === `ArrowDown` ? t[n + 1]?.focus() : n === 0 ? this.shadowRoot?.querySelector(`.command-palette input`)?.focus() : t[n - 1]?.focus());
	}
	#Ze(e) {
		if (e.key === `ArrowDown`) e.preventDefault(), this.#ut()[0]?.focus();
		else if (e.key === `Enter`) {
			e.preventDefault();
			let t = this.#se().find((e) => !e.disabled);
			t !== void 0 && this.#Jr(t);
		}
	}
	#Qe(e) {
		if ((e.key === `k` || e.key === `K`) && (e.ctrlKey || e.metaKey)) e.preventDefault(), this.#ta(e);
		else if (e.key === `Escape`) {
			if (this.#X()) {
				e.preventDefault();
				return;
			}
			if (this.paletteOpen === !0 && (e.preventDefault(), this.#Q(!0)), !e.defaultPrevented && this.#$e(e)) {
				e.preventDefault(), this.#hi && this.#V(), this.#Oe();
				return;
			}
			if (e.defaultPrevented || this.inspectorMode === `content` || this.inspectorMode === `model` || this.#wi(e) === null) return;
			this.panelView === `details` ? (e.preventDefault(), this.#xi()) : this.panelScopeId !== void 0 && (e.preventDefault(), this.#si());
		}
	}
	#$e(e) {
		if (this.pendingInsertDestination === void 0 && !this.#hi) return !1;
		let t = e.composedPath()[0];
		return !(t instanceof Element) || this.shadowRoot?.querySelector(`aside.library`)?.contains(t) !== !0 ? !1 : !(t instanceof HTMLInputElement && t.value !== ``);
	}
	#et() {
		return [...this.viewports ?? this.theme?.viewports ?? []].sort((e, t) => e.order - t.order);
	}
	#tt() {
		return this.designControls ?? this.theme?.designControls;
	}
	#nt() {
		let e = this.activeViewport;
		return e === void 0 || e.base ? void 0 : e;
	}
	#rt(e, t) {
		return e.propertyControls?.find((e) => e.control.endsWith(`/${t.id}`))?.property ?? t.id;
	}
	#it(e, t) {
		let n = this.document, r = this.#R, i = this.theme, a;
		if (n === void 0 || r === void 0 || i === void 0 || !this.#ht(`studio.command/batch`)) return;
		try {
			a = recipeSelectionOperations(e, i, t);
		} catch (e) {
			this.#K(`studio.shell/announce-command-failed`, { message: e instanceof Error ? e.message : String(e) });
			return;
		}
		let o = {
			...this.#$(n, r),
			payload: { operations: a },
			type: `studio.command/batch`
		};
		if (!this.#Yr(o)) return;
		let s = i.recipes.find((e) => e.id === t);
		this.#K(`studio.shell/announce-recipe-applied`, { recipe: s === void 0 ? t : Q(s.label) });
	}
	#at(e, t) {
		let n = this.#R, r = this.document, i = this.#st(e, t);
		if (n === void 0 || r === void 0 || i === void 0) return;
		let a = {
			...this.#$(r, n),
			payload: {
				destination: i,
				idMap: this.#ot(e),
				nodes: structuredClone(e.roots),
				pattern: {
					id: e.id,
					revision: e.revision,
					version: e.version
				}
			},
			type: `studio.command/apply-pattern`
		};
		if (this.#Yr(a)) {
			this.#gi && this.#hi && (this.libraryOpen = !1), this.#Oe();
			let t = a.payload.idMap[e.roots[0]?.id ?? ``];
			t !== void 0 && (this.#Xr(t), this.activePane = `canvas`, this.#C = t), this.#K(`studio.shell/announce-pattern-applied`, { pattern: Q(e.label) });
		}
	}
	#ot(e) {
		let t = collectDocumentIds(this.document?.roots ?? []), n = {}, r = [...e.roots];
		for (; r.length > 0;) {
			let e = r.shift();
			if (e === void 0) break;
			let i = 1, a = `${e.id}-pattern-${i}`;
			for (; t.has(a);) i += 1, a = `${e.id}-pattern-${i}`;
			t.add(a), Object.defineProperty(n, e.id, {
				configurable: !0,
				enumerable: !0,
				value: a,
				writable: !0
			});
			for (let t of Object.values(e.slots)) r.push(...t);
		}
		return n;
	}
	#st(e, t = this.pendingInsertDestination) {
		if (!this.#ht(`studio.command/apply-pattern`) || e.roots.length === 0) return;
		let n = this.#ce(), r = [...e.roots];
		for (; r.length > 0;) {
			let e = r.pop();
			if (e === void 0 || !n.some((t) => t.type === e.type && t.version === e.version)) return;
			for (let t of Object.values(e.slots)) r.push(...t);
		}
		let i = this.document;
		if (i === void 0) return;
		if (t !== void 0) return this.#ct(e, t) ? t : void 0;
		let a = this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(i.roots, this.selectedNodeId)?.node, o = a === void 0 ? void 0 : this.#ue(a);
		if (a !== void 0 && o !== void 0) for (let t of o.slots) {
			let n = a.slots[t.id] ?? [];
			if (e.roots.every((e) => t.accepts.types.includes(e.type)) && n.length + e.roots.length <= t.maximum && (this.#R?.mode !== `hybrid` || this.#Me(a, t.id) && e.roots.every((e) => (a.authoring.slots?.[t.id]?.allowedBlocks ?? a.authoring.allowedBlocks)?.includes(e.type) !== !1))) return {
				parentNodeId: a.id,
				position: n.length,
				slot: t.id
			};
		}
		return this.#R?.mode === `hybrid` ? void 0 : { position: i.roots.length };
	}
	#ct(e, t) {
		let n = this.#ce(), r = this.#be(t);
		return e.roots.every((e) => {
			let r = n.find((t) => t.type === e.type && t.version === e.version);
			return r !== void 0 && this.#ye(r, t);
		}) && (t.parentNodeId === void 0 || r !== void 0 && (r.parent.slots[r.slot.id]?.length ?? 0) + e.roots.length <= r.slot.maximum);
	}
	#lt() {
		let e = this.#R, t = this.document, n = this.#he(), r = [], i = t === void 0 || this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(t.roots, this.selectedNodeId);
		if (i !== void 0) {
			let e = i.node, t = i.index === 0, n = i.index === i.collection.length - 1;
			r.push({
				disabled: !this.#_e(e, `studio.command/reorder-children`) || t,
				id: `move-up`,
				label: this.#ea(`studio.shell/move-up`),
				run: () => {
					this.#Pe(e, -1);
				}
			}, {
				disabled: !this.#_e(e, `studio.command/reorder-children`) || n,
				id: `move-down`,
				label: this.#ea(`studio.shell/move-down`),
				run: () => {
					this.#Pe(e, 1);
				}
			}, {
				disabled: !this.#_e(e, `studio.command/duplicate-node`),
				id: `duplicate`,
				label: this.#ea(`studio.shell/duplicate`),
				run: () => {
					this.#ae(e);
				}
			}, {
				disabled: !this.#_e(e, `studio.command/remove-node`),
				id: `delete`,
				label: this.#ea(`studio.shell/delete`),
				run: () => {
					this.#te(e);
				}
			});
			for (let t of this.#Fe(e)) r.push({
				disabled: !1,
				id: `move-to-${t.id}`,
				label: this.#ea(`studio.shell/command-move-to`, { destination: t.label }),
				run: () => {
					this.#Re(e, t);
				}
			});
		}
		r.push({
			disabled: n || !this.#ht(`studio.command/restore-node`) || this.#re() === void 0,
			id: `restore-last-deleted`,
			label: this.#ea(`studio.shell/restore-last-deleted`),
			run: () => {
				this.#ne();
			}
		}, {
			disabled: n || e?.canUndo !== !0,
			id: `undo`,
			label: this.#ea(`studio.shell/undo`),
			run: () => {
				this.undo();
			}
		}, {
			disabled: n || e?.canRedo !== !0,
			id: `redo`,
			label: this.#ea(`studio.shell/redo`),
			run: () => {
				this.redo();
			}
		}, {
			disabled: i === void 0,
			id: `clear-selection`,
			label: this.#ea(`studio.shell/command-clear-selection`),
			run: () => {
				this.#R?.clearSelection(), this.selectedNodeId = void 0, this.#A?.selectNode(void 0), this.#K(`studio.shell/announce-selection-cleared`);
			}
		});
		for (let e of this.#ce()) r.push({
			disabled: !this.#ge(e),
			id: `insert-${e.type}@${e.version}`,
			label: this.#ea(`studio.shell/command-insert`, { label: Q(e.label) }),
			run: () => {
				this.#pe(e);
			}
		});
		let a = this.#Ur()?.columns, o = a === void 0 || !this.#ge(a);
		for (let e of a === void 0 ? [] : $) r.push({
			disabled: o,
			id: `insert-columns-${e}`,
			label: this.#ea(`studio.shell/command-insert`, { label: this.#ea(`studio.shell/add-columns`, { count: String(e) }) }),
			run: () => {
				this.#Wr(e);
			}
		});
		for (let e of this.#le()) r.push({
			disabled: this.#st(e) === void 0,
			id: `apply-pattern-${e.id}`,
			label: this.#ea(`studio.shell/command-apply-pattern`, { pattern: Q(e.label) }),
			run: () => {
				this.#at(e);
			}
		});
		return r;
	}
	#ut() {
		return [...this.shadowRoot?.querySelectorAll(`button.command-entry`) ?? []].filter((e) => !e.disabled);
	}
	#dt(e, t) {
		try {
			return { value: JSON.parse(e) };
		} catch {
			this.#K(`studio.shell/announce-invalid-value`, { label: t });
		}
	}
	#ft(e, t) {
		this.#u && this.isUpdatePending ? this.#D.push(messageText(e, this.messages, t)) : this.#K(e, t);
	}
	#pt() {
		let e = new BlockRegistry();
		for (let t of this.#ce()) try {
			e.register(t);
		} catch {}
		this.#I = e;
	}
	#mt() {
		this.#Bt = void 0, this.#Nt = !1, this.siteView = void 0, this.#li = [], this.#mi = !1, this.#hi = !1, this.#gi = !1, this.hoveredNodeId = void 0, this.focusedEntryNodeId = void 0, this.pendingInsertDestination = void 0, this.#de = void 0;
		let e = this.panelView, t = this.#ii();
		this.panelScopeId = void 0, this.#b = void 0, this.panelView = this.inspectorMode === `content` || this.inspectorMode === `model` ? `details` : `structure`, e === `details` && this.panelView === `structure` && (t && this.updateComplete.then(() => {
			this.panelView === `structure` && (this.#ai() === null || this.#ii()) && this.shadowRoot?.querySelector(`aside.outline`)?.focus();
		}), this.#Si(`structure`, void 0));
		let n = (this.document?.roots.length ?? 0) === 0;
		if (this.#ni() || (this.libraryOpen = n && !this.localCanvasContext?.renderContext?.editingRegion, this.libraryFilter = `all`), this.commandSession !== void 0) this.#R = this.commandSession, this.#z = this.configuration?.session.sessionGeneration ?? this.document?.revision ?? ``;
		else if (this.document === void 0) this.#R = void 0, this.#z = ``;
		else {
			let e = this.configuration?.session.sessionGeneration ?? this.document.revision, t = {
				document: this.document,
				sessionGeneration: e,
				sessionState: this.configuration?.session.sessionState ?? `editable`
			};
			this.configuration !== void 0 && (t.limits = this.configuration.session.limits, t.permissions = this.configuration.session.permissions, t.hostCapabilities = this.configuration.session.hostCapabilities, t.mode = resolveSessionMode(this.configuration.session));
			let n = this.configuration?.session.limits.maxHistoryEntries;
			n !== void 0 && (t.maximumHistoryEntries = n), this.#R = new StudioSession(t), this.#z = e;
		}
		this.#g = void 0, this.selectedNodeId = void 0, this.#A?.selectNode(void 0), this.#$i();
	}
	#ht(e) {
		let t = this.#R;
		return t !== void 0 && permittedCommandTypes(t.mode).has(e);
	}
	#gt(e) {
		try {
			e.capture?.releasePointerCapture(e.pointerId);
		} catch {}
	}
	#_t(e, t) {
		let n = this.#R, r = this.document;
		if (n === void 0 || r === void 0 || !this.#ht(`studio.command/remove-binding`)) return;
		let i = {
			...this.#$(r, n),
			payload: {
				nodeId: e.id,
				port: t
			},
			type: `studio.command/remove-binding`
		};
		this.#Yr(i) && this.#K(`studio.shell/announce-binding-removed`, { port: t });
	}
	#vt(e, t) {
		let n = this.#R, r = this.document;
		if (n === void 0 || r === void 0 || !this.#ht(`studio.command/reset-inherited-property`) || Object.keys(e.responsive?.[t] ?? {}).length === 0) return;
		let i = {
			...this.#$(r, n),
			payload: {
				nodeId: e.id,
				property: t
			},
			type: `studio.command/reset-inherited-property`
		};
		this.#Yr(i) && this.#K(`studio.shell/announce-inheritance-reset`, { property: t });
	}
	#yt() {
		let e = this.document?.roots;
		if (e === void 0 || this.selectedNodeId === void 0) return A$5;
		let t = findAncestry(e, this.selectedNodeId);
		return t.length === 0 ? A$5 : b$9`
      <nav
        class="breadcrumb"
        data-single=${String(t.length === 1)}
        aria-label=${this.#ea(`studio.shell/breadcrumb-label`)}
      >
        <ol>
          ${t.map((e, r) => r === t.length - 1 ? b$9`<li>
                  <span class="breadcrumb-current" aria-current="true">
                    ${this.#Ve(e)}
                  </span>
                </li>` : b$9`<li>
                  <button
                    type="button"
                    class="breadcrumb-entry"
                    data-node-id=${e.id}
                    @click=${() => {
			this.#ui = !0, this.#Ir(e.id);
		}}
                  >
                    ${this.#Ve(e)}
                  </button>
                </li>`)}
        </ol>
      </nav>
    `;
	}
	#bt(e) {
		let t = this.#ue(e), r = Object.entries(e.slots);
		return b$9`
      <li>
        <button
          type="button"
          class="canvas-chip"
          data-node-id=${e.id}
          aria-pressed=${this.selectedNodeId === e.id ? `true` : `false`}
          @click=${() => {
			this.#Xr(e.id);
		}}
          @pointerdown=${(t) => {
			this.#Ge(t, e);
		}}
        >
          ${t === void 0 ? e.type : Q(t.label)}
        </button>
        ${r.map(([e, t]) => b$9`
            <section class="node-children" aria-label=${e}>
              <ul class="tree">
                ${t.map((e) => this.#bt(e))}
              </ul>
            </section>
          `)}
      </li>
    `;
	}
	#xt() {
		if (this.paletteOpen !== !0) return A$5;
		let e = this.#se();
		return b$9`
      <section
        class="command-palette"
        aria-label=${this.#ea(`studio.shell/command-palette-label`)}
      >
        <input
          type="text"
          aria-label=${this.#ea(`studio.shell/command-palette-input-label`)}
          .value=${this.paletteFilter ?? ``}
          @input=${(e) => {
			let t = e.currentTarget;
			t instanceof HTMLInputElement && (this.paletteFilter = t.value);
		}}
          @keydown=${(e) => {
			this.#Ze(e);
		}}
        />
        <p class="hint">${this.#ea(`studio.shell/command-palette-hint`)}</p>
        ${e.length === 0 ? b$9`<p class="command-empty">${this.#ea(`studio.shell/command-palette-empty`)}</p>` : b$9`
                <ul
                  class="command-results"
                  aria-label=${this.#ea(`studio.shell/command-palette-results-label`)}
                >
                  ${e.map((e) => b$9`
                      <li>
                        <button
                          type="button"
                          class="command-entry"
                          data-command-id=${e.id}
                          ?disabled=${e.disabled}
                          @click=${() => {
			this.#Jr(e);
		}}
                          @keydown=${(e) => {
			this.#Xe(e);
		}}
                        >
                          ${e.label}
                        </button>
                      </li>
                    `)}
                </ul>
              `}
      </section>
    `;
	}
	#St(e) {
		let t = b$9`<span class="diagnostic-severity">
      ${this.#ea(ei[e.severity])}
    </span>`, r = e.location?.nodeId, i = e.code === `studio.binding/required-port-unbound` && r !== void 0 ? findOutlineLocation(this.document?.roots ?? [], r)?.node : void 0, a = i === void 0 ? void 0 : this.#ue(i)?.ports.find((t) => t.id === e.parameters?.port), o = i && a ? this.#ea(`studio.shell/missing-content`, {
			block: this.#Ve(i),
			field: Q(a.label)
		}) : ni(e);
		return b$9`
      <li data-diagnostic-code=${e.code}>
        ${r === void 0 ? b$9`<span class="diagnostic-text">${t} ${o}</span>` : b$9`
                <button
                  type="button"
                  class="diagnostic-entry"
                  data-node-id=${r}
                  @click=${() => {
			a && this.#Ni() && (this.inspectorMode === `blueprint` || this.inspectorMode === void 0) ? this.#Ir(r) : this.#qr(r);
		}}
                >
                  ${t} ${o}
                </button>
              `}
      </li>
    `;
	}
	#Ct() {
		let e = this.#g;
		return e?.active === !0 ? b$9`
      <p class="drop-indicator">
        ${this.#ea(`studio.shell/drag-drop-position`, {
			count: String(e.order.length),
			label: e.label,
			position: String(e.targetIndex + 1)
		})}
      </p>
    ` : A$5;
	}
	#wt = `heading`;
	#Tt = `content`;
	#Et(e) {
		let t = this.#ea(`studio.shell/inspector-advanced`), r = e === `content` ? this.#ea(`studio.shell/inspector-content`) : e === `settings` ? this.#ea(`studio.shell/inspector-settings`) : this.messages?.[`studio.shell/inspector-advanced`]?.defaultMessage ?? this.#ea(`studio.shell/inspector-advanced-short`);
		return b$9`<summary
      title=${e === `advanced` ? t : A$5}
      @click=${(t) => {
			t.preventDefault(), this.#Tt = this.#Tt === e ? `content` : e, this.requestUpdate();
		}}
      @keydown=${(e) => {
			if (e.key !== `ArrowRight` && e.key !== `ArrowLeft` || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !(e.currentTarget instanceof HTMLElement)) return;
			let t = e.currentTarget, n = e.key === `ArrowRight` != (getComputedStyle(t).direction === `rtl`), r = [...this.shadowRoot?.querySelectorAll(`.inspector-sections > details > summary`) ?? []], i = r[(r.indexOf(t) + (n ? 1 : -1) + r.length) % r.length];
			e.preventDefault(), i?.focus(), i?.parentElement?.hasAttribute(`open`) || i?.click();
		}}
    >
      ${r}
    </summary>`;
	}
	#Dt(e) {
		if (e.type !== CORE_PRODUCTION_BLOCK_TYPES.section && e.type !== CORE_PRODUCTION_BLOCK_TYPES.columns) return [];
		let t = this.#Ur(), r = this.#ue(e);
		if (!t || !r) return [];
		let a = e.slots.content ?? [], o = e.type === CORE_PRODUCTION_BLOCK_TYPES.columns ? [e] : a.filter((e) => e.type === CORE_PRODUCTION_BLOCK_TYPES.columns), s = t.columns.slots.find((e) => e.id === `items`), c = t.stack.slots.find((e) => e.id === `items`), l = this.activeViewport, d = this.document, f = this.#R, p = this.configuration?.session;
		if (!d || !f || !s || !p) return [];
		let m = Math.min(100, p.limits.maxCommandBatch), h = Math.min(s.maximum, p.limits.maxChildrenPerSlot), g = (e) => !e.authoring.requiredPermission || p.permissions.includes(e.authoring.requiredPermission), _ = (e) => g(e) && Object.values(e.slots).every((e) => e.every(_));
		return (o.length ? o : [void 0]).map((r, p) => {
			if (r && this.#ue(r) !== t.columns) return b$9``;
			let v = r?.slots.items ?? [], y = r ? this.#Qn(r, `items`) : 1, ee = !r && !!c && a.length < m && a.length <= c.maximum && this.#ye(t.columns, {
				parentNodeId: e.id,
				position: 0,
				slot: `content`
			}) && (!a.length || this.#ht(`studio.command/move-node`) && a.every((e) => c.accepts.types.includes(e.type) && _(e) && (f.mode !== `hybrid` || !this.#Ne(e)))), b = g(r ?? e) && this.#ht(`studio.command/batch`) && (r ? this.#ht(`studio.command/set-property`) : ee), te = b && (!r || this.#ye(t.stack, slotEndDestination(r, `items`))), x = r && v.length < y ? y : Math.min(12, y + 1), S = (e, t = !1) => {
				if (!b || !Number.isInteger(e) || e < 1 || e > 12) return !1;
				if (!r) return e <= h;
				let n = t ? 1 : Math.max(0, e - v.length);
				return (!n || te) && v.length + n <= h && n + Number(y !== e) <= m;
			}, C = (n, i) => {
				if (this.document !== d || this.#R !== f || !S(n, i)) return;
				let a = collectDocumentIds(d.roots), o = columnOperations({
					across: n,
					allocateId: (e) => this.#De(e, a),
					append: i,
					catalog: t,
					previous: y,
					row: r,
					section: e,
					viewport: l,
					viewports: this.#et()
				});
				o.length && this.#Yr({
					...this.#$(d, f),
					payload: { operations: o },
					type: `studio.command/batch`
				}) && this.#K(`studio.shell/columns-changed`, { count: String(n) });
			}, w = r && this.#Te(r, `items`);
			return b$9`<section class="section-columns">
        ${o.length > 1 ? b$9`<h3>${this.#ea(`studio.shell/columns-group`, { number: String(p + 1) })}</h3>` : A$5}
        <div class="column-controls">
          <label>
            <span
              >${this.#ea(`studio.shell/columns-per-row`)}${l ? b$9`<br /><small>${Q(l.label)}</small>` : A$5}</span
            >
            <select
              class="column-count"
              ?disabled=${!b}
              @change=${(e) => {
				let t = e.currentTarget, n = Number(t.value);
				t.value = String(y), n !== y && C(n, !1);
			}}
            >
              ${Array.from({ length: 12 }, (e, t) => t + 1).map((e) => b$9`
                  <option value=${e} .selected=${y === e} ?disabled=${!S(e)}>
                    ${e}
                  </option>
                `)}
            </select>
          </label>
          <button
            class="column-add"
            type="button"
            ?disabled=${!S(x, !0)}
            @click=${() => C(x, !0)}
          >
            <span aria-hidden="true">+</span> ${this.#ea(`studio.shell/columns-add`)}
          </button>
        </div>
        <p>
          ${r ? this.#ea(`studio.shell/columns-wrap`) : a.length >= m ? this.#ea(`studio.shell/columns-full`) : this.#ea(`studio.shell/columns-first`)}
        </p>
        ${r ? b$9`
                <div class="column-cells" data-columns=${y}>
                  ${v.map((e, t) => {
				let r = this.#ea(`studio.shell/columns-cell`, { number: String(t + 1) }), i = this.#$n(e) ?? (e.type === CORE_PRODUCTION_BLOCK_TYPES.stack ? void 0 : this.#Ve(e)), a = i ? `${r} · ${i}` : r;
				return b$9`<button
                      type="button"
                      class="inspector-item"
                      data-node-id=${e.id}
                      aria-label=${a}
                      title=${a}
                      @pointerenter=${() => {
					this.hoveredNodeId = e.id;
				}}
                      @pointerleave=${() => {
					this.hoveredNodeId === e.id && (this.hoveredNodeId = void 0);
				}}
                      @click=${() => {
					this.hoveredNodeId = void 0, this.#vi(e.id);
				}}
                    >
                      ${y > 2 ? t + 1 : r}
                    </button>`;
			})}
                </div>
                ${r === e && w ? this.#Vn(`inspector-item-add`, this.#ea(`studio.shell/add-block-into`, { slot: Q(s.label) }), w, `items`, e.id) : A$5}
              ` : A$5}
      </section>`;
		});
	}
	#Ot(e) {
		return isStudioCardIconName(e) ? w$9`<svg class="builder-icon" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d=${STUDIO_CARD_ICONS[e]}></path></svg>` : A$5;
	}
	#kt(e) {
		if (e.type !== CORE_PRODUCTION_BLOCK_TYPES.card && e.type !== CORE_PRODUCTION_BLOCK_TYPES.icon) return A$5;
		let t = e.type === CORE_PRODUCTION_BLOCK_TYPES.icon ? e : studioCardIcon(e), r = this.#ce().find((e) => e.type === CORE_PRODUCTION_BLOCK_TYPES.icon), a = {
			parentNodeId: e.id,
			slot: `actions`,
			position: 0
		};
		if (!r || !t && !this.#ye(r, a)) return A$5;
		let o = {
			"card-boxes": this.#ea(`studio.shell/card-boxes`),
			"card-cube": this.#ea(`studio.shell/card-cube`),
			"card-puzzle": this.#ea(`studio.shell/card-puzzle`),
			"card-code": this.#ea(`studio.shell/card-code`),
			"card-star": this.#ea(`studio.shell/card-star`),
			"card-heart": this.#ea(`studio.shell/card-heart`),
			"card-check": this.#ea(`studio.shell/card-check`),
			"card-globe": this.#ea(`studio.shell/card-globe`),
			"card-arrow": this.#ea(`studio.shell/card-arrow`)
		}, s = t?.properties.name, c = Q(r.label), l = this.#ea(`studio.shell/card-no-icon`);
		return b$9`<section class="card-icons" aria-label=${c}>
      <div class="card-icon-title">
        <span>${c}</span
        ><small>${isStudioCardIconName(s) ? o[s] : s ?? l}</small>
      </div>
      <div class="card-icon-choices">
        ${e.type === CORE_PRODUCTION_BLOCK_TYPES.card ? b$9`<button
                type="button"
                aria-label=${l}
                title=${l}
                aria-pressed=${String(t === void 0)}
                ?disabled=${t !== void 0 && !this.#_e(t, `studio.command/remove-node`)}
                @click=${() => {
			t && this.#te(t, !0);
		}}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M6 18 18 6"></path>
                </svg>
              </button>` : A$5}
        ${Object.entries(o).map(([e, i]) => b$9`<button
              type="button"
              title=${i}
              aria-label=${i}
              aria-pressed=${String(s === e)}
              ?disabled=${t !== void 0 && !this.#ht(`studio.command/set-property`)}
              @click=${() => {
			if (e === s) return;
			if (t) {
				this.#Ji(t, `name`, e, void 0);
				return;
			}
			let n = this.document, i = this.#R;
			n && i && this.#ye(r, a) && this.#Yr({
				...this.#$(n, i),
				payload: {
					destination: a,
					node: {
						authoring: { mode: `content` },
						bindings: {},
						id: this.#De(`icon`, collectDocumentIds(n.roots)),
						properties: {
							name: e,
							decorative: !0
						},
						slots: {},
						type: r.type,
						version: r.version
					}
				},
				type: `studio.command/insert-node`
			}) && this.#K(`studio.shell/announce-inserted`, { label: c });
		}}
            >
              ${this.#Ot(e)}
            </button>`)}
      </div>
    </section>`;
	}
	#At(e) {
		let t = this.#ue(e);
		return e.type === CORE_PRODUCTION_BLOCK_TYPES.columns && t && t === this.#Ur()?.columns ? [] : levelSlots(e, t).map(({ slot: r, children: a }) => {
			let o = t?.slots.find((e) => e.id === r), s = o === void 0 ? r : Q(o.label), c = this.#Te(e, r), l = a.filter((t) => t !== studioCardIcon(e)), d = e.type === CORE_PRODUCTION_BLOCK_TYPES.grid && r === `items`, f = d && l.every((e) => e.type === CORE_PRODUCTION_BLOCK_TYPES.card);
			return b$9`<section class="inspector-section inspector-items">
        <h3>
          ${r === `items` && o === void 0 ? this.#ea(`studio.shell/inspector-items`) : s}
        </h3>
        <ul class="inspector-rows">
          ${l.map((e) => {
				let t = this.#$n(e), r = this.#Ve(e);
				return b$9`<li>
              <button
                type="button"
                class="inspector-item"
                data-node-id=${e.id}
                @pointerenter=${() => {
					this.hoveredNodeId = e.id;
				}}
                @pointerleave=${() => {
					this.hoveredNodeId === e.id && (this.hoveredNodeId = void 0);
				}}
                @click=${() => {
					this.hoveredNodeId = void 0, this.#vi(e.id);
				}}
              >
                ${this.#Ot(studioCardIcon(e)?.properties.name)}
                <span dir="auto">${t?.length ? t : r}</span>
                ${t && !f ? b$9`<small>${r}</small>` : A$5}
                <span class="inspector-next" aria-hidden="true">›</span>
              </button>
            </li>`;
			})}
        </ul>
        ${c === void 0 ? A$5 : this.#Vn(`inspector-item-add`, d ? this.#ea(`studio.shell/inspector-add-item`) : e.type === CORE_PRODUCTION_BLOCK_TYPES.card && r === `actions` ? this.#ea(`studio.shell/inspector-add-action`) : this.#ea(`studio.shell/add-block-into`, { slot: s }), c, r, e.id)}
        ${d && l.length > 0 ? b$9`<button type="button" class="arrange-items" @click=${() => this.#oi(e.id)}>${this.#ea(`studio.shell/grid-arrange`)}</button>` : A$5}
      </section>`;
		});
	}
	#jt = [];
	#Mt = ``;
	#Nt = !1;
	#Pt;
	#Ft = `h1`;
	#It = `structure`;
	#Lt;
	#Rt = 0;
	#zt;
	#Bt;
	#Vt = !1;
	#Ht = () => {
		this.#Vt || (this.#Bt = void 0), this.requestUpdate();
	};
	#Ut() {
		return this.#Zt() && !this.localCanvasContext?.renderContext?.editingRegion && this.siteDesign?.status !== `saving` && this.sessionMode === `blueprint` && (!this.configuration || supportsStudioSiteRegions(this.configuration.session.hostCapabilities));
	}
	#Wt(t) {
		if (!this.#Ut() || !this.siteDesign || !this.document || this.#Bt) return;
		let r = this.siteDesign.style, i = r[t === `header` ? `headerBlocks` : `footerBlocks`] ?? [];
		delete r.headerBlocks, delete r.footerBlocks;
		let a = new Map(this.#ce().map((e) => [e.type, e.version])), s = this.#p.filter((e) => a.get(e.type) === e.version), c = s.map(({ type: e, version: t, revision: n }) => ({
			type: e,
			version: t,
			revision: n
		})), l = {
			...this.document,
			status: `draft`,
			roots: i,
			dependencyLock: {
				...this.document.dependencyLock,
				blocks: c
			}
		};
		delete l.typography;
		let u = this.configuration && {
			...this.configuration,
			session: {
				...this.configuration.session,
				blocks: c
			},
			blockDefinitions: s
		}, d = this.#le(), f = this.#m.filter((e) => d.some((t) => t.id === e.id && t.owner.id === e.owner.id) && e.blockDependencies.every((e) => a.get(e.type) === e.version)), p = {
			...this.localCanvasContext,
			renderContext: {
				...this.localCanvasContext?.renderContext,
				editingRegion: t,
				siteStyle: r
			}
		}, m = (e) => e.stopPropagation(), h = b$9`<kumwe-studio
      data-site-region=${t}
      .siteDesign=${this.siteDesign}
      ${n$17((t) => {
			t instanceof e && (t.#Pt = (e) => this.#Kt(e));
		})}
      .configuration=${u}
      .document=${l}
      .localCanvasContext=${p}
      .entryValues=${this.entryValues}
      .authoringControlRegistry=${this.authoringControlRegistry}
      .contentModel=${this.contentModel}
      .messages=${this.messages}
      .patterns=${f}
      .resourceSearchService=${this.resourceSearchService}
      .designControls=${this.#tt()}
      .viewports=${this.#et()}
      .inspectorMode=${`blueprint`}
      @studio-document-change=${this.#Gt}
      @studio-insert-request=${m}
      @studio-selection-change=${m}
      @studio-dirty-changed=${m}
      @studio-viewport-change=${m}
      @studio-scoped-style-change=${m}
    ></kumwe-studio>`;
		this.#Bt = {
			name: t,
			editor: h,
			invalid: !1
		}, this.requestUpdate(), this.updateComplete.then(() => this.shadowRoot?.querySelector(`.region-heading`)?.focus());
	}
	#Gt = (e) => {
		e.stopPropagation();
		let t = this.#Bt, n = this.siteDesign;
		if (!t || !n || !this.#Ut()) return;
		let r = n.style, i = t.name === `header` ? `headerBlocks` : `footerBlocks`, a = e.detail.document.roots;
		a.length ? r[i] = a : Reflect.deleteProperty(r, i), this.#Kt(r);
	};
	#Kt(e) {
		let t = this.#Bt;
		if (t && this.siteDesign && this.#Ut()) {
			this.#Vt = !0;
			try {
				this.siteDesign.edit(e), t.invalid = !1;
			} catch {
				t.invalid = !0;
			} finally {
				this.#Vt = !1, this.requestUpdate();
			}
		}
	}
	#qt() {
		let e = this.#Bt?.name;
		this.#Bt = void 0, this.requestUpdate(), this.updateComplete.then(() => {
			this.refreshPreviewGeometry(), (this.shadowRoot?.querySelector(`[data-build-region="${e}"]`) ?? this.shadowRoot?.querySelector(`main.canvas`))?.focus({ preventScroll: !0 }), e && this.#t?.ready.then(() => {
				this.#Bt || this.#t?.revealRegion(e);
			});
		});
	}
	#Jt() {
		let e = this.#Bt;
		if (!e) return A$5;
		let t = this.#ea(e.name === `footer` ? `studio.shell/site-control-bottom` : `studio.shell/site-control-top`);
		return b$9`<section class="region-workspace" aria-label=${t}>
      <div class="region-toolbar">
        <h2 tabindex="-1" class="region-heading">${builderIcon(`layout`)}${t}</h2>
        <span>${this.#ea(`studio.shell/region-guide`)}</span>
        <button type="button" data-region-done @click=${this.#qt}>
          ${this.#ea(e.invalid ? `studio.shell/region-discard` : this.siteView === `layout` ? `studio.shell/panel-back-to` : `studio.shell/region-done`, { label: this.#ea(`studio.shell/site-layout`) })}
        </button>
      </div>
      ${e.invalid ? b$9`<p role="alert">${this.#ea(`studio.shell/region-invalid`)}</p>` : A$5}
      ${i$16([e], () => e.editor)}
    </section>`;
	}
	#Yt() {
		return !this.configuration || supportsStudioSiteStyle(this.configuration.session.hostCapabilities);
	}
	#Xt() {
		if (this.#Yt()) return this.siteDesign?.style ?? this.theme?.siteStyle ?? this.localCanvasContext?.renderContext?.siteStyle;
	}
	#Zt() {
		return !!this.siteDesign && this.#Yt() && this.#Ni() && (!this.inspectorMode || this.inspectorMode === `blueprint`) && !this.#he();
	}
	#Qt(e) {
		let t = this.#Xt(), n = this.siteDesign?.baseFont;
		return {
			...t ? {
				site: t,
				baseColor: this.siteDesign?.baseColors?.[e]
			} : {},
			...n ? { baseFont: n } : {},
			...this.#Zt() ? { onSite: (e) => {
				this.#Ft = e, this.#$t(`typography`);
			} } : {}
		};
	}
	#$t(e) {
		if (this.#Zt()) {
			if (e === `pages` && (this.#Mt = ``), e === `templates`) this.siteView = void 0, this.panelView = `structure`, this.libraryQuery = ``, this.#H(`patterns`), this.libraryOpen = !0, this.activePane = `library`, this.#B(), this.updateComplete.then(() => this.shadowRoot?.querySelector(`.library-search input`)?.focus());
			else {
				if (!this.siteView) this.#It = this.panelView, this.#Lt = this.#ai(), this.#Rt = this.shadowRoot?.querySelector(this.panelView === `details` ? `aside.inspector` : `aside.outline`)?.scrollTop ?? 0, this.#jt = [];
				else {
					let t = this.#jt.indexOf(e);
					t < 0 ? this.#jt.push(this.siteView) : this.#jt.length = t;
				}
				this.panelView = `details`, (this.activePane === `outline` || this.#ji()) && (this.activePane = `inspector`), this.#mi = !1, this.siteView = e, this.updateComplete.then(() => {
					this.shadowRoot?.querySelector(`.site-head h2`)?.focus({ preventScroll: !0 }), this.#Fi();
				});
			}
		}
	}
	#en(e = !1) {
		let t = this.siteView;
		this.#ui = !0, this.siteView = e ? void 0 : this.#jt.pop(), this.siteView || (this.panelView = this.#It, this.panelView === `structure` && this.activePane === `inspector` && (this.activePane = `outline`)), this.updateComplete.then(() => {
			let e = this.shadowRoot?.querySelector(this.panelView === `structure` ? `aside.outline` : `aside.inspector`);
			if (!e) return;
			e.scrollTop = this.siteView ? 0 : this.#Rt;
			let n = this.siteView ? e.querySelector(t === `typography` && this.siteView === `pages` ? `.edit-global-type` : `[data-site-open="${t}"]`) : this.#Lt;
			(n instanceof HTMLElement && e.contains(n) ? n : e).focus({ preventScroll: !0 }), this.siteView && n?.scrollIntoView({ block: `nearest` });
		});
	}
	#tn() {
		let e = this.siteDesign;
		return !this.siteView || !e || !this.#Zt() ? A$5 : renderSitePanel({
			design: e,
			view: this.siteView,
			parent: this.#jt.at(-1),
			buildRegion: this.#Ut() ? (e) => this.#Wt(e) : void 0,
			level: this.#Ft,
			message: (e, t) => this.#ea(e, t),
			back: () => this.#en(),
			exit: () => this.#en(!0),
			open: (e) => this.#$t(e),
			onLevel: (e) => {
				this.#Ft = e, this.requestUpdate();
			},
			templates: this.#le().length > 0,
			pageOptions: this.siteView === `pages` || this.siteView === `website` ? this.#in() : A$5,
			query: this.#Mt,
			search: (e) => {
				this.#Mt = e, this.requestUpdate();
			},
			region: this.localCanvasContext?.renderContext?.editingRegion,
			edit: this.#Pt,
			report: (e) => this.#K(e)
		});
	}
	#nn() {
		if (!this.#Zt()) return A$5;
		let e = this.localCanvasContext?.renderContext?.editingRegion, t = (e, t) => b$9`<button type="button" data-site-open=${e} @click=${() => this.#$t(e)}>
        ${e === `website` ? builderIcon(`website`) : A$5}${this.#ea(t)}
        ${e === `website` ? builderIcon(`next`) : A$5}
      </button>`;
		return b$9`<div class="site-launch">
      ${e ? b$9`${t(e === `header` ? `headerStyle` : `footerStyle`, `studio.shell/site-control-chrome`)}
            ${t(`menus`, `studio.shell/site-menus`)}` : t(`website`, `studio.shell/site-website`)}
    </div>`;
	}
	#rn = `heading`;
	#in() {
		return this.inspectorMode && this.inspectorMode !== `blueprint` || this.localCanvasContext?.renderContext?.editingRegion || !this.#ht(`studio.command/set-page-typography`) || this.configuration && !supportsStudioPageTypography(this.configuration.session.hostCapabilities) ? A$5 : b$9`<details class="page-options" ?open=${this.#Nt}>
      <summary
        @click=${(e) => {
			e.preventDefault(), this.#Nt = !this.#Nt, this.requestUpdate();
		}}
      >
        ${this.#ea(`studio.shell/page-only`)}
      </summary>
      ${this.#Nt ? this.#an() : A$5}
    </details>`;
	}
	#an() {
		let e = this.#rn;
		return renderTextStyle({
			...this.#Qt(e),
			page: this.document?.typography,
			parts: [`heading`, `body`],
			part: e,
			disabled: this.#he() || !this.#ht(`studio.command/set-page-typography`),
			message: (e) => this.#ea(e),
			onPart: (e) => {
				this.#rn = e, this.requestUpdate();
			},
			onChange: (t) => {
				let n = this.document, r = this.#R;
				if (!n || !r || this.#he() || !this.#ht(`studio.command/set-page-typography`)) return;
				let i = { ...n.typography };
				Object.keys(t).length ? i[e] = t : Reflect.deleteProperty(i, e), this.#Yr({
					...this.#$(n, r),
					type: `studio.command/set-page-typography`,
					payload: Object.keys(i).length ? { typography: i } : {}
				}) && this.#K(`studio.shell/page-styles-updated`);
			}
		});
	}
	#on(e) {
		let t = this.#he(), r = !this.#ht(`studio.command/set-property`), a = !this.#ht(`studio.command/set-binding`), o = this.#ue(e), s = !o?.ports.length && !o?.slots.length, c = this.#sn(e, r), l = this.#f?.nodes.some((t) => t.nodeId === e.id && t.ports.length > 0) === !0, u = this.#kn(e, a), d = o && (!this.configuration || supportsStudioTypography(this.configuration.session.hostCapabilities)) ? studioTextParts(e.type) : [], f = d.includes(this.#wt) ? this.#wt : d[0];
		return b$9`
      <h3 class="inspector-selection">${this.#Ve(e)}</h3>
      ${t ? b$9`<p class="hint inspector-read-only">${this.#ea(`studio.shell/inspector-read-only`)}</p>` : A$5}
      <div class="inspector-sections">
        <details class="inspector-content" ?open=${this.#Tt === `content`}>
          ${this.#Et(`content`)}
          ${f ? b$9`<button
                  class="text-style-link"
                  type="button"
                  @click=${() => {
			this.#Tt = `settings`, this.requestUpdate(), this.updateComplete.then(() => this.shadowRoot?.querySelector(`.inspector-settings .text-style h3`)?.focus());
		}}
                >
                  <span aria-hidden="true">Aa</span
                  >${this.#ea(`studio.shell/text-style-link`)}<span
                    class="inspector-next"
                    aria-hidden="true"
                    >›</span
                  >
                </button>` : A$5}
          ${this.#kt(e)} ${this.#Dt(e)}
          ${this.#cn(e, t)}
          ${this.#un(e, t)}
          ${this.#yn(e, a)}
          ${s ? c : A$5} ${this.#At(e)}
          ${l ? b$9`<button
                  type="button"
                  class="inspector-dynamic"
                  @click=${() => {
			this.#Tt = `advanced`, this.requestUpdate(), this.updateComplete.then(() => {
				this.shadowRoot?.querySelector(`.inspector-advanced[open] > summary`)?.focus();
			});
		}}
                >
                  ${builderIcon(`link`)}${this.#ea(`studio.shell/inspector-dynamic`)}<span
                    class="inspector-next"
                    aria-hidden="true"
                    >›</span
                  >
                </button>` : A$5}
          ${this.#Rn(e)}
        </details>
        <details class="inspector-settings" ?open=${this.#Tt === `settings`}>
          ${this.#Et(`settings`)}
          ${f ? renderTextStyle({
			...this.#Qt(f),
			node: e,
			page: this.document?.typography,
			parts: d,
			part: f,
			disabled: t || !this.#ht(`studio.command/set-typography`),
			message: (e) => this.#ea(e),
			onPart: (e) => {
				this.#wt = e, this.requestUpdate();
			},
			onChange: (t) => {
				let n = this.document, r = this.#R;
				if (!n || !r || !this.#ht(`studio.command/set-typography`)) return;
				let i = { ...e.typography };
				Object.keys(t).length ? i[f] = t : Reflect.deleteProperty(i, f), this.#Yr({
					...this.#$(n, r),
					payload: {
						nodeId: e.id,
						...Object.keys(i).length ? { typography: i } : {}
					},
					type: `studio.command/set-typography`
				}) && this.#K(`studio.shell/text-style-updated`);
			}
		}) : A$5}
          ${s ? A$5 : c}
          ${this.#Dn(e, o, r)}
          ${this.#En(e, !this.#ht(`studio.command/batch`))}
          ${this.#On(e, r)}
          ${this.#Zi() === void 0 ? A$5 : this.#Nn(e, !this.#ht(`studio.command/set-size-role`))}
        </details>
        <details class="inspector-advanced" ?open=${this.#Tt === `advanced`}>
          ${this.#Et(`advanced`)} ${l ? u : A$5}
          ${this.#Zi() === void 0 ? b$9`<details class="inspector-sizing inspector-technical">
                  <summary>${this.#ea(`studio.shell/size-roles`)}</summary>
                  ${this.#Nn(e, !this.#ht(`studio.command/set-size-role`))}
                </details>` : A$5}
          <details class="inspector-technical">
            <summary>${this.#ea(`studio.shell/inspector-technical`)}</summary>
            ${l && this.contentModel ? b$9`<p class="hint inspector-binding-model">${this.#ea(`studio.shell/inspector-binding-model`, { model: `${this.contentModel.id}@${this.contentModel.version}#${this.contentModel.revision}` })}</p>` : A$5}
            <dl>
              <div>
                <dt>${this.#ea(`studio.shell/inspector-identifier`)}</dt>
                <dd>${e.id}</dd>
              </div>
              <div>
                <dt>${this.#ea(`studio.shell/inspector-type`)}</dt>
                <dd>${e.type}@${e.version}</dd>
              </div>
            </dl>
            <p class="hint">${this.#ea(`studio.shell/inspector-hint`)}</p>
            ${this.#Fn(e, r)}
            ${l ? A$5 : u}
          </details>
          ${this.activeViewport === void 0 ? A$5 : b$9`<details class="inspector-technical">
                  <summary>${this.#ea(`studio.shell/inspector-devices`)}</summary>
                  <p class="hint">${this.#ea(`studio.shell/inspector-devices-help`)}</p>
                  ${this.#Pn(e, r)}
                </details>`}
        </details>
      </div>
    `;
	}
	#sn(e, t) {
		let r = this.#ue(e), a = r?.propertySchema.properties, o = this.authoringControlRegistry ?? this.#l, s = typeof a == `object` && a && !Array.isArray(a) ? a : {}, c = this.#tt(), l = this.#Ni(), d = this.#Qn(e, `items`), f = this.activeViewport, p = f ?? (e.responsive?.columns ? STUDIO_LOCAL_CANVAS_VIEWPORTS.find((e) => e.id === `expanded`) : void 0);
		return b$9`<section class="scalar-properties">
      ${e.type === CORE_PRODUCTION_BLOCK_TYPES.grid && r ? b$9`<label class="scalar-control" data-scalar-key="property:columns">
              <span
                >${this.#ea(`studio.shell/grid-across`)}${f ? b$9` · ${Q(f.label)}` : A$5}</span
              >
              <select
                class="grid-count"
                ?disabled=${t}
                @change=${(n) => {
			let r = n.currentTarget;
			if (t || !(r instanceof HTMLSelectElement)) return;
			let i = Number(r.value);
			r.value = String(d), i !== d && Number.isInteger(i) && i >= 1 && i <= 12 && this.#Ji(e, `columns`, i, p && (!p.base || e.responsive?.columns?.[p.id] !== void 0) ? p : void 0);
		}}
              >
                ${Array.from({ length: 12 }, (e, t) => b$9`<option value=${t + 1} .selected=${d === t + 1}>${t + 1}</option>`)}
              </select>
            </label>` : A$5}
      ${(r?.propertyControls ?? []).filter((e) => !o.supports(e.control)).map((n) => {
			if (r?.themeControls.some((e) => n.control === `studio.control/${e}` && c?.some((t) => t.id === e)) || l && n.property === `collapse` && (e.type === CORE_PRODUCTION_BLOCK_TYPES.grid || e.type === CORE_PRODUCTION_BLOCK_TYPES.columns)) return A$5;
			if (e.type === CORE_PRODUCTION_BLOCK_TYPES.image && n.property === `fit`) {
				let t = e.bindings.asset?.source, n = t?.kind === `static-value` ? t.value : t?.kind === `entry-field` ? this.entryValues?.read(t.fieldPath) : void 0, r = n && typeof n == `object` && !Array.isArray(n) ? n.renditionIntent : void 0;
				if (r && typeof r == `object` && !Array.isArray(r) && r.fit !== void 0) return A$5;
			}
			let a = s[n.property];
			if (!isScalarControlSchema(a)) return A$5;
			let o = (!l || !isCoreProductionBlockType(e.type) || [
				`alignment`,
				`spacing`,
				`direction`,
				`visibility`,
				`appearance`,
				`tone`,
				`style`,
				`size`,
				`theme`,
				`aspect-ratio`,
				`display-mode`,
				`show-line-numbers`,
				`fit`,
				`columns`
			].includes(n.property)) && f && (!f.base || e.responsive?.[n.property]?.[f.id] !== void 0) ? f : void 0, d = o ? e.responsive?.[n.property]?.[o.id] ?? e.properties[n.property] : e.properties[n.property], p = e.type === CORE_PRODUCTION_BLOCK_TYPES.heading && n.property === `level` && a.type === `integer` && a.minimum === 1 && a.maximum === 6;
			return renderScalarControl({
				key: `property:` + n.property,
				label: n.label === void 0 ? p ? this.#ea(`studio.shell/heading-level`) : n.property === `direction` && e.type === CORE_PRODUCTION_BLOCK_TYPES.stack ? this.#ea(`studio.shell/stack-flow`) : n.property.replaceAll(`-`, ` `).replace(/^./, (e) => e.toUpperCase()) : Q(n.label),
				...e.type === CORE_PRODUCTION_BLOCK_TYPES.stack && n.property === `direction` ? { optionLabel: (e) => e === `inline` ? this.#ea(`studio.shell/stack-inline`) : this.#ea(`studio.shell/stack-block`) } : {},
				schema: p ? {
					...a,
					enum: [
						1,
						2,
						3,
						4,
						5,
						6
					]
				} : a,
				value: d,
				readOnly: t,
				onChange: (t) => {
					this.#Ji(e, n.property, t, o);
				}
			});
		})}
    </section>`;
	}
	#cn(e, t) {
		return b$9`<section class="scalar-ports">
      ${(this.#ue(e)?.ports ?? []).map((n) => {
			let r = n.authoring?.control;
			if (n.multiple || ![
				`studio.control/single-line-text`,
				`studio.control/multi-line-text`,
				`studio.control/switch`,
				`studio.control/number`,
				`studio.control/integer`
			].includes(r ?? ``)) return A$5;
			let a = e.bindings[n.id], o = a?.source.kind === `entry-field` ? a.source : void 0, s = o !== void 0 && this.#ln(o.fieldPath), c = o ? this.entryValues?.read(o.fieldPath) : a?.source.kind === `static-value` ? a.source.value : void 0, l = { type: n.valueType === `boolean` ? `boolean` : n.valueType === `integer` ? `integer` : n.valueType === `number` ? `number` : `string` };
			return renderScalarControl({
				key: `port:` + n.id,
				label: Q(n.label),
				schema: l,
				value: c,
				multiline: r === `studio.control/multi-line-text`,
				readOnly: t || n.authoring?.readOnly === !0 || a !== void 0 && a.source.kind !== `static-value` && !s || !o && !this.#ht(`studio.command/set-binding`),
				onChange: (t) => {
					this.#mn(e, n.id, t);
				}
			});
		})}
    </section>`;
	}
	#ln(e) {
		if (this.localCanvasContext?.renderContext?.editingRegion || this.entryValues === void 0 || this.#he()) return !1;
		let t = this.contentModel?.fields, n;
		for (let r of e) {
			if ((n = t?.find((e) => e.id === r)) === void 0 || n.authoring?.readOnly === !0 || n.authoring?.hidden === !0) return !1;
			t = n.fields;
		}
		return n !== void 0;
	}
	#un(e, t) {
		let r = this.#dn(e, t);
		return r.length === 0 ? A$5 : b$9`
      <section class="inspector-section inspector-authoring" aria-label="Studio authoring controls">
        <h3 class="visually-hidden">Authoring</h3>
        <ul class="inspector-rows">
          ${r.map((t) => b$9`
              <li
                class="inspector-authoring-row"
                data-authoring-kind=${t.kind}
                data-authoring-name=${t.name}
              >
                <span class="inspector-name">${t.label}</span>
                <div
                  class="inspector-authoring-control"
                  ?data-optional-media=${e.type === CORE_PRODUCTION_BLOCK_TYPES.card && t.kind === `port` && t.name === `media`}
                  data-media-fit=${e.type === CORE_PRODUCTION_BLOCK_TYPES.image ? e.properties.fit ?? `cover` : A$5}
                  ?data-media-source-only=${t.control === STUDIO_AUTHORING_CONTROL_IDS.mediaReference && e.type !== CORE_PRODUCTION_BLOCK_TYPES.card && e.type !== CORE_PRODUCTION_BLOCK_TYPES.image && e.type !== CORE_PRODUCTION_BLOCK_TYPES.cover}
                  ?data-media-background=${e.type === CORE_PRODUCTION_BLOCK_TYPES.cover}
                  data-authoring-key=${t.key}
                  data-authoring-control=${t.control}
                ></div>
              </li>
            `)}
        </ul>
      </section>
    `;
	}
	#dn(e, t) {
		let n = this.#ue(e);
		if (n === void 0) return [];
		let r = this.authoringControlRegistry ?? this.#l, i = [];
		for (let a of n.propertyControls ?? []) {
			if (!r.supports(a.control) || this.localCanvasContext?.renderContext?.editingRegion && a.control === STUDIO_AUTHORING_CONTROL_IDS.scopedCss) continue;
			let n = a.control === STUDIO_AUTHORING_CONTROL_IDS.scopedCss ? q(a.control) : e.properties[a.property] ?? (K(a.control) ? q(a.control) : void 0);
			i.push({
				control: a.control,
				key: `${e.id}:property:${a.property}`,
				kind: `property`,
				label: a.label === void 0 ? a.help === void 0 ? a.property : Q(a.help) : Q(a.label),
				name: a.property,
				nodeId: e.id,
				readOnly: t,
				value: n
			});
		}
		for (let a of n.ports) {
			let n = a.authoring;
			if (n?.control === void 0 || !r.supports(n.control)) continue;
			let o = e.bindings[a.id], s = o?.source.kind === `entry-field` && this.entryValues !== void 0 ? this.entryValues.read(o.source.fieldPath) : o?.source.kind === `static-value` ? o.source.value : K(n.control) ? q(n.control) : void 0;
			i.push({
				...o === void 0 ? {} : { binding: o },
				control: n.control,
				key: `${e.id}:port:${a.id}`,
				kind: `port`,
				label: Q(a.label) || a.id,
				name: a.id,
				nodeId: e.id,
				...n.profile === void 0 ? {} : { profile: n.profile },
				readOnly: t || n.readOnly === !0 || o !== void 0 && o.source.kind !== `static-value` && !(o.source.kind === `entry-field` && this.#ln(o.source.fieldPath)),
				value: s === void 0 && n.control === STUDIO_AUTHORING_CONTROL_IDS.richText ? q(n.control) : s
			});
		}
		return i;
	}
	async #fn() {
		if (!this.isConnected || this.shadowRoot === null) {
			this.#vn();
			return;
		}
		let e = this.document === void 0 || this.selectedNodeId === void 0 ? void 0 : this.#ee(this.selectedNodeId), t = e === void 0 ? [] : this.#dn(e, this.#he()), n = /* @__PURE__ */ new Map();
		for (let e of this.shadowRoot.querySelectorAll(`[data-authoring-key]`)) {
			let t = e.dataset.authoringKey;
			t !== void 0 && n.set(t, e);
		}
		let r = new Set(t.map((e) => e.key));
		for (let [e, t] of this.#o) r.has(e) && n.get(e) === t.holder || this.#_n(e, t);
		for (let e of [...this.#c.keys()]) r.has(e) || this.#c.delete(e);
		let i = this.authoringControlRegistry ?? this.#l;
		for (let e of t) {
			let t = n.get(e.key);
			if (t === void 0) continue;
			let r = J(e), a = this.#o.get(e.key);
			if (a?.holder === t && a.signature === r) continue;
			let o = a !== void 0 && this.shadowRoot.activeElement !== null && a.holder.contains(this.shadowRoot.activeElement);
			a !== void 0 && this.#_n(e.key, a), t.replaceChildren();
			try {
				let n = {
					...e.binding === void 0 ? {} : { binding: e.binding },
					holder: t,
					onChange: (t) => {
						this.#pn(e, t);
					},
					...e.profile === void 0 ? {} : { profile: e.profile },
					readOnly: e.readOnly,
					usage: `studio.media/content`,
					value: structuredClone(e.value)
				}, a = await i.mount(e.control, n), s = this.#ee(e.nodeId), c = s ? this.#dn(s, this.#he()).find((t) => t.key === e.key) : void 0;
				if (!t.isConnected || c === void 0 || J(c) !== r) {
					a.destroy();
					continue;
				}
				this.#o.set(e.key, {
					handle: a,
					holder: t,
					signature: r
				}), this.#gn(e.key, void 0), o && a.focus();
			} catch (n) {
				if (n instanceof MediaServicesRequiredError) {
					t.textContent = this.#ea(`studio.shell/media-service-required`), this.#gn(e.key, void 0);
					continue;
				}
				t.replaceChildren(document.createTextNode(n instanceof Error ? `Control unavailable: ${n.message}` : `Control unavailable.`)), this.#gn(e.key, {
					code: `studio.authoring/control-unavailable`,
					location: { nodeId: e.nodeId },
					message: {
						defaultMessage: `The ${e.label} authoring control is unavailable.`,
						key: `studio.authoring/control-unavailable`
					},
					parameters: {
						control: e.control,
						name: e.name
					},
					severity: `error`
				});
			}
		}
	}
	#pn(e, t) {
		let n = this.#ee(e.nodeId), r;
		if (n === void 0 || e.readOnly) return;
		if (!t.valid) {
			this.#gn(e.key, {
				code: `studio.authoring/invalid-control-value`,
				location: { nodeId: n.id },
				message: {
					defaultMessage: `${e.label} contains an invalid value.`,
					key: `studio.authoring/invalid-control-value`
				},
				parameters: {
					control: e.control,
					name: e.name
				},
				severity: `error`
			});
			return;
		}
		if (e.kind === `property`) {
			let i = X(t.value);
			if (i === void 0) {
				this.#hn(e, n.id);
				return;
			}
			e.control === STUDIO_AUTHORING_CONTROL_IDS.scopedCss ? (this.dispatchEvent(new CustomEvent(`studio-scoped-style-change`, {
				bubbles: !0,
				composed: !0,
				detail: {
					nodeId: n.id,
					value: i
				}
			})), r = !0) : r = this.#Ji(n, e.name, i, void 0);
		} else r = this.#mn(n, e.name, t.value);
		if (!r) return;
		this.#gn(e.key, void 0);
		let i = this.#ee(n.id), a = i ? this.#dn(i, this.#he()).find((t) => t.key === e.key) : void 0, o = this.#o.get(e.key);
		o !== void 0 && a !== void 0 && (o.signature = J(a));
	}
	#mn(e, t, n) {
		let r = e.bindings[t];
		if (r?.source.kind === `entry-field`) {
			let e = X(n);
			if (e === void 0 || !this.#ln(r.source.fieldPath)) return !1;
			try {
				return this.entryValues?.write(r.source.fieldPath, e), !0;
			} catch (e) {
				return this.#K(`studio.shell/announce-command-failed`, { message: e instanceof Error ? e.message : String(e) }), !1;
			}
		}
		if (r !== void 0 && r.source.kind !== `static-value`) return !1;
		if (n === void 0) return r === void 0 || (this.#_t(e, t), this.#ee(e.id)?.bindings[t] === void 0);
		let i = X(n);
		if (i === void 0) return !1;
		let a = this.#R, o = this.document;
		if (a === void 0 || o === void 0 || !this.#ht(`studio.command/set-binding`)) return !1;
		let s = r === void 0 ? {
			onError: `error`,
			onNull: `empty`,
			source: {
				kind: `static-value`,
				value: i
			},
			transforms: []
		} : {
			...r,
			source: {
				kind: `static-value`,
				value: i
			}
		}, c = {
			...this.#$(o, a),
			payload: {
				binding: s,
				nodeId: e.id,
				port: t
			},
			type: `studio.command/set-binding`
		};
		return this.#Yr(c) ? (this.#K(`studio.shell/announce-binding-set`, { port: t }), !0) : !1;
	}
	#hn(e, t) {
		this.#gn(e.key, {
			code: `studio.authoring/non-canonical-control-value`,
			location: { nodeId: t },
			message: {
				defaultMessage: `${e.label} did not produce bounded canonical JSON.`,
				key: `studio.authoring/non-canonical-control-value`
			},
			parameters: {
				control: e.control,
				name: e.name
			},
			severity: `error`
		});
	}
	#gn(e, t) {
		let n = this.#c.get(e);
		if (t === void 0) {
			if (n === void 0) return;
			this.#c.delete(e), this.requestUpdate();
		} else (n?.code !== t.code || n.message.defaultMessage !== t.message.defaultMessage) && (this.#c.set(e, t), this.requestUpdate());
	}
	#_n(e, t) {
		try {
			t.handle.destroy();
		} catch {}
		this.#o.delete(e);
	}
	#vn() {
		for (let [e, t] of this.#o) this.#_n(e, t);
		this.#c.clear();
	}
	#yn(e, t) {
		let r = this.#bn(e, t);
		if (r.length === 0) return A$5;
		let a = this.resourceSearchService !== void 0 && this.#Gi();
		return b$9`
      <section class="inspector-section inspector-resource-bindings" aria-label="Resource bindings">
        <h3>Resources</h3>
        <ul class="inspector-rows">
          ${r.map((e) => b$9`
              <li class="inspector-row" data-resource-port=${e.port}>
                <span class="inspector-name">${e.label}</span>
                ${a ? b$9`<div
                        class="inspector-resource-control"
                        data-resource-authoring-key=${e.key}
                      ></div>` : b$9`<p class="inspector-binding-status resource-browser-unavailable">
                        Resource browsing is unavailable in this
                        session.${e.binding === void 0 ? `` : ` The stored ${e.binding.source.kind} binding remains unchanged.`}
                      </p>`}
              </li>
            `)}
        </ul>
      </section>
    `;
	}
	#bn(e, t) {
		let n = this.#ue(e);
		return n === void 0 ? [] : n.ports.filter((e) => e.valueType === `resource`).map((n) => {
			let r = e.bindings[n.id];
			return {
				...r === void 0 ? {} : { binding: r },
				key: `resource:${e.id}:${n.id}`,
				label: Q(n.label) || n.id,
				multiple: n.multiple,
				nodeId: e.id,
				port: n.id,
				readOnly: t || n.authoring?.readOnly === !0 || r !== void 0 && r.source.kind !== `resource-reference`
			};
		});
	}
	#xn() {
		let e = this.resourceSearchService;
		if (!this.isConnected || this.shadowRoot === null || e === void 0 || !this.#Gi()) {
			this.#Tn();
			return;
		}
		let t = this.document === void 0 || this.selectedNodeId === void 0 ? void 0 : this.#ee(this.selectedNodeId), n = t === void 0 ? [] : this.#bn(t, this.#he()), r = /* @__PURE__ */ new Map();
		for (let e of this.shadowRoot.querySelectorAll(`[data-resource-authoring-key]`)) {
			let t = e.dataset.resourceAuthoringKey;
			t !== void 0 && r.set(t, e);
		}
		let i = new Set(n.map((e) => e.key));
		for (let [e, t] of this.#L) i.has(e) && r.get(e) === t.holder || this.#wn(e, t);
		let a = !1;
		for (let e of [...this.#c.keys()]) e.startsWith(`resource:`) && !i.has(e) && (this.#c.delete(e), a = !0);
		a && this.requestUpdate();
		for (let t of n) {
			let n = r.get(t.key);
			if (n === void 0) continue;
			let i = Y(t), a = this.#L.get(t.key);
			if (a?.holder === n && a.signature === i) continue;
			let o = a !== void 0 && this.shadowRoot.activeElement !== null && a.holder.contains(this.shadowRoot.activeElement);
			a !== void 0 && this.#wn(t.key, a), n.replaceChildren();
			try {
				let r = mountStudioResourceBindingControl({
					...t.binding === void 0 ? {} : { binding: t.binding },
					holder: n,
					label: t.label,
					multiple: t.multiple,
					onChange: (e) => this.#Sn(t, e),
					readOnly: t.readOnly,
					service: e
				}), a = this.#ee(t.nodeId), s = a ? this.#bn(a, this.#he()).find((e) => e.key === t.key) : void 0;
				if (!n.isConnected || s === void 0 || Y(s) !== i) {
					r.destroy();
					continue;
				}
				this.#L.set(t.key, {
					handle: r,
					holder: n,
					signature: i
				}), this.#gn(t.key, void 0), o && r.focus();
			} catch {
				n.replaceChildren(document.createTextNode(`Resource browser is unavailable.`)), this.#gn(t.key, {
					code: `studio.authoring/resource-control-unavailable`,
					location: { nodeId: t.nodeId },
					message: {
						defaultMessage: `The ${t.label} resource browser is unavailable.`,
						key: `studio.authoring/resource-control-unavailable`
					},
					parameters: { port: t.port },
					severity: `error`
				});
			}
		}
	}
	#Sn(e, t) {
		let n = this.#ee(e.nodeId);
		if (n === void 0 || e.readOnly) return;
		let r = this.#bn(n, this.#he()).find((t) => t.key === e.key), i;
		if (r === void 0 || r.readOnly) return;
		if (t.source === void 0) {
			if (n.bindings[e.port] === void 0) return;
			this.#_t(n, e.port), i = this.#ee(n.id)?.bindings[e.port] === void 0;
		} else i = this.#Cn(n, e.port, t.source);
		if (!i) return;
		this.#gn(e.key, void 0);
		let a = this.#ee(n.id), o = a ? this.#bn(a, this.#he()).find((t) => t.key === e.key) : void 0, s = this.#L.get(e.key);
		s !== void 0 && o !== void 0 && (s.signature = Y(o));
	}
	#Cn(e, t, n) {
		if (!isStudioResourceReference(n)) return !1;
		let r = e.bindings[t];
		if (r !== void 0 && r.source.kind !== `resource-reference`) return !1;
		let i = this.#R, a = this.document;
		if (i === void 0 || a === void 0 || !this.#ht(`studio.command/set-binding`)) return !1;
		let o = {
			onError: `error`,
			onNull: `empty`,
			source: structuredClone(n),
			transforms: []
		}, s = {
			...this.#$(a, i),
			payload: {
				binding: o,
				nodeId: e.id,
				port: t
			},
			type: `studio.command/set-binding`
		};
		return this.#Yr(s) ? (this.#K(`studio.shell/announce-binding-set`, { port: t }), !0) : !1;
	}
	#wn(e, t) {
		try {
			t.handle.destroy();
		} catch {}
		this.#L.delete(e);
	}
	#Tn() {
		for (let [e, t] of this.#L) this.#wn(e, t);
		let e = !1;
		for (let t of [...this.#c.keys()]) t.startsWith(`resource:`) && (this.#c.delete(t), e = !0);
		e && this.isConnected && this.requestUpdate();
	}
	#En(e, t) {
		let r = this.theme;
		if (r === void 0) return A$5;
		let a = r.recipes.filter((t) => t.blockType === e.type);
		if (a.length === 0) return A$5;
		let o = e.properties[RECIPE_MARKER_PROPERTY];
		return b$9`
      <section
        class="inspector-section inspector-recipes"
        aria-label=${this.#ea(`studio.shell/inspector-recipes-heading`)}
      >
        <h3>${this.#ea(`studio.shell/inspector-recipes-heading`)}</h3>
        <label class="inspector-row">
          <span class="inspector-name">${this.#ea(`studio.shell/inspector-recipe-label`)}</span>
          <select
            class="inspector-recipe-select"
            data-current-value=${typeof o == `string` ? o : ``}
            ?disabled=${t}
            @change=${(t) => {
			let n = t.currentTarget;
			n instanceof HTMLSelectElement && n.value !== `` && this.#it(e, n.value);
		}}
          >
            <option value="" disabled .selected=${typeof o != `string`}>
              ${this.#ea(`studio.shell/inspector-recipe-placeholder`)}
            </option>
            ${a.map((e) => b$9`
                <option value=${e.id} .selected=${o === e.id}>
                  ${Q(e.label)}
                </option>
              `)}
          </select>
        </label>
      </section>
    `;
	}
	#Dn(e, t, r) {
		let a = CORE_PRODUCTION_CONTROL_IDS.presentation;
		if (!t?.propertyControls?.some((e) => e.property === `design` && e.control === a) || (this.authoringControlRegistry ?? this.#l).supports(a)) return A$5;
		let o = (t.propertySchema.properties?.design)?.properties?.animation, { design: s = {} } = e.properties;
		if (!isScalarControlSchema(o) || !Array.isArray(o.enum) || typeof s != `object` || !s || Array.isArray(s)) return A$5;
		let c = [
			[`none`, `studio.shell/block-animation-none`],
			[`fade`, `studio.shell/block-animation-fade`],
			[`slide`, `studio.shell/block-animation-slide`],
			[`scale`, `studio.shell/block-animation-scale`],
			[`parallax`, `studio.shell/block-animation-parallax`]
		], l = o.enum, u = c.filter(([e]) => l.includes(e)), f = s.animation ?? `none`, p = (t = !1, n = !1) => {
			let r = this.document, i = () => {
				if (this.selectedNodeId === e.id && this.document === r && this.isConnected) {
					if (n && this.#Tt === `settings`) {
						let e = this.shadowRoot?.querySelector(`aside.inspector`), t = e?.querySelector(`.motion-controls`);
						if (e && t) {
							let n = t.getBoundingClientRect().bottom - e.getBoundingClientRect().bottom + 12, r = (e.querySelector(`[data-scalar-key="property:design.animation"]`)?.getBoundingClientRect().top ?? 0) - e.getBoundingClientRect().top - 60;
							n > 0 && r > 0 && e.scrollBy?.({
								top: Math.min(r, n),
								behavior: this.#fi() ? `smooth` : `instant`
							});
						}
					}
					this.#t?.playMotion(e.id, t);
				}
			}, a = this.ownerDocument.defaultView;
			t && a?.requestAnimationFrame ? a.requestAnimationFrame(i) : i();
		};
		return u.some(([e]) => e === f) ? b$9`<label class="scalar-control" data-scalar-key="property:design.animation">
        <span>${this.#ea(`studio.shell/block-animation`)}</span>
        <select
          data-current-value=${f}
          ?disabled=${r}
          @change=${(t) => {
			let n = t.currentTarget;
			if (r || !(n instanceof HTMLSelectElement)) return;
			let i = n.value;
			i !== f && u.some(([e]) => e === i) && this.#Ji(e, `design`, {
				...s,
				animation: i
			}, void 0) && i !== `none` && p(!0, !0);
		}}
        >
          ${u.map(([e, t]) => b$9`<option value=${e} .selected=${f === e}>${this.#ea(t)}</option>`)}
        </select>
      </label>
      ${f !== `none` && typeof f == `string` && (!this.configuration || supportsStudioMotion(this.configuration.session.hostCapabilities)) ? renderMotionControls({
			kind: f,
			motion: e.motion,
			defaults: this.#Xt()?.motion,
			disabled: this.#he() || !this.#ht(`studio.command/set-motion`),
			replay: this.#Ni() ? () => p() : void 0,
			message: (e) => this.#ea(e),
			change: (t) => {
				let n = this.document, r = this.#R;
				n && r && this.#ht(`studio.command/set-motion`) && this.#Yr({
					...this.#$(n, r),
					payload: {
						nodeId: e.id,
						motion: t
					},
					type: `studio.command/set-motion`
				}) && (this.#K(`studio.shell/motion-updated`), p(!0));
			}
		}) : A$5}` : A$5;
	}
	#On(e, t) {
		let r = this.#ue(e), a = this.#tt();
		if (r === void 0 || a === void 0) return A$5;
		let o = r.themeControls.filter((e) => !this.#Ni() || e !== `layout-collapse`).map((e) => a.find((t) => t.id === e)).filter((e) => e !== void 0);
		if (o.length === 0) return A$5;
		let s = this.#nt();
		return b$9`
      <section
        class="inspector-section inspector-design"
        aria-label=${this.#ea(`studio.shell/inspector-design-heading`)}
      >
        <h3>${this.#ea(`studio.shell/inspector-design-heading`)}</h3>
        <ul class="inspector-rows">
          ${o.map((i) => {
			let a = this.#rt(r, i), o = e.properties[a], c = s === void 0 ? void 0 : e.responsive?.[a]?.[s.id], l = c ?? o;
			return b$9`
              <li class="inspector-row" data-control=${i.id}>
                <label class="inspector-name" for=${`design-${e.id}-${i.id}`}>
                  ${Q(i.label)}
                </label>
                <span class="inspector-provenance">
                  ${s === void 0 ? this.#ea(`studio.shell/inspector-provenance-base`) : c === void 0 ? this.#ea(`studio.shell/inspector-provenance-inherited`, { value: JSON.stringify(o) }) : this.#ea(`studio.shell/inspector-provenance-overridden`, {
				value: JSON.stringify(c),
				viewport: Q(s.label)
			})}
                </span>
                <select
                  id=${`design-${e.id}-${i.id}`}
                  class="inspector-design-select"
                  data-current-value=${typeof l == `string` ? l : ``}
                  data-property=${a}
                  ?disabled=${t}
                  @change=${(t) => {
				let n = t.currentTarget;
				n instanceof HTMLSelectElement && n.value !== `` && this.#Ji(e, a, n.value, s);
			}}
                >
                  <option value="" disabled .selected=${typeof l != `string`}>
                    ${this.#ea(`studio.shell/inspector-design-placeholder`)}
                  </option>
                  ${i.choices.map((e) => b$9`
                      <option value=${e.id} .selected=${l === e.id}>
                        ${Q(e.label)}
                      </option>
                    `)}
                </select>
                <button
                  type="button"
                  class="inspector-design-unset"
                  data-property=${a}
                  ?disabled=${t || (s === void 0 ? o : c) === void 0}
                  @click=${() => {
				this.#na(e, a, s);
			}}
                >
                  ${this.#ea(`studio.shell/inspector-design-unset`)}
                </button>
              </li>
            `;
		})}
        </ul>
      </section>
    `;
	}
	#kn(e, t) {
		let r = this.#f?.nodes.find((t) => t.nodeId === e.id);
		if (r === void 0) return this.#Wi() ? b$9`
          <section
            class="inspector-section inspector-bindings"
            aria-label=${this.#ea(`studio.shell/inspector-bindings-heading`)}
          >
            <h3>${this.#ea(`studio.shell/inspector-bindings-heading`)}</h3>
            <p class="inspector-empty inspector-binding-model-unavailable">
              ${this.#ea(`studio.shell/inspector-binding-model-unavailable`)}
            </p>
          </section>
        ` : this.#Mn(e, t);
		let a = !this.#f?.diagnostics.some((e) => e.code.startsWith(`studio.binding/model-`)), o = new Set((this.#ue(e)?.ports ?? []).filter((e) => e.valueType === `resource`).map((e) => e.id)), s = r.ports.filter((e) => !o.has(e.port));
		return b$9`
      <section
        class="inspector-section inspector-bindings"
        aria-label=${this.#ea(`studio.shell/inspector-bindings-heading`)}
      >
        <h3>${this.#ea(`studio.shell/inspector-dynamic`)}</h3>
        <p class="hint">
          ${this.#ea(`studio.shell/fields-help`)}
          ${s.some(({ binding: e }) => e?.source.kind === `static-value`) ? this.#ea(`studio.shell/inspector-binding-static`) : A$5}
        </p>
        ${a ? s.length === 0 ? b$9`<p class="inspector-empty">
                  ${this.#ea(`studio.shell/inspector-bindings-empty`)}
                </p>` : b$9`<ul class="inspector-rows">
                  ${s.map((n) => this.#An(e, n, t))}
                </ul>` : b$9`<p class="inspector-empty inspector-binding-model-mismatch">
                ${this.#ea(`studio.shell/inspector-binding-model-mismatch`)}
              </p>`}
      </section>
    `;
	}
	#An(e, t, r) {
		let a = this.#ue(e)?.ports.find((e) => e.id === t.port), o = t.boundFieldPath, s = o === void 0 ? `` : JSON.stringify(o), c = t.candidates.find((e) => JSON.stringify(e.fieldPath) === s), l = a === void 0 ? t.port : Q(a.label), u = t.binding?.source.kind === `static-value`, d = t.binding === void 0 ? A$5 : b$9`<button
            type="button"
            class="inspector-binding-remove"
            data-port=${t.port}
            aria-label=${this.#ea(u ? `studio.shell/inspector-clear-label` : `studio.shell/inspector-unlink-label`, { port: l })}
            ?disabled=${r}
            @click=${() => {
			this.#_t(e, t.port);
		}}
          >
            ${this.#ea(u ? `studio.shell/inspector-clear-value` : `studio.shell/inspector-unlink`)}
          </button>`;
		return b$9`
      <li class="inspector-row inspector-binding-model" data-port=${t.port}>
        <label class="inspector-name" for=${`binding-${e.id}-${t.port}`}>
          ${l}
          ${t.required === !0 ? this.#ea(`studio.shell/inspector-binding-required`) : A$5}
        </label>
        ${t.status === `non-field-source` && !u ? b$9`<span class="inspector-binding-status">
                ${this.#ea(`studio.shell/inspector-binding-non-field-source`)}
              </span>` : t.status === `invalid` ? b$9`<span class="inspector-binding-status">
                  ${this.#ea(`studio.shell/inspector-binding-invalid`)}
                </span>` : A$5}
        <select
          id=${`binding-${e.id}-${t.port}`}
          class="inspector-binding-field"
          data-port=${t.port}
          data-current-value=${s}
          data-authoring-control=${c?.control ?? A$5}
          ?disabled=${r || t.valueType === void 0 || t.candidates.length === 0}
          @change=${(n) => {
			let r = n.currentTarget;
			if (!(r instanceof HTMLSelectElement) || r.value === ``) return;
			let i = t.candidates.find((e) => JSON.stringify(e.fieldPath) === r.value);
			i !== void 0 && this.#Ki(e, t.port, i);
		}}
        >
          <option value="" .selected=${c === void 0}>
            ${t.candidates.length === 0 ? this.#ea(`studio.shell/inspector-binding-no-compatible-fields`) : this.#ea(`studio.shell/inspector-binding-field-placeholder`)}
          </option>
          ${t.candidates.map((e) => b$9`
              <option
                value=${JSON.stringify(e.fieldPath)}
                data-authoring-control=${e.control ?? A$5}
                .selected=${JSON.stringify(e.fieldPath) === s}
              >
                ${Q(e.label)} (${e.fieldPath.join(`.`)})
              </option>
            `)}
        </select>

        <details class="inspector-field-details">
          <summary>${this.#ea(`studio.shell/inspector-field-details`)}</summary>
          ${t.valueType === void 0 ? A$5 : b$9`<span class="inspector-binding-status">
                  ${this.#ea(`studio.shell/inspector-binding-accepts`, {
			cardinality: t.multiple === !0 ? `many` : `one`,
			"value-type": t.valueType
		})}
                </span>`}
          ${o === void 0 ? A$5 : b$9`<code class="inspector-binding-path">${o.join(`.`)}</code>`}
          ${c === void 0 ? A$5 : this.#jn(c)}
          ${u ? d : A$5}
        </details>
        ${u ? A$5 : d}
      </li>
    `;
	}
	#jn(e) {
		let t = this.#Ui(e.fieldPath), r = e.control;
		if (t === void 0 || r === void 0) return b$9`<div class="inspector-binding-control">
        <span class="inspector-binding-status">
          ${this.#ea(`studio.shell/inspector-binding-control-undeclared`)}
        </span>
      </div>`;
		let a = Q(t.label), o = this.#ea(`studio.shell/inspector-binding-control-label`, {
			control: r,
			field: a
		}), s;
		switch (r) {
			case `studio.control/date`:
				s = b$9`<input type="date" aria-label=${o} disabled />`;
				break;
			case `studio.control/date-time`:
				s = b$9`<input type="datetime-local" aria-label=${o} disabled />`;
				break;
			case `studio.control/number`:
				s = b$9`<input type="number" aria-label=${o} disabled />`;
				break;
			case `studio.control/select`:
				s = b$9`<select aria-label=${o} disabled>
          <option>${this.#ea(`studio.shell/inspector-binding-control-preview`)}</option>
          ${(t.enumValues ?? []).map((e) => b$9`<option value=${e.value}>${Q(e.label)}</option>`)}
        </select>`;
				break;
			case `studio.control/switch`:
				s = b$9`<input type="checkbox" aria-label=${o} disabled />`;
				break;
			case `studio.control/multi-line-text`:
				s = b$9`<textarea aria-label=${o} disabled></textarea>`;
				break;
			case `studio.control/single-line-text`:
				s = b$9`<input
          type="text"
          aria-label=${o}
          placeholder=${t.authoring?.placeholder === void 0 ? A$5 : Q(t.authoring.placeholder)}
          disabled
        />`;
				break;
			default: s = b$9`<span class="inspector-binding-status">
          ${this.#ea(`studio.shell/inspector-binding-control-unavailable`, { control: r })}
        </span>`;
		}
		return b$9`<div
      class="inspector-binding-control"
      data-authoring-control=${r}
      aria-label=${o}
    >
      <span class="inspector-binding-status">${r}</span>
      ${s}
    </div>`;
	}
	#Mn(e, t) {
		let r = this.#ue(e)?.ports ?? [], a = new Set(r.filter((e) => e.valueType === `resource`).map((e) => e.id)), o = Object.entries(e.bindings).filter(([e]) => !a.has(e)), s = r.length === 0 || r.some((e) => e.valueType !== `resource`);
		return b$9`
      <section
        class="inspector-section inspector-bindings"
        aria-label=${this.#ea(`studio.shell/inspector-bindings-heading`)}
      >
        <h3>${this.#ea(`studio.shell/inspector-bindings-heading`)}</h3>
        ${o.length === 0 ? b$9`<p class="inspector-empty">
                ${this.#ea(`studio.shell/inspector-bindings-empty`)}
              </p>` : b$9`
                <ul class="inspector-rows">
                  ${o.map(([r, i]) => b$9`
                      <li class="inspector-row">
                        <span class="inspector-name">${r}</span>
                        <code class="inspector-binding-value">${JSON.stringify(i)}</code>
                        <button
                          type="button"
                          class="inspector-binding-remove"
                          data-port=${r}
                          aria-label=${this.#ea(`studio.shell/inspector-remove-binding-label`, { port: r })}
                          ?disabled=${t}
                          @click=${() => {
			this.#_t(e, r);
		}}
                        >
                          ${this.#ea(`studio.shell/inspector-remove-binding`)}
                        </button>
                      </li>
                    `)}
                </ul>
              `}
        ${s ? b$9`<div class="inspector-row inspector-set-binding-form">
                <input
                  type="text"
                  class="inspector-binding-port"
                  aria-label=${this.#ea(`studio.shell/inspector-binding-port-label`)}
                  ?disabled=${t}
                />
                <input
                  type="text"
                  class="inspector-binding-value-input"
                  aria-label=${this.#ea(`studio.shell/inspector-binding-value-label`)}
                  ?disabled=${t}
                />
                <button
                  type="button"
                  class="inspector-binding-set"
                  ?disabled=${t}
                  @click=${() => {
			this.#qi(e);
		}}
                >
                  ${this.#ea(`studio.shell/inspector-set-binding`)}
                </button>
              </div>` : A$5}
      </section>
    `;
	}
	#Nn(e, t) {
		let r = this.#Zi();
		return b$9`
      <section
        class="inspector-section inspector-layout"
        aria-label=${this.#ea(`studio.shell/inspector-layout-heading`)}
      >
        <h3>${this.#ea(`studio.shell/inspector-layout-heading`)}</h3>
        ${r?.length === 0 ? b$9`<p class="inspector-empty layout-no-roles">
                ${this.#ea(`studio.shell/inspector-layout-no-roles`)}
              </p>` : b$9`
                ${r === void 0 ? b$9`<p class="hint layout-fallback-hint">
                        ${this.#ea(`studio.shell/inspector-layout-fallback-hint`)}
                      </p>` : A$5}
                <ul class="inspector-rows">
                  ${lr.map((n) => this.#In(e, n, r, t))}
                </ul>
              `}
      </section>
    `;
	}
	#Pn(e, t) {
		let r = this.activeViewport;
		if (r === void 0) return A$5;
		let a = Q(r.label), o = [];
		for (let [t, n] of Object.entries(e.properties)) o.push({
			base: n,
			override: e.responsive?.[t]?.[r.id],
			property: t
		});
		for (let [t, n] of Object.entries(e.responsive ?? {})) {
			if (Object.hasOwn(e.properties, t)) continue;
			let i = n[r.id];
			i !== void 0 && o.push({
				base: void 0,
				override: i,
				property: t
			});
		}
		return b$9`
      <section
        class="inspector-section inspector-overrides"
        aria-label=${this.#ea(`studio.shell/inspector-overrides-heading`, { viewport: a })}
      >
        <h3>
          ${this.#ea(`studio.shell/inspector-overrides-heading`, { viewport: a })}
        </h3>
        ${o.length === 0 ? b$9`<p class="inspector-empty">
                ${this.#ea(`studio.shell/inspector-overrides-empty`, { viewport: a })}
              </p>` : b$9`
                <ul class="inspector-rows">
                  ${o.map(({ base: i, override: o, property: s }) => o === void 0 ? b$9`
                          <li class="inspector-row inspector-inherited" data-property=${s}>
                            <span class="inspector-name">${s}</span>
                            <span class="inspector-provenance">
                              ${this.#ea(`studio.shell/inspector-provenance-inherited`, { value: JSON.stringify(i) })}
                            </span>
                            <button
                              type="button"
                              class="inspector-inheritance-reset"
                              data-property=${s}
                              ?disabled=${t || !this.#ht(`studio.command/reset-inherited-property`) || Object.keys(e.responsive?.[s] ?? {}).length === 0}
                              @click=${() => {
			this.#vt(e, s);
		}}
                            >
                              ${this.#ea(`studio.shell/inspector-reset-inheritance`)}
                            </button>
                          </li>
                        ` : b$9`
                          <li class="inspector-row">
                            <span class="inspector-name">${s}</span>
                            <span class="inspector-provenance">
                              ${this.#ea(`studio.shell/inspector-provenance-overridden`, {
			value: JSON.stringify(o),
			viewport: a
		})}
                            </span>
                            <input
                              type="text"
                              class="inspector-override-input"
                              data-property=${s}
                              aria-label=${this.#ea(`studio.shell/inspector-override-value-label`, {
			property: s,
			viewport: a
		})}
                              .value=${JSON.stringify(o)}
                              ?disabled=${t}
                              @keydown=${(t) => {
			this.#Ke(t, e, s, r);
		}}
                            />
                            <button
                              type="button"
                              class="inspector-override-remove"
                              data-property=${s}
                              aria-label=${this.#ea(`studio.shell/inspector-remove-override-label`, {
			property: s,
			viewport: a
		})}
                              ?disabled=${t}
                              @click=${() => {
			this.#na(e, s, r);
		}}
                            >
                              ${this.#ea(`studio.shell/inspector-remove-override`)}
                            </button>
                            <button
                              type="button"
                              class="inspector-inheritance-reset"
                              data-property=${s}
                              ?disabled=${t || !this.#ht(`studio.command/reset-inherited-property`)}
                              @click=${() => {
			this.#vt(e, s);
		}}
                            >
                              ${this.#ea(`studio.shell/inspector-reset-inheritance`)}
                            </button>
                          </li>
                        `)}
                </ul>
              `}
        <div class="inspector-row inspector-add-override-form">
          <input
            type="text"
            class="inspector-add-override-name"
            aria-label=${this.#ea(`studio.shell/inspector-add-override-name-label`)}
            ?disabled=${t}
          />
          <input
            type="text"
            class="inspector-add-override-value"
            aria-label=${this.#ea(`studio.shell/inspector-add-override-value-label`)}
            ?disabled=${t}
          />
          <button
            type="button"
            class="inspector-add-override-submit"
            ?disabled=${t}
            @click=${() => {
			this.#W(e, r);
		}}
          >
            ${this.#ea(`studio.shell/inspector-add-override`)}
          </button>
        </div>
      </section>
    `;
	}
	#Fn(e, t) {
		let r = this.authoringControlRegistry ?? this.#l, i = new Set((this.#ue(e)?.propertyControls ?? []).filter((e) => r.supports(e.control)).map((e) => e.property)), a = Object.entries(e.properties).filter(([e]) => !i.has(e));
		return b$9`
      <section
        class="inspector-section inspector-properties"
        aria-label=${this.#ea(`studio.shell/inspector-properties`)}
      >
        <h3>${this.#ea(`studio.shell/inspector-properties`)}</h3>
        ${a.length === 0 ? b$9`<p class="inspector-empty">
                ${this.#ea(`studio.shell/inspector-properties-empty`)}
              </p>` : b$9`
                <ul class="inspector-rows">
                  ${a.map(([r, i]) => b$9`
                      <li class="inspector-row">
                        <span class="inspector-name">${r}</span>
                        <span class="inspector-provenance">
                          ${this.#ea(`studio.shell/inspector-provenance-base`)}
                        </span>
                        <input
                          type="text"
                          class="inspector-property-input"
                          data-property=${r}
                          aria-label=${this.#ea(`studio.shell/inspector-property-value-label`, { property: r })}
                          .value=${JSON.stringify(i)}
                          ?disabled=${t}
                          @keydown=${(t) => {
			this.#Ke(t, e, r, void 0);
		}}
                        />
                        <button
                          type="button"
                          class="inspector-property-unset"
                          data-property=${r}
                          aria-label=${this.#ea(`studio.shell/inspector-unset-label`, { property: r })}
                          ?disabled=${t}
                          @click=${() => {
			this.#na(e, r, void 0);
		}}
                        >
                          ${this.#ea(`studio.shell/inspector-unset`)}
                        </button>
                      </li>
                    `)}
                </ul>
              `}
        <div class="inspector-row inspector-add-property-form">
          <input
            type="text"
            class="inspector-add-property-name"
            aria-label=${this.#ea(`studio.shell/inspector-add-property-name-label`)}
            ?disabled=${t}
          />
          <input
            type="text"
            class="inspector-add-property-value"
            aria-label=${this.#ea(`studio.shell/inspector-add-property-value-label`)}
            ?disabled=${t}
          />
          <button
            type="button"
            class="inspector-add-property-submit"
            ?disabled=${t}
            @click=${() => {
			this.#G(e);
		}}
          >
            ${this.#ea(`studio.shell/inspector-add-property`)}
          </button>
        </div>
      </section>
    `;
	}
	#In(e, t, r, a) {
		let o = this.#Y(t), s = e.sizeRoles?.[t], c = this.#Xi(), l = this.#J(e, t, c), u = c === void 0 ? void 0 : Q(c.label), d = u === void 0 ? this.#ea(`studio.shell/inspector-layout-role-label-base`, { axis: o }) : this.#ea(`studio.shell/inspector-layout-role-label-viewport`, {
			axis: o,
			viewport: u
		}), f = u === void 0 ? this.#ea(`studio.shell/inspector-layout-unset-label-base`, { axis: o }) : this.#ea(`studio.shell/inspector-layout-unset-label-viewport`, {
			axis: o,
			viewport: u
		});
		return b$9`
      <li class="inspector-row layout-axis" data-axis=${t}>
        <span class="inspector-name">${o}</span>
        <span class="inspector-provenance layout-base-state" data-axis=${t}>
          ${s === void 0 ? this.#ea(`studio.shell/inspector-layout-base-none`) : this.#ea(`studio.shell/inspector-layout-base-role`, { role: s })}
        </span>
        ${u === void 0 ? A$5 : b$9`
                <span class="inspector-provenance layout-viewport-state" data-axis=${t}>
                  ${l === void 0 ? s === void 0 ? this.#ea(`studio.shell/inspector-provenance-inherited-none`) : this.#ea(`studio.shell/inspector-provenance-inherited`, { value: s }) : this.#ea(`studio.shell/inspector-provenance-overridden`, {
			value: l,
			viewport: u
		})}
                </span>
              `}
        ${r === void 0 ? b$9`
                <input
                  type="text"
                  class="layout-role-input"
                  data-axis=${t}
                  aria-label=${d}
                  .value=${l ?? ``}
                  ?disabled=${a}
                  @keydown=${(n) => {
			this.#Je(n, e, t);
		}}
                />
              ` : b$9`
                <select
                  class="layout-role-select"
                  data-axis=${t}
                  data-role=${l ?? ``}
                  aria-label=${d}
                  ?disabled=${a}
                  @change=${(n) => {
			this.#qe(n, e, t);
		}}
                >
                  <option value="" disabled ?selected=${l === void 0}>
                    ${this.#ea(`studio.shell/inspector-layout-role-placeholder`)}
                  </option>
                  ${r.map((e) => b$9`
                      <option value=${e.id} ?selected=${l === e.id}>
                        ${Q(e.label)}
                      </option>
                    `)}
                </select>
              `}
        <button
          type="button"
          class="layout-role-unset"
          data-axis=${t}
          aria-label=${f}
          ?disabled=${a || l === void 0}
          @click=${() => {
			this.#ra(e, t);
		}}
        >
          ${this.#ea(`studio.shell/inspector-layout-unset`)}
        </button>
      </li>
    `;
	}
	#Ln(e) {
		let r = findOutlineLocation(this.document?.roots ?? [], e.id), i = !this.#_e(e, `studio.command/reorder-children`), a = r === void 0 || r.index === 0, o = r === void 0 || r.index === r.collection.length - 1;
		return b$9`
      <button
        type="button"
        class="outline-move-up"
        title=${this.#ea(`studio.shell/move-up`)}
        ?disabled=${i || a}
        @click=${() => {
			this.#Pe(e, -1);
		}}
      >
        ${builderIcon(`up`)}<span class="action-label">${this.#ea(`studio.shell/move-up`)}</span>
      </button>
      <button
        type="button"
        class="outline-move-down"
        title=${this.#ea(`studio.shell/move-down`)}
        ?disabled=${i || o}
        @click=${() => {
			this.#Pe(e, 1);
		}}
      >
        ${builderIcon(`down`)}<span class="action-label"
          >${this.#ea(`studio.shell/move-down`)}</span
        >
      </button>
      <button
        type="button"
        class="outline-duplicate"
        title=${this.#ea(`studio.shell/duplicate`)}
        ?disabled=${!this.#_e(e, `studio.command/duplicate-node`)}
        @click=${() => {
			this.#ae(e);
		}}
      >
        ${builderIcon(`duplicate`)}<span class="action-label"
          >${this.#ea(`studio.shell/duplicate`)}</span
        >
      </button>
      <button
        type="button"
        class="outline-delete"
        title=${this.#ea(`studio.shell/delete`)}
        ?disabled=${!this.#_e(e, `studio.command/remove-node`)}
        @click=${() => {
			this.#te(e);
		}}
      >
        ${builderIcon(`delete`)}<span class="action-label"
          >${this.#ea(`studio.shell/delete`)}</span
        >
      </button>
    `;
	}
	#Rn(e) {
		if (this.#he() || this.inspectorMode !== void 0 && this.inspectorMode !== `blueprint`) return A$5;
		let t = this.document?.roots ?? [];
		return b$9`<div
      class="selection-actions"
      role="group"
      aria-label=${this.#ea(`studio.shell/selection-actions`)}
    >
      ${this.#Ln(e)}
      ${this.#Vn(`selection-add-before`, this.#ea(`studio.shell/selection-add-before`), this.#Ce(beforeDestination(t, e.id)))}
      ${this.#Vn(`selection-add-after`, this.#ea(`studio.shell/selection-add-after`), this.#Ce(afterDestination(t, e.id)))}
    </div>`;
	}
	#zn(e) {
		let t = this.document?.roots ?? [], r = this.#Fe(e);
		return b$9`
      <div
        class="outline-controls"
        role="group"
        aria-label=${this.#ea(`studio.shell/block-actions`)}
      >
        <button
          type="button"
          class="outline-edit"
          title=${this.#ea(`studio.shell/outline-edit`)}
          @click=${() => {
			this.#Ir(e.id);
		}}
        >
          ${builderIcon(`edit`)}<span class="action-label"
            >${this.#ea(`studio.shell/outline-edit`)}</span
          >
        </button>
        ${hasListedChildren(e) ? b$9`<button
                type="button"
                class="outline-open"
                title=${this.#ea(`studio.shell/outline-open`)}
                @click=${() => {
			this.#oi(e.id);
		}}
              >
                ${builderIcon(`right`)}<span class="action-label"
                  >${this.#ea(`studio.shell/outline-open`)}</span
                >
              </button>` : A$5}
        ${this.#Ln(e)}
        <div class="map-inserts">
          ${this.#Vn(`outline-add-before`, this.#ea(`studio.shell/add-block-before`), this.#Ce(beforeDestination(t, e.id)))}
          ${this.#Vn(`outline-add-after`, this.#ea(`studio.shell/add-block-after`), this.#Ce(afterDestination(t, e.id)))}
          ${(this.#ue(e)?.slots ?? []).map((t) => this.#Vn(`outline-add-into`, this.#ea(`studio.shell/add-block-into`, { slot: Q(t.label) }), this.#Te(e, t.id), t.id))}
        </div>
        <label class="outline-move-destination-label">
          <span class="assistive">${this.#ea(`studio.shell/move-destination-label`)}</span>
          <select
            class="outline-move-destination"
            title=${this.#ea(`studio.shell/move-destination-label`)}
            ?disabled=${r.length === 0}
            @change=${(t) => {
			let n = t.currentTarget;
			if (!(n instanceof HTMLSelectElement)) return;
			let i = r.find((e) => e.id === n.value);
			i !== void 0 && this.#Re(e, i), n.value = ``;
		}}
          >
            <option value="" selected disabled>
              ${this.#ea(`studio.shell/move-destination-placeholder`)}
            </option>
            ${r.map((e) => b$9`
                <option value=${e.id}>${e.label}</option>
              `)}
          </select>
        </label>
      </div>
    `;
	}
	#Bn(e) {
		let t = this.panelScopeId, r = this.hoveredNodeId;
		this.#x = r === void 0 ? r : listedAncestorOf(e, t, r);
		let i = b$9`<p class="empty">
      ${this.#ea(this.localCanvasContext?.renderContext?.editingRegion ? `studio.shell/region-empty` : `studio.shell/outline-empty`)}
    </p>`;
		if (t === void 0) {
			if (e.length === 0 && this.localCanvasContext?.renderContext?.editingRegion) return i;
			let t = b$9`<div class="outline-level-add">
        ${this.#Vn(`outline-add-page`, this.#lr(), this.#we())}
      </div>`;
			return e.length === 0 ? b$9`${i}${t}` : b$9`<ul class="tree">
              ${e.map((e) => this.#nr(e, { nested: !0 }))}
            </ul>
            ${t}`;
		}
		let a = findOutlineLocation(e, t)?.node;
		return a === void 0 || scopeChildren(e, t).length === 0 ? i : b$9`${levelSlots(a, this.#ue(a)).map(({ slot: e, children: t }) => this.#tr(a, e, t, !1, { add: !0 }))}`;
	}
	#Vn(e, t, r, a, o) {
		return b$9`<button
      type="button"
      class=${e}
      title=${t}
      aria-label=${t}
      data-parent-id=${o ?? A$5}
      data-slot=${a ?? A$5}
      ?disabled=${r === void 0}
      @click=${() => {
			r !== void 0 && this.#Ai(r);
		}}
    >
      <span class="add-glyph" aria-hidden="true">+</span><span class="add-label">${t}</span>
    </button>`;
	}
	#Hn(e) {
		return this.#x !== void 0 && this.#x === e.id;
	}
	#Un(e) {
		if (e === `details`) {
			let e = this.#yi(), t = this.inspectorMode === void 0 || this.inspectorMode === `blueprint`;
			return b$9`
        <div class="panel-header">
          ${t ? b$9`<button
                  type="button"
                  class="panel-back"
                  aria-label=${e ? this.#ea(`studio.shell/panel-back-to`, { label: this.#Ve(e) }) : A$5}
                  @click=${() => {
				this.#xi();
			}}
                >
                  <span class="panel-back-glyph" aria-hidden="true">&lsaquo;</span>
                  ${this.#ea(`studio.shell/panel-back`)}
                </button>` : A$5}
          <h2>${this.#ea(`studio.shell/inspector-heading`)}</h2>
        </div>
      `;
		}
		let t = this.document?.roots ?? [], r = this.panelScopeId === void 0 ? void 0 : findOutlineLocation(t, this.panelScopeId)?.node, a = b$9`<button
      type="button"
      class="add-blocks-toggle"
      aria-expanded=${this.libraryOpen ? `true` : `false`}
      aria-controls="library"
      @click=${() => {
			this.#ki();
		}}
    >
      ${builderIcon(this.libraryOpen ? `close` : `plus`)}
      ${this.#ea(this.#Ni() && this.libraryOpen ? `studio.shell/library-hide` : `studio.shell/add-blocks-toggle`)}
    </button>`;
		if (r === void 0) return b$9`
        <div class="panel-header">
          <h2>${this.#ea(`studio.shell/outline-heading`)}</h2>
          ${a}
        </div>
      `;
		let o = parentScopeOf(t, r.id), s = o === void 0 ? void 0 : findOutlineLocation(t, o)?.node, c = s === void 0 ? this.#ea(`studio.shell/panel-page`) : this.#Ve(s);
		return b$9`
      <div class="panel-header" data-scope=${r.id}>
        <button
          type="button"
          class="panel-back"
          @click=${() => {
			this.#si();
		}}
        >
          <span class="panel-back-glyph" aria-hidden="true">&lsaquo;</span>
          ${this.#ea(`studio.shell/panel-back-to`, { label: c })}
        </button>
        ${a}
        <h2 class="outline-scope-heading">${this.#Ve(r)}</h2>
        <button
          type="button"
          class="outline-whole-tree"
          @click=${() => {
			this.#ci();
		}}
        >
          ${this.#ea(`studio.shell/outline-whole-tree`)}
        </button>
      </div>
    `;
	}
	#Wn;
	#Gn;
	#Kn = !1;
	#qn(e) {
		let t = this.document?.roots;
		return (this.inspectorMode === void 0 || this.inspectorMode === `blueprint`) && (t?.length !== 1 || t[0]?.id !== e.id) && !this.#he() && this.#ht(`studio.command/move-node`) && this.#_e(e, `studio.command/reorder-children`);
	}
	#Jn(e, t, n) {
		if (this.#Kn = !1, !n || e.button !== 0 || !e.isPrimary || this.document === void 0 || this.#j !== void 0 || this.#M?.cancelled === !1 || !(e.currentTarget instanceof HTMLElement) || e.pointerType === `touch` && !(e.target instanceof Element && e.target.closest(`.map-handle`))) return;
		let r = this.#Fe(t);
		if (r.length !== 0) {
			try {
				e.currentTarget.setPointerCapture(e.pointerId);
			} catch {
				return;
			}
			this.#j = {
				active: !1,
				capture: e.currentTarget,
				label: this.#Ve(t),
				map: {
					document: this.document,
					destinations: r
				},
				nodeId: t.id,
				originX: e.clientX,
				originY: e.clientY,
				pointerId: e.pointerId
			};
		}
	}
	#Yn(e, t) {
		let n = t.map, r = this.shadowRoot?.elementFromPoint(e.clientX, e.clientY);
		if (!n || !r?.closest(`aside.outline`)) return;
		let i = n.document.roots, a = findOutlineLocation(i, t.nodeId);
		if (!a) return;
		let o = r.closest(`.map-row`), s = r.closest(`.map-slot`), c = o?.dataset.nodeId ?? s?.dataset.parentId, l = o ? void 0 : s?.dataset.slot, u, d;
		if (c === void 0 || c === t.nodeId) return;
		if (o) {
			let t = o.getBoundingClientRect();
			u = e.clientY < t.top + t.height / 2 ? `before` : `after`, d = u === `before` ? beforeDestination(i, c) : afterDestination(i, c);
		} else if (l !== void 0 && r.closest(`.outline-controls`) === null) {
			u = `inside`;
			let e = findOutlineLocation(i, c)?.node;
			e && (d = slotEndDestination(e, l));
		} else return;
		if (!d) return;
		let { parentNodeId: f, position: p, slot: m } = d, h = +(a.parentNodeId === f && a.slot === m && a.index < p), g = n.destinations.find(({ destination: e }) => e.parentNodeId === f && e.slot === m && e.position === p - h);
		return g === void 0 ? void 0 : {
			edge: u,
			nodeId: c,
			option: g,
			slot: l
		};
	}
	#Xn(e) {
		let t = this.#j;
		if (t?.pointerId !== e.pointerId || !t.map || !t.active && Math.hypot(e.clientX - t.originX, e.clientY - t.originY) < 4) return;
		t.active = !0, this.#Kn = !0, this.#hr(e);
		let n = this.shadowRoot?.querySelector(`aside.outline`), r = n?.getBoundingClientRect();
		if (n && r && e.clientX >= r.left && e.clientX <= r.right) {
			let t = e.clientY;
			t > r.bottom - 32 && t < r.bottom && (n.scrollTop += 12), t > r.top && t < r.top + 56 && (n.scrollTop -= 12);
		}
		delete t.target, delete t.map.drop;
		let i = this.#Yn(e, t);
		if (i) t.map.drop = i;
		else if (this.canvasDirectManipulation === !0) {
			let n = this.#Fr(e), r = findOutlineLocation(t.map.document.roots, t.nodeId)?.node;
			if (n && r) {
				let e = this.#Cr(r, n.x, n.y);
				e && (t.target = e);
			}
		}
		this.requestUpdate();
	}
	#Zn(e) {
		let t = this.#j;
		if (t?.pointerId !== e.pointerId || !t.map || (this.#j = void 0, this.#xr(t), !t.active)) return;
		this.requestUpdate();
		let n = this.document === t.map.document ? findOutlineLocation(t.map.document.roots, t.nodeId)?.node : void 0, r = t.map.drop?.option ?? t.target, i = t.map.drop ? this.#Yn(e, t)?.option : this.canvasDirectManipulation === !0 && this.#Fr(e) ? t.target : void 0;
		!n || !r || r !== i || !this.#qn(n) || !this.#Le(n, r.destination) ? this.#K(`studio.shell/announce-drag-cancelled`, { label: t.label }) : this.#Re(n, r);
	}
	#Qn(e, t) {
		if (t !== `items` || e.type !== CORE_PRODUCTION_BLOCK_TYPES.columns && e.type !== CORE_PRODUCTION_BLOCK_TYPES.grid) return 1;
		let n = this.activeViewport?.id ?? `expanded`, r = e.responsive?.columns, i = r?.[n] ?? (n === `expanded` ? r?.medium : void 0) ?? r?.compact ?? e.properties.columns;
		return typeof i == `number` && Number.isInteger(i) && i > 0 ? Math.min(i, 12) : 1;
	}
	#$n(e) {
		if (e.type === CORE_PRODUCTION_BLOCK_TYPES.section || e.type === CORE_PRODUCTION_BLOCK_TYPES.stack || e.type === CORE_PRODUCTION_BLOCK_TYPES.columns) for (let t of Object.values(e.slots).flat()) {
			let e = this.#$n(t);
			if (e) return e;
		}
		let t = e.type === CORE_PRODUCTION_BLOCK_TYPES.heading ? e.bindings.text?.source : e.type === CORE_PRODUCTION_BLOCK_TYPES.callToAction ? e.bindings.label?.source : e.type === CORE_PRODUCTION_BLOCK_TYPES.card || e.type === CORE_PRODUCTION_BLOCK_TYPES.callout || e.type === CORE_PRODUCTION_BLOCK_TYPES.article || e.type === CORE_PRODUCTION_BLOCK_TYPES.notice || e.type === CORE_PRODUCTION_BLOCK_TYPES.accordionItem || e.type === CORE_PRODUCTION_BLOCK_TYPES.tab ? e.bindings.title?.source : void 0, n = t?.kind === `entry-field` ? this.entryValues?.read(t.fieldPath) : t?.kind === `static-value` ? t.value : void 0;
		return typeof n == `string` ? n.trim().slice(0, 100) : void 0;
	}
	#er(e) {
		let t = this.#Ce(afterDestination(this.document?.roots ?? [], e.id));
		return b$9`
      <div class="map-shortcuts">
        <button
          type="button"
          class="map-actions"
          title=${this.#ea(`studio.shell/block-actions`)}
          aria-label=${this.#ea(`studio.shell/block-actions`)}
          @click=${() => {
			this.#Wn = e.id, this.#Xr(e.id), this.#C = e.id, this.requestUpdate();
		}}
        >
          ${builderIcon(`more`)}
        </button>
        ${!this.#he() && (this.inspectorMode === void 0 || this.inspectorMode === `blueprint`) && this.#_e(e, `studio.command/duplicate-node`) ? b$9`<button
                type="button"
                class="map-duplicate"
                title=${this.#ea(`studio.shell/duplicate`)}
                aria-label=${this.#ea(`studio.shell/duplicate`)}
                @click=${() => this.#ae(e)}
              >
                ${builderIcon(`duplicate`)}
              </button>` : A$5}
      </div>
      ${t === void 0 ? A$5 : this.#Vn(`map-after`, this.#ea(`studio.shell/add-block-after`), t)}
    `;
	}
	#tr(e, t, r, a, o = {}) {
		let s = this.#Qi(e, t), c = r.length === 0, l = o.add === !0, u = l || c ? this.#Te(e, t) : void 0, d = this.#j?.map?.drop;
		return b$9`
      <section
        class="node-children map-slot"
        aria-label=${s}
        data-parent-id=${e.id}
        data-slot=${t}
        data-level=${String(l)}
        data-simple=${o.simple ? `true` : A$5}
        data-drop=${d?.nodeId === e.id && d.slot === t ? d.edge : A$5}
      >
        <span class="outline-slot-label">${s}</span>
        ${c ? A$5 : b$9`<ul class="tree" data-columns=${String(this.#Qn(e, t))}>
                ${r.map((e) => this.#nr(e, { nested: a }))}
              </ul>`}
        ${l || c && u !== void 0 ? b$9`<div class="outline-level-add">
                ${this.#Vn(l ? `outline-add-into` : `map-add-empty`, this.#ea(`studio.shell/add-block-into`, { slot: this.#je(e, t) }), u, t, e.id)}
              </div>` : A$5}
      </section>
    `;
	}
	#nr(e, t) {
		let r = this.#ue(e), a = this.selectedNodeId === e.id, o = a && (e.type !== CORE_PRODUCTION_BLOCK_TYPES.grid && e.id !== this.#Gn || this.#Wn === e.id), s = t.nested && e.type !== CORE_PRODUCTION_BLOCK_TYPES.grid ? [...Object.entries(e.slots).filter(([, e]) => e.length > 0), ...(r?.slots ?? []).filter(({ id: t }) => !e.slots[t]?.length).map(({ id: e }) => [e, []])] : [], [c] = s, l = s.length === 1 && c !== void 0 && (e.type === CORE_PRODUCTION_BLOCK_TYPES.section || e.type === CORE_PRODUCTION_BLOCK_TYPES.columns || e.type === CORE_PRODUCTION_BLOCK_TYPES.grid || e.type === CORE_PRODUCTION_BLOCK_TYPES.stack || c[1].length > 0 && r?.slots[0]?.id === c[0]), d = this.#Hn(e), f = this.#j, p = f?.map?.drop, m = Object.values(e.bindings).some((e) => e.source.kind !== `static-value`), h = this.#Ve(e), g = columnPosition(this.document?.roots ?? [], e.id), _ = e.type === CORE_PRODUCTION_BLOCK_TYPES.stack || e.type === CORE_PRODUCTION_BLOCK_TYPES.columns ? void 0 : this.#$n(e), v = this.#qn(e);
		return b$9`
      <li
        class="map-item"
        data-drop=${p?.nodeId === e.id && p.slot === void 0 ? p.edge : A$5}
        data-section=${String(e.type === CORE_PRODUCTION_BLOCK_TYPES.section)}
        data-columns-block=${e.type === CORE_PRODUCTION_BLOCK_TYPES.columns ? `true` : A$5}
      >
        <div
          class="map-row"
          data-node-id=${e.id}
          @pointerenter=${() => {
			this.hoveredNodeId = e.id;
		}}
          @pointerleave=${() => {
			this.hoveredNodeId === e.id && (this.hoveredNodeId = void 0);
		}}
        >
          <button
            type="button"
            class="outline-entry"
            data-node-id=${e.id}
            data-hovered=${String(d)}
            data-carrying=${f?.active === !0 && f.nodeId === e.id ? `true` : A$5}
            aria-pressed=${String(a)}
            aria-label=${g ? h : A$5}
            aria-description=${m ? this.#ea(`studio.shell/map-linked`) : A$5}
            title=${_ ? `${h} · ${_}` : h}
            @click=${(t) => {
			if (t.detail !== 0 && this.#Kn) return;
			let n = t.currentTarget;
			if (n instanceof HTMLElement) {
				let t = n.closest(`aside.outline`);
				t && (this.#de = {
					nodeId: e.id,
					offset: n.getBoundingClientRect().top - t.getBoundingClientRect().top
				});
			}
			this.hoveredNodeId = void 0, this.#Ir(e.id);
		}}
            @keydown=${(t) => {
			this.#Ye(t, e);
		}}
            @pointerdown=${(t) => this.#Jn(t, e, v)}
            @pointermove=${(e) => this.#Xn(e)}
            @pointerup=${(e) => this.#Zn(e)}
            @pointercancel=${(e) => this.#br(e)}
            @lostpointercapture=${(e) => this.#br(e)}
            @pointerenter=${() => {
			this.hoveredNodeId = e.id;
		}}
            @pointerleave=${(t) => {
			let n = t.relatedTarget;
			n instanceof Element && n.closest(`.map-row`) === t.currentTarget.parentElement || this.hoveredNodeId === e.id && (this.hoveredNodeId = void 0);
		}}
            @focus=${() => {
			this.focusedEntryNodeId = e.id;
		}}
            @blur=${() => {
			this.focusedEntryNodeId === e.id && (this.focusedEntryNodeId = void 0);
		}}
          >
            ${v ? b$9`<span class="map-handle" title=${this.#ea(`studio.shell/map-drag`)} aria-hidden="true"></span>` : A$5}
            ${builderIcon(e.type)}
            <span class="map-label"
              >${g ? this.#ea(`studio.shell/columns-cell`, { number: String(g.position) }) : h}</span
            >
            ${r === void 0 ? b$9`<span class="unresolved"
                    >${this.#ea(`studio.shell/unresolved-block`)}</span
                  >` : A$5}
            ${_ ? b$9`<span class="map-caption" aria-hidden="true" dir="auto">${_}</span>` : A$5}
            ${m ? b$9`<span class="map-link" aria-hidden="true" title=${this.#ea(`studio.shell/map-linked`)}>${builderIcon(`link`)}</span>` : A$5}
          </button>
          ${!o && d && !f?.active ? this.#er(e) : A$5}
        </div>
        ${o ? this.#zn(e) : A$5}
        ${s.map(([t, n]) => this.#tr(e, t, n, !0, { simple: l }))}
      </li>
    `;
	}
	#rr() {
		if (this.#Ni()) return A$5;
		let e = this.#zi() && this.previewBinding !== void 0, t = e ? this.previewState ?? `connecting` : `unavailable`;
		return !e || t !== `current` || this.canvasGeometry === void 0 ? A$5 : b$9`
      <button
        type="button"
        class="canvas-edit-toggle"
        aria-pressed=${this.canvasDirectManipulation === !0 ? `true` : `false`}
        @click=${() => {
			this.canvasDirectManipulation = this.canvasDirectManipulation !== !0, !this.canvasDirectManipulation && this.#j !== void 0 && this.#X(), this.#K(`studio.shell/announce-canvas-mode`, { state: this.#ea(this.canvasDirectManipulation ? `studio.shell/canvas-mode-editing` : `studio.shell/canvas-mode-interacting`) });
		}}
      >
        ${this.#ea(`studio.shell/canvas-edit-toggle`)}
      </button>
    `;
	}
	#ir() {
		if (this.#Ni()) return this.#Ii();
		let e = this.#zi() && this.previewBinding !== void 0, t = e ? this.previewState ?? `connecting` : `unavailable`, r = t === `closed` ? `studio.shell/preview-closed` : t === `connecting` ? `studio.shell/preview-connecting` : t === `current` ? `studio.shell/preview-current` : t === `rendering` ? `studio.shell/preview-rendering` : t === `stale` ? `studio.shell/preview-stale` : `studio.shell/preview-unavailable`;
		return b$9`
      <section
        class="preview-region"
        data-preview-state=${t}
        aria-label=${this.#ea(`studio.shell/preview-label`)}
      >
        <h2 class="assistive">${this.#ea(`studio.shell/preview-heading`)}</h2>
        <p class="preview-status">${this.#ea(r)}</p>
        ${e && t !== `closed` ? b$9`
                <div
                  class="preview-stage"
                  role="group"
                  aria-label=${this.#ea(`studio.shell/preview-label`)}
                  tabindex="0"
                  @keydown=${(e) => {
			this.#Lr(e);
		}}
                  @pointermove=${(e) => {
			this.#ei(e);
		}}
                  @pointerleave=${() => {
			this.#ti();
		}}
                >
                  <slot
                    class="preview-surface-slot"
                    name="preview"
                    @slotchange=${() => {
			queueMicrotask(() => {
				this.refreshPreviewGeometry();
			});
		}}
                  ></slot>
                  ${this.#ar()}
                </div>
                ${this.#gr()}
              ` : A$5}
      </section>
    `;
	}
	#ar() {
		let e = this.canvasGeometry;
		if (e === void 0 || e.viewport.width <= 0 || e.viewport.height <= 0) return A$5;
		let t = this.#j?.active === !0 ? this.#j.target?.indicator : this.#M?.active === !0 && !this.#M.cancelled ? this.#M.target?.indicator : void 0, r = Object.entries(e.measurements).sort(([e], [t]) => {
			let n = this.document?.roots ?? [];
			return findAncestry(n, e).length - findAncestry(n, t).length;
		});
		return b$9`
      <svg
        class="preview-canvas-overlay"
        data-interactive=${this.canvasDirectManipulation === !0 ? `true` : `false`}
        width=${String(e.viewport.width)}
        height=${String(e.viewport.height)}
        viewBox=${`0 0 ${e.viewport.width} ${e.viewport.height}`}
        preserveAspectRatio="xMinYMin meet"
        aria-hidden="true"
        @pointermove=${(e) => {
			this.#vr(e);
		}}
        @pointerup=${(e) => {
			this.#yr(e);
		}}
        @pointercancel=${(e) => {
			this.#br(e);
		}}
      >
        ${r.flatMap(([e, t]) => t.map((t, n) => w$9`
              <rect
                class="preview-canvas-region"
                data-node-id=${e}
                data-rect-index=${String(n)}
                data-hovered=${this.hoveredNodeId === e ? `true` : `false`}
                data-focused=${this.focusedEntryNodeId === e ? `true` : `false`}
                data-selected=${this.selectedNodeId === e ? `true` : `false`}
                x=${String(t.x)}
                y=${String(t.y)}
                width=${String(t.width)}
                height=${String(t.height)}
                @pointerenter=${() => {
			this.hoveredNodeId = e;
		}}
                @pointerleave=${() => {
			this.hoveredNodeId === e && (this.hoveredNodeId = void 0);
		}}
                @pointerdown=${(t) => {
			this.#_r(t, e);
		}}
                @dblclick=${(t) => {
			t.preventDefault(), this.#Ir(e);
		}}
              ></rect>
            `))}
        ${this.#sr(e)}
        ${t === void 0 ? A$5 : w$9`
                <rect
                  class="preview-canvas-drop-indicator"
                  x=${String(t.x)}
                  y=${String(t.y)}
                  width=${String(t.width)}
                  height=${String(t.height)}
                ></rect>
              `}
      </svg>
      ${this.#or(e)}
    `;
	}
	#or(e) {
		let t = this.selectedNodeId;
		if (this.siteView || !t || !this.canvasDirectManipulation || this.#he() || this.#j?.active || this.#M?.active || this.inspectorMode !== void 0 && this.inspectorMode !== `blueprint`) return A$5;
		let r = this.document?.roots ?? [], a = findOutlineLocation(r, t)?.node, o = Z(e.measurements[t] ?? []), { width: s, height: c } = e.viewport;
		if (!o || !a || s < 144 || o.width <= 0 || o.height <= 0 || o.y + o.height <= 0 || o.y >= c || o.x >= s || o.x + o.width <= 0) return A$5;
		let l = o.y >= 36 ? o.y - 36 : o.y + o.height + 2;
		if (l + 34 > c) return A$5;
		let u = Math.min(s - 140, Math.max(0, o.x + o.width - 140)), d = this.#ea(`studio.shell/canvas-edit-block`, { label: this.#Ve(a) }), f = this.#ea(`studio.shell/duplicate`), p = this.#ea(`studio.shell/delete`);
		return b$9`<svg class="canvas-tool-layer" width=${String(s)} height=${String(c)}>
      <foreignObject x=${String(u)} y=${String(l)} width="140" height="34">
        <div
          class="canvas-tools"
          role="group"
          aria-label=${this.#ea(`studio.shell/selection-actions`)}
        >
          <button
            type="button"
            title=${d}
            aria-label=${this.#ea(`studio.shell/outline-edit`)}
            @click=${() => this.#Ir(t)}
          >
            ${builderIcon(`edit`)}
          </button>
          <button
            type="button"
            title=${f}
            aria-label=${f}
            ?disabled=${!this.#_e(a, `studio.command/duplicate-node`)}
            @click=${() => this.#ae(a)}
          >
            ${builderIcon(`duplicate`)}
          </button>
          ${this.#Vn(`canvas-insert-after`, this.#ea(`studio.shell/selection-add-after`), this.#Ce(afterDestination(r, t)))}
          <button
            type="button"
            title=${p}
            aria-label=${p}
            ?disabled=${!this.#_e(a, `studio.command/remove-node`)}
            @click=${() => this.#te(a)}
          >
            ${builderIcon(`delete`)}
          </button>
        </div>
      </foreignObject>
    </svg>`;
	}
	#sr(e) {
		return !this.#Ni() && this.canvasDirectManipulation !== !0 ? A$5 : this.#Ee().flatMap(({ destination: t, node: n, slot: r }) => {
			let i = Z(e.measurements[n.id] ?? []), o = this.#ue(n), s = o?.ports.length === 0 ? o.slots : [], c = s.findIndex((e) => e.id === r);
			if (i === void 0 || c < 0) return [];
			let { height: l, width: u, x: d, y: f } = emptySlotBand(i, c, s.length), p = () => {
				this.hoveredNodeId = n.id;
			}, m = () => {
				this.hoveredNodeId === n.id && (this.hoveredNodeId = void 0);
			}, h = (e) => {
				e.button === 0 && e.pointerId !== this.#_i && this.#j?.active !== !0 && this.#M?.active !== !0 && this.#Ai(t);
			}, g = String(d + u / 2), _ = String(f + l / 2);
			return [w$9`<g class="preview-canvas-add-zone" data-parent-id=${n.id} data-slot=${r}><rect x=${String(d)} y=${String(f)} width=${String(u)} height=${String(l)}></rect><circle cx=${g} cy=${_} r="16" @pointerenter=${p} @pointerleave=${m} @pointerup=${h}></circle><text x=${g} y=${_}>+</text></g>`];
		});
	}
	#cr() {
		let e = this.#Ee(), t = this.#ea(`studio.shell/canvas-add-zones`);
		return e.length === 0 ? A$5 : b$9`<div class="canvas-add-zones" role="group" aria-label=${t}>
          <span>${t}</span>${e.map(({ destination: e, node: t, slot: n }) => this.#Vn(`canvas-add-into`, this.#ea(`studio.shell/canvas-add-into`, {
			parent: `${this.#Ve(t)} (${t.id})`,
			slot: this.#je(t, n)
		}), e, n, t.id))}
        </div>`;
	}
	#lr() {
		let e = this.localCanvasContext?.renderContext?.editingRegion;
		return this.#ea(e === `header` ? `studio.shell/region-add-header` : e === `footer` ? `studio.shell/region-add-footer` : `studio.shell/add-to-page`);
	}
	#ur(e) {
		let t = this.#Ur(), r = e === `footer` ? CORE_PRODUCTION_BLOCK_TYPES.richText : CORE_PRODUCTION_BLOCK_TYPES.heading, a = this.#ce().find((e) => e.type === r), o = this.#ce().find((e) => e.type === CORE_PRODUCTION_BLOCK_TYPES.callToAction), s = t?.stack.slots.find((e) => e.id === `items`)?.accepts.types, c = this.configuration?.session.limits;
		if (!t || !a || !o || !s?.includes(r) || !s.includes(o.type) || !this.#ht(`studio.command/batch`) || !this.#ge(t.columns) || c && (c.maxCommandBatch < 5 || c.maxChildrenPerSlot < 2)) return A$5;
		let l = this.#ea(e === `footer` ? `studio.shell/region-footer-starter` : `studio.shell/region-header-starter`);
		return b$9`<button type="button" data-region-starter=${e} @click=${() => {
			if (!this.document || this.document.roots.length || !this.#R || !this.#ht(`studio.command/batch`) || !this.#ge(t.columns)) return;
			let n = /* @__PURE__ */ new Set(), i = { position: 0 }, s = planColumnsInsertion({
				allocateId: (e) => this.#De(e, n),
				count: 2,
				destination: i,
				stackVersion: t.stack.version,
				version: t.columns.version
			}), c = this.#ea(`studio.shell/region-site-name`), d = {
				type: `doc`,
				content: [{
					type: `paragraph`,
					content: [{
						type: `text`,
						text: `© ` + c
					}]
				}]
			}, f = s.command.payload.operations;
			for (let [t, i] of s.stackNodeIds.entries()) {
				let s = t === 1, l = s ? CORE_PRODUCTION_BLOCK_TYPES.callToAction : r, m = s ? `label` : e === `footer` ? `content` : `text`, h = s ? this.#ea(`studio.shell/region-home`) : e === `footer` ? d : c;
				f.push({
					type: `studio.command/insert-node`,
					payload: {
						destination: {
							parentNodeId: i,
							slot: `items`,
							position: 0
						},
						node: {
							id: this.#De(s ? `home` : `name`, n),
							type: l,
							version: s ? o.version : a.version,
							authoring: { mode: `content` },
							slots: {},
							properties: s ? {
								appearance: `link`,
								href: `/`
							} : coreProductionInitialProperties(l),
							bindings: { [m]: {
								source: {
									kind: `static-value`,
									value: h
								},
								onError: `error`,
								onNull: `empty`,
								transforms: []
							} }
						}
					}
				});
			}
			this.#Hr({
				...this.#Vr(t.columns, i),
				operations: structuredClone(f)
			}, l) && this.#Yr({
				...this.#$(this.document, this.#R),
				...s.command
			}) && this.#me(s.columnsNodeId, l);
		}}>
      ${renderPatternPreview(`studio.pattern/document-header`)}${l}
    </button>`;
	}
	#dr() {
		let e = this.#Ur(), t = this.#we(), r = t !== void 0 && e !== void 0 && this.#ge(e.columns), a = this.localCanvasContext?.renderContext?.editingRegion, o = a || t === void 0 ? [] : this.#le().filter((e) => [`studio.pattern/hero`, `studio.pattern/feature-grid`].includes(e.id) && this.#st(e) !== void 0);
		return b$9`<div class="canvas-add-zone">
      ${o.length === 0 && !r ? A$5 : b$9` <h2>${this.#ea(`studio.shell/canvas-start`)}</h2>
              <div class="canvas-starters">
                ${a ? this.#ur(a) : A$5}
                ${o.map((e) => b$9`<button
                      type="button"
                      aria-label=${this.#ea(`studio.shell/canvas-start-with`, { label: Q(e.label) })}
                      @click=${() => this.#at(e)}
                    >
                      ${renderPatternPreview(e.id)}${Q(e.label)}
                    </button>`)}
                ${r ? (a ? [1, ...$] : [2]).filter((e) => !a || this.#ht(`studio.command/batch`) && e < (this.configuration?.session.limits.maxCommandBatch ?? 100) && e <= (this.configuration?.session.limits.maxChildrenPerSlot ?? 1e3)).map((e) => {
			let t = e === 1 ? this.#ea(`studio.shell/region-one`) : this.#ea(`studio.shell/add-columns`, { count: String(e) });
			return b$9`<button
                            type="button"
                            data-region-columns=${a ? e : A$5}
                            aria-label=${this.#ea(`studio.shell/canvas-start-with`, { label: t })}
                            @click=${() => this.#Wr(e)}
                          >
                            ${renderColumnsPreview(e)}${t}
                          </button>`;
		}) : A$5}
              </div>`}
      <p>${this.#ea(`studio.shell/canvas-empty`)}</p>
      ${this.#Vn(`canvas-add-page`, this.#lr(), t)}
    </div>`;
	}
	#fr() {
		let e = this.pendingInsertDestination, t = e === void 0 ? void 0 : this.#Ae(e);
		return t === void 0 ? A$5 : b$9`<p class="library-destination" id="library-destination">
          ${this.#ea(`studio.shell/add-destination`, { destination: t })}
        </p>`;
	}
	#pr() {
		let e = this.#Ur();
		if (e === void 0) return A$5;
		let t = !this.#ge(e.columns);
		return $.flatMap((r) => {
			let i = this.#ea(`studio.shell/add-columns`, { count: String(r) });
			return this.#U(i) ? [b$9`<li>
              <button
                type="button"
                class="palette-columns"
                data-columns=${String(r)}
                ?disabled=${t}
                @click=${() => {
				this.#zr() || this.#Wr(r);
			}}
                @pointerdown=${(t) => {
				this.#kr(t, e.columns, {
					kind: `columns`,
					count: r
				});
			}}
              >
                ${renderColumnsPreview(r)}${i}
              </button>
            </li>`] : [];
		});
	}
	#mr() {
		let e = this.#j ?? this.#M;
		if (!e?.active || `cancelled` in e && e.cancelled || !this.#N) return A$5;
		let { x: t, y: r } = this.#N;
		return b$9`<svg aria-hidden="true" class="carry-label" width="100%" height="100%">
      <svg x=${String(t)} y=${String(r)} width="148" height="32">
        <rect width="148" height="32" rx="6"></rect>
        <text x="74" y="21" text-anchor="middle">${e.label}</text>
      </svg>
    </svg>`;
	}
	#hr(e) {
		let t = this.shadowRoot?.querySelector(`.workspace`)?.getBoundingClientRect();
		t !== void 0 && (this.#N = {
			x: Math.max(0, Math.min(t.width - 148, e.clientX - t.left + 14)),
			y: Math.max(0, Math.min(t.height - 32, e.clientY - t.top + 18))
		});
	}
	#gr() {
		let e = this.#j;
		if (e?.active === !0 && e.target !== void 0) return b$9`
        <p class="preview-canvas-status">
          ${this.#ea(`studio.shell/visual-drop-target`, {
			destination: e.target.label,
			label: e.label
		})}
        </p>
      `;
		let t = this.#M;
		return t?.active !== !0 || t.cancelled || t.target === void 0 ? A$5 : b$9`
      <p class="preview-canvas-status">
        ${this.#ea(`studio.shell/visual-insert-target`, {
			destination: t.target.label,
			label: t.label
		})}
      </p>
    `;
	}
	#_r(e, t) {
		if (this.canvasDirectManipulation !== !0 || e.button !== 0 || this.#j !== void 0) return;
		let n = this.document, r = n === void 0 ? void 0 : findOutlineLocation(n.roots, t)?.node;
		if (r === void 0) return;
		if (this.#Fe(r).length === 0) {
			this.#Zr(t);
			return;
		}
		this.#Xr(t, { revealOnCanvas: !1 });
		let i = {
			active: !1,
			label: this.#Ve(r),
			nodeId: t,
			originX: e.clientX,
			originY: e.clientY,
			pointerId: e.pointerId
		}, a = e.currentTarget;
		if (a instanceof Element) {
			i.capture = a;
			try {
				a.setPointerCapture(e.pointerId);
			} catch {}
		}
		this.#j = i;
	}
	#vr(e) {
		let t = this.#j;
		if (t?.pointerId !== e.pointerId || !t.active && Math.hypot(e.clientX - t.originX, e.clientY - t.originY) < 4) return;
		t.active = !0, this.#hr(e);
		let n = this.#Sr(e), r = this.document, i = r === void 0 ? void 0 : findOutlineLocation(r.roots, t.nodeId)?.node;
		if (n !== void 0 && i !== void 0) {
			let e = this.#Cr(i, n.x, n.y);
			e === void 0 ? delete t.target : t.target = e;
		}
		this.requestUpdate();
	}
	#yr(e) {
		let t = this.#j;
		if (t?.pointerId !== e.pointerId) return;
		if (this.#j = void 0, this.#xr(t), this.requestUpdate(), !t.active) {
			this.#Zr(t.nodeId);
			return;
		}
		let n = this.document, r = n === void 0 ? void 0 : findOutlineLocation(n.roots, t.nodeId)?.node;
		r === void 0 || t.target === void 0 ? this.#K(`studio.shell/announce-drag-cancelled`, { label: t.label }) : this.#Re(r, t.target);
	}
	#br(e) {
		this.#j?.pointerId === e.pointerId && this.#X();
	}
	#xr(e) {
		try {
			e.capture?.hasPointerCapture(e.pointerId) === !0 && e.capture.releasePointerCapture(e.pointerId);
		} catch {}
	}
	#Sr(e) {
		let t = this.canvasGeometry, n = e.currentTarget;
		if (t === void 0 || !(n instanceof SVGElement)) return;
		let r = n instanceof SVGSVGElement ? n : n.ownerSVGElement;
		if (r === null) return;
		let i = r.getBoundingClientRect();
		return i.width <= 0 || i.height <= 0 ? {
			x: e.clientX,
			y: e.clientY
		} : {
			x: (e.clientX - i.left) / i.width * t.viewport.width,
			y: (e.clientY - i.top) / i.height * t.viewport.height
		};
	}
	#Cr(e, t, n) {
		return this.#wr(this.#Tr(e), t, n);
	}
	#wr(e, t, n) {
		let r, i = 1 / 0;
		for (let a of e) {
			let e = Math.hypot(a.distanceX - t, a.distanceY - n);
			(e < i || e === i && (r === void 0 || a.specificity > r.specificity)) && (r = a, i = e);
		}
		return r;
	}
	#Tr(e) {
		return this.#Or(this.#Fe(e), this.#Ie(e), e.type, e.id);
	}
	#Er(e) {
		let t = this.document;
		if (t === void 0 || !this.#ht(`studio.command/insert-node`)) return [];
		let n = this.#R?.mode === `hybrid`, r = [];
		n || r.push({
			collection: t.roots,
			label: this.#ea(`studio.shell/document-roots`),
			specificity: 0
		});
		let i = t.roots.map((e) => ({
			node: e,
			specificity: 1
		}));
		for (; i.length > 0;) {
			let t = i.shift();
			if (t === void 0) break;
			let { node: n, specificity: a } = t, o = this.#ue(n);
			for (let e of Object.values(n.slots)) i.push(...e.map((e) => ({
				node: e,
				specificity: a + 1
			})));
			for (let t of o?.slots ?? []) this.#xe(n, t, e) && r.push({
				collection: n.slots[t.id] ?? [],
				label: this.#ea(`studio.shell/move-slot-collection`, {
					parent: `${this.#Ve(n)} (${n.id})`,
					slot: Q(t.label)
				}),
				parentNodeId: n.id,
				slot: t.id,
				specificity: a
			});
		}
		return r;
	}
	#Dr({ definition: e, item: t }) {
		let n = this.#Er(e), r = [];
		for (let e of n) if (t.kind !== `pattern` || e.parentNodeId === void 0 || e.slot === void 0 || this.#ct(t.pattern, {
			parentNodeId: e.parentNodeId,
			position: 0,
			slot: e.slot
		})) for (let t = 0; t <= e.collection.length; t += 1) {
			let n = { position: t };
			e.parentNodeId !== void 0 && e.slot !== void 0 && (n.parentNodeId = e.parentNodeId, n.slot = e.slot), r.push({
				destination: n,
				id: `${e.parentNodeId ?? `document`}--${e.slot ?? `roots`}--${t}`,
				label: this.#ea(`studio.shell/move-destination-option`, {
					collection: e.label,
					count: String(e.collection.length + 1),
					position: String(t + 1)
				})
			});
		}
		return this.#Or(r, n, e.type, void 0);
	}
	#Or(e, t, n, r) {
		let i = this.canvasGeometry, a = this.document;
		if (i === void 0 || a === void 0) return [];
		let o = [];
		for (let s of e) {
			let e = t.find((e) => e.parentNodeId === s.destination.parentNodeId && e.slot === s.destination.slot);
			if (e === void 0) continue;
			let c = e.collection.filter((e) => e.id !== r), l = c.map((e) => Z(i.measurements[e.id] ?? []));
			if (l.every((e) => e !== void 0) && l.length > 0) {
				let t = ri(l, s.destination.position);
				o.push({
					...s,
					distanceX: t.x + t.width / 2,
					distanceY: t.y + t.height / 2,
					indicator: t,
					specificity: e.specificity
				});
				continue;
			}
			if (c.length !== 0) continue;
			if (e.parentNodeId === void 0) {
				if (r !== void 0) continue;
				let t = {
					height: Math.max(4, i.viewport.height - 8),
					width: Math.max(4, i.viewport.width - 8),
					x: 4,
					y: 4
				};
				o.push({
					...s,
					distanceX: t.x + t.width / 2,
					distanceY: t.y + t.height / 2,
					indicator: t,
					specificity: e.specificity
				});
				continue;
			}
			let u = Z(i.measurements[e.parentNodeId] ?? []), d = findOutlineLocation(a.roots, e.parentNodeId)?.node;
			if (u === void 0 || d === void 0) continue;
			let f = this.#ue(d)?.slots.filter((e) => (d.slots[e.id] ?? []).length === 0 && e.accepts.types.includes(n)) ?? [], m = emptySlotBand(u, Math.max(0, f.findIndex((t) => t.id === e.slot)), f.length);
			o.push({
				...s,
				distanceX: m.x + m.width / 2,
				distanceY: m.y + m.height / 2,
				indicator: m,
				specificity: e.specificity
			});
		}
		return o;
	}
	#kr(e, t, n = { kind: `block` }) {
		if (e.button !== 0 || t === void 0 || this.document === void 0 || e.currentTarget instanceof HTMLButtonElement && e.currentTarget.disabled || this.#j !== void 0 || this.#M !== void 0 && !this.#M.cancelled || this.canvasGeometry === void 0 || !this.#ht(`studio.command/insert-node`)) return;
		let r = {
			active: !1,
			cancelled: !1,
			definition: t,
			document: this.document,
			item: n,
			label: n.kind === `columns` ? this.#ea(`studio.shell/add-columns`, { count: String(n.count) }) : Q(n.kind === `pattern` ? n.pattern.label : t.label),
			originX: e.clientX,
			originY: e.clientY,
			pointerId: e.pointerId
		}, i = e.currentTarget;
		if (i instanceof Element) try {
			i.setPointerCapture(e.pointerId), r.capture = i;
		} catch {}
		this.#M = r;
	}
	#Ar(e) {
		let t = this.#M;
		if (t?.pointerId !== e.pointerId || t.cancelled || !t.active && Math.hypot(e.clientX - t.originX, e.clientY - t.originY) < 4) return;
		t.active = !0, this.#hr(e);
		let n = this.#Fr(e), r = n === void 0 ? void 0 : this.#wr(this.#Dr(t), n.x, n.y);
		r === void 0 ? delete t.target : t.target = r, this.requestUpdate();
	}
	#jr(e) {
		let t = this.#M;
		if (t?.pointerId !== e.pointerId || (this.#M = void 0, this.#Pr(t), this.requestUpdate(), !t.active && !t.cancelled) || (this.#Nr(), t.cancelled)) return;
		let n = t.target?.destination, { definition: r, item: i } = t;
		n === void 0 || this.#Fr(e) === void 0 || this.document !== t.document || !this.#ce().includes(r) || !this.#ye(r, n) || i.kind === `pattern` && !this.#le().includes(i.pattern) ? this.#K(`studio.shell/announce-drag-cancelled`, { label: t.label }) : i.kind === `pattern` ? this.#at(i.pattern, n) : i.kind === `columns` ? this.#Wr(i.count, n) : this.#pe(r, n);
	}
	#Mr(e) {
		this.#M?.pointerId === e.pointerId && this.#X();
	}
	#Nr() {
		this.#P = !0, this.ownerDocument.defaultView?.setTimeout(() => {
			this.#P = !1;
		}, 0);
	}
	#Pr(e) {
		try {
			e.capture?.hasPointerCapture(e.pointerId) === !0 && e.capture.releasePointerCapture(e.pointerId);
		} catch {}
	}
	#Fr(e) {
		let t = this.canvasGeometry, n = this.shadowRoot?.querySelector(`.preview-canvas-overlay`);
		if (t === void 0 || n == null) return;
		let r = n.getBoundingClientRect();
		if (r.width <= 0 || r.height <= 0) return this.activePane === `canvas` ? {
			x: e.clientX,
			y: e.clientY
		} : void 0;
		if (!(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) return {
			x: (e.clientX - r.left) / r.width * t.viewport.width,
			y: (e.clientY - r.top) / r.height * t.viewport.height
		};
	}
	#Ir(e) {
		this.document !== void 0 && findOutlineLocation(this.document.roots, e) !== void 0 && (this.#Xr(e, { smooth: this.#fi() }), this.activePane = `inspector`, this.#bi(e, { focus: `control` }));
	}
	#Lr(e) {
		(e.key === `Enter` || e.key === `F2`) && e.currentTarget === e.target && this.selectedNodeId !== void 0 && (e.preventDefault(), this.#Ir(this.selectedNodeId));
	}
	#Rr() {
		let e = this.#et();
		if (e.length === 0) return A$5;
		let t = this.activeViewport;
		return b$9`
      <section class="viewport-switcher" aria-label=${this.#ea(`studio.shell/viewport-label`)}>
        ${e.map((e) => b$9`
            <button
              type="button"
              class="viewport-option"
              title=${Q(e.label)}
              data-viewport-id=${e.id}
              aria-pressed=${t?.id === e.id ? `true` : `false`}
              @click=${() => {
			this.#Mi(e);
		}}
            >
              ${builderIcon(e.previewWidth < 600 ? `mobile` : e.previewWidth < 960 ? `tablet` : e.previewWidth < 1360 ? `laptop` : `desktop`)}
              <span class="toolbar-label">${Q(e.label)}</span>
            </button>
          `)}
      </section>
    `;
	}
	#zr() {
		let e = this.#P;
		return this.#P = !1, e;
	}
	#Br(e) {
		if (this.#zr()) return;
		let t = this.#Se(e);
		t !== void 0 && (this.#Hr(this.#Vr(e, t), Q(e.label)) && this.#pe(e, t), this.#Oe());
	}
	#Vr(e, t) {
		let n = {
			definition: e,
			parentId: t.parentNodeId ?? null,
			position: t.position
		};
		return t.slot !== void 0 && (n.slot = t.slot), n;
	}
	#Hr(e, t) {
		let n = this.#R, r = n?.stateVersion, i = collectDocumentIds(this.document?.roots ?? []), a = new CustomEvent(`studio-insert-request`, {
			bubbles: !0,
			cancelable: !0,
			composed: !0,
			detail: e
		});
		if (this.dispatchEvent(a), this.#R === n && n?.stateVersion !== r) {
			this.activePane = `canvas`;
			let e = a.defaultPrevented ? [] : insertedRootIds(i, this.document?.roots ?? []), [n] = e;
			e.length === 1 && n !== void 0 && this.#me(n, t);
		}
		return !a.defaultPrevented && this.#R === n && n?.stateVersion === r;
	}
	#Ur() {
		let e = this.#ce(), t = e.find((e) => e.type === CORE_LAYOUT_BLOCK_TYPES.columns), n = e.find((e) => e.type === CORE_LAYOUT_BLOCK_TYPES.stack);
		if (t !== void 0 && n !== void 0 && t.slots.find((e) => e.id === `items`)?.accepts.types.includes(n.type) === !0) return {
			columns: t,
			stack: n
		};
	}
	#Wr(e, t) {
		let n = this.#Ur(), r = this.#R, i = this.document, a = n === void 0 ? void 0 : t ?? this.#Se(n.columns);
		if (n === void 0 || a === void 0 || r === void 0 || i === void 0) return;
		let o = collectDocumentIds(i.roots), s = planColumnsInsertion({
			allocateId: (e) => this.#De(e, o),
			count: e,
			destination: a,
			stackVersion: n.stack.version,
			version: n.columns.version
		}), c = {
			...this.#Vr(n.columns, a),
			operations: structuredClone(s.command.payload.operations)
		}, l = this.#ea(`studio.shell/add-columns`, { count: String(e) });
		if (t !== void 0 || this.#Hr(c, l)) {
			let e = {
				...this.#$(i, r),
				...s.command
			};
			this.#Yr(e) && this.#me(s.columnsNodeId, l);
		}
		this.#Oe();
	}
	#Gr(e, t) {
		let n = [...this.shadowRoot?.querySelectorAll(`button.canvas-chip`) ?? []].filter((e) => {
			let n = e.dataset.nodeId;
			return n !== void 0 && t.order.includes(n);
		}), r, i = 1 / 0;
		for (let a of n) {
			let n = a.getBoundingClientRect();
			if (n.height <= 0) continue;
			let o = a.dataset.nodeId;
			if (o === void 0) continue;
			if (e.clientY >= n.top && e.clientY <= n.bottom) return t.order.indexOf(o);
			let s = Math.abs(e.clientY - (n.top + n.height / 2));
			s < i && (i = s, r = t.order.indexOf(o));
		}
		if (r !== void 0) return r;
		for (let n of e.composedPath()) if (n instanceof HTMLElement) {
			let e = n.dataset.nodeId;
			if (e !== void 0 && t.order.includes(e)) return t.order.indexOf(e);
		}
	}
	#Kr() {
		if (this.document === void 0) {
			this.#h = [], this.#f = void 0;
			return;
		}
		let e = this.#I ?? new BlockRegistry(), t = validateBlueprint(this.document, e);
		this.#f = this.contentModel === void 0 ? void 0 : projectBlueprintFieldBindings(this.document, this.contentModel, this.#ce()), this.#h = [...t.diagnostics, ...this.#f?.diagnostics ?? []].sort((e, t) => G[e.severity] - G[t.severity]);
	}
	#qr(e) {
		this.#Xr(e), this.#C = e, this.requestUpdate();
	}
	#Jr(e) {
		if (e.disabled) return;
		let t = this.#S;
		this.#Q(!1), e.run(), this.#C === void 0 && t?.isConnected === !0 && t.focus();
	}
	#Yr(e) {
		try {
			return this.execute(e), this.hoveredNodeId = void 0, !0;
		} catch {
			return !1;
		}
	}
	#Xr(e, t = {}) {
		let { notifyPreview: n = !0, revealOnCanvas: r = !0, revealEntry: i = !1 } = t, a = this.#R;
		if (a !== void 0) {
			try {
				a.select([e]);
			} catch {
				return;
			}
			e !== this.selectedNodeId && this.#Oe(), this.selectedNodeId = e, n && this.#A?.selectNode(e), r && this.#t?.reveal(e, t.smooth), i && this.updateComplete.then(() => {
				this.#Qr(e);
			});
		}
	}
	#Zr(e, t = {}) {
		this.#Xr(e, {
			notifyPreview: t.notifyPreview ?? !0,
			revealOnCanvas: !1,
			revealEntry: !0
		}), this.#bi(e, { focus: `none` });
	}
	#Qr(e) {
		let t = this.shadowRoot?.querySelectorAll(`button.outline-entry`);
		if (t !== void 0) {
			for (let n of t) if (n.dataset.nodeId === e) {
				n.scrollIntoView?.({ block: `nearest` });
				return;
			}
		}
	}
	#$r(e, t) {
		let n = this.canvasGeometry;
		if (n === void 0) return;
		let r = this.shadowRoot?.querySelector(`.preview-canvas-overlay`)?.getBoundingClientRect(), i = r !== void 0 && r.width > 0 && r.height > 0, a = i ? (e - r.left) / r.width * n.viewport.width : e, o = i ? (t - r.top) / r.height * n.viewport.height : t, s = this.document?.roots ?? [], c, l = -1;
		for (let [e, t] of Object.entries(n.measurements)) {
			if (!t.some((e) => a >= e.x && a <= e.x + e.width && o >= e.y && o <= e.y + e.height)) continue;
			let n = findAncestry(s, e).length;
			n > l && (c = e, l = n);
		}
		return c;
	}
	#ei(e) {
		if (this.canvasDirectManipulation === !0) return;
		let t = this.#$r(e.clientX, e.clientY);
		t !== this.hoveredNodeId && (this.hoveredNodeId = t);
	}
	#ti() {
		this.canvasDirectManipulation !== !0 && (this.hoveredNodeId = void 0);
	}
	#ni() {
		let e = this.#ai();
		return e !== null && this.shadowRoot?.querySelector(`aside.library`)?.contains(e) === !0;
	}
	#ri() {
		let e = this.#ai();
		return e !== null && this.shadowRoot?.querySelector(`aside.outline`)?.contains(e) === !0;
	}
	#ii() {
		let e = this.#ai();
		return e !== null && this.shadowRoot?.querySelector(`aside.inspector`)?.contains(e) === !0;
	}
	#ai() {
		let e = this.shadowRoot;
		if (e === null || !this.isConnected) return null;
		try {
			return e.activeElement;
		} catch {
			return null;
		}
	}
	#oi(e) {
		let t = this.document?.roots;
		if (t === void 0) return;
		let n = findOutlineLocation(t, e)?.node;
		n !== void 0 && hasListedChildren(n) && (this.panelScopeId = e, this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`), this.updateComplete.then(() => {
			if (this.panelScopeId !== e || this.panelView !== `structure`) return;
			let t = this.shadowRoot?.querySelector(`aside.outline`);
			(t?.querySelector(`button.outline-entry`) ?? t?.querySelector(`button.panel-back`) ?? null)?.focus();
		}), this.#Si(`structure`, e));
	}
	#si() {
		let e = this.panelScopeId, t = this.document?.roots;
		if (e === void 0 || t === void 0) return;
		let n = parentScopeOf(t, e);
		this.#ui = !0, this.panelScopeId = n, this.#C = e, this.#Si(`structure`, n);
	}
	#ci() {
		this.#ui = !0;
		let e = this.panelScopeId;
		this.panelScopeId = void 0, this.#C = e, this.#Si(`structure`, void 0);
	}
	#li = [];
	#ui = !1;
	#di = [];
	#fi() {
		return this.ownerDocument.defaultView?.matchMedia?.(`(prefers-reduced-motion: no-preference)`).matches === !0;
	}
	#pi(e) {
		let t = this.#ui;
		if (this.#ui = !1, e.has(`configuration`) || e.has(`commandSession`)) return;
		let n = this.panelView === `details`, r = e.has(`activePane`) && this.#ji();
		if (r && this.activePane === `canvas` && this.#Fi(), !e.has(`panelView`) && !e.has(`siteView`) && !e.has(`panelScopeId`) && !e.has(`inspectorMode`) && !(n && e.has(`selectedNodeId`)) && !r) return;
		let i = r ? this.activePane : n ? `inspector` : `outline`, a = this.shadowRoot?.querySelector(`aside.${i}`);
		for (let e of this.#di) e.cancel();
		if (this.#di = [], !a || (i === `inspector` && !t && (a.scrollTop = 0), !this.#fi() || !a.animate)) return;
		let o = (t || e.get(`panelView`) === `details` && !n) === (getComputedStyle(a).direction === `rtl`) ? 12 : -12;
		for (let e of a.querySelectorAll(`:scope > :not(.panel-header, [hidden])`)) {
			let t = e.animate([{
				opacity: .35,
				transform: `translateX(${o}px)`
			}, {
				opacity: 1,
				transform: `translateX(0)`
			}], {
				duration: 200,
				easing: `cubic-bezier(.2,.75,.3,1)`
			});
			t.finished.catch(() => void 0), this.#di.push(t);
		}
	}
	#mi = !1;
	#hi = !1;
	#gi = !1;
	#_i;
	#vi(e) {
		let t = this.selectedNodeId;
		if (t === void 0) return;
		let n = this.#li, r = this.shadowRoot?.querySelector(`aside.inspector`)?.scrollTop ?? 0;
		this.#Ir(e), this.selectedNodeId === e && (this.#li = [...n, {
			parent: t,
			child: e,
			scrollTop: r
		}]);
	}
	#yi() {
		let e = this.#li.at(-1);
		if (e === void 0 || e.child !== this.selectedNodeId) return;
		let t = this.document?.roots ?? [], n = findOutlineLocation(t, e.parent)?.node, r = findOutlineLocation(t, e.child)?.parentNodeId;
		if (r === e.parent || n?.type === CORE_PRODUCTION_BLOCK_TYPES.section && n.slots.content?.some((e) => e.type === CORE_PRODUCTION_BLOCK_TYPES.columns && e.id === r)) return n;
	}
	#bi(e, t) {
		this.siteView = void 0, this.#li = [], this.#mi = !1, this.#Wn = void 0, this.#Tt = `content`, this.requestUpdate(), this.selectedNodeId !== e && this.#Xr(e);
		let n = this.#Di();
		this.panelView = `details`, this.activePane === `outline` && (this.activePane = `inspector`), this.updateComplete.then(() => {
			if (this.panelView === `details`) {
				if (t.focus === `control`) {
					if (this.selectedNodeId !== e) return;
					let t = this.#Ti();
					t?.focus(), t !== null && this.#Ei(t) || this.#Oi();
				} else n && this.#Oi();
			}
		}), this.#Si(`details`, e);
	}
	#xi() {
		if (this.inspectorMode === `content` || this.inspectorMode === `model`) return;
		if (this.siteView) {
			this.#en();
			return;
		}
		let e = this.#yi();
		if (e !== void 0) {
			this.#ui = !0;
			let t = this.#li.at(-1)?.scrollTop ?? 0, n = this.#li.slice(0, -1), r = this.selectedNodeId;
			this.#bi(e.id, { focus: `none` }), this.#li = n, this.updateComplete.then(() => {
				if (this.selectedNodeId !== e.id || this.panelView !== `details`) return;
				let n = this.shadowRoot?.querySelectorAll(`button.inspector-item`), i = Array.from(n ?? []).find((e) => e.dataset.nodeId === r);
				if (i === void 0) this.#Oi();
				else {
					let e = i.closest(`aside.inspector`);
					e && (e.scrollTop = t), i.focus({ preventScroll: !0 });
				}
			});
			return;
		}
		let t = this.document?.roots ?? [], n = this.#ai(), r = n !== null && this.shadowRoot?.querySelector(`aside.inspector`)?.contains(n) === !0;
		this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`);
		let i = this.panelScopeId === void 0 && this.selectedNodeId ? listedAncestorOf(t, void 0, this.selectedNodeId) : this.selectedNodeId;
		i !== void 0 && findOutlineLocation(t, i) !== void 0 ? (isNodeListed(t, this.panelScopeId, i) || (this.panelScopeId = listingScopeFor(t, i)), this.#Gn = i, this.#C = i) : r && this.updateComplete.then(() => {
			this.panelView === `structure` && this.shadowRoot?.querySelector(`aside.outline`)?.focus();
		}), this.#Si(`structure`, this.panelScopeId);
	}
	#Si(e, t) {
		let n = `${e}:${t ?? ``}`;
		if (n === this.#b) return;
		this.#b = n;
		let r = t === void 0 || this.document === void 0 ? void 0 : findOutlineLocation(this.document.roots, t)?.node;
		this.#K(`studio.shell/announce-panel-layer`, {
			label: r === void 0 ? this.#ea(`studio.shell/panel-page`) : this.#Ve(r),
			layer: this.#ea(e === `structure` ? `studio.shell/outline-heading` : `studio.shell/inspector-heading`)
		});
	}
	#Ci() {
		let e = this.document?.roots;
		if (e === void 0) return;
		let t = this.panelScopeId;
		if (t !== void 0 && findOutlineLocation(e, t) === void 0) this.panelScopeId = void 0, this.#b = void 0;
		else if (t !== void 0 && scopeChildren(e, t).length === 0) {
			this.panelScopeId = parentScopeOf(e, t), this.#b = void 0;
			let n = this.#C;
			(n === void 0 || findOutlineLocation(e, n) === void 0) && this.#ri() && (this.#C = t);
		}
		let n = this.#C;
		n !== void 0 && findOutlineLocation(e, n) !== void 0 && (this.panelScopeId === void 0 ? this.#C = listedAncestorOf(e, void 0, n) : isNodeListed(e, this.panelScopeId, n) || (this.panelScopeId = listingScopeFor(e, n), this.#b = void 0), this.inspectorMode !== `content` && this.inspectorMode !== `model` && this.panelView !== `structure` && (this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`), this.#b = void 0));
	}
	#wi(e) {
		let t = e.composedPath()[0], n = this.shadowRoot;
		if (!(t instanceof Element) || n === null) return null;
		let r = n.querySelector(`aside.outline`), i = n.querySelector(`aside.inspector`);
		if (r?.contains(t) !== !0 && i?.contains(t) !== !0 || t.closest(`[data-authoring-key], [data-resource-authoring-key], [data-entry-control-key], [contenteditable]`) !== null) return null;
		let a = t.localName;
		if (a === `textarea` || a === `select`) return null;
		if (a === `input`) {
			let e = t.getAttribute(`type`) ?? `text`;
			if (![
				`button`,
				`submit`,
				`reset`,
				`checkbox`,
				`radio`
			].includes(e)) return null;
		}
		return t;
	}
	#Ti() {
		let e = `:is(input, select, textarea):not(:disabled, [hidden] *, details:not([open]) *)`, t = this.shadowRoot?.querySelector(`.inspector-default:not([hidden]) .inspector-sections > details[open]`);
		return t?.querySelector(`.scalar-control ${e}`) ?? t?.querySelector(`.studio-rich-text-strict-blocks [contenteditable="true"]`) ?? this.querySelector(`[slot="contextual-inspector"] ${e}`) ?? t?.querySelector(e) ?? t?.querySelector(`.inspector-item, .inspector-item-add`) ?? t?.querySelector(`summary`) ?? null;
	}
	#Ei(e) {
		let t = e.getRootNode();
		return (t instanceof Document || t instanceof ShadowRoot ? t.activeElement : null) === e;
	}
	#Di() {
		let e = this.#ai();
		if (e === null) return !1;
		let t = this.shadowRoot;
		return t?.querySelector(`aside.outline`)?.contains(e) === !0 || t?.querySelector(`aside.library`)?.contains(e) === !0;
	}
	#Oi() {
		let e = this.shadowRoot?.querySelector(`aside.inspector`);
		(e?.querySelector(`button.panel-back`) ?? e)?.focus();
	}
	#ki() {
		this.libraryOpen && this.activePane !== `library` && this.#ji() ? this.activePane = `library` : (this.libraryOpen && this.#ni() && this.shadowRoot?.querySelector(`button.add-blocks-toggle`)?.focus(), this.libraryOpen = !this.libraryOpen, this.libraryOpen ? this.activePane = `library` : (this.#Oe(), this.activePane === `library` && (this.activePane = `outline`)));
	}
	#Ai(e) {
		this.libraryQuery = ``, this.#H(`all`), this.#mi = !1, this.#gi = !this.libraryOpen, this.#hi = !this.#ji(), this.pendingInsertDestination = e, this.#w = destinationEntries(this.document?.roots ?? [], e), this.panelView !== `structure` && (this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`), this.#Si(`structure`, this.panelScopeId)), (!this.libraryOpen || this.#ji() && this.activePane !== `library`) && this.#ki(), this.updateComplete.then(() => {
			this.pendingInsertDestination === e && this.shadowRoot?.querySelector(`aside.library input`)?.focus();
		});
	}
	#ji() {
		let e = this.shadowRoot?.querySelector(`nav.pane-switcher`);
		return e != null && e.getBoundingClientRect().height > 0;
	}
	#Mi(e) {
		this.activeViewport?.id !== e.id && (this.#i = e.id, this.dispatchEvent(new CustomEvent(`studio-viewport-change`, {
			bubbles: !0,
			composed: !0,
			detail: { viewport: e }
		})), this.#K(`studio.shell/announce-viewport-changed`, { label: Q(e.label) }), this.#Bi(), this.requestUpdate());
	}
	#Ni() {
		return this.localCanvasContext !== void 0 && this.previewBinding === void 0 && this.configuration?.session.preview.enabled !== !0;
	}
	#Pi() {
		if (this.#he() || !this.document?.roots.length || this.inspectorMode !== void 0 && this.inspectorMode !== `blueprint`) return A$5;
		let e = this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(this.document.roots, this.selectedNodeId)?.node;
		return b$9`<div class="page-actions">
      ${e === void 0 ? b$9`<span class="page-guide">${this.#ea(`studio.shell/canvas-edit-guide`)}</span>` : b$9`<button
              class="canvas-edit-block"
              type="button"
              @click=${() => this.#Ir(e.id)}
            >
              ${this.#ea(`studio.shell/canvas-edit-block`, { label: this.#Ve(e) })}
            </button>`}
      ${this.#Vn(`canvas-add-end`, this.#lr(), this.#we())}
    </div>`;
	}
	#Fi() {
		if (this.#Bt) return;
		let e = this.siteView === `footerStyle` ? `footer` : this.siteView === `headerStyle` ? `header` : void 0;
		e && this.#t?.revealRegion(e);
	}
	#Ii() {
		let e = this.document?.roots.length === 0, t = e ? this.#Xt() : void 0, r = this.localCanvasContext?.renderContext?.editingRegion, a = e && r && !t?.[r] && (!t?.menu?.length || (t.menuPosition ?? `header`) !== r && t.menuPosition !== `both`) && !t?.modules?.some((e) => e.position === r || e.position === `both`) && this.siteView !== `headerStyle` && this.siteView !== `footerStyle`, o = !!t && !r && [
			t.header,
			t.footer,
			t.headerBlocks?.length,
			t.footerBlocks?.length,
			t.menu?.length,
			t.modules?.length
		].some(Boolean), s = this.localCanvasState ?? `rendering`;
		return b$9`
      <section
        class="preview-region local-canvas-region"
        ?data-shared=${this.#Ut()}
        data-local-canvas-state=${s}
        aria-label=${this.#ea(`studio.shell/local-canvas-label`)}
      >
        <h2 class="assistive">${this.#ea(`studio.shell/local-canvas-label`)}</h2>
        <div class="preview-status">
          ${this.#ea(s === `unavailable` ? `studio.shell/local-canvas-unavailable` : `studio.shell/local-canvas-description`)}
          ${this.#Pi()}
        </div>
        <div
          class="preview-stage"
          ?hidden=${a}
          role="group"
          aria-label=${this.#ea(`studio.shell/local-canvas-label`)}
          tabindex="0"
          @keydown=${(e) => {
			this.#Lr(e);
		}}
        >
          <div class="local-canvas-host" ?data-edit-bars=${this.#Ut()}>
            ${o ? this.#dr() : A$5}
          </div>
          ${e && !o && !r ? this.#dr() : A$5}
          ${this.#ar()}
        </div>
        ${e && r ? this.#dr() : A$5}
        ${this.#gr()}
      </section>
    `;
	}
	#Li(e) {
		if (this.#Bt) {
			this.#zt = void 0;
			return;
		}
		let t = this.#Ni() ? this.shadowRoot?.querySelector(`.local-canvas-host`) : void 0, n = this.document, r = this.localCanvasContext;
		if (t == null || n === void 0 || r === void 0) {
			this.#Ri();
			return;
		}
		let i = !1;
		(this.#n !== t || this.#t === void 0) && (this.#Ri(), this.#n = t, this.#t = new StudioLocalCanvas(t, {
			fieldLabel: (e) => {
				let t = this.#ee(e);
				return t && this.#Be(t);
			},
			onActivated: (e) => {
				this.#Zr(e, { notifyPreview: !1 });
			},
			onRegion: (e) => {
				this.#Ut() && this.#Wt(e);
			},
			onGeometry: (e) => {
				this.canvasGeometry = e, e === void 0 && (this.hoveredNodeId = void 0, this.#X());
			},
			onState: (e) => {
				this.localCanvasState = e;
			}
		}), this.canvasDirectManipulation = !0, i = !0);
		let a = this.activeViewport, o = this.#Xt(), s = JSON.stringify(o);
		if (i || this.#zt !== s || e.has(`document`) || e.has(`localCanvasContext`) || e.has(`contentModel`) || this.#r !== a?.id) {
			this.#r = a?.id, this.#zt = s;
			let e = this.#C;
			this.#t.update(n, o ? {
				...r,
				renderContext: {
					...r.renderContext,
					siteStyle: o
				}
			} : r, a?.previewWidth ?? 1440).then(() => {
				e && e === this.selectedNodeId && this.activePane === `canvas` && this.#ji() ? this.#t?.reveal(e) : this.#Fi();
			});
		}
	}
	#Ri() {
		this.#t?.dispose(), this.#t = void 0, this.#n = void 0, this.#r = void 0;
	}
	#zi() {
		let e = this.configuration?.session;
		return e?.preview.enabled === !0 && e.hostCapabilities.ports.some((e) => e.id === `studio.port/preview` && e.operations.includes(`studio.operation/preview.render`) && e.operations.includes(`studio.operation/preview.cancel`));
	}
	#Bi() {
		let e = this.#A, t = this.document;
		e !== void 0 && t !== void 0 && e.update(t, this.activeViewport?.id ?? this.configuration?.session.preview.initialViewport);
	}
	#Vi() {
		let e = this.previewBinding, t = this.configuration?.session.sessionGeneration;
		!this.#zi() || e === void 0 || t === void 0 ? (this.#A !== void 0 && this.#A.teardown(`studio.preview/capability-revoked`), this.#A = void 0, this.#O = void 0, this.#k = void 0, this.previewState = `unavailable`, this.canvasGeometry = void 0) : (this.#A === void 0 || this.#O !== e || this.#k !== t) && (this.#A?.teardown(`studio.preview/session-replaced`), this.#O = e, this.#k = t, this.#A = new StudioPreviewSurface(e, {
			onActivated: (e) => {
				this.#Zr(e, { notifyPreview: !1 });
			},
			onGeometry: (e) => {
				this.canvasGeometry = e, e === void 0 && (this.hoveredNodeId = void 0, this.#j !== void 0 && this.#X());
			},
			onMessage: (e) => {
				this.notifyPreviewMessage(e);
			},
			onState: (e) => {
				this.previewState = e;
			}
		}));
	}
	#Hi(e, t, n) {
		let r = n === void 0 ? e.properties[t] : e.responsive?.[t]?.[n.id];
		return r === void 0 ? `` : JSON.stringify(r);
	}
	#Ui(e) {
		let t = this.contentModel?.fields, n;
		for (let r of e) {
			if ((n = t?.find((e) => e.id === r)) === void 0) return;
			t = n.fields;
		}
		return n;
	}
	#Wi() {
		return this.configuration?.session.hostCapabilities.ports.some((e) => e.id === `studio.port/model`) ?? !1;
	}
	#Gi() {
		return this.configuration?.session.hostCapabilities.ports.some((e) => e.id === `studio.port/resource` && e.operations.includes(`studio.operation/resource.search`)) ?? !1;
	}
	#Ki(e, t, n) {
		let r = this.#R, i = this.document;
		if (r === void 0 || i === void 0 || !this.#ht(`studio.command/set-binding`)) return;
		let a = e.bindings[t], o = a?.source.kind === `entry-field` ? {
			...a,
			source: {
				fieldPath: [...n.fieldPath],
				kind: `entry-field`
			}
		} : {
			onError: `error`,
			onNull: `empty`,
			source: {
				fieldPath: [...n.fieldPath],
				kind: `entry-field`
			},
			transforms: []
		}, s = {
			...this.#$(i, r),
			payload: {
				binding: o,
				nodeId: e.id,
				port: t
			},
			type: `studio.command/set-binding`
		};
		this.#Yr(s) && this.#K(`studio.shell/announce-field-bound`, {
			field: n.fieldPath.join(`.`),
			port: t
		});
	}
	#qi(e) {
		let t = this.#R, n = this.document, r = this.shadowRoot?.querySelector(`input.inspector-binding-port`) ?? null, i = this.shadowRoot?.querySelector(`input.inspector-binding-value-input`) ?? null;
		if (t === void 0 || n === void 0 || !this.#ht(`studio.command/set-binding`) || r === null || i === null) return;
		let a = r.value.trim();
		if (a.length === 0) {
			this.#K(`studio.shell/announce-name-required`);
			return;
		}
		if (this.#ue(e)?.ports.some((e) => e.id === a && e.valueType === `resource`)) {
			this.#K(`studio.shell/announce-invalid-value`, { label: a });
			return;
		}
		let o = this.#dt(i.value, a);
		if (o === void 0) return;
		let s = o.value;
		if (typeof s != `object` || !s || Array.isArray(s)) {
			this.#K(`studio.shell/announce-invalid-value`, { label: a });
			return;
		}
		let c = {
			...this.#$(n, t),
			payload: {
				binding: s,
				nodeId: e.id,
				port: a
			},
			type: `studio.command/set-binding`
		};
		this.#Yr(c) && (r.value = ``, i.value = ``, this.#K(`studio.shell/announce-binding-set`, { port: a }));
	}
	#Ji(e, t, n, r) {
		let i = this.#R, a = this.document;
		if (i === void 0 || a === void 0 || !this.#ht(`studio.command/set-property`)) return !1;
		let o = {
			nodeId: e.id,
			property: t,
			value: n
		};
		r !== void 0 && (o.viewport = r.id);
		let s = {
			...this.#$(a, i),
			payload: o,
			type: `studio.command/set-property`
		};
		return this.#Yr(s) ? (r === void 0 ? this.#K(`studio.shell/announce-property-set`, { property: t }) : this.#K(`studio.shell/announce-override-set`, {
			property: t,
			viewport: Q(r.label)
		}), !0) : !1;
	}
	#Yi(e, t, n) {
		let r = this.#R, i = this.document;
		if (r === void 0 || i === void 0 || !this.#ht(`studio.command/set-size-role`)) return !1;
		let a = this.#Xi(), o = {
			axis: t,
			nodeId: e.id,
			role: n
		};
		a !== void 0 && (o.viewport = a.id);
		let s = {
			...this.#$(i, r),
			payload: o,
			type: `studio.command/set-size-role`
		};
		return this.#Yr(s) ? (a === void 0 ? this.#K(`studio.shell/announce-size-role-set`, {
			axis: this.#Y(t),
			role: n
		}) : this.#K(`studio.shell/announce-size-role-set-viewport`, {
			axis: this.#Y(t),
			role: n,
			viewport: Q(a.label)
		}), !0) : !1;
	}
	#Xi() {
		let e = this.activeViewport;
		return e === void 0 || e.base ? void 0 : e;
	}
	#Zi() {
		let e = this.#tt();
		if (e === void 0) return;
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) if (r.kind === `size-role`) for (let e of r.choices) n.has(e.id) || (n.add(e.id), t.push(e));
		return t;
	}
	#Qi(e, t) {
		let n = this.#ue(e)?.slots.find((e) => e.id === t);
		return this.#ea(`studio.shell/outline-slot`, { slot: n === void 0 ? t : Q(n.label) });
	}
	#$i() {
		let e = this.#R?.dirty ?? !1;
		e !== this.#v && (this.#v = e, this.dispatchEvent(new CustomEvent(`studio-dirty-changed`, {
			bubbles: !0,
			composed: !0,
			detail: { dirty: e }
		})));
	}
	#ea(e, t) {
		return messageText(e, this.messages, t);
	}
	#ta(e) {
		if (this.paletteOpen === !0) {
			this.#Q(!0);
			return;
		}
		let t = e?.composedPath()[0];
		this.#S = t instanceof HTMLElement ? t : void 0, this.paletteOpen = !0, this.paletteFilter = ``, this.#T = !0;
	}
	#na(e, t, n) {
		let r = this.#R, i = this.document;
		if (r === void 0 || i === void 0 || !this.#ht(`studio.command/unset-property`)) return;
		let a = {
			nodeId: e.id,
			property: t
		};
		n !== void 0 && (a.viewport = n.id);
		let o = {
			...this.#$(i, r),
			payload: a,
			type: `studio.command/unset-property`
		};
		this.#Yr(o) && (n === void 0 ? this.#K(`studio.shell/announce-property-unset`, { property: t }) : this.#K(`studio.shell/announce-override-removed`, {
			property: t,
			viewport: Q(n.label)
		}));
	}
	#ra(e, t) {
		let n = this.#R, r = this.document;
		if (n === void 0 || r === void 0 || !this.#ht(`studio.command/unset-size-role`)) return;
		let i = this.#Xi(), a = {
			axis: t,
			nodeId: e.id
		};
		i !== void 0 && (a.viewport = i.id);
		let o = {
			...this.#$(r, n),
			payload: a,
			type: `studio.command/unset-size-role`
		};
		this.#Yr(o) && (i === void 0 ? this.#K(`studio.shell/announce-size-role-removed`, { axis: this.#Y(t) }) : this.#K(`studio.shell/announce-size-role-removed-viewport`, {
			axis: this.#Y(t),
			viewport: Q(i.label)
		}));
	}
};
e = KumweStudioElement;
var sr = /* @__PURE__ */ new Set([
	`read-only-session`,
	`stale-generation`,
	`stale-state`
]);
var cr = {
	block: `studio.shell/inspector-layout-axis-block`,
	inline: `studio.shell/inspector-layout-axis-inline`
};
var lr = [`inline`, `block`];
var ur = /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/;
var dr = /* @__PURE__ */ new Set([
	`__proto__`,
	`constructor`,
	`prototype`
]);
var ei = {
	blocking: `studio.shell/severity-blocking`,
	error: `studio.shell/severity-error`,
	information: `studio.shell/severity-information`,
	warning: `studio.shell/severity-warning`
};
var G = {
	blocking: 0,
	error: 1,
	information: 3,
	warning: 2
};
var ti = new Set(Object.values(STUDIO_AUTHORING_CONTROL_IDS));
function K(e) {
	return ti.has(e);
}
function q(e) {
	switch (e) {
		case `studio.control/rich-text`: return {
			content: [{ type: `paragraph` }],
			type: `doc`
		};
		case `studio.control/source`: return ``;
		case `studio.control/chart`: return {
			datasets: [{
				label: `Series 1`,
				values: [0]
			}],
			labels: [`Label 1`],
			type: `bar`
		};
		case `studio.control/drawing`: return {
			alt: `Drawing`,
			height: 600,
			strokes: [],
			width: 800
		};
		case `studio.control/money`: return {
			amount: `0`,
			currency: `USD`
		};
		case `studio.control/media-collection`: return [];
		case `studio.control/media-reference`: return;
		case `studio.control/scoped-css`: return { rules: [] };
		case `studio.control/table`: return {
			columns: [`Column 1`],
			rows: [[``]]
		};
	}
}
function J(e) {
	return JSON.stringify({
		bindingKind: e.binding?.source.kind,
		control: e.control,
		kind: e.kind,
		name: e.name,
		profile: e.profile,
		readOnly: e.readOnly,
		value: e.value
	});
}
function Y(e) {
	return JSON.stringify({
		binding: e.binding,
		multiple: e.multiple,
		readOnly: e.readOnly
	});
}
function X(e, t = 0) {
	if (t > 32) return;
	if (e === null || typeof e == `boolean`) return e;
	if (typeof e == `number`) return Number.isFinite(e) ? e : void 0;
	if (typeof e == `string`) return e.length <= 1e6 ? e : void 0;
	if (Array.isArray(e)) {
		if (e.length > 1e4) return;
		let n = [];
		for (let r of e) {
			let e = X(r, t + 1);
			if (e === void 0) return;
			n.push(e);
		}
		return n;
	}
	if (typeof e != `object` || e === void 0) return;
	let n = Object.getPrototypeOf(e);
	if (n !== Object.prototype && n !== null) return;
	let r = Object.entries(e);
	if (r.length > 1e3) return;
	let i = {};
	for (let [e, n] of r) {
		if (e === `__proto__` || e === `constructor` || e === `prototype`) return;
		let r = X(n, t + 1);
		if (r === void 0) return;
		i[e] = r;
	}
	return i;
}
function ni(e) {
	let t = Q(e.message);
	if (e.parameters === void 0) return t;
	let n = t;
	for (let [t, r] of Object.entries(e.parameters)) n = n.replaceAll(`{${t}}`, String(r));
	return n;
}
function Z(e) {
	let t = e.filter((e) => e.width > 0 && e.height > 0), n = t[0];
	if (n === void 0) return;
	let r = n.x, i = n.y, a = n.x + n.width, o = n.y + n.height;
	for (let e of t.slice(1)) r = Math.min(r, e.x), i = Math.min(i, e.y), a = Math.max(a, e.x + e.width), o = Math.max(o, e.y + e.height);
	return {
		height: o - i,
		width: a - r,
		x: r,
		y: i
	};
}
function ri(e, t) {
	let n = e[0], r = e.at(-1);
	if (n === void 0 || r === void 0) return {
		height: 4,
		width: 4,
		x: 0,
		y: 0
	};
	let i = Z(e) ?? n, a = Math.abs(r.x + r.width / 2 - (n.x + n.width / 2)), o = Math.abs(r.y + r.height / 2 - (n.y + n.height / 2)), s = e[Math.max(0, t - 1)] ?? n, c = e[Math.min(e.length - 1, t)] ?? r;
	if (a > o) {
		let a = t === 0 ? n.x : t >= e.length ? r.x + r.width : (s.x + s.width + c.x) / 2;
		return {
			height: Math.max(4, i.height),
			width: 4,
			x: a - 2,
			y: i.y
		};
	}
	let l = t === 0 ? n.y : t >= e.length ? r.y + r.height : (s.y + s.height + c.y) / 2;
	return {
		height: 4,
		width: Math.max(4, i.width),
		x: i.x,
		y: l - 2
	};
}
function ii(e) {
	return e.length > 0 && e.length <= 100 && ur.test(e) && !dr.has(e);
}
function Q(e) {
	return e.defaultMessage ?? e.key;
}
var $ = [
	2,
	3,
	4
];
var ai = {
	canvas: `studio.shell/canvas-pane`,
	library: `studio.shell/palette-heading`,
	outline: `studio.shell/outline-heading`,
	inspector: `studio.shell/inspector-heading`
};
// node_modules/@kumwe/studio/dist/index.js
function defineKumweStudio(t = `kumwe-studio`) {
	customElements.get(t) === void 0 && customElements.define(t, KumweStudioElement);
}
// assets/administrator/components/studio-insertion.ts
function findNode(nodes, id) {
	for (const node of nodes) {
		if (node.id === id) return node;
		for (const children of Object.values(node.slots)) {
			const found = findNode(children, id);
			if (found !== void 0) return found;
		}
	}
}
/** A missing index means append. A stale slot must never redirect an insert to the page. */
function destinationFor(roots, detail) {
	const { parentId, slot, position } = detail;
	const index = (length) => position === void 0 || !Number.isFinite(position) ? length : Math.max(0, Math.min(length, Math.trunc(position)));
	if (parentId === null && slot === void 0) return { position: index(roots.length) };
	const parent = parentId === null ? void 0 : findNode(roots, parentId);
	if (parent === void 0 || slot === void 0) throw new Error("The Studio insertion destination is unavailable.");
	return {
		parentNodeId: parent.id,
		slot,
		position: index(parent.slots[slot]?.length ?? 0)
	};
}
function allocateId() {
	return `nodes/${crypto.randomUUID()}`;
}
/**
* The standalone Blueprint administrator supplies its own identities and revision. Studio's command
* session validates the result and records a single undo step, including for a whole columns preset.
*/
function insertStudioBlock(canvas, detail, sessionGeneration, expectedRevision = canvas.document?.revision) {
	const document = canvas.document;
	if (document === void 0) throw new Error("The Studio document is unavailable.");
	const { definition, operations } = detail;
	const destination = destinationFor(document.roots, detail);
	const envelope = {
		artifactId: document.id,
		baseStateVersion: canvas.stateVersion,
		contractVersion: document.contractVersion,
		expectedRevision,
		id: `commands/insert-${crypto.randomUUID()}`,
		kind: "command",
		sessionGeneration
	};
	if (operations !== void 0) {
		const [root, ...stacks] = operations;
		const first = stacks[0];
		if (definition.type !== CORE_LAYOUT_BLOCK_TYPES.columns || root?.type !== "studio.command/insert-node" || root.payload.node.type !== definition.type || root.payload.node.properties.columns !== stacks.length || first?.type !== "studio.command/insert-node" || stacks.some((child, index) => child.type !== "studio.command/insert-node" || child.payload.node.type !== CORE_LAYOUT_BLOCK_TYPES.stack || child.payload.node.version !== first.payload.node.version || child.payload.destination.slot !== "items" || child.payload.destination.position !== index || child.payload.destination.parentNodeId !== root.payload.node.id)) throw new Error("Unsupported Studio composite insertion.");
		const plan = planColumnsInsertion({
			allocateId,
			count: stacks.length,
			destination,
			stackVersion: first.payload.node.version,
			version: definition.version
		});
		canvas.execute({
			...envelope,
			...plan.command
		});
		canvas.selectNode(plan.columnsNodeId);
		return;
	}
	const nodeId = allocateId();
	canvas.execute({
		...envelope,
		type: "studio.command/insert-node",
		payload: {
			destination,
			node: {
				authoring: { mode: isCoreLayoutBlockType(definition.type) ? "structural" : "content" },
				bindings: {},
				id: nodeId,
				properties: isCoreLayoutBlockType(definition.type) ? coreLayoutInitialProperties(definition.type) : {},
				slots: Object.fromEntries(definition.slots.map(({ id }) => [id, []])),
				type: definition.type,
				version: definition.version
			}
		}
	});
	canvas.selectNode(nodeId);
}
// assets/administrator/components/studio-contributions.ts
function activateStudioContributions() {
	return { runtime: new ContributionRuntime({ generation: "composition-runtime-r0" }) };
}
function activateHostContributions(runtime, documents, trustedOwners) {
	const owners = /* @__PURE__ */ new Map();
	for (const document of documents) {
		const identity = document.kind === "block-definition" ? document.type : document.id;
		const trustedOwner = trustedOwners[`${document.kind} ${identity}`];
		if (trustedOwner === void 0) continue;
		const key = `${trustedOwner}\u0000${document.owner.id}@${document.owner.version}`;
		const entry = owners.get(key) ?? {
			owner: document.owner,
			contributions: { blocks: [] }
		};
		if (document.kind === "block-definition") entry.contributions.blocks.push(document);
		else if (document.kind === "pattern") (entry.contributions.patterns ??= []).push(document);
		else if (document.kind === "field-adapter") (entry.contributions.fieldAdapters ??= []).push(document);
		else if (document.kind === "inspector") (entry.contributions.inspectors ??= []).push(document);
		else if (document.kind === "design-vocabulary") (entry.contributions.designVocabularies ??= []).push(document);
		else if (document.kind === "migration") (entry.contributions.migrations ??= []).push(document);
		owners.set(key, entry);
	}
	let generation = 0;
	for (const { owner: contributionOwner, contributions: contributionSet } of owners.values()) {
		generation += 1;
		runtime.activate(contributionOwner, contributionSet, { generation: `composition-runtime-r${generation}` });
	}
}
function coreStudioTheme(blocks, trustedRenderers, reference) {
	const renderers = [...new Set(blocks.map(({ type }) => trustedRenderers[type]))].filter((renderer) => renderer !== void 0).sort();
	return {
		blockSupport: blocks.map(({ type }) => ({
			renderer: trustedRenderers[type],
			type,
			versions: "^1.0.0"
		})),
		contractVersion: "0.1-draft",
		designControls: layoutDesignControls(),
		id: reference.id,
		kind: "theme",
		label: {
			key: "kumwe.app/administrator-theme",
			defaultMessage: "Administrator"
		},
		owner: {
			id: reference.id,
			version: reference.version
		},
		recipes: layoutRecipes(),
		renderers: renderers.map((id) => ({
			exactPreview: true,
			id,
			surfaces: ["web", "preview"],
			version: "1.0.0"
		})),
		revision: reference.revision,
		version: reference.version,
		viewports: [
			{
				base: true,
				id: "compact",
				label: {
					key: "studio.viewport/compact",
					defaultMessage: "Compact"
				},
				order: 0,
				previewWidth: 360
			},
			{
				base: false,
				id: "medium",
				label: {
					key: "studio.viewport/medium",
					defaultMessage: "Medium"
				},
				order: 1,
				previewWidth: 768
			},
			{
				base: false,
				id: "expanded",
				label: {
					key: "studio.viewport/expanded",
					defaultMessage: "Expanded"
				},
				order: 2,
				previewWidth: 1440
			}
		]
	};
}
function layoutDesignControls() {
	return [
		designControl(CORE_LAYOUT_THEME_CONTROLS.alignment, "enum", "Alignment", [
			["center", "Centre"],
			["end", "End"],
			["start", "Start"],
			["stretch", "Stretch"]
		]),
		designControl(CORE_LAYOUT_THEME_CONTROLS.collapse, "enum", "Responsive collapse", [
			["preserve", "Preserve"],
			["stack", "Stack"],
			["wrap", "Wrap"]
		]),
		designControl(CORE_LAYOUT_THEME_CONTROLS.direction, "enum", "Direction", [["block", "Vertical"], ["inline", "Horizontal"]]),
		designControl(CORE_LAYOUT_THEME_CONTROLS.spacing, "spacing-role", "Spacing", [
			["comfortable", "Comfortable"],
			["compact", "Compact"],
			["none", "None"],
			["spacious", "Spacious"]
		]),
		designControl(CORE_LAYOUT_THEME_CONTROLS.visibility, "enum", "Visibility", [["hidden", "Hidden"], ["visible", "Visible"]])
	];
}
function designControl(id, kind, label, choices) {
	return {
		choices: choices.map(([choice, choiceLabel]) => ({
			id: choice,
			label: {
				key: `core.composition/${id}-${choice}`,
				defaultMessage: choiceLabel
			}
		})),
		id,
		kind,
		label: {
			key: `core.composition/${id}`,
			defaultMessage: label
		}
	};
}
function layoutRecipes() {
	return [{
		blockType: "studio.core/grid",
		designValues: {
			[CORE_LAYOUT_THEME_CONTROLS.alignment]: "stretch",
			[CORE_LAYOUT_THEME_CONTROLS.collapse]: "stack",
			[CORE_LAYOUT_THEME_CONTROLS.spacing]: "comfortable",
			[CORE_LAYOUT_THEME_CONTROLS.visibility]: "visible"
		},
		id: "responsive-content-grid",
		label: {
			key: "core.composition/responsive-content-grid",
			defaultMessage: "Responsive content grid"
		}
	}];
}
// assets/administrator/components/studio-host-adapter.ts
function createStudioHttpHostAdapter(baseUrl, options) {
	const base = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
	let serial = 0;
	let previewSequence = 0;
	let previewRenderTail;
	let previewUnavailable;
	let unloading = false;
	const markUnloading = () => {
		unloading = true;
		window.setTimeout(() => {
			unloading = false;
		}, 0);
	};
	window.addEventListener("beforeunload", markUnloading);
	window.addEventListener("pagehide", markUnloading);
	window.addEventListener("pageshow", () => {
		unloading = false;
	});
	const failure = (category, code, retryable = false) => {
		serial += 1;
		return new HostPortFailure({
			category,
			contractVersion: STUDIO_CONTRACT_VERSION,
			correlationId: `browser-transport-${serial}`,
			kind: "host-error",
			message: {
				key: code,
				defaultMessage: "The Studio host request could not be completed."
			},
			retryable
		});
	};
	const call = async (port, operation, args, context) => {
		const perform = async () => {
			if (port === "preview" && previewUnavailable !== void 0) throw previewUnavailable;
			const controller = new AbortController();
			const timer = window.setTimeout(() => controller.abort(), 1e4);
			const headers = {
				"content-type": "application/json",
				"X-CSRF-Token": options.csrf
			};
			if (port === "preview" && options.preview !== void 0) {
				headers["X-Kumwe-Studio-Preview-Channel"] = options.preview.channelId;
				headers["X-Kumwe-Studio-Preview-Source"] = options.preview.sourceId;
				headers["X-Kumwe-Studio-Preview-Sequence"] = String(previewSequence);
				previewSequence += 1;
			}
			let response;
			try {
				response = await fetch(`${base}/${port}/${operation}`, {
					body: JSON.stringify({
						arguments: args,
						context
					}),
					credentials: "same-origin",
					headers,
					keepalive: port === "preview" && operation === "cancel" && unloading,
					method: "POST",
					signal: controller.signal
				});
			} catch (reason) {
				const aborted = reason instanceof DOMException && reason.name === "AbortError";
				const unavailable = failure("unavailable", aborted ? "studio.host/transport-timeout" : "studio.host/transport-unavailable", true);
				if (port === "preview") previewUnavailable = unavailable;
				throw unavailable;
			} finally {
				window.clearTimeout(timer);
			}
			let body;
			try {
				body = await response.json();
			} catch {
				throw failure("internal", "studio.host/malformed-response");
			}
			if (!response.ok) {
				if (isHostPortError(body)) throw new HostPortFailure(body);
				throw failure(categoryForStatus(response.status), "studio.host/http-refused", response.status === 429 || response.status >= 502);
			}
			if (!isResult(body)) throw failure("internal", "studio.host/malformed-response");
			return body;
		};
		if (port !== "preview" || operation === "cancel") return perform();
		const pending = previewRenderTail === void 0 ? perform() : previewRenderTail.then(perform);
		const completed = pending.then(() => void 0, () => void 0);
		previewRenderTail = completed;
		completed.finally(() => {
			if (previewRenderTail === completed) previewRenderTail = void 0;
		});
		return pending;
	};
	const adapter = { artifact: {
		dependencies: (reference, context) => call("artifact", "dependencies", { reference: copy(reference) }, context),
		load: (reference, context) => call("artifact", "load", { reference: copy(reference) }, context),
		publish: (reference, context) => call("artifact", "publish", { reference: copy(reference) }, context),
		save: (document, context) => call("artifact", "save", { document: copy(document) }, context),
		unpublish: (reference, context) => call("artifact", "unpublish", { reference: copy(reference) }, context)
	} };
	if (hasPort(options.advertised, "localization")) adapter.localization = { messages: (locale, namespaces, context) => call("localization", "messages", {
		locale,
		namespaces
	}, context) };
	if (hasPort(options.advertised, "model")) adapter.model = {
		get: (reference, context) => call("model", "get", { reference: copy(reference) }, context),
		list: (context) => call("model", "list", {}, context)
	};
	if (hasPort(options.advertised, "permission")) adapter.permission = {
		explain: (operation, context) => call("permission", "explain", { operation }, context),
		refresh: (context) => call("permission", "refresh", {}, context)
	};
	if (hasPort(options.advertised, "recovery")) adapter.recovery = {
		discard: (context) => call("recovery", "discard", {}, context),
		load: (context) => call("recovery", "load", {}, context),
		store: (envelope, context) => call("recovery", "store", { envelope }, context)
	};
	if (hasPort(options.advertised, "resource")) adapter.resource = { search: (query, context) => call("resource", "search", { query: copy(query) }, context) };
	if (hasPort(options.advertised, "telemetry")) adapter.telemetry = { emit: (event, context) => call("telemetry", "emit", { event: copy(event) }, context) };
	if (hasPort(options.advertised, "preview")) adapter.preview = {
		cancel: (draftDigest, context) => call("preview", "cancel", { draftDigest }, context),
		render: (payload, context) => call("preview", "render", { payload: copy(payload) }, context)
	};
	if (hasPort(options.advertised, "media")) adapter.media = {
		abortUpload: (uploadId, context) => call("media", "abort-upload", { uploadId }, context),
		authorizeUpload: (request, context) => call("media", "authorize-upload", { request: copy(request) }, context),
		completeUpload: (uploadId, context) => call("media", "complete-upload", { uploadId }, context),
		get: (assetId, context) => call("media", "get", { assetId }, context),
		importExternal: (url, context) => call("media", "import-external", { url }, context),
		list: (query, context) => call("media", "list", { query: copy(query) }, context),
		uploadStatus: (assetId, context) => call("media", "upload-status", { assetId }, context)
	};
	return adapter;
}
function hasPort(advertised, port) {
	return advertised.has(`studio.port/${port}`);
}
function copy(value) {
	return JSON.parse(JSON.stringify(value));
}
function isResult(value) {
	if (typeof value !== "object" || value === null || Array.isArray(value) || !Object.hasOwn(value, "value")) return false;
	const revision = value.revision;
	return (revision === void 0 || typeof revision === "string" && revision.length > 0) && Object.keys(value).every((key) => key === "value" || key === "revision");
}
function categoryForStatus(status) {
	if (status === 401) return "unauthenticated";
	if (status === 403) return "forbidden";
	if (status === 404) return "not-found";
	if (status === 409) return "conflict";
	if (status === 413) return "limit-exceeded";
	if (status === 422) return "validation-failed";
	if (status === 429) return "rate-limited";
	if (status === 408 || status === 502 || status === 503 || status === 504) return "unavailable";
	if (status >= 500) return "internal";
	return "invalid-request";
}
// assets/administrator/components/studio-composition.ts
async function setupStudioComposition() {
	const root = document.querySelector("[data-studio-composition]");
	const encoded = document.querySelector("#studio-composition-boot");
	const status = document.querySelector("[data-studio-composition-status]");
	if (root === null || encoded === null || status === null) return;
	const surfaceMessages = compositionSurfaceMessages(root);
	defineKumweStudio();
	const shell = root.querySelector("kumwe-studio");
	if (shell === null) return;
	try {
		const boot = JSON.parse(encoded.textContent ?? "");
		if (boot.release !== "0.1.0-beta.25") throw new Error("Studio release binding mismatch.");
		const opened = await openHostSession(boot);
		const advertised = new Set(opened.hostCapabilities);
		const adapter = createStudioHttpHostAdapter(boot.endpoints.ports, {
			advertised,
			csrf: boot.csrf,
			...opened.preview === void 0 ? {} : { preview: opened.preview }
		});
		const ids = identifierFactories();
		const configuration = studioConfiguration(boot, opened);
		const handle = await openStudioSession(adapter, {
			configuration,
			identifiers: ids
		});
		const model = (await handle.models?.get(boot.document.model))?.value ?? boot.model;
		const { runtime } = activateStudioContributions();
		activateHostContributions(runtime, boot.contributions, boot.contributionOwners);
		const generation = runtime.current;
		const admittedBlocks = new Set(boot.contributions.filter((contribution) => contribution.kind === "block-definition").map((contribution) => `${contribution.type}@${contribution.version}#${contribution.revision}`));
		const blocks = generation.blocks().filter((block) => {
			const trustedRenderer = boot.blockRenderers[block.type];
			return admittedBlocks.has(`${block.type}@${block.version}#${block.revision}`) && trustedRenderer !== void 0 && block.rendererRequirements.some(({ capability }) => capability === trustedRenderer);
		});
		const admittedPatterns = new Set(boot.contributions.filter((contribution) => contribution.kind === "pattern").map((contribution) => `${contribution.id}@${contribution.version}#${contribution.revision}`));
		const theme = coreStudioTheme(blocks, boot.blockRenderers, boot.document.dependencyLock.theme);
		const messages = await loadMessages(adapter.localization, boot, opened, ids);
		shell.configuration = {
			session: configuration,
			blockDefinitions: blocks
		};
		shell.contentModel = model;
		shell.document = handle.session.document;
		shell.messages = messages;
		shell.patterns = generation.contributions("pattern").filter((pattern) => admittedPatterns.has(`${pattern.id}@${pattern.version}#${pattern.revision}`));
		shell.theme = theme;
		shell.designControls = theme.designControls;
		shell.viewports = theme.viewports;
		let disposePreview = () => void 0;
		let saveTail = Promise.resolve();
		let conflicted = false;
		let lifecycleChanging = false;
		const quarantineConflict = () => {
			if (conflicted) return;
			conflicted = true;
			disposePreview();
			handle.dispose();
			status.textContent = surfaceMessages.conflict;
			const refusal = document.createElement("div");
			refusal.className = "notice error";
			refusal.dataset.studioCompositionConflict = "";
			refusal.setAttribute("role", "alert");
			refusal.textContent = surfaceMessages.conflict;
			shell.replaceWith(refusal);
		};
		const save = () => {
			saveTail = saveTail.then(async () => {
				if (conflicted || !handle.session.dirty) return;
				try {
					const acceptedStateVersion = handle.session.stateVersion;
					const accepted = await handle.save();
					shell.markSaved(accepted.revision, acceptedStateVersion);
					await shell.updateComplete;
					status.textContent = surfaceMessages.saved;
				} catch (error) {
					if (isHostPortFailure(error) && error.error.category === "conflict") {
						quarantineConflict();
						return;
					}
					status.textContent = surfaceMessages.saveFailed;
					throw error;
				}
			}).catch(() => void 0);
			return saveTail;
		};
		shell.addEventListener("studio-document-change", (event) => {
			if (conflicted || lifecycleChanging || handle.session.sessionState === "read-only") return;
			const detail = event.detail;
			try {
				if (detail.source === "command" && detail.command !== null) handle.session.execute(detail.command);
				else if (detail.source === "undo") handle.session.undo();
				else if (detail.source === "redo") handle.session.redo();
				shell.document = handle.session.document;
				save();
			} catch {
				status.textContent = surfaceMessages.changeRefused;
			}
		});
		shell.addEventListener("studio-insert-request", (event) => {
			if (event.defaultPrevented) return;
			if (conflicted || lifecycleChanging || handle.session.sessionState === "read-only") {
				event.preventDefault();
				return;
			}
			try {
				const detail = event.detail;
				insertStudioBlock(shell, detail, opened.sessionGeneration, handle.revision);
			} catch {
				event.preventDefault();
				status.textContent = surfaceMessages.changeRefused;
			}
		});
		if (opened.preview !== void 0 && adapter.preview !== void 0) {
			const frame = root.querySelector("[data-studio-preview]");
			if (frame !== null) {
				const preview = previewBinding(frame, opened.preview, opened, adapter.preview, handle, shell, save);
				shell.previewBinding = preview.binding;
				disposePreview = preview.dispose;
			}
		}
		let disposed = false;
		const dispose = () => {
			if (disposed) return;
			disposed = true;
			disposePreview();
			handle.dispose();
		};
		const lifecycleButtons = [...root.querySelectorAll("[data-studio-publish], [data-studio-unpublish]")];
		const mayChangeLifecycle = (target) => target === "published" ? opened.lifecycle.canPublish : opened.lifecycle.canUnpublish;
		for (const button of lifecycleButtons) button.hidden = !mayChangeLifecycle(button.hasAttribute("data-studio-publish") ? "published" : "draft");
		let lifecycleTail = Promise.resolve();
		const changeLifecycle = (target) => {
			lifecycleTail = lifecycleTail.then(async () => {
				if (conflicted || !mayChangeLifecycle(target) || boot.status === target) return;
				lifecycleChanging = true;
				shell.inert = true;
				shell.setAttribute("aria-busy", "true");
				for (const button of lifecycleButtons) button.disabled = true;
				status.textContent = target === "published" ? surfaceMessages.publishing : surfaceMessages.unpublishing;
				if (target === "published") {
					await save();
					await shell.updateComplete;
					if (handle.session.dirty) throw new Error("The latest draft was not accepted before publication.");
				}
				const operationId = `studio.operation/artifact.${target === "published" ? "publish" : "unpublish"}`;
				const context = {
					expectedRevision: handle.revision,
					idempotencyKey: ids.idempotencyKey(operationId),
					operationId,
					protocolVersion: opened.protocolVersion,
					requestId: ids.requestId(operationId),
					resourceContextKey: opened.resourceContextKey,
					sessionGeneration: opened.sessionGeneration
				};
				const reference = {
					id: boot.artifact.id,
					revision: handle.revision,
					version: boot.artifact.version
				};
				if ((target === "published" ? await adapter.artifact.publish(reference, context) : await adapter.artifact.unpublish(reference, context)).revision === void 0) throw new Error("The lifecycle mutation omitted its accepted revision.");
				dispose();
				window.location.reload();
			}).catch((error) => {
				if (isHostPortFailure(error) && error.error.category === "conflict") {
					quarantineConflict();
					return;
				}
				status.textContent = surfaceMessages.lifecycleFailed;
				lifecycleChanging = false;
				shell.inert = false;
				shell.removeAttribute("aria-busy");
				for (const button of lifecycleButtons) button.disabled = false;
			});
		};
		root.querySelector("[data-studio-publish]")?.addEventListener("click", () => changeLifecycle("published"));
		root.querySelector("[data-studio-unpublish]")?.addEventListener("click", () => changeLifecycle("draft"));
		status.textContent = surfaceMessages.ready;
		window.addEventListener("beforeunload", dispose, { once: true });
		window.addEventListener("pagehide", dispose, { once: true });
	} catch {
		status.textContent = surfaceMessages.openFailed;
	}
}
function compositionSurfaceMessages(root) {
	const messages = {
		changeRefused: root.dataset.messageChangeRefused,
		conflict: root.dataset.messageConflict,
		lifecycleFailed: root.dataset.messageLifecycleFailed,
		openFailed: root.dataset.messageOpenFailed,
		publishing: root.dataset.messagePublishing,
		ready: root.dataset.messageReady,
		saveFailed: root.dataset.messageSaveFailed,
		saved: root.dataset.messageSaved,
		unpublishing: root.dataset.messageUnpublishing
	};
	if (Object.values(messages).some((message) => message === void 0 || message === "")) throw new Error("The Studio composition surface message catalogue is incomplete.");
	return messages;
}
async function openHostSession(boot) {
	const response = await fetch(boot.endpoints.session, {
		body: JSON.stringify({
			mode: "blueprint",
			resourceId: boot.artifact.id,
			resourceKind: "blueprint"
		}),
		credentials: "same-origin",
		headers: {
			"content-type": "application/json",
			"X-CSRF-Token": boot.csrf
		},
		method: "POST"
	});
	if (!response.ok) throw new Error("Studio session opening was refused.");
	const value = await response.json();
	if (value.protocolVersion !== "0.1.0-draft.2") throw new Error("Studio protocol version mismatch.");
	return value;
}
function studioConfiguration(boot, opened) {
	const operations = new Set(opened.hostCapabilities.filter((capability) => capability.startsWith("studio.operation/")));
	return {
		actor: boot.actor,
		artifacts: {
			blueprint: boot.artifact,
			model: boot.document.model,
			theme: boot.document.dependencyLock.theme
		},
		blocks: boot.document.dependencyLock.blocks,
		composite: "single",
		contractVersion: "0.1-draft",
		displayPreferences: {
			calendar: "gregory",
			hourCycle: "h23",
			numberingSystem: "latn"
		},
		features: {
			clipboardMediaUpload: operations.has("studio.operation/media.authorize-upload"),
			collaboration: false,
			customInspectors: false,
			executablePlugins: false,
			externalMediaImport: operations.has("studio.operation/media.import-external"),
			offlineRecovery: [
				"store",
				"load",
				"discard"
			].every((operation) => operations.has(`studio.operation/recovery.${operation}`))
		},
		hostCapabilities: fullCapabilities(opened),
		limits: {
			maxChildrenPerSlot: 100,
			maxCommandBatch: 100,
			maxContributionsPerPlugin: 1e3,
			maxDepth: 32,
			maxExtensionBytes: 262144,
			maxHistoryEntries: 100,
			maxLocaleBytes: 262144,
			maxMediaBatch: 100,
			maxMediaUploadBytes: 52428800,
			maxNodes: 5e3,
			maxPluginCount: 100,
			maxPreviewBytes: 1048576,
			maxPreviewRequestsPerMinute: 60,
			maxPropertyBytes: 65536,
			maxRichTextBytes: 1048576,
			maxRichTextDepth: 32,
			maxSlotsPerNode: 32
		},
		locale: {
			direction: boot.locale.direction,
			fallbacks: boot.locale.fallbacks,
			requested: boot.locale.requested,
			resolved: boot.locale.resolved,
			timeZone: boot.locale.timezone
		},
		mode: "blueprint",
		permissions: opened.permissions,
		plugins: [],
		protocolVersion: opened.protocolVersion,
		preview: {
			allowApproximateRenderer: false,
			enabled: opened.preview !== void 0 && operations.has("studio.operation/preview.render"),
			initialViewport: "expanded",
			sameOriginRequired: true
		},
		resourceContext: {
			key: opened.resourceContextKey,
			resource: {
				id: boot.artifact.id,
				type: "kumwe.app/content-blueprint"
			},
			revision: boot.artifact.revision,
			scopes: [{
				id: boot.site,
				kind: "kumwe.app/site"
			}],
			surface: "kumwe.app/administrator"
		},
		sessionGeneration: opened.sessionGeneration,
		sessionId: `studio-session-${crypto.randomUUID()}`,
		sessionState: boot.status === "draft" ? "editable" : "read-only"
	};
}
function fullCapabilities(opened) {
	const grouped = /* @__PURE__ */ new Map();
	for (const capability of opened.hostCapabilities) {
		const match = /^studio\.operation\/([a-z0-9-]+)\./.exec(capability);
		if (match?.[1] === void 0) continue;
		const id = `studio.port/${match[1]}`;
		grouped.set(id, [...grouped.get(id) ?? [], capability]);
	}
	return {
		capabilities: [],
		contractVersion: "0.1-draft",
		host: {
			generation: opened.sessionGeneration,
			id: "kumwe.app/studio-host",
			version: "2.0.0"
		},
		kind: "host-capabilities",
		ports: [...grouped.entries()].sort(([left], [right]) => left.localeCompare(right)).map(([id, operations]) => ({
			id,
			operations: operations.sort(),
			version: "1.0.0"
		})),
		protocolVersions: [opened.protocolVersion]
	};
}
function identifierFactories() {
	let request = 0;
	let mutation = 0;
	return {
		requestId: () => `requests/browser-${++request}-${crypto.randomUUID()}`,
		idempotencyKey: () => `operations/browser-${++mutation}-${crypto.randomUUID()}`
	};
}
async function loadMessages(localization, boot, opened, ids) {
	if (localization === void 0) return {};
	const context = {
		locale: boot.locale.resolved,
		operationId: "studio.operation/localization.messages",
		protocolVersion: opened.protocolVersion,
		requestId: ids.requestId("studio.operation/localization.messages"),
		resourceContextKey: opened.resourceContextKey,
		sessionGeneration: opened.sessionGeneration
	};
	const result = await localization.messages(boot.locale.resolved, ["studio.shell"], context);
	return Object.fromEntries(Object.entries(result.value).map(([key, defaultMessage]) => [key, { defaultMessage }]));
}
function previewBinding(frame, metadata, opened, previewPort, handle, shell, save) {
	if (new URL(metadata.origin).origin !== window.location.origin) throw new Error("The Studio preview origin is not the current application origin.");
	const bridge = localPreviewBridge(metadata.origin);
	let activeFrame = frame;
	let documentSequence = 0;
	let documentTail = Promise.resolve();
	let navigationGeneration = 0;
	let loaded;
	let stagingFrame;
	let geometry = observePreviewGeometry(activeFrame, shell);
	let disposed = false;
	const attempts = /* @__PURE__ */ new Set();
	let loadedAttempt;
	const cancelAttempt = (attempt) => {
		if (attempt.cancellation !== void 0) return attempt.cancellation;
		const cancellation = previewPort.cancel(attempt.digest, previewContext(opened, "cancel")).then(() => void 0);
		attempt.cancellation = cancellation;
		return cancellation;
	};
	const navigate = (rendered, signal, generation) => {
		const pending = documentTail.then(async () => {
			throwIfAborted(signal);
			if (disposed || generation !== navigationGeneration) throw abortError();
			const previewUrl = new URL(metadata.documentPath, metadata.origin);
			if (previewUrl.origin !== window.location.origin) throw new Error("The Studio preview document URL is not same-origin.");
			const sequence = documentSequence;
			documentSequence += 1;
			previewUrl.search = new URLSearchParams({
				channel: metadata.channelId,
				context: opened.resourceContextKey,
				generation: opened.sessionGeneration,
				render: rendered.requestId,
				sequence: String(sequence),
				source: metadata.sourceId
			}).toString();
			const candidate = createStagingPreviewFrame(activeFrame);
			stagingFrame = candidate;
			if (activeFrame.parentElement === null) throw new Error("The Studio preview frame is no longer attached.");
			activeFrame.after(candidate);
			try {
				await loadPreviewFrame(candidate, previewUrl, rendered, signal);
				throwIfAborted(signal);
				if (disposed || generation !== navigationGeneration) throw abortError();
				geometry.dispose();
				activeFrame.remove();
				candidate.slot = "preview";
				candidate.dataset.studioPreview = "";
				activeFrame = candidate;
				stagingFrame = void 0;
				geometry = observePreviewGeometry(activeFrame, shell);
				candidate.hidden = false;
				geometry.refreshAfterLayout();
			} catch (error) {
				candidate.remove();
				if (stagingFrame === candidate) stagingFrame = void 0;
				throw error;
			}
		});
		documentTail = pending.then(() => void 0, () => void 0);
		return pending;
	};
	const client = new PreviewClient({
		channelId: metadata.channelId,
		sessionGeneration: opened.sessionGeneration,
		source: bridge.clientSource,
		target: bridge.hostTarget,
		targetOrigin: metadata.origin
	});
	const host = new PreviewHost({
		channelId: metadata.channelId,
		renderer: "core.renderer/layout",
		sessionGeneration: opened.sessionGeneration,
		source: bridge.hostSource,
		target: bridge.clientTarget,
		targetOrigin: metadata.origin,
		viewports: [
			"compact",
			"medium",
			"expanded"
		],
		measure: async (markers, signal) => {
			const current = loaded;
			if (current === void 0 || activeFrame.hidden || activeFrame.contentWindow === null || new URLSearchParams(activeFrame.contentWindow.location.search).get("render") !== current.requestId || markers.some((marker) => !current.markers.includes(marker))) throw new Error("The Studio preview measurement does not belong to the current rendered draft.");
			return measurePreviewFrame(activeFrame, markers, signal);
		},
		render: async (payload, signal) => {
			const sameDigestPredecessors = [...attempts].filter(({ digest }) => digest === payload.draftDigest);
			if (sameDigestPredecessors.length > 0) {
				await Promise.all(sameDigestPredecessors.map(cancelAttempt));
				for (const predecessor of sameDigestPredecessors) {
					attempts.delete(predecessor);
					if (loadedAttempt === predecessor) loadedAttempt = void 0;
				}
				throwIfAborted(signal);
			}
			const generation = ++navigationGeneration;
			const attempt = {
				accepted: false,
				digest: payload.draftDigest
			};
			attempts.add(attempt);
			loaded = void 0;
			activeFrame.hidden = true;
			let aborted = signal.aborted;
			const cancel = () => cancelAttempt(attempt);
			const onAbort = () => {
				aborted = true;
				cancel().catch(() => void 0);
			};
			signal.addEventListener("abort", onAbort, { once: true });
			try {
				const result = await previewPort.render(payload, previewContext(opened, "render"));
				if (aborted || signal.aborted) throw abortError();
				await navigate(result.value, signal, generation);
				throwIfAborted(signal);
				loaded = result.value;
				attempt.accepted = true;
				loadedAttempt = attempt;
				return result.value;
			} catch (error) {
				await cancel();
				attempts.delete(attempt);
				throw error;
			} finally {
				signal.removeEventListener("abort", onAbort);
			}
		}
	});
	host.onDispose(({ draftDigest }) => {
		const digest = draftDigest ?? loaded?.draftDigest;
		const attempt = loadedAttempt !== void 0 && (digest === void 0 || loadedAttempt.digest === digest) ? loadedAttempt : [...attempts].find((candidate) => candidate.accepted && candidate.digest === digest);
		loaded = void 0;
		if (attempt !== void 0) {
			if (loadedAttempt === attempt) loadedAttempt = void 0;
			cancelAttempt(attempt).catch(() => void 0).finally(() => attempts.delete(attempt));
		}
	});
	host.onSelect(({ nodeId, reveal }) => {
		if (loaded === void 0 || reveal !== true) return;
		const marker = Object.entries(loaded.markerMap).find(([, id]) => id === nodeId)?.[0];
		if (marker === void 0) return;
		previewMarkerElement(activeFrame, marker)?.scrollIntoView({
			block: "nearest",
			inline: "nearest"
		});
		geometry.refreshAfterLayout();
	});
	host.onViewport(({ height, viewport, width: requestedWidth }) => {
		const width = requestedWidth ?? (viewport === void 0 ? void 0 : {
			compact: 360,
			medium: 768,
			expanded: 1440
		}[viewport]);
		if (width !== void 0) {
			activeFrame.style.inlineSize = `${String(width)}px`;
			if (stagingFrame !== void 0) stagingFrame.style.inlineSize = `${String(width)}px`;
		}
		if (height !== void 0) {
			activeFrame.style.blockSize = `${String(height)}px`;
			if (stagingFrame !== void 0) stagingFrame.style.blockSize = `${String(height)}px`;
		}
		geometry.refreshAfterLayout();
	});
	host.announce();
	return {
		binding: {
			client,
			stage: async (draft, { signal }) => {
				await save();
				await shell.updateComplete;
				throwIfAborted(signal);
				if (handle.session.dirty) throw new Error("The preview draft is not the current accepted artifact revision.");
				if (draft.revision !== handle.revision) throw new Error("The preview intent was superseded by the accepted artifact revision.");
				return {
					artifactId: draft.id,
					draftDigest: await computePreviewDraftDigest(draft, { subtle: crypto.subtle }),
					draftRevision: draft.revision
				};
			}
		},
		dispose: () => {
			if (disposed) return;
			disposed = true;
			navigationGeneration += 1;
			geometry.dispose();
			activeFrame.hidden = true;
			stagingFrame?.remove();
			stagingFrame = void 0;
			loaded = void 0;
			loadedAttempt = void 0;
			for (const attempt of attempts) cancelAttempt(attempt).catch(() => void 0);
			attempts.clear();
			host.teardown("studio.preview/session-ended");
		}
	};
}
function createStagingPreviewFrame(active) {
	const candidate = document.createElement("iframe");
	const omitted = /* @__PURE__ */ new Set([
		"data-studio-preview",
		"hidden",
		"slot",
		"src",
		"style"
	]);
	for (const attribute of active.attributes) if (!omitted.has(attribute.name)) candidate.setAttribute(attribute.name, attribute.value);
	for (const property of Array.from(active.style)) candidate.style.setProperty(property, active.style.getPropertyValue(property), active.style.getPropertyPriority(property));
	candidate.hidden = true;
	return candidate;
}
/**
* Coalesce volatile same-origin layout signals into the Studio shell's explicit remeasurement seam.
*/
function observePreviewGeometry(frame, shell) {
	let disposed = false;
	let animationFrame;
	let settlementFrame;
	let innerDispose = () => void 0;
	const refresh = () => {
		if (disposed || animationFrame !== void 0) return;
		animationFrame = window.requestAnimationFrame(() => {
			animationFrame = void 0;
			if (!disposed) shell.refreshPreviewGeometry();
		});
	};
	const refreshAfterLayout = () => {
		refresh();
		if (disposed || settlementFrame !== void 0) return;
		settlementFrame = window.requestAnimationFrame(() => {
			settlementFrame = void 0;
			refresh();
		});
	};
	const attachInner = () => {
		innerDispose();
		try {
			const previewWindow = frame.contentWindow;
			const previewDocument = frame.contentDocument;
			if (previewWindow === null || previewDocument === null || previewWindow.location.origin !== window.location.origin) return;
			const observer = new ResizeObserver(refreshAfterLayout);
			if (previewDocument.documentElement !== null) observer.observe(previewDocument.documentElement);
			if (previewDocument.body !== null) observer.observe(previewDocument.body);
			const viewport = previewWindow.visualViewport;
			previewWindow.addEventListener("resize", refreshAfterLayout, { passive: true });
			previewWindow.addEventListener("scroll", refreshAfterLayout, { passive: true });
			previewDocument.addEventListener("load", refreshAfterLayout, true);
			viewport?.addEventListener("resize", refreshAfterLayout, { passive: true });
			viewport?.addEventListener("scroll", refreshAfterLayout, { passive: true });
			previewDocument.fonts?.ready.then(refreshAfterLayout, () => void 0);
			innerDispose = () => {
				observer.disconnect();
				previewWindow.removeEventListener("resize", refreshAfterLayout);
				previewWindow.removeEventListener("scroll", refreshAfterLayout);
				previewDocument.removeEventListener("load", refreshAfterLayout, true);
				viewport?.removeEventListener("resize", refreshAfterLayout);
				viewport?.removeEventListener("scroll", refreshAfterLayout);
			};
			refreshAfterLayout();
		} catch {}
	};
	const frameObserver = new ResizeObserver(refreshAfterLayout);
	frameObserver.observe(frame);
	frame.addEventListener("load", attachInner);
	window.addEventListener("resize", refreshAfterLayout, { passive: true });
	window.addEventListener("scroll", refreshAfterLayout, { passive: true });
	window.visualViewport?.addEventListener("resize", refreshAfterLayout, { passive: true });
	window.visualViewport?.addEventListener("scroll", refreshAfterLayout, { passive: true });
	attachInner();
	return {
		dispose: () => {
			if (disposed) return;
			disposed = true;
			innerDispose();
			frameObserver.disconnect();
			frame.removeEventListener("load", attachInner);
			window.removeEventListener("resize", refreshAfterLayout);
			window.removeEventListener("scroll", refreshAfterLayout);
			window.visualViewport?.removeEventListener("resize", refreshAfterLayout);
			window.visualViewport?.removeEventListener("scroll", refreshAfterLayout);
			if (animationFrame !== void 0) window.cancelAnimationFrame(animationFrame);
			if (settlementFrame !== void 0) window.cancelAnimationFrame(settlementFrame);
		},
		refreshAfterLayout
	};
}
function previewContext(opened, operation) {
	return {
		operationId: `studio.operation/preview.${operation}`,
		protocolVersion: opened.protocolVersion,
		requestId: `requests/preview-${operation}-${crypto.randomUUID()}`,
		resourceContextKey: opened.resourceContextKey,
		sessionGeneration: opened.sessionGeneration
	};
}
async function loadPreviewFrame(frame, url, rendered, signal) {
	await new Promise((resolve, reject) => {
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
				throwIfAborted(signal);
				const document = frame.contentDocument;
				const location = frame.contentWindow?.location;
				if (document === null || location === void 0 || location.origin !== window.location.origin || location.pathname !== url.pathname || new URLSearchParams(location.search).get("render") !== rendered.requestId || document.contentType !== "text/html" || document.querySelector("[data-kis-surface=\"core.administrator.content-editor\"]") === null) throw new Error("The Studio preview document did not load its same-origin HTML contract.");
				const actual = Array.from(document.querySelectorAll("[data-studio-preview-marker]")).map((element) => element.getAttribute("data-studio-preview-marker"));
				if (actual.some((marker) => marker === null) || actual.length !== rendered.markers.length || rendered.markers.some((marker) => !actual.includes(marker))) throw new Error("The Studio preview marker inventory does not match the rendered response.");
				finish();
			} catch (error) {
				finish(error instanceof Error ? error : /* @__PURE__ */ new Error("The Studio preview document was invalid."));
			}
		};
		const timeout = window.setTimeout(() => finish(/* @__PURE__ */ new Error("The Studio preview document did not finish loading.")), 1e4);
		frame.addEventListener("load", onLoad);
		frame.src = url.toString();
	});
}
async function measurePreviewFrame(frame, markers, signal) {
	throwIfAborted(signal);
	const document = frame.contentDocument;
	const previewWindow = frame.contentWindow;
	if (document === null || previewWindow === null || previewWindow.location.origin !== window.location.origin) throw new Error("The Studio preview frame is not available for same-origin measurement.");
	const requested = new Set(markers);
	const rects = Object.create(null);
	const elements = document.querySelectorAll("[data-studio-preview-marker]");
	if (elements.length > 1e5) throw new Error("The Studio preview marker inventory is too large.");
	for (const element of elements) {
		const marker = element.getAttribute("data-studio-preview-marker");
		if (marker === null || !requested.has(marker)) continue;
		const fragments = element.getClientRects();
		if (fragments.length > 1e3) throw new Error("A Studio preview marker has too many rectangles.");
		for (const rect of fragments) {
			const member = {
				height: cssExtent(rect.height),
				width: cssExtent(rect.width),
				x: cssCoordinate(rect.x),
				y: cssCoordinate(rect.y)
			};
			(rects[marker] ??= []).push(member);
		}
	}
	throwIfAborted(signal);
	return {
		rects,
		viewport: {
			devicePixelRatio: positiveRatio(previewWindow.devicePixelRatio),
			height: cssExtent(previewWindow.innerHeight),
			scrollX: cssCoordinate(previewWindow.scrollX),
			scrollY: cssCoordinate(previewWindow.scrollY),
			width: cssExtent(previewWindow.innerWidth)
		}
	};
}
function previewMarkerElement(frame, marker) {
	for (const element of frame.contentDocument?.querySelectorAll("[data-studio-preview-marker]") ?? []) if (element.getAttribute("data-studio-preview-marker") === marker) return element;
}
function cssCoordinate(value) {
	if (!Number.isFinite(value) || Math.abs(value) > 1e8) throw new Error("A Studio preview coordinate is outside the protocol bounds.");
	return value;
}
function cssExtent(value) {
	if (!Number.isFinite(value) || value < 0 || value > 1e8) throw new Error("A Studio preview extent is outside the protocol bounds.");
	return value;
}
function positiveRatio(value) {
	if (!Number.isFinite(value) || value <= 0 || value > 100) throw new Error("The Studio preview pixel ratio is outside the protocol bounds.");
	return value;
}
function throwIfAborted(signal) {
	if (signal.aborted) throw abortError();
}
function abortError() {
	return new DOMException("The Studio preview operation was aborted.", "AbortError");
}
function localPreviewBridge(origin) {
	const clientSource = new LocalMessageSource();
	const hostSource = new LocalMessageSource();
	const clientTarget = { postMessage: (data) => clientSource.emit({
		data,
		origin,
		source: hostTarget
	}) };
	const hostTarget = { postMessage: (data) => hostSource.emit({
		data,
		origin,
		source: clientTarget
	}) };
	return {
		clientSource,
		clientTarget,
		hostSource,
		hostTarget
	};
}
var LocalMessageSource = class {
	listeners = /* @__PURE__ */ new Set();
	addEventListener(_type, listener) {
		this.listeners.add(listener);
	}
	removeEventListener(_type, listener) {
		this.listeners.delete(listener);
	}
	emit(event) {
		queueMicrotask(() => this.listeners.forEach((listener) => listener(event)));
	}
};
export { setupStudioComposition };
