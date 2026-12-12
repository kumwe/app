import { c as A$9, d as b$14, f as w$13, l as D$10, p as i$18, s as i$19, u as E$11 } from "./reveal-validation-wAhBlOpF.js";
import { t as __vitePreload } from "./administrator-Dun8UYDG.js";
import { a as CORE_LAYOUT_THEME_CONTROLS, c as isCoreLayoutBlockType, d as STUDIO_WIRE_PROTOCOL_VERSION, f as cloneContractValue, i as CORE_LAYOUT_BLOCK_TYPES, l as STUDIO_CONTRACT_VERSION, n as computePreviewDraftDigest, o as buildCoreLayoutFamily, p as canonicalStringify, r as planColumnsInsertion, s as coreLayoutInitialProperties, t as insertStudioBlock } from "./studio-insertion-DBKTa8Yi.js";
// node_modules/@kumwe/studio-core/dist/binding-projection.js
function projectBlueprintFieldBindings(r, i, a) {
	let o = cloneContractValue(r), c = cloneContractValue(i), l = cloneContractValue(a), u = [], d = cloneContractValue(o.model), f = t$14(o, c, u), m = /* @__PURE__ */ new Map();
	for (let e of l) m.set(h$13(e.type, e.version), e);
	let g = {
		blueprintId: o.id,
		definitions: m,
		diagnostics: u,
		fields: f ? s$15(c.fields) : [],
		modelCompatible: f,
		modelReference: d
	}, _ = [];
	return p$14(o.roots, (e) => {
		_.push(n$18(e, g));
	}), cloneContractValue({
		diagnostics: u,
		model: d,
		nodes: _
	});
}
function t$14(e, t, n) {
	let r = !0;
	for (let i of [
		{
			actual: t.id,
			code: `studio.binding/model-id-mismatch`,
			expected: e.model.id,
			member: `id`
		},
		{
			actual: t.version,
			code: `studio.binding/model-version-mismatch`,
			expected: e.model.version,
			member: `version`
		},
		{
			actual: t.revision,
			code: `studio.binding/model-revision-mismatch`,
			expected: e.model.revision,
			member: `revision`
		}
	]) i.actual !== i.expected && (r = !1, n.push(m$13(i.code, `The projected model ${i.member} {actual} does not match the Blueprint lock {expected}.`, `error`, {
		actual: i.actual,
		expected: i.expected,
		member: i.member
	}, { artifactId: e.id })));
	return r;
}
function n$18(e, t) {
	let n = t.definitions.get(h$13(e.type, e.version))?.ports ?? [], a = new Set(n.map((e) => e.id)), o = Object.keys(e.bindings).filter((e) => !a.has(e)).sort(_$14), s = [...n.map((n) => r$17(e, n, t)), ...o.map((n) => i$17(e, n, t))];
	return {
		nodeId: e.id,
		ports: s
	};
}
function r$17(t, n, r) {
	let i = r.modelCompatible ? r.fields.filter((e) => e.field.authoring?.hidden !== !0 && l$14(e.field, n)).map(({ field: e, fieldPath: t }) => o$17(e, t)) : [], s = t.bindings[n.id];
	if (s === void 0) return n.required && r.diagnostics.push(m$13(`studio.binding/required-port-unbound`, `Required block port {port} is not bound to a source.`, `warning`, { port: n.id }, {
		artifactId: r.blueprintId,
		nodeId: t.id
	})), {
		candidates: i,
		multiple: n.multiple,
		port: n.id,
		required: n.required,
		status: `unbound`,
		valueType: n.valueType
	};
	if (s.source.kind !== `entry-field`) return {
		binding: cloneContractValue(s),
		candidates: i,
		multiple: n.multiple,
		port: n.id,
		required: n.required,
		status: `non-field-source`,
		valueType: n.valueType
	};
	let p = [...s.source.fieldPath];
	if (!r.modelCompatible) return a$14(n, s, p, i);
	let h = c$14(r.fields, p);
	return h === void 0 ? (r.diagnostics.push(m$13(`studio.binding/field-missing`, `Binding port {port} addresses field path {fieldPath}, which the locked model no longer declares.`, `error`, {
		fieldPath: p.join(`.`),
		port: n.id
	}, {
		artifactId: r.blueprintId,
		fieldPath: p,
		nodeId: t.id
	})), a$14(n, s, p, i)) : u$15(h.field) === n.multiple ? d$13(h.field, n.valueType) ? {
		binding: cloneContractValue(s),
		boundFieldPath: p,
		candidates: i,
		multiple: n.multiple,
		port: n.id,
		required: n.required,
		status: `resolved`,
		valueType: n.valueType
	} : (r.diagnostics.push(m$13(`studio.binding/field-kind-incompatible`, `Binding port {port} expects {valueType}, but field {fieldPath} now projects as {fieldKind}.`, `error`, {
		fieldKind: f$15(h.field),
		fieldPath: p.join(`.`),
		port: n.id,
		valueType: n.valueType
	}, {
		artifactId: r.blueprintId,
		fieldPath: p,
		nodeId: t.id
	})), a$14(n, s, p, i)) : (r.diagnostics.push(m$13(`studio.binding/field-cardinality-incompatible`, `Binding port {port} and field {fieldPath} no longer have compatible cardinality.`, `error`, {
		fieldPath: p.join(`.`),
		port: n.id
	}, {
		artifactId: r.blueprintId,
		fieldPath: p,
		nodeId: t.id
	})), a$14(n, s, p, i));
}
function i$17(t, n, r) {
	let i = t.bindings[n];
	return i === void 0 ? {
		candidates: [],
		port: n,
		status: `invalid`
	} : (r.diagnostics.push(m$13(`studio.binding/port-missing`, `Binding port {port} is not declared by the locked block definition.`, `error`, { port: n }, {
		artifactId: r.blueprintId,
		nodeId: t.id
	})), {
		binding: cloneContractValue(i),
		...i.source.kind === `entry-field` ? { boundFieldPath: [...i.source.fieldPath] } : {},
		candidates: [],
		port: n,
		status: `invalid`
	});
}
function a$14(t, n, r, i) {
	return {
		binding: cloneContractValue(n),
		boundFieldPath: [...r],
		candidates: i,
		multiple: t.multiple,
		port: t.id,
		required: t.required,
		status: `invalid`,
		valueType: t.valueType
	};
}
function o$17(t, n) {
	return {
		cardinality: t.cardinality,
		...t.authoring?.control === void 0 ? {} : { control: t.authoring.control },
		fieldPath: [...n],
		...t.itemKind === void 0 ? {} : { itemKind: t.itemKind },
		kind: t.kind,
		label: cloneContractValue(t.label)
	};
}
function s$15(e) {
	let t = [], n = (e, r) => {
		let i = e.map((e, t) => ({
			field: e,
			index: t
		})).sort((e, t) => (e.field.authoring?.order ?? 2 ** 53 - 1) - (t.field.authoring?.order ?? 2 ** 53 - 1) || e.index - t.index);
		for (let { field: e } of i) {
			let i = [...r, e.id];
			t.push({
				field: e,
				fieldPath: i
			}), e.kind === `object` && e.cardinality === `one` && e.fields !== void 0 && n(e.fields, i);
		}
	};
	return n(e, []), t;
}
function c$14(e, t) {
	return e.find((e) => g$12(e.fieldPath, t));
}
function l$14(e, t) {
	return u$15(e) === t.multiple && d$13(e, t.valueType);
}
function u$15(e) {
	return e.cardinality === `many`;
}
function d$13(e, t) {
	let n = f$15(e);
	return n === t ? !0 : t === `text` ? n === `string` || n === `enum` : t === `number` ? n === `decimal` || n === `integer` : !1;
}
function f$15(e) {
	return e.kind === `collection` ? e.itemKind ?? `object` : e.kind;
}
function p$14(e, t) {
	for (let n of e) {
		t(n);
		for (let e of Object.keys(n.slots).sort(_$14)) p$14(n.slots[e] ?? [], t);
	}
}
function m$13(e, t, n, r, i) {
	return {
		code: e,
		...i === void 0 ? {} : { location: i },
		message: {
			defaultMessage: t,
			key: e
		},
		...r === void 0 ? {} : { parameters: r },
		severity: n
	};
}
function h$13(e, t) {
	return `${e}@${t}`;
}
function g$12(e, t) {
	return e.length === t.length && e.every((e, n) => e === t[n]);
}
function _$14(e, t) {
	return e < t ? -1 : +(e > t);
}
// node_modules/@kumwe/studio-protocol/dist/guards.js
var n$17 = /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u;
var r$16 = /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u;
var i$16 = /^[a-f0-9]{64}$/u;
var a$13 = /^studio\.preview\/node\/([a-f0-9]{64})\/(0|[1-9][0-9]{0,4})$/u;
var o$16 = /* @__PURE__ */ new Set([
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
	return E$10(t) && T$11(t, [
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
	]) && t.contractVersion === "0.1-draft" && t.kind === `host-error` && typeof t.category == `string` && o$16.has(t.category) && w$12(t.message) && typeof t.retryable == `boolean` && (t.correlationId === void 0 || N$6(t.correlationId)) && (t.revision === void 0 || t.category === `conflict` && P$5(t.revision)) && (t.retryAfterMilliseconds === void 0 || (t.category === `rate-limited` || t.category === `unavailable`) && t.retryable && D$9(t.retryAfterMilliseconds) && t.retryAfterMilliseconds <= 864e5) && (t.diagnostics === void 0 || I$5(t.diagnostics, S$12, 1e3));
}
function isPreviewMessage(t) {
	if (!E$10(t) || !T$11(t, [
		`contractVersion`,
		`kind`,
		`channelId`,
		`sessionGeneration`,
		`sequence`,
		`type`,
		`payload`
	]) || t.contractVersion !== "0.1-draft" || t.kind !== `preview-message` || !N$6(t.channelId) || !P$5(t.sessionGeneration) || !D$9(t.sequence) || typeof t.type != `string` || !E$10(t.payload)) return !1;
	switch (t.type) {
		case `studio.preview/ready`: return f$14(t.payload);
		case `studio.preview/render`: return p$13(t.payload);
		case `studio.preview/rendered`: return isPreviewRenderedPayload(t.payload);
		case `studio.preview/select`: return b$13(t.payload);
		case `studio.preview/measure`: return h$12(t.payload);
		case `studio.preview/measurements`: return g$11(t.payload);
		case `studio.preview/error`: return x$12(t.payload);
		case `studio.preview/reload`:
		case `studio.preview/teardown`: return d$12(t.payload);
		case `studio.preview/activated`: return s$14(t.payload);
		case `studio.preview/viewport`: return c$13(t.payload);
		case `studio.preview/dispose`: return u$14(t.payload);
		default: return !1;
	}
}
function s$14(e) {
	return T$11(e, [`interaction`, `marker`]) && isPreviewMarker(e.marker) && (e.interaction === `activate` || e.interaction === `context-menu` || e.interaction === `focus`);
}
function c$13(e) {
	let t = Object.keys(e);
	if (t.length === 0 || t.some((e) => ![
		`height`,
		`viewport`,
		`width`
	].includes(e))) return !1;
	let n = Object.hasOwn(e, `viewport`), r = Object.hasOwn(e, `width`), i = Object.hasOwn(e, `height`);
	return n === (r || i) ? !1 : n ? M$6(e.viewport) : (!r || l$13(e.width)) && (!i || l$13(e.height));
}
function l$13(e) {
	return typeof e == `number` && Number.isSafeInteger(e) && e >= 240 && e <= 1e4;
}
function u$14(e) {
	return !j$8(e.reason) || Object.keys(e).some((e) => e !== `draftDigest` && e !== `reason`) ? !1 : e.draftDigest === void 0 || typeof e.draftDigest == `string` && i$16.test(e.draftDigest);
}
function d$12(e) {
	return T$11(e, [`reason`]) && j$8(e.reason);
}
function f$14(e) {
	return T$11(e, [
		`protocolVersion`,
		`renderer`,
		`viewports`
	]) && e.protocolVersion === "0.1.0-draft.2" && j$8(e.renderer) && F$5(e.viewports, M$6, 20);
}
function p$13(e) {
	return T$11(e, [
		`artifactId`,
		`draftDigest`,
		`draftRevision`,
		`requestId`,
		`viewport`
	]) && N$6(e.artifactId) && typeof e.draftDigest == `string` && i$16.test(e.draftDigest) && P$5(e.draftRevision) && N$6(e.requestId) && M$6(e.viewport);
}
function isPreviewRenderedPayload(e) {
	if (!E$10(e) || !T$11(e, [
		`requestId`,
		`draftDigest`,
		`markers`,
		`markerMap`,
		`diagnostics`
	]) || !N$6(e.requestId) || typeof e.draftDigest != `string` || !i$16.test(e.draftDigest) || !F$5(e.markers, isPreviewMarker, 1e5) || new Set(e.markers).size !== e.markers.length || !I$5(e.diagnostics, S$12, 1e4) || !m$12(e.markerMap)) return !1;
	let t = e.markerMap;
	if (Object.keys(t).length !== e.markers.length) return !1;
	let n = Object.values(t);
	return new Set(n).size === n.length && e.markers.every((n, r) => {
		let i = a$13.exec(n);
		return i !== null && i[1] === e.draftDigest && Number(i[2]) === r && Object.hasOwn(t, n);
	});
}
function m$12(e) {
	if (!E$10(e)) return !1;
	let t = Object.entries(e);
	return t.length <= 1e5 && t.every(([e, t]) => isPreviewMarker(e) && N$6(t));
}
function h$12(e) {
	return T$11(e, [`requestId`, `markers`]) && N$6(e.requestId) && F$5(e.markers, isPreviewMarker, 1e3) && e.markers.length >= 1 && new Set(e.markers).size === e.markers.length;
}
function g$11(e) {
	if (!T$11(e, [
		`requestId`,
		`draftDigest`,
		`measurements`,
		`unknown`,
		`viewport`
	]) || !N$6(e.requestId) || typeof e.draftDigest != `string` || !i$16.test(e.draftDigest) || !_$13(e.measurements) || !F$5(e.unknown, isPreviewMarker, 1e3) || new Set(e.unknown).size !== e.unknown.length || !y$13(e.viewport)) return !1;
	let t = [...Object.keys(e.measurements), ...e.unknown];
	return new Set(t).size === t.length && t.every((t) => a$13.exec(t)?.[1] === e.draftDigest);
}
function _$13(e) {
	if (!E$10(e)) return !1;
	let t = Object.entries(e);
	return t.length <= 1e3 && t.every(([e, t]) => isPreviewMarker(e) && I$5(t, v$13, 1e3) && t.length >= 1);
}
function v$13(e) {
	return E$10(e) && T$11(e, [
		`x`,
		`y`,
		`width`,
		`height`
	]) && k$8(e.x) && k$8(e.y) && A$8(e.width) && A$8(e.height);
}
function y$13(e) {
	return E$10(e) && T$11(e, [
		`width`,
		`height`,
		`scrollX`,
		`scrollY`,
		`devicePixelRatio`
	]) && A$8(e.width) && A$8(e.height) && k$8(e.scrollX) && k$8(e.scrollY) && typeof e.devicePixelRatio == `number` && Number.isFinite(e.devicePixelRatio) && e.devicePixelRatio > 0 && e.devicePixelRatio <= 100;
}
function b$13(e) {
	return T$11(e, [`nodeId`], [`reveal`]) && N$6(e.nodeId) && (e.reveal === void 0 || typeof e.reveal == `boolean`);
}
function x$12(e) {
	return T$11(e, [
		`code`,
		`message`,
		`retryable`
	], [`correlationId`]) && j$8(e.code) && w$12(e.message) && typeof e.retryable == `boolean` && (e.correlationId === void 0 || N$6(e.correlationId));
}
function S$12(e) {
	return !E$10(e) || !T$11(e, [
		`code`,
		`severity`,
		`message`
	], [
		`location`,
		`parameters`,
		`remediations`
	]) || !j$8(e.code) || typeof e.severity != `string` || ![
		`information`,
		`warning`,
		`error`,
		`blocking`
	].includes(e.severity) || !w$12(e.message) || e.location !== void 0 && !C$12(e.location) || e.parameters !== void 0 && (!E$10(e.parameters) || Object.keys(e.parameters).length > 20 || !Object.keys(e.parameters).every((e) => R$5(e)) || !Object.values(e.parameters).every((e) => e === null || typeof e == `boolean` || typeof e == `string` || typeof e == `number` && Number.isFinite(e))) ? !1 : e.remediations === void 0 || F$5(e.remediations, j$8, 10);
}
function C$12(e) {
	return !E$10(e) || !T$11(e, [], [
		`artifactId`,
		`nodeId`,
		`fieldPath`,
		`jsonPointer`
	]) ? !1 : (e.artifactId === void 0 || N$6(e.artifactId)) && (e.nodeId === void 0 || N$6(e.nodeId)) && (e.fieldPath === void 0 || F$5(e.fieldPath, M$6, 32)) && (e.jsonPointer === void 0 || typeof e.jsonPointer == `string` && e.jsonPointer.length <= 1e3);
}
function w$12(e) {
	return E$10(e) && T$11(e, [`key`], [`defaultMessage`]) && j$8(e.key) && (e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length > 0 && e.defaultMessage.length <= 500);
}
function T$11(e, t, n = []) {
	let r = /* @__PURE__ */ new Set([...t, ...n]);
	return t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => r.has(e));
}
function E$10(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function D$9(e) {
	return typeof e == `number` && Number.isSafeInteger(e) && e >= 0;
}
var O$8 = 1e8;
function k$8(e) {
	return typeof e == `number` && Number.isFinite(e) && Math.abs(e) <= O$8;
}
function A$8(e) {
	return typeof e == `number` && Number.isFinite(e) && e >= 0 && e <= O$8;
}
function j$8(e) {
	return typeof e == `string` && e.length <= 160 && n$17.test(e);
}
function M$6(e) {
	return typeof e == `string` && e.length <= 100 && !z$4(e) && r$16.test(e);
}
function N$6(e) {
	return typeof e == `string` && e.length <= 240 && !z$4(e) && /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u.test(e);
}
function isPreviewMarker(e, t) {
	if (typeof e != `string`) return !1;
	let n = a$13.exec(e);
	return n !== null && (t === void 0 || n[1] === t);
}
function P$5(e) {
	return typeof e == `string` && e.length >= 1 && e.length <= 200;
}
function F$5(e, t, n) {
	return I$5(e, t, n);
}
function I$5(e, t, n) {
	if (!Array.isArray(e) || e.length > n || !L$4(e)) return !1;
	for (let n of e) if (!t(n)) return !1;
	return !0;
}
function L$4(e) {
	if (Object.getPrototypeOf(e) !== Array.prototype || Object.getOwnPropertySymbols(e).length) return !1;
	let t = Object.getOwnPropertyNames(e);
	return t.length === e.length + 1 && t[e.length] === `length` && t.slice(0, -1).every((e, t) => e === String(t));
}
function R$5(e) {
	if (e.length === 0 || e.length > 200 || z$4(e)) return !1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !1;
	}
	return !0;
}
function z$4(e) {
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
var authoring_http_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-http.schema.json",
	title: "Studio contextual authoring HTTP exchange",
	description: "The language-neutral HTTP/AJAX binding for one contextual authoring operation. Each exchange fixes the route, exact request argument, capability identifier, idempotency boundary, and normalized result without prescribing a server implementation language.",
	$ref: "#/$defs/exchange",
	$defs: /* @__PURE__ */ JSON.parse("{\"exchange\":{\"oneOf\":[{\"$ref\":\"#/$defs/resolveTargetExchange\"},{\"$ref\":\"#/$defs/listTypesExchange\"},{\"$ref\":\"#/$defs/startExchange\"},{\"$ref\":\"#/$defs/planSaveExchange\"},{\"$ref\":\"#/$defs/saveItemExchange\"},{\"$ref\":\"#/$defs/saveNewTypeVersionExchange\"},{\"$ref\":\"#/$defs/saveAsNewTypeExchange\"}]},\"resolveTargetExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/resolve-target\"},\"request\":{\"$ref\":\"#/$defs/resolveTargetRequest\"},\"response\":{\"$ref\":\"#/$defs/resolveTargetResponse\"}}},\"listTypesExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/list-types\"},\"request\":{\"$ref\":\"#/$defs/listTypesRequest\"},\"response\":{\"$ref\":\"#/$defs/listTypesResponse\"}}},\"startExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/start\"},\"request\":{\"$ref\":\"#/$defs/startRequest\"},\"response\":{\"$ref\":\"#/$defs/startResponse\"}}},\"planSaveExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/plan-save\"},\"request\":{\"$ref\":\"#/$defs/planSaveRequest\"},\"response\":{\"$ref\":\"#/$defs/planSaveResponse\"}}},\"saveItemExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/save-item\"},\"request\":{\"$ref\":\"#/$defs/saveItemRequest\"},\"response\":{\"$ref\":\"#/$defs/saveItemResponse\"}}},\"saveNewTypeVersionExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/save-new-type-version\"},\"request\":{\"$ref\":\"#/$defs/saveNewTypeVersionRequest\"},\"response\":{\"$ref\":\"#/$defs/saveNewTypeVersionResponse\"}}},\"saveAsNewTypeExchange\":{\"$ref\":\"#/$defs/operationExchange\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"route\":{\"const\":\"authoring/save-as-new-type\"},\"request\":{\"$ref\":\"#/$defs/saveAsNewTypeRequest\"},\"response\":{\"$ref\":\"#/$defs/saveAsNewTypeResponse\"}}},\"operationExchange\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"kind\",\"route\",\"request\",\"response\"],\"properties\":{\"kind\":{\"const\":\"authoring-http-exchange\"},\"route\":{\"type\":\"string\"},\"request\":true,\"response\":true}},\"resolveTargetRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"request\"],\"properties\":{\"request\":{\"$ref\":\"authoring-target.schema.json#/$defs/resolveRequest\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"operationId\":{\"const\":\"studio.operation/authoring.resolve-target\"},\"expectedRevision\":false,\"idempotencyKey\":false}}}}]},\"listTypesRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"query\"],\"properties\":{\"query\":{\"$ref\":\"reusable-content-type.schema.json#/$defs/listQuery\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"operationId\":{\"const\":\"studio.operation/authoring.list-types\"},\"expectedRevision\":false,\"idempotencyKey\":false}}}}]},\"startRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"request\"],\"properties\":{\"request\":{\"$ref\":\"authoring-session.schema.json#/$defs/startRequest\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"required\":[\"idempotencyKey\"],\"properties\":{\"idempotencyKey\":{\"$ref\":\"common.schema.json#/$defs/stableId\"},\"operationId\":{\"const\":\"studio.operation/authoring.start\"},\"expectedRevision\":false}}}}]},\"planSaveRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"intent\"],\"properties\":{\"intent\":{\"$ref\":\"authoring-save.schema.json#/$defs/saveIntent\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"operationId\":{\"const\":\"studio.operation/authoring.plan-save\"},\"expectedRevision\":false,\"idempotencyKey\":false}}}}]},\"saveItemRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"request\"],\"properties\":{\"request\":{\"$ref\":\"authoring-save.schema.json#/$defs/saveItemRequest\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"required\":[\"idempotencyKey\"],\"properties\":{\"idempotencyKey\":{\"$ref\":\"common.schema.json#/$defs/stableId\"},\"operationId\":{\"const\":\"studio.operation/authoring.save-item\"},\"expectedRevision\":false}}}}]},\"saveNewTypeVersionRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"request\"],\"properties\":{\"request\":{\"$ref\":\"authoring-save.schema.json#/$defs/saveNewTypeVersionRequest\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"required\":[\"idempotencyKey\"],\"properties\":{\"idempotencyKey\":{\"$ref\":\"common.schema.json#/$defs/stableId\"},\"operationId\":{\"const\":\"studio.operation/authoring.save-new-type-version\"},\"expectedRevision\":false}}}}]},\"saveAsNewTypeRequest\":{\"allOf\":[{\"$ref\":\"host-request.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"arguments\",\"context\"],\"properties\":{\"arguments\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"request\"],\"properties\":{\"request\":{\"$ref\":\"authoring-save.schema.json#/$defs/saveAsNewTypeRequest\"}}},\"context\":{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"required\":[\"idempotencyKey\"],\"properties\":{\"idempotencyKey\":{\"$ref\":\"common.schema.json#/$defs/stableId\"},\"operationId\":{\"const\":\"studio.operation/authoring.save-as-new-type\"},\"expectedRevision\":false}}}}]},\"resolveTargetResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"$ref\":\"authoring-target.schema.json#/$defs/resolution\"}}},\"listTypesResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"$ref\":\"reusable-content-type.schema.json#/$defs/listPage\"}}},\"startResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"$ref\":\"authoring-session.schema.json#/$defs/snapshot\"}}},\"planSaveResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"$ref\":\"authoring-save.schema.json#/$defs/savePlan\"}}},\"saveItemResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"allOf\":[{\"$ref\":\"authoring-save.schema.json#/$defs/saveResult\"},{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"outcome\":{\"const\":\"save-item\"}}}]}}},\"saveNewTypeVersionResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"allOf\":[{\"$ref\":\"authoring-save.schema.json#/$defs/saveResult\"},{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"outcome\":{\"const\":\"save-new-type-version\"}}}]}}},\"saveAsNewTypeResult\":{\"$ref\":\"#/$defs/operationResult\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"value\":{\"allOf\":[{\"$ref\":\"authoring-save.schema.json#/$defs/saveResult\"},{\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"outcome\":{\"const\":\"save-as-new-type\"}}}]}}},\"operationResult\":{\"allOf\":[{\"$ref\":\"host-result.schema.json\"},{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"value\"],\"properties\":{\"revision\":false,\"value\":true}}]},\"resolveTargetResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/resolveTargetSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"resolveTargetSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/resolveTargetResult\"}}},\"listTypesResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/listTypesSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"listTypesSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/listTypesResult\"}}},\"startResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/startSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"startSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/startResult\"}}},\"planSaveResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/planSaveSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"planSaveSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/planSaveResult\"}}},\"saveItemResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/saveItemSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"saveItemSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/saveItemResult\"}}},\"saveNewTypeVersionResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/saveNewTypeVersionSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"saveNewTypeVersionSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/saveNewTypeVersionResult\"}}},\"saveAsNewTypeResponse\":{\"oneOf\":[{\"$ref\":\"#/$defs/saveAsNewTypeSuccessResponse\"},{\"$ref\":\"#/$defs/errorResponse\"}]},\"saveAsNewTypeSuccessResponse\":{\"$ref\":\"#/$defs/successResponse\",\"type\":\"object\",\"propertyNames\":{\"$ref\":\"common.schema.json#/$defs/safeJsonMemberName\"},\"properties\":{\"body\":{\"$ref\":\"#/$defs/saveAsNewTypeResult\"}}},\"successResponse\":{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"status\",\"body\"],\"properties\":{\"status\":{\"const\":200},\"body\":{\"$ref\":\"host-result.schema.json\"}}},\"errorResponse\":{\"oneOf\":[{\"type\":\"object\",\"additionalProperties\":false,\"required\":[\"status\",\"body\"],\"properties\":{\"status\":{\"enum\":[400,401,403,404,409,413,422,429,500,502,503,504]},\"body\":{\"$ref\":\"host-error.schema.json\"}}}]}}")
};
var authoring_http_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-http-vector.schema.json",
	title: "Studio contextual authoring HTTP conformance vector",
	description: "A language-neutral matrix for replaying the seven contextual authoring HTTP routes and their transport-security refusal boundaries in any host implementation.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"operations",
		"securityCases",
		"errorMappings",
		"successorContextCases"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "authoring-http-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"operations": {
			"type": "array",
			"minItems": 7,
			"maxItems": 7,
			"items": { "$ref": "#/$defs/operation" }
		},
		"securityCases": {
			"type": "array",
			"minItems": 7,
			"maxItems": 20,
			"items": { "$ref": "#/$defs/securityCase" }
		},
		"errorMappings": {
			"type": "array",
			"minItems": 12,
			"maxItems": 12,
			"items": { "$ref": "#/$defs/errorMapping" }
		},
		"successorContextCases": {
			"type": "array",
			"minItems": 2,
			"maxItems": 10,
			"uniqueItems": true,
			"items": { "$ref": "#/$defs/successorContextCase" }
		}
	},
	$defs: {
		"route": { "enum": [
			"authoring/resolve-target",
			"authoring/list-types",
			"authoring/start",
			"authoring/plan-save",
			"authoring/save-item",
			"authoring/save-new-type-version",
			"authoring/save-as-new-type"
		] },
		"errorCategory": { "enum": [
			"invalid-request",
			"unauthenticated",
			"forbidden",
			"not-found",
			"conflict",
			"validation-failed",
			"incompatible",
			"limit-exceeded",
			"rate-limited",
			"unavailable",
			"cancelled",
			"internal"
		] },
		"operation": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"route",
				"capability",
				"argumentMember",
				"requestSchema",
				"responseSchema",
				"mutating",
				"idempotencyKey",
				"expectedRevision",
				"resourceContextMatch",
				"successStatus"
			],
			"properties": {
				"route": { "$ref": "#/$defs/route" },
				"capability": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"argumentMember": { "enum": [
					"request",
					"query",
					"intent"
				] },
				"requestSchema": {
					"type": "string",
					"minLength": 1,
					"maxLength": 500
				},
				"responseSchema": {
					"type": "string",
					"minLength": 1,
					"maxLength": 500
				},
				"mutating": { "type": "boolean" },
				"idempotencyKey": { "enum": ["required", "forbidden"] },
				"expectedRevision": { "const": "forbidden" },
				"resourceContextMatch": { "type": "boolean" },
				"successStatus": { "const": 200 }
			}
		},
		"securityCase": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"authenticated",
				"requestIntegrity",
				"request",
				"expect"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/localName" },
				"authenticated": { "type": "boolean" },
				"requestIntegrity": { "type": "boolean" },
				"request": { "enum": [
					"valid",
					"malformed-json",
					"context-mismatch",
					"missing-idempotency-key",
					"wrong-operation-id",
					"host-conflict",
					"host-rate-limited",
					"host-internal-failure"
				] },
				"expect": { "oneOf": [{
					"type": "object",
					"additionalProperties": false,
					"required": [
						"outcome",
						"status",
						"dispatch"
					],
					"properties": {
						"outcome": { "const": "result" },
						"status": { "const": 200 },
						"dispatch": { "const": true }
					}
				}, {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"outcome",
						"status",
						"category",
						"dispatch"
					],
					"properties": {
						"outcome": { "const": "error" },
						"status": {
							"type": "integer",
							"minimum": 400,
							"maximum": 599
						},
						"category": { "$ref": "#/$defs/errorCategory" },
						"dispatch": { "type": "boolean" }
					}
				}] }
			}
		},
		"errorMapping": {
			"type": "object",
			"additionalProperties": false,
			"required": ["category", "status"],
			"properties": {
				"category": { "$ref": "#/$defs/errorCategory" },
				"status": {
					"type": "integer",
					"minimum": 400,
					"maximum": 599
				}
			}
		},
		"successorContextCase": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"beforeContext",
				"planReference",
				"resultContext",
				"expect"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/localName" },
				"beforeContext": { "$ref": "common.schema.json#/$defs/returnContext" },
				"planReference": { "$ref": "authoring-save.schema.json#/$defs/planReference" },
				"resultContext": { "$ref": "common.schema.json#/$defs/returnContext" },
				"expect": { "oneOf": [{
					"type": "object",
					"additionalProperties": false,
					"required": ["outcome", "acceptedContext"],
					"properties": {
						"outcome": { "const": "accepted" },
						"acceptedContext": { "$ref": "common.schema.json#/$defs/returnContext" }
					}
				}, {
					"type": "object",
					"additionalProperties": false,
					"required": ["outcome", "code"],
					"properties": {
						"outcome": { "const": "rejected" },
						"code": { "const": "studio.host/unexpected-authoring-save-result" }
					}
				}] }
			}
		}
	}
};
var authoring_message_catalog_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-message-catalog.schema.json",
	title: "Studio authoring message catalog",
	type: "object",
	additionalProperties: false,
	required: [
		"$schema",
		"kind",
		"contractVersion",
		"catalogVersion",
		"locale",
		"messages"
	],
	properties: {
		"$schema": { "const": "https://schemas.kumwe.org/studio/v1/authoring-message-catalog.schema.json" },
		"kind": { "const": "authoring-message-catalog" },
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"catalogVersion": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"locale": { "$ref": "common.schema.json#/$defs/locale" },
		"messages": {
			"type": "object",
			"minProperties": 1,
			"maxProperties": 1e3,
			"propertyNames": { "$ref": "common.schema.json#/$defs/qualifiedName" },
			"additionalProperties": { "$ref": "#/$defs/message" }
		}
	},
	$defs: { "message": {
		"type": "object",
		"additionalProperties": false,
		"required": ["defaultMessage", "parameters"],
		"properties": {
			"defaultMessage": {
				"type": "string",
				"minLength": 1,
				"maxLength": 2e3,
				"pattern": "^[^<>]*(?![\\s\\S])"
			},
			"parameters": {
				"type": "array",
				"maxItems": 50,
				"uniqueItems": true,
				"items": { "$ref": "common.schema.json#/$defs/localName" }
			}
		}
	} }
};
var authoring_save_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-save.schema.json",
	title: "Studio contextual authoring save documents",
	description: "Host-authoritative planning, confirmation, and reconciliation documents for the three explicit contextual save outcomes.",
	oneOf: [
		{ "$ref": "#/$defs/saveIntent" },
		{ "$ref": "#/$defs/savePlan" },
		{ "$ref": "#/$defs/saveItemRequest" },
		{ "$ref": "#/$defs/saveNewTypeVersionRequest" },
		{ "$ref": "#/$defs/saveAsNewTypeRequest" },
		{ "$ref": "#/$defs/saveResult" }
	],
	$defs: {
		"artifactKind": { "enum": [
			"model",
			"blueprint",
			"entry",
			"reusable-content-type"
		] },
		"saveItemDraft": {
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome", "entry"],
			"properties": {
				"outcome": { "const": "save-item" },
				"entry": { "$ref": "entry.schema.json" },
				"itemBlueprint": { "$ref": "blueprint.schema.json" }
			}
		},
		"saveNewTypeVersionDraft": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"outcome",
				"model",
				"blueprint"
			],
			"properties": {
				"outcome": { "const": "save-new-type-version" },
				"model": { "$ref": "content-model.schema.json" },
				"blueprint": { "$ref": "blueprint.schema.json" }
			}
		},
		"saveAsNewTypeDraft": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"outcome",
				"label",
				"authoringPolicy",
				"model",
				"blueprint"
			],
			"properties": {
				"outcome": { "const": "save-as-new-type" },
				"label": { "$ref": "common.schema.json#/$defs/messageReference" },
				"authoringPolicy": { "$ref": "reusable-content-type.schema.json#/$defs/authoringPolicy" },
				"model": { "$ref": "content-model.schema.json" },
				"blueprint": { "$ref": "blueprint.schema.json" }
			}
		},
		"saveDraft": { "oneOf": [
			{ "$ref": "#/$defs/saveItemDraft" },
			{ "$ref": "#/$defs/saveNewTypeVersionDraft" },
			{ "$ref": "#/$defs/saveAsNewTypeDraft" }
		] },
		"saveIntent": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"sessionId",
				"expected",
				"draft"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-save-intent" },
				"sessionId": { "$ref": "common.schema.json#/$defs/stableId" },
				"expected": { "$ref": "authoring-session.schema.json#/$defs/artifactCoordinates" },
				"draft": { "$ref": "#/$defs/saveDraft" }
			}
		},
		"planReference": {
			"description": "The exact reviewed plan identity and host-minted return context adopted only after that plan is accepted.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"revision",
				"successorContext"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"revision": { "$ref": "common.schema.json#/$defs/revision" },
				"successorContext": {
					"description": "The exact host return context that the accepted result session must carry.",
					"$ref": "common.schema.json#/$defs/returnContext"
				}
			}
		},
		"savePlan": {
			"description": "A host-reviewed save transaction whose successorContext binds post-acceptance return navigation without granting authority.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"id",
				"revision",
				"successorContext",
				"sessionId",
				"outcome",
				"expected",
				"affectedArtifacts",
				"consequences",
				"confirmationRequired"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-save-plan" },
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"revision": { "$ref": "common.schema.json#/$defs/revision" },
				"successorContext": {
					"description": "The exact host return context copied into the request/result planReference and adopted after acceptance.",
					"$ref": "common.schema.json#/$defs/returnContext"
				},
				"sessionId": { "$ref": "common.schema.json#/$defs/stableId" },
				"outcome": { "$ref": "authoring-target.schema.json#/$defs/saveOutcome" },
				"expected": { "$ref": "authoring-session.schema.json#/$defs/artifactCoordinates" },
				"affectedArtifacts": {
					"type": "array",
					"minItems": 1,
					"maxItems": 4,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/artifactKind" }
				},
				"consequences": {
					"type": "array",
					"maxItems": 100,
					"items": { "$ref": "common.schema.json#/$defs/diagnostic" }
				},
				"confirmationRequired": { "type": "boolean" }
			}
		},
		"acceptedConsequences": {
			"type": "array",
			"maxItems": 100,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
		},
		"saveItemRequest": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"plan",
				"acceptedConsequences",
				"draft"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-save-item-request" },
				"plan": { "$ref": "#/$defs/planReference" },
				"acceptedConsequences": { "$ref": "#/$defs/acceptedConsequences" },
				"draft": { "$ref": "#/$defs/saveItemDraft" }
			}
		},
		"saveNewTypeVersionRequest": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"plan",
				"acceptedConsequences",
				"draft"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-save-new-type-version-request" },
				"plan": { "$ref": "#/$defs/planReference" },
				"acceptedConsequences": { "$ref": "#/$defs/acceptedConsequences" },
				"draft": { "$ref": "#/$defs/saveNewTypeVersionDraft" }
			}
		},
		"saveAsNewTypeRequest": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"plan",
				"acceptedConsequences",
				"draft"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-save-as-new-type-request" },
				"plan": { "$ref": "#/$defs/planReference" },
				"acceptedConsequences": { "$ref": "#/$defs/acceptedConsequences" },
				"draft": { "$ref": "#/$defs/saveAsNewTypeDraft" }
			}
		},
		"saveResult": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"outcome",
				"plan",
				"session"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-save-result" },
				"outcome": { "$ref": "authoring-target.schema.json#/$defs/saveOutcome" },
				"plan": { "$ref": "#/$defs/planReference" },
				"session": { "$ref": "authoring-session.schema.json#/$defs/snapshot" }
			}
		}
	}
};
var authoring_session_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-session.schema.json",
	title: "Studio coordinated contextual authoring session",
	description: "One resource-bound authoring snapshot with separately identified Model, Blueprint, and Entry documents and exact host-accepted coordinates.",
	$ref: "#/$defs/snapshot",
	$defs: {
		"startSource": { "oneOf": [
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["kind"],
				"properties": { "kind": { "const": "blank" } }
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["kind", "type"],
				"properties": {
					"kind": { "const": "from-type" },
					"type": { "$ref": "reusable-content-type.schema.json#/$defs/reference" }
				}
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["kind"],
				"properties": { "kind": { "const": "existing" } }
			}
		] },
		"startRequest": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"targetId",
				"resourceContext",
				"source"
			],
			"properties": {
				"targetId": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
				"source": { "$ref": "#/$defs/startSource" },
				"presentation": { "$ref": "authoring-target.schema.json#/$defs/presentationState" }
			}
		},
		"artifactCoordinates": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"model",
				"blueprint",
				"entry"
			],
			"properties": {
				"type": { "$ref": "reusable-content-type.schema.json#/$defs/reference" },
				"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"blueprint": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"entry": { "$ref": "common.schema.json#/$defs/resolvedEntryReference" }
			}
		},
		"artifactState": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"coordinates",
				"model",
				"blueprint",
				"entry",
				"dirty",
				"diagnostics"
			],
			"properties": {
				"coordinates": { "$ref": "#/$defs/artifactCoordinates" },
				"model": { "$ref": "content-model.schema.json" },
				"blueprint": { "$ref": "blueprint.schema.json" },
				"entry": { "$ref": "entry.schema.json" },
				"dirty": {
					"type": "array",
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "enum": [
						"model",
						"blueprint",
						"entry"
					] }
				},
				"diagnostics": {
					"type": "array",
					"maxItems": 1e3,
					"items": { "$ref": "common.schema.json#/$defs/diagnostic" }
				}
			}
		},
		"capabilities": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"modes",
				"presentationStates",
				"saveOutcomes"
			],
			"properties": {
				"modes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "enum": [
						"model",
						"blueprint",
						"content"
					] }
				},
				"presentationStates": {
					"type": "array",
					"minItems": 1,
					"maxItems": 4,
					"uniqueItems": true,
					"items": { "$ref": "authoring-target.schema.json#/$defs/presentationState" }
				},
				"saveOutcomes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "$ref": "authoring-target.schema.json#/$defs/saveOutcome" }
				}
			}
		},
		"presentation": {
			"type": "object",
			"additionalProperties": false,
			"required": ["current"],
			"properties": {
				"current": { "$ref": "authoring-target.schema.json#/$defs/presentationState" },
				"returnContext": { "$ref": "common.schema.json#/$defs/returnContext" }
			}
		},
		"snapshot": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"sessionId",
				"sessionGeneration",
				"target",
				"resourceContext",
				"start",
				"state",
				"capabilities",
				"presentation",
				"contributionGeneration"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-session" },
				"sessionId": { "$ref": "common.schema.json#/$defs/stableId" },
				"sessionGeneration": { "$ref": "common.schema.json#/$defs/revision" },
				"target": { "$ref": "authoring-target.schema.json#/$defs/declaration" },
				"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
				"start": { "$ref": "#/$defs/startSource" },
				"type": { "$ref": "reusable-content-type.schema.json#/$defs/definition" },
				"state": { "$ref": "#/$defs/artifactState" },
				"capabilities": { "$ref": "#/$defs/capabilities" },
				"presentation": { "$ref": "#/$defs/presentation" },
				"contributionGeneration": { "$ref": "common.schema.json#/$defs/revision" },
				"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
			}
		}
	}
};
var authoring_target_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-target.schema.json",
	title: "Studio contextual authoring target declaration",
	description: "A bounded host-core or extension declaration that makes one class of host resources eligible for contextual Studio authoring. Discovery never grants authority.",
	$ref: "#/$defs/declaration",
	$defs: {
		"presentationState": { "enum": [
			"inline",
			"minimized",
			"maximized",
			"fullscreen"
		] },
		"saveOutcome": { "enum": [
			"save-item",
			"save-new-type-version",
			"save-as-new-type"
		] },
		"startKind": { "enum": [
			"blank",
			"from-type",
			"existing"
		] },
		"eligibility": { "enum": ["create", "edit"] },
		"capabilityRequirement": {
			"type": "object",
			"additionalProperties": false,
			"required": ["id", "versions"],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"versions": { "$ref": "common.schema.json#/$defs/versionRange" }
			}
		},
		"contributionDependency": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"id",
				"versions",
				"required"
			],
			"properties": {
				"kind": { "enum": [
					"block-definition",
					"pattern",
					"field-adapter",
					"inspector",
					"design-vocabulary",
					"migration"
				] },
				"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"versions": { "$ref": "common.schema.json#/$defs/versionRange" },
				"required": { "type": "boolean" }
			}
		},
		"rendererRequirement": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"surface",
				"capability",
				"versions"
			],
			"properties": {
				"surface": { "enum": [
					"web",
					"email",
					"document",
					"native",
					"preview"
				] },
				"capability": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"versions": { "$ref": "common.schema.json#/$defs/versionRange" }
			}
		},
		"coreLayout": {
			"description": "Host options for Studio's section, stack, grid, and columns definitions in this target (ADR 0038). Studio derives the definitions and their revisions from these options; the target grants no authority.",
			"type": "object",
			"additionalProperties": false,
			"required": ["acceptedChildTypes"],
			"properties": {
				"acceptedChildTypes": {
					"description": "At most 64 listed entries, layout types included. Every entry is a layout type or a type outside the reserved studio namespace.",
					"type": "array",
					"maxItems": 64,
					"uniqueItems": true,
					"items": { "allOf": [{ "$ref": "common.schema.json#/$defs/qualifiedName" }, {
						"type": "string",
						"anyOf": [{ "enum": [
							"studio.core/section",
							"studio.core/stack",
							"studio.core/grid",
							"studio.core/columns"
						] }, { "not": { "pattern": "^studio\\." } }]
					}] }
				},
				"rendererRequirements": {
					"type": "array",
					"minItems": 1,
					"maxItems": 100,
					"items": { "$ref": "#/$defs/rendererRequirement" }
				}
			}
		},
		"declaration": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"id",
				"owner",
				"label",
				"surface",
				"resourceTypes",
				"eligibility",
				"modes",
				"startKinds",
				"presentationStates",
				"saveOutcomes",
				"requiredCapabilities",
				"contributionDependencies"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "authoring-target" },
				"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
				"label": { "$ref": "common.schema.json#/$defs/messageReference" },
				"surface": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"resourceTypes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 100,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				},
				"eligibility": {
					"type": "array",
					"minItems": 1,
					"maxItems": 2,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/eligibility" }
				},
				"modes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "enum": [
						"model",
						"blueprint",
						"content"
					] }
				},
				"startKinds": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/startKind" }
				},
				"presentationStates": {
					"type": "array",
					"minItems": 1,
					"maxItems": 4,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/presentationState" }
				},
				"saveOutcomes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/saveOutcome" }
				},
				"requiredCapabilities": {
					"type": "array",
					"maxItems": 100,
					"items": { "$ref": "#/$defs/capabilityRequirement" }
				},
				"contributionDependencies": {
					"type": "array",
					"maxItems": 500,
					"items": { "$ref": "#/$defs/contributionDependency" }
				},
				"coreLayout": { "$ref": "#/$defs/coreLayout" },
				"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
			}
		},
		"resolveRequest": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"targetId",
				"intent",
				"resourceContext"
			],
			"properties": {
				"targetId": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"intent": { "$ref": "#/$defs/eligibility" },
				"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
				"requestedPresentation": { "$ref": "#/$defs/presentationState" }
			}
		},
		"resolution": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"target",
				"resourceContext",
				"availableStarts",
				"initialPresentation"
			],
			"properties": {
				"target": { "$ref": "#/$defs/declaration" },
				"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
				"availableStarts": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/startKind" }
				},
				"initialPresentation": { "$ref": "#/$defs/presentationState" },
				"returnContext": { "$ref": "common.schema.json#/$defs/returnContext" }
			}
		}
	}
};
var block_definition_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/block-definition.schema.json",
	title: "Studio block definition",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"type",
		"version",
		"revision",
		"owner",
		"label",
		"category",
		"propertySchema",
		"slots",
		"ports",
		"editingModes",
		"themeControls",
		"rendererRequirements",
		"accessibility"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "block-definition" },
		"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"category": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"icon": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["kind", "value"],
			"properties": {
				"kind": { "const": "symbol" },
				"value": { "oneOf": [{ "$ref": "common.schema.json#/$defs/localName" }, { "$ref": "common.schema.json#/$defs/qualifiedName" }] }
			}
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"path",
				"integrity"
			],
			"properties": {
				"kind": { "const": "asset" },
				"path": { "$ref": "common.schema.json#/$defs/packageRelativePath" },
				"integrity": { "$ref": "common.schema.json#/$defs/integrity" }
			}
		}] },
		"propertySchema": {
			"type": "object",
			"minProperties": 1,
			"maxProperties": 500,
			"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" }
		},
		"propertyControls": {
			"type": "array",
			"maxItems": 500,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": ["property", "control"],
				"properties": {
					"property": { "$ref": "common.schema.json#/$defs/localName" },
					"control": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"help": { "$ref": "common.schema.json#/$defs/messageReference" }
				}
			}
		},
		"slots": {
			"type": "array",
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"label",
					"minimum",
					"maximum",
					"ordered",
					"accepts"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"minimum": {
						"type": "integer",
						"minimum": 0,
						"maximum": 1e4
					},
					"maximum": {
						"type": "integer",
						"minimum": 0,
						"maximum": 1e4
					},
					"ordered": { "type": "boolean" },
					"accepts": {
						"type": "object",
						"additionalProperties": false,
						"required": ["types"],
						"properties": { "types": {
							"type": "array",
							"minItems": 1,
							"maxItems": 1e3,
							"uniqueItems": true,
							"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
						} }
					}
				}
			}
		},
		"ports": {
			"type": "array",
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"label",
					"valueType",
					"required",
					"multiple"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"valueType": { "oneOf": [{ "enum": [
						"text",
						"rich-text",
						"boolean",
						"integer",
						"decimal",
						"money",
						"date",
						"date-time",
						"media",
						"resource"
					] }, { "$ref": "common.schema.json#/$defs/qualifiedName" }] },
					"required": { "type": "boolean" },
					"multiple": { "type": "boolean" },
					"authoring": {
						"type": "object",
						"additionalProperties": false,
						"properties": {
							"control": { "$ref": "common.schema.json#/$defs/qualifiedName" },
							"profile": { "$ref": "common.schema.json#/$defs/qualifiedName" },
							"readOnly": { "type": "boolean" }
						}
					}
				}
			}
		},
		"editingModes": {
			"type": "array",
			"minItems": 1,
			"maxItems": 2,
			"uniqueItems": true,
			"items": { "enum": ["blueprint", "content"] }
		},
		"themeControls": {
			"type": "array",
			"maxItems": 100,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/localName" }
		},
		"rendererRequirements": {
			"type": "array",
			"minItems": 1,
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"surface",
					"capability",
					"versions"
				],
				"properties": {
					"surface": { "enum": [
						"web",
						"email",
						"document",
						"native",
						"preview"
					] },
					"capability": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"versions": { "$ref": "common.schema.json#/$defs/versionRange" }
				}
			}
		},
		"accessibility": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"category",
				"accessibleName",
				"keyboard",
				"reducedMotion",
				"outputChecks"
			],
			"properties": {
				"category": { "enum": [
					"structural",
					"landmark",
					"interactive",
					"media",
					"text",
					"decorative",
					"data-display",
					"composite"
				] },
				"accessibleName": { "enum": [
					"not-applicable",
					"required-property",
					"required-binding",
					"derived"
				] },
				"keyboard": { "$ref": "common.schema.json#/$defs/messageReference" },
				"reducedMotion": { "enum": [
					"not-applicable",
					"required",
					"disable-motion"
				] },
				"outputChecks": {
					"type": "array",
					"minItems": 1,
					"maxItems": 100,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				}
			}
		},
		"fallback": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"type",
				"versions",
				"lossless"
			],
			"properties": {
				"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"versions": { "$ref": "common.schema.json#/$defs/versionRange" },
				"lossless": {
					"type": "boolean",
					"const": true
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var binding_projection_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/binding-projection-vector.schema.json",
	title: "Studio field-binding projection conformance vector",
	description: "One complete Blueprint, exact host-projected content model, locked block definitions, and the normalized field-binding affordances and diagnostics every implementation must reproduce.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"profile",
		"blueprint",
		"model",
		"blockDefinitions",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "binding-projection-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 1e3
		},
		"profile": { "const": "studio.profile/binding-projection-v1" },
		"blueprint": { "$ref": "blueprint.schema.json" },
		"model": { "$ref": "content-model.schema.json" },
		"blockDefinitions": {
			"type": "array",
			"minItems": 1,
			"maxItems": 1e3,
			"items": { "$ref": "block-definition.schema.json" }
		},
		"expect": { "$ref": "#/$defs/projection" }
	},
	$defs: {
		"fieldPath": {
			"type": "array",
			"minItems": 1,
			"maxItems": 32,
			"items": { "$ref": "common.schema.json#/$defs/localName" }
		},
		"candidate": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"fieldPath",
				"kind",
				"cardinality"
			],
			"properties": {
				"fieldPath": { "$ref": "#/$defs/fieldPath" },
				"kind": { "$ref": "content-model.schema.json#/$defs/field/properties/kind" },
				"itemKind": { "$ref": "content-model.schema.json#/$defs/field/properties/itemKind" },
				"cardinality": { "enum": ["one", "many"] },
				"control": { "$ref": "common.schema.json#/$defs/qualifiedName" }
			}
		},
		"port": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"port",
				"status",
				"candidates"
			],
			"properties": {
				"port": { "$ref": "common.schema.json#/$defs/localName" },
				"status": { "enum": [
					"invalid",
					"non-field-source",
					"resolved",
					"unbound"
				] },
				"bindingSourceKind": { "enum": [
					"context-value",
					"entry-field",
					"query-reference",
					"resource-reference",
					"static-value"
				] },
				"boundFieldPath": { "$ref": "#/$defs/fieldPath" },
				"candidates": {
					"type": "array",
					"maxItems": 1e3,
					"items": { "$ref": "#/$defs/candidate" }
				},
				"multiple": { "type": "boolean" },
				"required": { "type": "boolean" },
				"valueType": {
					"type": "string",
					"minLength": 1,
					"maxLength": 200
				}
			}
		},
		"node": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "ports"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"ports": {
					"type": "array",
					"maxItems": 100,
					"items": { "$ref": "#/$defs/port" }
				}
			}
		},
		"diagnostic": {
			"type": "object",
			"additionalProperties": false,
			"required": ["code", "severity"],
			"properties": {
				"code": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"severity": { "enum": [
					"information",
					"warning",
					"error",
					"blocking"
				] },
				"location": { "$ref": "common.schema.json#/$defs/diagnosticLocation" }
			}
		},
		"projection": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"model",
				"nodes",
				"diagnostics"
			],
			"properties": {
				"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"nodes": {
					"type": "array",
					"maxItems": 1e5,
					"items": { "$ref": "#/$defs/node" }
				},
				"diagnostics": {
					"type": "array",
					"maxItems": 1e5,
					"items": { "$ref": "#/$defs/diagnostic" }
				}
			}
		}
	}
};
var authoring_web_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/authoring-web-vector.schema.json",
	title: "Studio portable web-authoring conformance vector",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"requirements",
		"given",
		"lanes",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "authoring-web-vector" },
		"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 1e3
		},
		"requirements": {
			"type": "array",
			"minItems": 1,
			"maxItems": 100,
			"uniqueItems": true,
			"items": {
				"type": "string",
				"pattern": "^SR-[0-9]{3}$"
			}
		},
		"given": { "$ref": "#/$defs/given" },
		"lanes": {
			"type": "array",
			"minItems": 1,
			"maxItems": 20,
			"items": { "$ref": "#/$defs/lane" }
		},
		"expect": { "$ref": "#/$defs/observation" }
	},
	$defs: {
		"region": { "enum": [
			"canvas",
			"command-palette",
			"inspector",
			"outline",
			"palette",
			"preview",
			"viewport"
		] },
		"given": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"document",
				"direction",
				"locale",
				"readOnly",
				"reducedMotion",
				"selection",
				"viewport"
			],
			"properties": {
				"document": { "$ref": "blueprint.schema.json" },
				"direction": { "enum": ["ltr", "rtl"] },
				"locale": { "$ref": "common.schema.json#/$defs/locale" },
				"readOnly": { "type": "boolean" },
				"reducedMotion": { "type": "boolean" },
				"selection": { "oneOf": [{ "$ref": "common.schema.json#/$defs/stableId" }, { "type": "null" }] },
				"viewport": {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"height",
						"width",
						"zoomPercent"
					],
					"properties": {
						"height": {
							"type": "integer",
							"minimum": 256,
							"maximum": 1e4
						},
						"width": {
							"type": "integer",
							"minimum": 320,
							"maximum": 1e4
						},
						"zoomPercent": {
							"type": "integer",
							"minimum": 100,
							"maximum": 400
						}
					}
				}
			}
		},
		"lane": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"name",
				"surface",
				"steps"
			],
			"properties": {
				"name": { "$ref": "common.schema.json#/$defs/localName" },
				"surface": { "enum": [
					"keyboard",
					"pointer",
					"structural-control"
				] },
				"steps": {
					"type": "array",
					"minItems": 1,
					"maxItems": 100,
					"items": { "$ref": "#/$defs/action" }
				}
			}
		},
		"action": { "oneOf": [
			{ "$ref": "#/$defs/focusNode" },
			{ "$ref": "#/$defs/keyAction" },
			{ "$ref": "#/$defs/dragNode" },
			{ "$ref": "#/$defs/activateCommand" },
			{ "$ref": "#/$defs/editProperty" }
		] },
		"focusNode": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"nodeId",
				"region"
			],
			"properties": {
				"kind": { "const": "focus-node" },
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"region": { "$ref": "#/$defs/region" }
			}
		},
		"keyAction": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"key",
				"modifiers",
				"region"
			],
			"properties": {
				"kind": { "const": "key" },
				"key": { "enum": [
					"ArrowDown",
					"ArrowLeft",
					"ArrowRight",
					"ArrowUp",
					"Delete",
					"End",
					"Enter",
					"Escape",
					"Home",
					"Tab",
					"d",
					"y",
					"z"
				] },
				"modifiers": {
					"type": "array",
					"maxItems": 4,
					"uniqueItems": true,
					"items": { "enum": [
						"Alt",
						"Control",
						"Meta",
						"Shift"
					] }
				},
				"region": { "$ref": "#/$defs/region" }
			}
		},
		"dragNode": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"nodeId",
				"destination"
			],
			"properties": {
				"kind": { "const": "drag-node" },
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"destination": { "$ref": "command.schema.json#/$defs/destination" }
			}
		},
		"activateCommand": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"region",
				"type",
				"payload"
			],
			"properties": {
				"kind": { "const": "activate-command" },
				"region": { "$ref": "#/$defs/region" },
				"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"payload": { "$ref": "#/$defs/jsonObject" }
			}
		},
		"editProperty": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"nodeId",
				"property",
				"value"
			],
			"properties": {
				"kind": { "const": "edit-property" },
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"property": { "$ref": "common.schema.json#/$defs/localName" },
				"viewport": { "$ref": "common.schema.json#/$defs/localName" },
				"value": { "$ref": "common.schema.json#/$defs/jsonValue" }
			}
		},
		"jsonObject": {
			"type": "object",
			"maxProperties": 1e3,
			"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
			"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
		},
		"observation": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"announcements",
				"commands",
				"dirty",
				"document",
				"focus",
				"selection"
			],
			"properties": {
				"announcements": {
					"type": "array",
					"maxItems": 100,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"required": ["key", "politeness"],
						"properties": {
							"key": { "$ref": "common.schema.json#/$defs/qualifiedName" },
							"politeness": { "enum": ["assertive", "polite"] }
						}
					}
				},
				"commands": {
					"type": "array",
					"maxItems": 100,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"required": ["type", "payload"],
						"properties": {
							"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
							"payload": { "$ref": "#/$defs/jsonObject" }
						}
					}
				},
				"dirty": { "type": "boolean" },
				"document": { "$ref": "blueprint.schema.json" },
				"focus": {
					"type": "object",
					"additionalProperties": false,
					"required": ["region"],
					"properties": {
						"region": { "$ref": "#/$defs/region" },
						"nodeId": { "$ref": "common.schema.json#/$defs/stableId" }
					}
				},
				"selection": { "oneOf": [{ "$ref": "common.schema.json#/$defs/stableId" }, { "type": "null" }] }
			}
		}
	}
};
var blueprint_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/blueprint.schema.json",
	title: "Studio Blueprint",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"revision",
		"owner",
		"status",
		"label",
		"model",
		"dependencyLock",
		"roots"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "blueprint" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"status": { "enum": [
			"draft",
			"published",
			"retired"
		] },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
		"dependencyLock": {
			"type": "object",
			"additionalProperties": false,
			"required": ["theme", "blocks"],
			"properties": {
				"theme": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"blocks": {
					"type": "array",
					"maxItems": 1e3,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"required": [
							"type",
							"version",
							"revision"
						],
						"properties": {
							"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
							"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
							"revision": { "$ref": "common.schema.json#/$defs/revision" },
							"integrity": { "$ref": "common.schema.json#/$defs/integrity" }
						}
					}
				},
				"plugins": {
					"type": "array",
					"maxItems": 100,
					"items": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" }
				}
			}
		},
		"roots": {
			"type": "array",
			"minItems": 0,
			"maxItems": 1e4,
			"items": { "$ref": "#/$defs/node" }
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	},
	allOf: [{
		"if": {
			"properties": { "status": { "const": "published" } },
			"required": ["status"]
		},
		"then": { "properties": { "roots": {
			"type": "array",
			"minItems": 1
		} } }
	}],
	$defs: {
		"sizeRoleAxis": { "enum": ["inline", "block"] },
		"node": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"type",
				"version",
				"properties",
				"bindings",
				"slots",
				"authoring"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"properties": {
					"type": "object",
					"maxProperties": 500,
					"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
				},
				"bindings": {
					"type": "object",
					"maxProperties": 100,
					"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
					"additionalProperties": { "$ref": "#/$defs/binding" }
				},
				"slots": {
					"type": "object",
					"maxProperties": 100,
					"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
					"additionalProperties": {
						"type": "array",
						"maxItems": 1e4,
						"items": { "$ref": "#/$defs/node" }
					}
				},
				"responsive": {
					"type": "object",
					"maxProperties": 100,
					"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
					"additionalProperties": {
						"type": "object",
						"maxProperties": 20,
						"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
						"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
					}
				},
				"sizeRoles": {
					"type": "object",
					"maxProperties": 2,
					"propertyNames": { "$ref": "#/$defs/sizeRoleAxis" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/localName" }
				},
				"responsiveSizeRoles": {
					"type": "object",
					"maxProperties": 2,
					"propertyNames": { "$ref": "#/$defs/sizeRoleAxis" },
					"additionalProperties": {
						"type": "object",
						"maxProperties": 20,
						"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
						"additionalProperties": { "$ref": "common.schema.json#/$defs/localName" }
					}
				},
				"authoring": {
					"type": "object",
					"additionalProperties": false,
					"required": ["mode"],
					"properties": {
						"mode": { "enum": [
							"locked",
							"content",
							"variant",
							"structural",
							"designer"
						] },
						"allowedBlocks": {
							"type": "array",
							"maxItems": 1e3,
							"uniqueItems": true,
							"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
						},
						"requiredPermission": { "$ref": "common.schema.json#/$defs/qualifiedName" },
						"slots": {
							"type": "object",
							"maxProperties": 100,
							"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
							"additionalProperties": {
								"type": "object",
								"additionalProperties": false,
								"required": ["composable"],
								"properties": {
									"composable": { "const": true },
									"allowedBlocks": {
										"type": "array",
										"maxItems": 1e3,
										"uniqueItems": true,
										"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
									}
								}
							}
						}
					}
				},
				"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
			}
		},
		"binding": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"source",
				"transforms",
				"onNull",
				"onError"
			],
			"properties": {
				"source": { "$ref": "#/$defs/bindingSource" },
				"transforms": {
					"type": "array",
					"maxItems": 20,
					"items": { "$ref": "#/$defs/transform" }
				},
				"onNull": { "enum": [
					"empty",
					"hide",
					"fallback",
					"error"
				] },
				"onError": { "enum": [
					"hide",
					"fallback",
					"error"
				] },
				"fallback": { "$ref": "common.schema.json#/$defs/jsonValue" }
			}
		},
		"bindingSource": { "oneOf": [
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["kind", "fieldPath"],
				"properties": {
					"kind": { "const": "entry-field" },
					"fieldPath": {
						"type": "array",
						"minItems": 1,
						"maxItems": 32,
						"items": { "$ref": "common.schema.json#/$defs/localName" }
					}
				}
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["kind", "key"],
				"properties": {
					"kind": { "const": "context-value" },
					"key": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				}
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["kind", "value"],
				"properties": {
					"kind": { "const": "static-value" },
					"value": { "$ref": "common.schema.json#/$defs/jsonValue" }
				}
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": [
					"kind",
					"resourceType",
					"id"
				],
				"properties": {
					"kind": { "const": "resource-reference" },
					"resourceType": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"id": { "$ref": "common.schema.json#/$defs/stableId" }
				}
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": [
					"kind",
					"query",
					"version",
					"parameters"
				],
				"properties": {
					"kind": { "const": "query-reference" },
					"query": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"parameters": {
						"type": "object",
						"maxProperties": 50,
						"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
						"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
					}
				}
			}
		] },
		"transform": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"operator",
				"version",
				"arguments"
			],
			"properties": {
				"operator": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"arguments": {
					"type": "object",
					"maxProperties": 20,
					"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
				}
			}
		}
	}
};
var command_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/command.schema.json",
	title: "Studio command",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"type",
		"artifactId",
		"sessionGeneration",
		"baseStateVersion",
		"payload"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "command" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"artifactId": { "$ref": "common.schema.json#/$defs/stableId" },
		"expectedRevision": { "$ref": "common.schema.json#/$defs/revision" },
		"sessionGeneration": { "$ref": "common.schema.json#/$defs/revision" },
		"baseStateVersion": {
			"type": "integer",
			"minimum": 0
		},
		"groupId": { "$ref": "common.schema.json#/$defs/stableId" },
		"payload": {
			"type": "object",
			"maxProperties": 1e3,
			"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
			"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
		}
	},
	allOf: [
		{
			"if": { "properties": { "type": { "const": "studio.command/insert-node" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/insertNode" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/remove-node" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/removeNode" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/restore-node" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/restoreNode" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/move-node" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/moveNode" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/duplicate-node" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/duplicateNode" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/reorder-children" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/reorderChildren" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-property" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setProperty" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/unset-property" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/unsetProperty" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/reset-inherited-property" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/resetInheritedProperty" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-size-role" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setSizeRole" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/unset-size-role" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/unsetSizeRole" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-binding" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setBinding" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/remove-binding" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/removeBinding" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-field-value" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setFieldValue" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/apply-pattern" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/applyPattern" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/add-model-field" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/addModelField" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/batch" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/batch" } } }
		}
	],
	$defs: {
		"destination": {
			"type": "object",
			"additionalProperties": false,
			"required": ["position"],
			"properties": {
				"parentNodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"slot": { "$ref": "common.schema.json#/$defs/localName" },
				"position": {
					"type": "integer",
					"minimum": 0,
					"maximum": 1e5
				}
			},
			"dependentRequired": {
				"parentNodeId": ["slot"],
				"slot": ["parentNodeId"]
			}
		},
		"insertNode": {
			"type": "object",
			"additionalProperties": false,
			"required": ["node", "destination"],
			"properties": {
				"node": { "$ref": "blueprint.schema.json#/$defs/node" },
				"destination": { "$ref": "#/$defs/destination" }
			}
		},
		"removeNode": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId"],
			"properties": { "nodeId": { "$ref": "common.schema.json#/$defs/stableId" } }
		},
		"restoreNode": {
			"type": "object",
			"additionalProperties": false,
			"required": ["node", "destination"],
			"properties": {
				"node": { "$ref": "blueprint.schema.json#/$defs/node" },
				"destination": { "$ref": "#/$defs/destination" }
			}
		},
		"moveNode": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "destination"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"destination": { "$ref": "#/$defs/destination" }
			}
		},
		"duplicateNode": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "idMap"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"destination": { "$ref": "#/$defs/destination" },
				"idMap": {
					"type": "object",
					"minProperties": 1,
					"maxProperties": 5e3,
					"propertyNames": { "$ref": "common.schema.json#/$defs/stableId" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/stableId" }
				}
			}
		},
		"reorderChildren": {
			"type": "object",
			"additionalProperties": false,
			"required": ["order"],
			"properties": {
				"parentNodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"slot": { "$ref": "common.schema.json#/$defs/localName" },
				"order": {
					"type": "array",
					"minItems": 1,
					"maxItems": 1e4,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/stableId" }
				}
			},
			"dependentRequired": {
				"parentNodeId": ["slot"],
				"slot": ["parentNodeId"]
			}
		},
		"setProperty": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"nodeId",
				"property",
				"value"
			],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"property": { "$ref": "common.schema.json#/$defs/localName" },
				"viewport": { "$ref": "common.schema.json#/$defs/localName" },
				"value": { "$ref": "common.schema.json#/$defs/jsonValue" }
			}
		},
		"unsetProperty": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "property"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"property": { "$ref": "common.schema.json#/$defs/localName" },
				"viewport": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"resetInheritedProperty": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "property"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"property": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"setSizeRole": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"nodeId",
				"axis",
				"role"
			],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"axis": { "$ref": "blueprint.schema.json#/$defs/sizeRoleAxis" },
				"role": { "$ref": "common.schema.json#/$defs/localName" },
				"viewport": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"unsetSizeRole": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "axis"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"axis": { "$ref": "blueprint.schema.json#/$defs/sizeRoleAxis" },
				"viewport": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"setBinding": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"nodeId",
				"port",
				"binding"
			],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"port": { "$ref": "common.schema.json#/$defs/localName" },
				"binding": { "$ref": "blueprint.schema.json#/$defs/binding" }
			}
		},
		"removeBinding": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId", "port"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"port": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"setFieldValue": {
			"type": "object",
			"additionalProperties": false,
			"required": ["fieldPath", "value"],
			"properties": {
				"fieldPath": {
					"type": "array",
					"minItems": 1,
					"maxItems": 32,
					"items": { "$ref": "common.schema.json#/$defs/localName" }
				},
				"locale": { "$ref": "common.schema.json#/$defs/locale" },
				"value": { "$ref": "common.schema.json#/$defs/jsonValue" }
			}
		},
		"addModelField": {
			"type": "object",
			"additionalProperties": false,
			"required": ["field"],
			"properties": {
				"field": { "$ref": "content-model.schema.json#/$defs/field" },
				"position": {
					"type": "integer",
					"minimum": 0,
					"maximum": 1e3
				}
			}
		},
		"applyPattern": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"pattern",
				"nodes",
				"destination",
				"idMap"
			],
			"properties": {
				"pattern": {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"id",
						"version",
						"revision"
					],
					"properties": {
						"id": { "$ref": "common.schema.json#/$defs/stableId" },
						"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
						"revision": { "$ref": "common.schema.json#/$defs/revision" }
					}
				},
				"nodes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 100,
					"items": { "$ref": "blueprint.schema.json#/$defs/node" }
				},
				"destination": { "$ref": "#/$defs/destination" },
				"idMap": {
					"type": "object",
					"minProperties": 1,
					"maxProperties": 5e3,
					"propertyNames": { "$ref": "common.schema.json#/$defs/stableId" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/stableId" }
				}
			}
		},
		"batch": {
			"type": "object",
			"additionalProperties": false,
			"required": ["operations"],
			"properties": { "operations": {
				"type": "array",
				"minItems": 1,
				"maxItems": 100,
				"items": { "$ref": "#/$defs/batchOperation" }
			} }
		},
		"batchOperation": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "payload"],
			"properties": {
				"type": { "allOf": [{ "$ref": "common.schema.json#/$defs/qualifiedName" }, { "not": { "enum": [
					"studio.command/apply-pattern",
					"studio.command/batch",
					"studio.command/reset-inherited-property"
				] } }] },
				"payload": {
					"type": "object",
					"maxProperties": 1e3,
					"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
				}
			},
			"allOf": [
				{
					"if": { "properties": { "type": { "const": "studio.command/insert-node" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/insertNode" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/remove-node" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/removeNode" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/restore-node" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/restoreNode" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/move-node" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/moveNode" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/duplicate-node" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/duplicateNode" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/reorder-children" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/reorderChildren" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-property" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setProperty" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/unset-property" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/unsetProperty" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-size-role" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setSizeRole" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/unset-size-role" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/unsetSizeRole" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-binding" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setBinding" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/remove-binding" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/removeBinding" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-field-value" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setFieldValue" } } }
				}
			]
		}
	}
};
var command_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/command-vector.schema.json",
	title: "Studio canonical command vector",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"initial",
		"command",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "command-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"mode": { "enum": [
			"blueprint",
			"content",
			"hybrid",
			"model",
			"read-only"
		] },
		"initial": { "$ref": "blueprint.schema.json" },
		"command": { "$ref": "command.schema.json" },
		"expect": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["document"],
			"properties": { "document": { "$ref": "blueprint.schema.json" } }
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": ["errorCode"],
			"properties": { "errorCode": { "$ref": "#/$defs/commandErrorCode" } }
		}] },
		"inverse": { "$ref": "command.schema.json" }
	},
	$defs: { "commandErrorCode": { "enum": [
		"artifact-not-draft",
		"binding-not-found",
		"duplicate-field",
		"duplicate-node",
		"illegal-move",
		"invalid-batch",
		"invalid-id-map",
		"invalid-index",
		"invalid-order",
		"locale-mismatch",
		"mode-forbidden",
		"node-not-found",
		"parent-not-found",
		"property-not-found",
		"read-only-session",
		"stale-generation",
		"stale-state",
		"unsupported-command"
	] } }
};
var common_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/common.schema.json",
	title: "Studio common contract types",
	type: "object",
	additionalProperties: false,
	$defs: {
		"contractVersion": {
			"type": "string",
			"const": "0.1-draft"
		},
		"semanticVersion": {
			"type": "string",
			"pattern": "^(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)\\.(0|[1-9][0-9]*)(?:-((?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*)(?:\\.(?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\\+([0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*))?(?![\\s\\S])",
			"maxLength": 100
		},
		"versionRange": {
			"type": "string",
			"minLength": 1,
			"maxLength": 120,
			"pattern": "^[0-9A-Za-z.*+<>=~^| -]+(?![\\s\\S])"
		},
		"qualifiedName": {
			"type": "string",
			"pattern": "^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*(?![\\s\\S])",
			"maxLength": 160
		},
		"localName": {
			"type": "string",
			"pattern": "^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*(?![\\s\\S])",
			"not": { "enum": [
				"__proto__",
				"prototype",
				"constructor"
			] },
			"maxLength": 100
		},
		"safeJsonMemberName": {
			"type": "string",
			"minLength": 1,
			"maxLength": 200,
			"pattern": "^[^\\u0000-\\u001F\\u007F]+(?![\\s\\S])",
			"not": { "enum": [
				"__proto__",
				"prototype",
				"constructor"
			] }
		},
		"packageRelativePath": {
			"type": "string",
			"pattern": "^[A-Za-z0-9@][A-Za-z0-9._@-]*(?:/[A-Za-z0-9@][A-Za-z0-9._@-]*)*(?![\\s\\S])",
			"maxLength": 240
		},
		"stableId": {
			"type": "string",
			"pattern": "^[A-Za-z0-9][A-Za-z0-9._:/-]*(?![\\s\\S])",
			"not": { "enum": [
				"__proto__",
				"prototype",
				"constructor"
			] },
			"maxLength": 240
		},
		"revision": {
			"type": "string",
			"minLength": 1,
			"maxLength": 200
		},
		"integrity": {
			"type": "string",
			"pattern": "^(?:sha256-[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=|sha384-[A-Za-z0-9+/]{64}|sha512-[A-Za-z0-9+/]{85}[AQgw]==)(?![\\s\\S])",
			"maxLength": 200
		},
		"locale": {
			"type": "string",
			"pattern": "^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*(?![\\s\\S])",
			"maxLength": 50
		},
		"canonicalDecimal": {
			"type": "string",
			"pattern": "^(?:-?(?:0|[1-9][0-9]*)\\.[0-9]+|0|-?[1-9][0-9]*)(?![\\s\\S])",
			"maxLength": 40
		},
		"currencyCode": {
			"type": "string",
			"pattern": "^[A-Z]{3}(?![\\s\\S])"
		},
		"moneyValue": {
			"type": "object",
			"additionalProperties": false,
			"required": ["amount", "currency"],
			"properties": {
				"amount": { "$ref": "#/$defs/canonicalDecimal" },
				"currency": { "$ref": "#/$defs/currencyCode" }
			}
		},
		"rfc3339Date": {
			"type": "string",
			"pattern": "^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])(?![\\s\\S])"
		},
		"rfc3339Instant": {
			"type": "string",
			"pattern": "^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])T(?:[01][0-9]|2[0-3]):[0-5][0-9]:(?:[0-5][0-9]|60)(?:\\.[0-9]{1,9})?(?:Z|[+-](?:[01][0-9]|2[0-3]):[0-5][0-9])(?![\\s\\S])",
			"maxLength": 40
		},
		"messageReference": {
			"type": "object",
			"additionalProperties": false,
			"required": ["key"],
			"properties": {
				"key": { "$ref": "#/$defs/qualifiedName" },
				"defaultMessage": {
					"type": "string",
					"minLength": 1,
					"maxLength": 500
				}
			}
		},
		"ownerReference": {
			"type": "object",
			"additionalProperties": false,
			"required": ["id", "version"],
			"properties": {
				"id": { "$ref": "#/$defs/qualifiedName" },
				"version": { "$ref": "#/$defs/semanticVersion" }
			}
		},
		"artifactReference": {
			"type": "object",
			"additionalProperties": false,
			"required": ["id", "version"],
			"properties": {
				"id": { "$ref": "#/$defs/stableId" },
				"version": { "$ref": "#/$defs/semanticVersion" },
				"revision": { "$ref": "#/$defs/revision" },
				"integrity": { "$ref": "#/$defs/integrity" }
			}
		},
		"lockedArtifactReference": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"version",
				"revision"
			],
			"properties": {
				"id": { "$ref": "#/$defs/stableId" },
				"version": { "$ref": "#/$defs/semanticVersion" },
				"revision": { "$ref": "#/$defs/revision" },
				"integrity": { "$ref": "#/$defs/integrity" }
			}
		},
		"resolvedEntryReference": {
			"type": "object",
			"additionalProperties": false,
			"required": ["id", "revision"],
			"properties": {
				"id": { "$ref": "#/$defs/stableId" },
				"revision": { "$ref": "#/$defs/revision" },
				"integrity": { "$ref": "#/$defs/integrity" }
			}
		},
		"resourceIdentity": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "id"],
			"properties": {
				"type": { "$ref": "#/$defs/qualifiedName" },
				"id": { "$ref": "#/$defs/stableId" }
			}
		},
		"resourceScope": {
			"type": "object",
			"additionalProperties": false,
			"required": ["kind", "id"],
			"properties": {
				"kind": { "$ref": "#/$defs/qualifiedName" },
				"id": { "$ref": "#/$defs/stableId" }
			}
		},
		"resourceContext": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"key",
				"surface",
				"scopes"
			],
			"properties": {
				"key": { "$ref": "#/$defs/stableId" },
				"surface": { "$ref": "#/$defs/qualifiedName" },
				"revision": { "$ref": "#/$defs/revision" },
				"scopes": {
					"type": "array",
					"maxItems": 20,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/resourceScope" }
				},
				"resource": { "$ref": "#/$defs/resourceIdentity" }
			}
		},
		"returnContext": {
			"description": "A non-secret host-minted pointer for deterministic return navigation. It is not a URL, credential, or permission.",
			"type": "object",
			"additionalProperties": false,
			"required": ["key"],
			"properties": {
				"key": { "$ref": "#/$defs/stableId" },
				"label": { "$ref": "#/$defs/messageReference" }
			}
		},
		"jsonValue": { "oneOf": [
			{ "type": "null" },
			{ "type": "boolean" },
			{ "type": "number" },
			{ "type": "string" },
			{
				"type": "array",
				"maxItems": 1e4,
				"items": { "$ref": "#/$defs/jsonValue" }
			},
			{
				"type": "object",
				"maxProperties": 1e4,
				"propertyNames": { "$ref": "#/$defs/safeJsonMemberName" },
				"additionalProperties": { "$ref": "#/$defs/jsonValue" }
			}
		] },
		"extensions": {
			"type": "object",
			"maxProperties": 100,
			"propertyNames": { "$ref": "#/$defs/qualifiedName" },
			"additionalProperties": { "$ref": "#/$defs/jsonValue" }
		},
		"diagnosticLocation": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"artifactId": { "$ref": "#/$defs/stableId" },
				"nodeId": { "$ref": "#/$defs/stableId" },
				"fieldPath": {
					"type": "array",
					"maxItems": 32,
					"items": { "$ref": "#/$defs/localName" }
				},
				"jsonPointer": {
					"type": "string",
					"maxLength": 1e3
				}
			}
		},
		"diagnostic": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"code",
				"severity",
				"message"
			],
			"properties": {
				"code": { "$ref": "#/$defs/qualifiedName" },
				"severity": { "enum": [
					"information",
					"warning",
					"error",
					"blocking"
				] },
				"message": { "$ref": "#/$defs/messageReference" },
				"location": { "$ref": "#/$defs/diagnosticLocation" },
				"parameters": {
					"type": "object",
					"maxProperties": 20,
					"propertyNames": { "$ref": "#/$defs/safeJsonMemberName" },
					"additionalProperties": { "oneOf": [
						{ "type": "string" },
						{ "type": "number" },
						{ "type": "boolean" },
						{ "type": "null" }
					] }
				},
				"remediations": {
					"type": "array",
					"maxItems": 10,
					"items": { "$ref": "#/$defs/qualifiedName" }
				}
			}
		}
	}
};
var content_model_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/content-model.schema.json",
	title: "Studio content model",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"revision",
		"owner",
		"status",
		"label",
		"fields",
		"relationships"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "content-model" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"status": { "enum": [
			"draft",
			"published",
			"retired"
		] },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"fields": {
			"type": "array",
			"minItems": 0,
			"maxItems": 1e3,
			"items": { "$ref": "#/$defs/field" }
		},
		"relationships": {
			"type": "array",
			"maxItems": 1e3,
			"items": { "$ref": "#/$defs/relationship" }
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	},
	allOf: [{
		"if": {
			"properties": { "status": { "const": "published" } },
			"required": ["status"]
		},
		"then": { "properties": { "fields": {
			"type": "array",
			"minItems": 1
		} } }
	}],
	$defs: {
		"field": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"kind",
				"label",
				"required",
				"localized",
				"cardinality"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/localName" },
				"kind": { "oneOf": [{ "enum": [
					"string",
					"rich-text",
					"boolean",
					"integer",
					"decimal",
					"money",
					"date",
					"date-time",
					"enum",
					"media",
					"resource",
					"object",
					"collection"
				] }, { "$ref": "common.schema.json#/$defs/qualifiedName" }] },
				"label": { "$ref": "common.schema.json#/$defs/messageReference" },
				"description": { "$ref": "common.schema.json#/$defs/messageReference" },
				"required": { "type": "boolean" },
				"localized": { "type": "boolean" },
				"cardinality": { "enum": ["one", "many"] },
				"semanticRole": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"defaultValue": { "$ref": "common.schema.json#/$defs/jsonValue" },
				"authoring": { "$ref": "#/$defs/authoringMetadata" },
				"constraints": {
					"type": "object",
					"additionalProperties": false,
					"properties": {
						"minimum": {
							"type": "string",
							"pattern": "^-?(0|[1-9][0-9]*)(?:\\.[0-9]+)?(?![\\s\\S])",
							"maxLength": 200
						},
						"maximum": {
							"type": "string",
							"pattern": "^-?(0|[1-9][0-9]*)(?:\\.[0-9]+)?(?![\\s\\S])",
							"maxLength": 200
						},
						"scale": {
							"type": "integer",
							"minimum": 0,
							"maximum": 100
						},
						"minLength": {
							"type": "integer",
							"minimum": 0,
							"maximum": 1e7
						},
						"maxLength": {
							"type": "integer",
							"minimum": 0,
							"maximum": 1e7
						},
						"validator": { "$ref": "common.schema.json#/$defs/qualifiedName" },
						"validatorArguments": {
							"type": "object",
							"maxProperties": 20,
							"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
							"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
						},
						"minItems": {
							"type": "integer",
							"minimum": 0,
							"maximum": 1e5
						},
						"maxItems": {
							"type": "integer",
							"minimum": 0,
							"maximum": 1e5
						},
						"allowedMediaKinds": {
							"type": "array",
							"maxItems": 50,
							"uniqueItems": true,
							"items": { "enum": [
								"image",
								"video",
								"audio",
								"document",
								"archive",
								"other"
							] }
						}
					}
				},
				"enumValues": {
					"type": "array",
					"minItems": 1,
					"maxItems": 1e3,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"required": ["value", "label"],
						"properties": {
							"value": { "$ref": "common.schema.json#/$defs/localName" },
							"label": { "$ref": "common.schema.json#/$defs/messageReference" }
						}
					}
				},
				"fields": {
					"type": "array",
					"maxItems": 1e3,
					"items": { "$ref": "#/$defs/field" }
				},
				"itemKind": { "oneOf": [{ "enum": [
					"string",
					"rich-text",
					"boolean",
					"integer",
					"decimal",
					"money",
					"date",
					"date-time",
					"enum",
					"media",
					"resource",
					"object"
				] }, { "$ref": "common.schema.json#/$defs/qualifiedName" }] },
				"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
			}
		},
		"authoringMetadata": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"control": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"placeholder": { "$ref": "common.schema.json#/$defs/messageReference" },
				"group": { "$ref": "common.schema.json#/$defs/localName" },
				"order": {
					"type": "integer",
					"minimum": 0,
					"maximum": 1e5
				},
				"readOnly": { "type": "boolean" },
				"hidden": { "type": "boolean" },
				"width": { "enum": [
					"full",
					"half",
					"third",
					"two-thirds"
				] }
			}
		},
		"relationship": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"kind",
				"label",
				"sourceField",
				"targetModel",
				"required",
				"onDelete"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/localName" },
				"kind": { "enum": [
					"one-to-one",
					"many-to-one",
					"one-to-many",
					"many-to-many"
				] },
				"label": { "$ref": "common.schema.json#/$defs/messageReference" },
				"sourceField": { "$ref": "common.schema.json#/$defs/localName" },
				"targetModel": { "$ref": "common.schema.json#/$defs/artifactReference" },
				"targetField": { "$ref": "common.schema.json#/$defs/localName" },
				"required": { "type": "boolean" },
				"onDelete": { "enum": [
					"restrict",
					"nullify",
					"detach"
				] },
				"authoring": {
					"type": "object",
					"additionalProperties": false,
					"required": ["control", "allowCreate"],
					"properties": {
						"control": { "$ref": "common.schema.json#/$defs/qualifiedName" },
						"allowCreate": { "type": "boolean" },
						"displayField": { "$ref": "common.schema.json#/$defs/localName" },
						"searchProvider": { "$ref": "common.schema.json#/$defs/qualifiedName" }
					}
				},
				"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
			}
		}
	}
};
var corpus_manifest_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/corpus-manifest.schema.json",
	title: "Studio corpus integrity manifest",
	description: "The digest of every file in the published conformance corpus, grouped by the directory it ships in. A host that vendors the corpus verifies its copy against this manifest, so a stale or altered fixture is detected before it silently changes what a conformance claim means. The schema manifest covers the schemas; this covers everything replayed against them.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"groups"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "corpus-manifest" },
		"groups": {
			"type": "array",
			"minItems": 1,
			"maxItems": 50,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"files",
					"group",
					"path"
				],
				"properties": {
					"files": {
						"type": "array",
						"maxItems": 5e3,
						"items": {
							"type": "object",
							"additionalProperties": false,
							"required": ["digest", "file"],
							"properties": {
								"digest": { "$ref": "common.schema.json#/$defs/integrity" },
								"file": {
									"type": "string",
									"minLength": 1,
									"maxLength": 200
								}
							}
						}
					},
					"group": {
						"description": "The stable name of the corpus group.",
						"$ref": "common.schema.json#/$defs/localName"
					},
					"path": {
						"description": "The package-relative directory the group ships in.",
						"type": "string",
						"minLength": 1,
						"maxLength": 200
					}
				}
			}
		}
	}
};
var canonical_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/canonical-vector.schema.json",
	title: "Studio canonical serialization vector",
	description: "One canonical serialization case: a bounded JSON value and either the exact canonical string it serializes to with the digest of its UTF-8 bytes, or the stable reason the canonical form refuses it. Checksums across the contract are computed over exactly these bytes, so an implementation that reproduces this corpus computes the same digests as every other - which is what makes a vendored-corpus check and a stored-document round-trip comparable across languages.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"value",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "canonical-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"value": { "description": "The input value. Deliberately looser than the canonical JSON value shape so a rejection vector can carry a value the canonical form refuses, such as a forbidden member name. Values the canonical form cannot represent at all - non-finite numbers, undefined - are not expressible in JSON and are proven in implementation tests rather than here." },
		"expect": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["canonical", "digest"],
			"properties": {
				"canonical": {
					"description": "The exact canonical string, byte for byte.",
					"type": "string",
					"maxLength": 2e4
				},
				"digest": {
					"description": "The SRI-style sha256 digest of the canonical UTF-8 bytes.",
					"$ref": "common.schema.json#/$defs/integrity"
				}
			}
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": ["rejected"],
			"properties": { "rejected": {
				"description": "The stable reason the canonical form refuses the value.",
				"enum": ["depth-exceeded", "forbidden-member"]
			} }
		}] },
		"maximumDepth": {
			"description": "The depth bound to serialize under. Absent means the contract default of 64.",
			"type": "integer",
			"minimum": 1,
			"maximum": 64
		}
	}
};
var design_vocabulary_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/design-vocabulary.schema.json",
	title: "Studio design vocabulary contribution",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"owner",
		"label",
		"designControls",
		"recipes"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "design-vocabulary" },
		"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"designControls": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"kind",
					"label",
					"choices"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"kind": { "enum": [
						"color-role",
						"typography-role",
						"spacing-role",
						"size-role",
						"radius-role",
						"shadow-role",
						"motion-role",
						"layer-role",
						"enum",
						"boolean",
						"integer"
					] },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"description": { "$ref": "common.schema.json#/$defs/messageReference" },
					"choices": {
						"type": "array",
						"minItems": 1,
						"maxItems": 500,
						"items": {
							"type": "object",
							"additionalProperties": false,
							"required": ["id", "label"],
							"properties": {
								"id": { "$ref": "common.schema.json#/$defs/localName" },
								"label": { "$ref": "common.schema.json#/$defs/messageReference" },
								"deprecated": { "type": "boolean" }
							}
						}
					}
				}
			}
		},
		"recipes": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"blockType",
					"label",
					"designValues"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"blockType": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"designValues": {
						"type": "object",
						"maxProperties": 100,
						"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
						"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
					}
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var entry_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/entry.schema.json",
	title: "Studio content entry",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"revision",
		"model",
		"status",
		"values"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "entry" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
		"status": { "enum": [
			"draft",
			"in-review",
			"published",
			"archived"
		] },
		"locale": { "$ref": "common.schema.json#/$defs/locale" },
		"translationOf": { "$ref": "common.schema.json#/$defs/stableId" },
		"workflowState": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"values": {
			"type": "object",
			"maxProperties": 1e4,
			"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
			"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
		},
		"compositionOverrides": {
			"type": "object",
			"maxProperties": 1e3,
			"propertyNames": { "$ref": "common.schema.json#/$defs/stableId" },
			"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var field_adapter_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/field-adapter.schema.json",
	title: "Studio field adapter contribution",
	description: "The declarative payload behind a `field-adapter` plugin contribution: a control an extension offers for editing a declared field kind. The declaration is inert data - it names the control, the field kinds it accepts, the capability its executable half requires, and the bounded option schema an author configures it through. It never carries markup, styles or code.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"owner",
		"label",
		"control",
		"fieldKinds"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "field-adapter" },
		"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"control": {
			"description": "The control identifier a field's authoring metadata names to select this adapter.",
			"$ref": "common.schema.json#/$defs/qualifiedName"
		},
		"fieldKinds": {
			"description": "The field kinds this control accepts. A field of any other kind never resolves to it.",
			"type": "array",
			"minItems": 1,
			"maxItems": 50,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
		},
		"optionSchema": {
			"description": "The bounded schema an author's control options validate against, inside the Studio Schema Profile exactly like a contributed block's property schema.",
			"type": "object",
			"maxProperties": 100,
			"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
			"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
		},
		"requiredCapability": {
			"description": "The capability the executable half requires. A declaration without one is inspectable but never executed.",
			"$ref": "common.schema.json#/$defs/qualifiedName"
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var host_capabilities_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-capabilities.schema.json",
	title: "Studio host capabilities",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"host",
		"protocolVersions",
		"ports",
		"capabilities"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "host-capabilities" },
		"host": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"version",
				"generation"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"generation": { "$ref": "common.schema.json#/$defs/revision" }
			}
		},
		"protocolVersions": {
			"type": "array",
			"minItems": 1,
			"maxItems": 20,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/semanticVersion" }
		},
		"ports": {
			"type": "array",
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"version",
					"operations"
				],
				"properties": {
					"id": { "$ref": "host-operations.schema.json#/$defs/portCapability" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"operations": {
						"description": "The operations this host actually implements, closed by the operation registry so a capability document cannot advertise an operation that is not on the wire.",
						"type": "array",
						"minItems": 1,
						"maxItems": 100,
						"uniqueItems": true,
						"items": { "$ref": "host-operations.schema.json#/$defs/operationCapability" }
					}
				}
			}
		},
		"capabilities": {
			"type": "array",
			"maxItems": 500,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": ["id", "version"],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"configuration": { "$ref": "common.schema.json#/$defs/jsonValue" }
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var host_error_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-error.schema.json",
	title: "Studio host port error",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"category",
		"message",
		"retryable"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "host-error" },
		"category": { "enum": [
			"invalid-request",
			"unauthenticated",
			"forbidden",
			"not-found",
			"conflict",
			"validation-failed",
			"incompatible",
			"limit-exceeded",
			"rate-limited",
			"unavailable",
			"cancelled",
			"internal"
		] },
		"correlationId": { "$ref": "common.schema.json#/$defs/stableId" },
		"message": { "$ref": "common.schema.json#/$defs/messageReference" },
		"retryable": { "type": "boolean" },
		"retryAfterMilliseconds": {
			"type": "integer",
			"minimum": 0,
			"maximum": 864e5
		},
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"diagnostics": {
			"type": "array",
			"maxItems": 1e3,
			"items": { "$ref": "common.schema.json#/$defs/diagnostic" }
		}
	},
	allOf: [{
		"if": {
			"properties": { "revision": {} },
			"required": ["revision"]
		},
		"then": { "properties": { "category": { "const": "conflict" } } }
	}, {
		"if": {
			"properties": { "retryAfterMilliseconds": {} },
			"required": ["retryAfterMilliseconds"]
		},
		"then": { "properties": {
			"category": { "enum": ["rate-limited", "unavailable"] },
			"retryable": { "const": true }
		} }
	}]
};
var host_operations_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-operations.schema.json",
	title: "Studio host port operation registry",
	description: "The closed registry binding every host port operation to its names: the wire operation a transport addresses, the typed method a client calls, and the capability identifier a host advertises. A host cannot publish a truthful capability document without it, because the vocabularies must map one to one. Adding an operation is an additive protocol change; renaming or removing one is breaking.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"operations"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "host-operations" },
		"operations": {
			"type": "array",
			"minItems": 1,
			"maxItems": 200,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"capability",
					"expectsRevision",
					"method",
					"mutating",
					"operation",
					"port",
					"portCapability",
					"required",
					"route"
				],
				"properties": {
					"capability": { "$ref": "#/$defs/operationCapability" },
					"expectsRevision": {
						"description": "The operation is concurrency-protected: the request envelope carries expectedRevision and a mismatch conflicts.",
						"type": "boolean"
					},
					"method": {
						"description": "The typed method name a client port interface exposes, which differs from the wire name where the wire spelling is not a valid identifier.",
						"type": "string",
						"pattern": "^[a-z][A-Za-z0-9]*(?![\\s\\S])",
						"maxLength": 100
					},
					"mutating": {
						"description": "The operation changes host state, so it is authorized, audited and idempotent when retried.",
						"type": "boolean"
					},
					"operation": { "$ref": "common.schema.json#/$defs/localName" },
					"port": { "$ref": "#/$defs/portName" },
					"portCapability": { "$ref": "#/$defs/portCapability" },
					"required": {
						"description": "The port must be present for an editable session; an absent optional port degrades with diagnostics.",
						"type": "boolean"
					},
					"route": { "$ref": "#/$defs/operationRoute" }
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	},
	$defs: {
		"operationCapability": {
			"description": "The capability identifier a host advertises for one port operation.",
			"enum": [
				"studio.operation/artifact.dependencies",
				"studio.operation/artifact.load",
				"studio.operation/artifact.publish",
				"studio.operation/artifact.save",
				"studio.operation/artifact.unpublish",
				"studio.operation/authoring.list-types",
				"studio.operation/authoring.plan-save",
				"studio.operation/authoring.resolve-target",
				"studio.operation/authoring.save-as-new-type",
				"studio.operation/authoring.save-item",
				"studio.operation/authoring.save-new-type-version",
				"studio.operation/authoring.start",
				"studio.operation/localization.messages",
				"studio.operation/media.abort-upload",
				"studio.operation/media.authorize-upload",
				"studio.operation/media.complete-upload",
				"studio.operation/media.get",
				"studio.operation/media.import-external",
				"studio.operation/media.list",
				"studio.operation/media.upload-status",
				"studio.operation/model.get",
				"studio.operation/model.list",
				"studio.operation/permission.explain",
				"studio.operation/permission.refresh",
				"studio.operation/preview.cancel",
				"studio.operation/preview.render",
				"studio.operation/recovery.discard",
				"studio.operation/recovery.load",
				"studio.operation/recovery.store",
				"studio.operation/resource.search",
				"studio.operation/telemetry.emit"
			]
		},
		"operationRoute": {
			"description": "The transport route segment addressing one port operation.",
			"enum": [
				"artifact/dependencies",
				"artifact/load",
				"artifact/publish",
				"artifact/save",
				"artifact/unpublish",
				"authoring/list-types",
				"authoring/plan-save",
				"authoring/resolve-target",
				"authoring/save-as-new-type",
				"authoring/save-item",
				"authoring/save-new-type-version",
				"authoring/start",
				"localization/messages",
				"media/abort-upload",
				"media/authorize-upload",
				"media/complete-upload",
				"media/get",
				"media/import-external",
				"media/list",
				"media/upload-status",
				"model/get",
				"model/list",
				"permission/explain",
				"permission/refresh",
				"preview/cancel",
				"preview/render",
				"recovery/discard",
				"recovery/load",
				"recovery/store",
				"resource/search",
				"telemetry/emit"
			]
		},
		"portCapability": {
			"description": "The capability identifier a host advertises for a whole port.",
			"enum": [
				"studio.port/artifact",
				"studio.port/authoring",
				"studio.port/localization",
				"studio.port/media",
				"studio.port/model",
				"studio.port/permission",
				"studio.port/preview",
				"studio.port/recovery",
				"studio.port/resource",
				"studio.port/telemetry"
			]
		},
		"portName": { "enum": [
			"artifact",
			"authoring",
			"localization",
			"media",
			"model",
			"permission",
			"preview",
			"recovery",
			"resource",
			"telemetry"
		] }
	}
};
var host_request_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-request.schema.json",
	title: "Studio host port request",
	description: "The body of one host port operation call: the argument the operation takes and the envelope every operation carries. A host validates this shape before dispatching, so a malformed envelope is refused as invalid-request rather than partially honoured.",
	type: "object",
	additionalProperties: false,
	required: ["context"],
	properties: {
		"arguments": {
			"description": "The operation argument. Absent for operations that take only the envelope.",
			"$ref": "common.schema.json#/$defs/jsonValue"
		},
		"context": { "$ref": "#/$defs/requestContext" }
	},
	$defs: { "requestContext": {
		"description": "The request envelope. Actor identity and authorization evidence are attached by the trusted transport and never appear here: a Studio-supplied actor value is display context, never authentication.",
		"type": "object",
		"additionalProperties": false,
		"required": [
			"operationId",
			"protocolVersion",
			"requestId",
			"resourceContextKey",
			"sessionGeneration"
		],
		"properties": {
			"expectedRevision": {
				"description": "The revision the caller believes is current. Required by every operation the registry marks expectsRevision; a mismatch conflicts and the host returns the safe current revision.",
				"$ref": "common.schema.json#/$defs/revision"
			},
			"idempotencyKey": {
				"description": "Present when a mutation may be retried. A host that has already accepted this key for this operation returns the original outcome rather than applying the mutation twice.",
				"$ref": "common.schema.json#/$defs/stableId"
			},
			"locale": {
				"description": "The locale for localized diagnostics. Absent means the session locale.",
				"$ref": "common.schema.json#/$defs/locale"
			},
			"operationId": {
				"description": "The capability identifier of the operation being invoked, closed by the operation registry.",
				"$ref": "host-operations.schema.json#/$defs/operationCapability"
			},
			"protocolVersion": {
				"description": "The negotiated wire version. A version the host does not support is refused as incompatible before any work.",
				"$ref": "common.schema.json#/$defs/semanticVersion"
			},
			"requestId": {
				"description": "Unique per call, used for correlation. It never identifies the actor.",
				"$ref": "common.schema.json#/$defs/stableId"
			},
			"resourceContextKey": {
				"description": "The opaque, non-secret, non-bearer context key. The host resolves and verifies the canonical context from this key rather than trusting client-supplied scope values; a stale, altered or cross-session key is rejected without disclosing private resource existence.",
				"$ref": "common.schema.json#/$defs/stableId"
			},
			"sessionGeneration": {
				"description": "The generation the session was opened at. A superseded generation is refused, because a permission or context change mints a new one.",
				"$ref": "common.schema.json#/$defs/revision"
			},
			"traceContext": {
				"description": "Trace correlation permitted by privacy policy. It carries no actor identity, credential or private resource value.",
				"type": "object",
				"maxProperties": 10,
				"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
				"additionalProperties": {
					"type": "string",
					"maxLength": 200
				}
			}
		}
	} }
};
var host_result_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-result.schema.json",
	title: "Studio host port result",
	description: "The body a host returns when a port operation succeeds. A failure is never expressed here: it carries the canonical host error document instead, so a client distinguishes outcomes by shape rather than by guessing from a status code.",
	type: "object",
	additionalProperties: false,
	required: ["value"],
	properties: {
		"revision": {
			"description": "The accepted resource revision. Every operation the registry marks expectsRevision returns the revision it advanced to, so a client never re-reads to learn what it just wrote.",
			"$ref": "common.schema.json#/$defs/revision"
		},
		"value": {
			"description": "The normalized operation result. Operations that answer with nothing return null rather than omitting the member, so absence is explicit.",
			"$ref": "common.schema.json#/$defs/jsonValue"
		}
	}
};
var host_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-vector.schema.json",
	title: "Studio canonical host conformance vector",
	description: "One canonical host-port exchange: the host state a conforming implementation is seeded with, the request envelope and argument Studio sends, and either the accepted result or the exact error category the closed taxonomy requires. Every precondition is a condition a real host can reproduce - a seeded revision, a withheld permission, an unknown identifier, an unsupported wire version - so the corpus is replayable by any implementation in any language without executing Studio code.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"profile",
		"port",
		"operation",
		"given",
		"context",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "host-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"profile": {
			"description": "The conformance profile whose assertion set this vector belongs to.",
			"$ref": "common.schema.json#/$defs/qualifiedName"
		},
		"port": { "enum": [
			"artifact",
			"localization",
			"media",
			"model",
			"permission",
			"preview",
			"recovery",
			"resource",
			"telemetry"
		] },
		"operation": { "$ref": "common.schema.json#/$defs/localName" },
		"given": {
			"description": "The reproducible host state before the request. A conforming host seeds exactly this state; nothing here is a test double.",
			"type": "object",
			"additionalProperties": false,
			"required": ["artifacts", "permissions"],
			"properties": {
				"artifacts": {
					"description": "Artifact identities the host already stores, with the revision each is stored at.",
					"type": "array",
					"maxItems": 20,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"required": [
							"id",
							"kind",
							"revision"
						],
						"properties": {
							"id": { "$ref": "common.schema.json#/$defs/stableId" },
							"kind": { "enum": [
								"blueprint",
								"content-model",
								"entry"
							] },
							"revision": { "$ref": "common.schema.json#/$defs/revision" }
						}
					}
				},
				"permissions": {
					"description": "Operations the acting identity is authorized for. An operation absent here is withheld.",
					"type": "array",
					"maxItems": 50,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				},
				"sessionGeneration": {
					"description": "The host's live session generation. A request naming any other generation is stale.",
					"$ref": "common.schema.json#/$defs/revision"
				}
			}
		},
		"context": {
			"description": "The request envelope every port operation carries.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"operationId",
				"protocolVersion",
				"requestId",
				"resourceContextKey",
				"sessionGeneration"
			],
			"properties": {
				"expectedRevision": { "$ref": "common.schema.json#/$defs/revision" },
				"idempotencyKey": { "$ref": "common.schema.json#/$defs/stableId" },
				"locale": { "$ref": "common.schema.json#/$defs/locale" },
				"operationId": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"protocolVersion": {
					"description": "Deliberately looser than the negotiated wire version so a vector can carry a version the host must refuse.",
					"type": "string",
					"maxLength": 100
				},
				"requestId": {
					"description": "Deliberately looser than the canonical stable identifier so a vector can carry a structurally invalid envelope the host must refuse.",
					"type": "string",
					"maxLength": 240
				},
				"resourceContextKey": { "$ref": "common.schema.json#/$defs/stableId" },
				"sessionGeneration": { "$ref": "common.schema.json#/$defs/revision" }
			}
		},
		"argument": {
			"description": "The port argument, shaped by the operation. Absent for operations that take only the envelope.",
			"$ref": "common.schema.json#/$defs/jsonValue"
		},
		"expect": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome"],
			"properties": {
				"outcome": { "const": "result" },
				"revision": {
					"description": "The accepted revision the result carries. A mutation MUST advance it beyond the stored revision.",
					"$ref": "common.schema.json#/$defs/revision"
				},
				"revisionAdvances": {
					"description": "True when the operation mutates and the returned revision must differ from the stored one.",
					"type": "boolean"
				},
				"value": {
					"description": "The value shape the result carries.",
					"enum": [
						"artifact",
						"artifact-references",
						"content-model",
						"content-models",
						"media-asset",
						"media-page",
						"message-bundle",
						"null",
						"permission-explanation",
						"permission-snapshot",
						"recovery-envelope",
						"rendered",
						"search-page",
						"upload-accepted",
						"upload-grant"
					]
				}
			}
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome", "category"],
			"properties": {
				"outcome": { "const": "error" },
				"category": { "enum": [
					"cancelled",
					"conflict",
					"forbidden",
					"incompatible",
					"internal",
					"invalid-request",
					"limit-exceeded",
					"not-found",
					"rate-limited",
					"unauthenticated",
					"unavailable",
					"validation-failed"
				] },
				"retryable": {
					"description": "The retry classification the error MUST carry.",
					"type": "boolean"
				},
				"revision": {
					"description": "The safe current revision a conflict MUST return so the client can resolve without a second read.",
					"$ref": "common.schema.json#/$defs/revision"
				},
				"messageMustNotContain": {
					"description": "Values the user-facing message MUST NOT echo, so a rejection never discloses private resource existence or request internals.",
					"type": "array",
					"minItems": 1,
					"maxItems": 10,
					"items": {
						"type": "string",
						"minLength": 1,
						"maxLength": 200
					}
				}
			}
		}] }
	}
};
var host_sequence_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/host-sequence-vector.schema.json",
	title: "Studio canonical host sequence conformance vector",
	description: "A deterministic sequence of host-port invocations, settlements, logical-clock advances and renderer completions. Every stateful precondition is bounded JSON so another runtime can reproduce retries, rate-limit windows and in-flight cancellation without wall-clock sleeps or executable fixture callbacks.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"profile",
		"assertions",
		"idempotencyPolicy",
		"given",
		"steps",
		"expectFinal"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "host-sequence-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"profile": { "const": "studio.profile/host-baseline-v2" },
		"assertions": {
			"type": "array",
			"minItems": 1,
			"maxItems": 12,
			"uniqueItems": true,
			"items": { "$ref": "#/$defs/assertion" }
		},
		"idempotencyPolicy": { "$ref": "#/$defs/idempotencyPolicy" },
		"given": { "$ref": "#/$defs/given" },
		"steps": {
			"type": "array",
			"minItems": 2,
			"maxItems": 24,
			"items": { "oneOf": [
				{ "$ref": "#/$defs/invokeStep" },
				{ "$ref": "#/$defs/settleStep" },
				{ "$ref": "#/$defs/advanceClockStep" },
				{ "$ref": "#/$defs/releasePreviewRenderStep" }
			] }
		},
		"expectFinal": { "$ref": "#/$defs/finalState" }
	},
	$defs: {
		"assertion": { "enum": [
			"operation-id-mismatch-refusal",
			"idempotent-in-flight-coalescing",
			"idempotent-completed-replay",
			"idempotency-changed-argument-refusal",
			"idempotency-changed-context-refusal",
			"idempotency-resource-scope-separation",
			"canonical-number-equivalence",
			"failed-attempt-retry",
			"fixed-window-rate-limit",
			"fixed-window-reset",
			"in-flight-preview-cancellation",
			"cross-context-cancellation-isolation",
			"late-preview-result-discard"
		] },
		"idempotencyPolicy": {
			"description": "The exact map key and canonical intent preimage used by this profile. Scope fields select an accepted record; the argument and listed semantic context fields form its canonical JSON fingerprint. Optional semantic fields that are absent are omitted, not serialized as null. Canonical JSON applies its number grammar, including normalization of negative zero to zero. Per-attempt request and trace correlation never affect intent.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"scopeFields",
				"argumentCanonicalization",
				"intentContextFields",
				"absentOptionalFields",
				"numberNormalization",
				"excludedContextFields"
			],
			"properties": {
				"scopeFields": { "const": [
					"idempotencyKey",
					"operationId",
					"resourceContextKey",
					"sessionGeneration"
				] },
				"argumentCanonicalization": { "const": "canonical-json" },
				"intentContextFields": { "const": [
					"expectedRevision",
					"locale",
					"protocolVersion"
				] },
				"absentOptionalFields": { "const": "omit" },
				"numberNormalization": { "const": "canonical-json" },
				"excludedContextFields": { "const": ["requestId", "traceContext"] }
			}
		},
		"port": { "enum": [
			"artifact",
			"localization",
			"media",
			"model",
			"permission",
			"preview",
			"recovery",
			"resource",
			"telemetry"
		] },
		"artifactSeed": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"kind",
				"revision",
				"status"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"kind": { "enum": [
					"blueprint",
					"content-model",
					"entry"
				] },
				"revision": { "$ref": "common.schema.json#/$defs/revision" },
				"status": { "enum": [
					"archived",
					"draft",
					"in-review",
					"published",
					"retired"
				] }
			},
			"allOf": [{
				"if": {
					"properties": { "kind": { "const": "entry" } },
					"required": ["kind"]
				},
				"then": { "properties": { "status": { "enum": [
					"archived",
					"draft",
					"in-review",
					"published"
				] } } },
				"else": { "properties": { "status": { "enum": [
					"draft",
					"published",
					"retired"
				] } } }
			}]
		},
		"rateLimit": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"operationId",
				"maximumRequests",
				"windowMilliseconds",
				"retryAfterMilliseconds"
			],
			"properties": {
				"operationId": { "$ref": "host-operations.schema.json#/$defs/operationCapability" },
				"maximumRequests": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e3
				},
				"windowMilliseconds": {
					"type": "integer",
					"minimum": 1,
					"maximum": 864e5
				},
				"retryAfterMilliseconds": {
					"description": "The retry delay at logical time zero after the fixed-window bound is reached. It equals the initial window duration.",
					"type": "integer",
					"minimum": 1,
					"maximum": 864e5
				}
			}
		},
		"given": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"artifacts",
				"permissions",
				"sessionGeneration"
			],
			"properties": {
				"artifacts": {
					"type": "array",
					"maxItems": 20,
					"items": { "$ref": "#/$defs/artifactSeed" }
				},
				"permissions": {
					"type": "array",
					"maxItems": 50,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				},
				"rateLimits": {
					"type": "array",
					"maxItems": 20,
					"items": { "$ref": "#/$defs/rateLimit" }
				},
				"sessionGeneration": { "$ref": "common.schema.json#/$defs/revision" }
			}
		},
		"requestContext": {
			"description": "The canonical host request envelope. Malformed single exchanges remain in the original host corpus; an intentional registered-capability mismatch is an executable invalid-request assertion here.",
			"$ref": "host-request.schema.json#/$defs/requestContext"
		},
		"resultExpectation": {
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome"],
			"properties": {
				"outcome": { "const": "result" },
				"revisionAdvancesFrom": { "$ref": "common.schema.json#/$defs/revision" },
				"sameAs": { "$ref": "common.schema.json#/$defs/stableId" },
				"value": { "enum": ["null", "rendered"] }
			}
		},
		"errorExpectation": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"outcome",
				"category",
				"retryable"
			],
			"properties": {
				"outcome": { "const": "error" },
				"category": { "enum": [
					"cancelled",
					"conflict",
					"forbidden",
					"incompatible",
					"internal",
					"invalid-request",
					"limit-exceeded",
					"not-found",
					"rate-limited",
					"unauthenticated",
					"unavailable",
					"validation-failed"
				] },
				"retryable": { "type": "boolean" },
				"retryAfterMilliseconds": {
					"type": "integer",
					"minimum": 0,
					"maximum": 864e5
				}
			}
		},
		"expectation": { "oneOf": [{ "$ref": "#/$defs/resultExpectation" }, { "$ref": "#/$defs/errorExpectation" }] },
		"invokeStep": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"action",
				"id",
				"port",
				"operation",
				"context",
				"completion"
			],
			"properties": {
				"action": { "const": "invoke" },
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"port": { "$ref": "#/$defs/port" },
				"operation": { "$ref": "common.schema.json#/$defs/localName" },
				"context": { "$ref": "#/$defs/requestContext" },
				"argument": { "$ref": "common.schema.json#/$defs/jsonValue" },
				"completion": { "enum": ["pending", "settled"] },
				"expect": { "$ref": "#/$defs/expectation" }
			},
			"allOf": [{
				"if": {
					"properties": { "completion": { "const": "settled" } },
					"required": ["completion"]
				},
				"then": {
					"properties": { "expect": { "$ref": "#/$defs/expectation" } },
					"required": ["expect"]
				},
				"else": { "not": { "required": ["expect"] } }
			}, {
				"if": {
					"properties": {
						"port": { "const": "preview" },
						"operation": { "const": "render" }
					},
					"required": ["port", "operation"]
				},
				"then": {
					"properties": { "argument": { "$ref": "preview-message.schema.json#/$defs/render" } },
					"required": ["argument"]
				}
			}]
		},
		"settleStep": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"action",
				"id",
				"invocation",
				"expect"
			],
			"properties": {
				"action": { "const": "settle" },
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"invocation": { "$ref": "common.schema.json#/$defs/stableId" },
				"expect": { "$ref": "#/$defs/expectation" }
			}
		},
		"advanceClockStep": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"action",
				"id",
				"milliseconds"
			],
			"properties": {
				"action": { "const": "advance-clock" },
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"milliseconds": {
					"type": "integer",
					"minimum": 1,
					"maximum": 864e5
				}
			}
		},
		"releasePreviewRenderStep": {
			"description": "A deterministic renderer completion injected after a prior preview.render invocation. It is a harness precondition, not a host port or transport operation.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"action",
				"id",
				"invocation",
				"value"
			],
			"properties": {
				"action": { "const": "release-preview-render" },
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"invocation": { "$ref": "common.schema.json#/$defs/stableId" },
				"value": { "$ref": "preview-message.schema.json#/$defs/rendered" }
			}
		},
		"artifactFinalState": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"status",
				"revisionFrom"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"status": { "enum": [
					"archived",
					"draft",
					"in-review",
					"published",
					"retired"
				] },
				"revisionFrom": { "$ref": "common.schema.json#/$defs/stableId" }
			}
		},
		"recoveryFinalState": {
			"type": "object",
			"additionalProperties": false,
			"required": ["resourceContextKey", "value"],
			"properties": {
				"resourceContextKey": { "$ref": "common.schema.json#/$defs/stableId" },
				"value": { "$ref": "common.schema.json#/$defs/jsonValue" }
			}
		},
		"finalState": {
			"type": "object",
			"additionalProperties": false,
			"required": ["pendingPreviewRenders", "previewDeliveries"],
			"properties": {
				"artifacts": {
					"type": "array",
					"maxItems": 20,
					"items": { "$ref": "#/$defs/artifactFinalState" }
				},
				"recovery": {
					"type": "array",
					"maxItems": 20,
					"items": { "$ref": "#/$defs/recoveryFinalState" }
				},
				"pendingPreviewRenders": { "const": 0 },
				"previewDeliveries": {
					"type": "array",
					"maxItems": 20,
					"items": {
						"type": "string",
						"pattern": "^[a-f0-9]{64}(?![\\s\\S])"
					}
				}
			}
		}
	}
};
var inspector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/inspector.schema.json",
	title: "Studio inspector contribution",
	description: "The declarative payload behind an `inspector` plugin contribution: a panel an extension offers for inspecting or configuring the block types it declares. The declaration is inert data; whether its executable half runs, and in which realm, stays a host decision recorded in the plugin manifest.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"owner",
		"label",
		"blockTypes",
		"placement"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "inspector" },
		"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"blockTypes": {
			"description": "The block types this inspector applies to. It never sees a node of any other type.",
			"type": "array",
			"minItems": 1,
			"maxItems": 500,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
		},
		"placement": {
			"description": "Whether the panel augments the built-in inspector or replaces it for the declared block types. Replacement never removes the host's own policy and accessibility surfaces.",
			"enum": ["augment", "replace"]
		},
		"requiredCapability": {
			"description": "The capability the executable half requires. A declaration without one is inspectable but never executed.",
			"$ref": "common.schema.json#/$defs/qualifiedName"
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var media_asset_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/media-asset.schema.json",
	title: "Studio host-owned media asset",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"revision",
		"state",
		"mediaKind",
		"mediaType",
		"byteSize",
		"filename",
		"metadata"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "media-asset" },
		"id": {
			"description": "Host-assigned stable asset identity. Its presence does not grant access, readiness, publication, or delivery authority.",
			"$ref": "common.schema.json#/$defs/stableId"
		},
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"state": {
			"description": "Host lifecycle projection. An accepted stable asset can remain processing; every use and publication decision is host-policy gated.",
			"enum": [
				"processing",
				"ready",
				"rejected",
				"quarantined",
				"archived"
			]
		},
		"mediaKind": { "enum": [
			"image",
			"video",
			"audio",
			"document",
			"archive",
			"other"
		] },
		"mediaType": {
			"type": "string",
			"pattern": "^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+(?![\\s\\S])",
			"maxLength": 200
		},
		"byteSize": {
			"type": "integer",
			"minimum": 0,
			"maximum": 1099511627776
		},
		"filename": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"metadata": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"width": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e6
				},
				"height": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e6
				},
				"durationMilliseconds": {
					"type": "integer",
					"minimum": 0,
					"maximum": 864e6
				},
				"altText": {
					"type": "string",
					"maxLength": 5e3
				},
				"decorative": { "type": "boolean" },
				"caption": {
					"type": "string",
					"maxLength": 2e4
				},
				"credit": {
					"type": "string",
					"maxLength": 2e3
				},
				"license": {
					"type": "string",
					"maxLength": 500
				},
				"focalPoint": {
					"type": "object",
					"additionalProperties": false,
					"required": ["x", "y"],
					"properties": {
						"x": {
							"type": "number",
							"minimum": 0,
							"maximum": 1
						},
						"y": {
							"type": "number",
							"minimum": 0,
							"maximum": 1
						}
					}
				}
			}
		},
		"renditions": {
			"type": "array",
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"mediaType",
					"width",
					"height"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"mediaType": {
						"type": "string",
						"pattern": "^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+(?![\\s\\S])",
						"maxLength": 200
					},
					"width": {
						"type": "integer",
						"minimum": 1,
						"maximum": 1e6
					},
					"height": {
						"type": "integer",
						"minimum": 1,
						"maximum": 1e6
					}
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var media_reference_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/media-reference.schema.json",
	title: "Studio persisted media reference",
	description: "A small, usage-specific reference stored in an artifact. It contains no URL, binary data, storage path, credential, or host delivery authority.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"assetId",
		"usage",
		"accessibility"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "media-reference" },
		"assetId": { "$ref": "common.schema.json#/$defs/stableId" },
		"assetRevision": { "$ref": "common.schema.json#/$defs/revision" },
		"usage": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"renditionIntent": {
			"type": "object",
			"additionalProperties": false,
			"required": ["role"],
			"properties": {
				"role": { "$ref": "common.schema.json#/$defs/localName" },
				"fit": { "enum": [
					"contain",
					"cover",
					"fill",
					"scale-down"
				] },
				"preferredMediaTypes": {
					"type": "array",
					"maxItems": 10,
					"uniqueItems": true,
					"items": {
						"type": "string",
						"pattern": "^[a-z0-9!#$&^_.+-]+/[a-z0-9!#$&^_.+-]+(?![\\s\\S])",
						"maxLength": 200
					}
				}
			}
		},
		"focalPoint": {
			"type": "object",
			"additionalProperties": false,
			"required": ["x", "y"],
			"properties": {
				"x": {
					"type": "number",
					"minimum": 0,
					"maximum": 1
				},
				"y": {
					"type": "number",
					"minimum": 0,
					"maximum": 1
				}
			}
		},
		"cropIntent": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": [
				"mode",
				"width",
				"height"
			],
			"properties": {
				"mode": { "const": "aspect-ratio" },
				"width": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e4
				},
				"height": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e4
				}
			}
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"mode",
				"x",
				"y",
				"width",
				"height"
			],
			"properties": {
				"mode": { "const": "rectangle" },
				"x": {
					"type": "number",
					"minimum": 0,
					"maximum": 1
				},
				"y": {
					"type": "number",
					"minimum": 0,
					"maximum": 1
				},
				"width": {
					"type": "number",
					"exclusiveMinimum": 0,
					"maximum": 1
				},
				"height": {
					"type": "number",
					"exclusiveMinimum": 0,
					"maximum": 1
				}
			}
		}] },
		"accessibility": { "oneOf": [
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["mode", "altText"],
				"properties": {
					"mode": { "const": "informative" },
					"altText": {
						"type": "string",
						"minLength": 1,
						"maxLength": 5e3
					},
					"caption": {
						"type": "string",
						"maxLength": 2e4
					}
				}
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["mode"],
				"properties": { "mode": { "const": "decorative" } }
			},
			{
				"type": "object",
				"additionalProperties": false,
				"required": ["mode", "altFieldPath"],
				"properties": {
					"mode": { "const": "bound" },
					"altFieldPath": {
						"type": "array",
						"minItems": 1,
						"maxItems": 32,
						"items": { "$ref": "common.schema.json#/$defs/localName" }
					},
					"captionFieldPath": {
						"type": "array",
						"minItems": 1,
						"maxItems": 32,
						"items": { "$ref": "common.schema.json#/$defs/localName" }
					}
				}
			}
		] }
	}
};
var media_upload_grant_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/media-upload-grant.schema.json",
	title: "Studio media upload grant",
	description: "The host's authorization to transfer one upload. Bytes never cross the JSON port: the host issues a short-lived, single-purpose destination it controls and the client transfers directly to it, so custody, quotas and storage placement stay host-owned and a large body never traverses the port transport. A grant authorizes exactly the declared upload and expires; it is not a credential the client may reuse, cache, or apply to another upload.",
	type: "object",
	additionalProperties: false,
	required: [
		"expiresAt",
		"method",
		"plan",
		"uploadId",
		"url"
	],
	properties: {
		"expiresAt": {
			"description": "When the grant stops being honoured. A client that has not completed by then re-authorizes rather than retrying against a dead destination.",
			"$ref": "common.schema.json#/$defs/rfc3339Instant"
		},
		"headers": {
			"description": "Headers the client must send verbatim on the transfer. They carry no user credential and are never logged by the client.",
			"type": "object",
			"maxProperties": 20,
			"propertyNames": {
				"type": "string",
				"pattern": "^[A-Za-z][A-Za-z0-9-]*(?![\\s\\S])",
				"maxLength": 100
			},
			"additionalProperties": {
				"type": "string",
				"maxLength": 2e3
			}
		},
		"method": { "enum": ["POST", "PUT"] },
		"plan": {
			"description": "The bounded transfer plan the host derived from its policy. The client transfers within it and never negotiates a larger bound.",
			"type": "object",
			"additionalProperties": false,
			"required": ["maximumBytes", "resumable"],
			"properties": {
				"chunkBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 1073741824
				},
				"maximumBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"resumable": { "type": "boolean" }
			}
		},
		"uploadId": {
			"description": "The opaque host-issued upload identity used to complete or abort the transfer.",
			"$ref": "common.schema.json#/$defs/stableId"
		},
		"url": {
			"description": "The absolute https destination the host controls. It is never an author-supplied value and never a Studio-derived address.",
			"type": "string",
			"pattern": "^https://",
			"maxLength": 2e3
		}
	}
};
var media_upload_session_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/media-upload-session.schema.json",
	title: "Studio media upload session",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"request",
		"state",
		"progress"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "media-upload-session" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"request": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"filename",
				"mediaType",
				"byteSize",
				"purpose"
			],
			"properties": {
				"filename": {
					"type": "string",
					"minLength": 1,
					"maxLength": 255,
					"pattern": "^[^\\u0000-\\u001F\\u007F/\\\\]+(?![\\s\\S])"
				},
				"mediaType": {
					"type": "string",
					"pattern": "^[a-z0-9][a-z0-9!#$&^_.+-]*/[a-z0-9][a-z0-9!#$&^_.+-]*(?![\\s\\S])",
					"maxLength": 120
				},
				"byteSize": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"purpose": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"checksum": { "$ref": "common.schema.json#/$defs/integrity" }
			}
		},
		"plan": { "$ref": "#/$defs/plan" },
		"state": { "enum": [
			"requested",
			"authorized",
			"transferring",
			"verifying",
			"complete",
			"failed",
			"cancelled"
		] },
		"progress": {
			"type": "object",
			"additionalProperties": false,
			"required": ["transferredBytes", "totalBytes"],
			"properties": {
				"transferredBytes": {
					"type": "integer",
					"minimum": 0,
					"maximum": 1099511627776
				},
				"totalBytes": {
					"type": "integer",
					"minimum": 0,
					"maximum": 1099511627776
				}
			}
		},
		"asset": { "$ref": "#/$defs/acceptedAsset" },
		"failure": { "$ref": "common.schema.json#/$defs/diagnostic" }
	},
	allOf: [
		{
			"if": {
				"properties": { "state": { "const": "complete" } },
				"required": ["state"]
			},
			"then": {
				"properties": { "asset": { "$ref": "#/$defs/acceptedAsset" } },
				"required": ["asset"]
			}
		},
		{
			"if": {
				"properties": { "state": { "const": "failed" } },
				"required": ["state"]
			},
			"then": {
				"properties": { "failure": { "$ref": "common.schema.json#/$defs/diagnostic" } },
				"required": ["failure"]
			}
		},
		{
			"if": {
				"properties": { "state": { "enum": [
					"authorized",
					"transferring",
					"verifying"
				] } },
				"required": ["state"]
			},
			"then": {
				"properties": { "plan": { "$ref": "#/$defs/plan" } },
				"required": ["plan"]
			}
		},
		{
			"if": {
				"properties": { "state": { "const": "requested" } },
				"required": ["state"]
			},
			"then": { "not": { "required": ["asset"] } }
		}
	],
	$defs: {
		"acceptedAsset": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"revision",
				"state"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"revision": { "$ref": "common.schema.json#/$defs/revision" },
				"state": { "enum": [
					"processing",
					"ready",
					"rejected",
					"quarantined"
				] }
			}
		},
		"plan": {
			"type": "object",
			"additionalProperties": false,
			"required": ["maximumBytes", "resumable"],
			"properties": {
				"maximumBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"chunkBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 1073741824
				},
				"resumable": { "type": "boolean" }
			}
		}
	}
};
var media_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/media-vector.schema.json",
	title: "Studio canonical media policy vector",
	description: "One canonical upload-policy decision: a host-declared policy, an upload request, and either the deterministic policy-derived plan or a stable failure code, optionally extended with cancellation and retry legality for the media-upload-session state machine.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"policy",
		"request",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "media-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"policy": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"acceptedMediaTypes",
				"maximumBytes",
				"resumable"
			],
			"properties": {
				"acceptedMediaTypes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 100,
					"items": { "$ref": "#/$defs/mediaType" }
				},
				"chunkBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 1073741824
				},
				"maximumBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"resumable": { "type": "boolean" }
			}
		},
		"request": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"filename",
				"mediaType",
				"byteSize",
				"purpose"
			],
			"properties": {
				"filename": {
					"description": "Deliberately looser than the media-upload-session request shape so rejection vectors can carry filenames the canonical contract refuses.",
					"type": "string",
					"maxLength": 500
				},
				"mediaType": { "$ref": "#/$defs/mediaType" },
				"byteSize": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"purpose": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"checksum": { "$ref": "common.schema.json#/$defs/integrity" }
			}
		},
		"expect": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome", "plan"],
			"properties": {
				"outcome": { "const": "accepted" },
				"plan": { "$ref": "#/$defs/plan" }
			}
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome", "code"],
			"properties": {
				"outcome": { "const": "rejected" },
				"code": { "$ref": "#/$defs/failureCode" },
				"messageMustNotContain": {
					"description": "Raw request or policy values the user-facing failure message MUST NOT echo.",
					"type": "array",
					"minItems": 1,
					"maxItems": 10,
					"items": {
						"type": "string",
						"minLength": 1,
						"maxLength": 200
					}
				}
			}
		}] },
		"cancel": {
			"description": "Cancellation legality: the session state during which cancel() is issued and the resulting terminal state. Cancellation from an active state ends in cancelled; cancellation after completion is a no-op.",
			"type": "object",
			"additionalProperties": false,
			"required": ["during", "finalState"],
			"properties": {
				"during": { "enum": [
					"complete",
					"requested",
					"transferring",
					"verifying"
				] },
				"finalState": { "enum": ["cancelled", "complete"] }
			}
		},
		"retry": {
			"description": "Retry legality for a rejected request: retry is legal only from the failed state and always runs under a fresh session identity with the identical request.",
			"type": "object",
			"additionalProperties": false,
			"required": ["freshSession"],
			"properties": { "freshSession": { "const": true } }
		}
	},
	$defs: {
		"failureCode": { "enum": ["studio.media/upload-failed", "studio.media/upload-too-large"] },
		"mediaType": {
			"type": "string",
			"pattern": "^[a-z0-9][a-z0-9!#$&^_.+-]*/[a-z0-9][a-z0-9!#$&^_.+-]*(?![\\s\\S])",
			"maxLength": 120
		},
		"plan": {
			"type": "object",
			"additionalProperties": false,
			"required": ["maximumBytes", "resumable"],
			"properties": {
				"maximumBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"chunkBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 1073741824
				},
				"resumable": { "type": "boolean" }
			}
		}
	}
};
var migration_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/migration.schema.json",
	title: "Studio migration declaration",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"owner",
		"label",
		"artifactKinds",
		"sourceVersions",
		"targetVersion",
		"lossClassification"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "migration" },
		"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"artifactKinds": {
			"type": "array",
			"minItems": 1,
			"maxItems": 5,
			"uniqueItems": true,
			"items": { "enum": [
				"block-definition",
				"blueprint",
				"content-model",
				"entry",
				"theme"
			] }
		},
		"sourceVersions": { "$ref": "common.schema.json#/$defs/versionRange" },
		"targetVersion": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"lossClassification": { "enum": ["lossless", "lossy"] },
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var pattern_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/pattern.schema.json",
	title: "Studio composition pattern",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"revision",
		"owner",
		"label",
		"blockDependencies",
		"roots"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "pattern" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"blockDependencies": {
			"type": "array",
			"maxItems": 200,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"type",
					"version",
					"revision"
				],
				"properties": {
					"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"revision": { "$ref": "common.schema.json#/$defs/revision" },
					"integrity": { "$ref": "common.schema.json#/$defs/integrity" }
				}
			}
		},
		"roots": {
			"type": "array",
			"minItems": 1,
			"maxItems": 100,
			"items": { "$ref": "blueprint.schema.json#/$defs/node" }
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var plugin_manifest_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/plugin-manifest.schema.json",
	title: "Studio plugin manifest",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"owner",
		"label",
		"activation",
		"entryModules",
		"contributions",
		"requiredCapabilities",
		"optionalCapabilities",
		"dependencies",
		"permissions"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "plugin-manifest" },
		"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"activation": { "enum": ["declarative", "executable"] },
		"entryModules": {
			"type": "array",
			"maxItems": 10,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"realm",
					"path",
					"integrity"
				],
				"properties": {
					"realm": { "enum": [
						"application",
						"worker",
						"sandboxed-frame"
					] },
					"path": { "$ref": "common.schema.json#/$defs/packageRelativePath" },
					"integrity": { "$ref": "common.schema.json#/$defs/integrity" }
				}
			}
		},
		"contributions": {
			"type": "array",
			"maxItems": 5e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"kind",
					"id",
					"version",
					"resource",
					"integrity"
				],
				"properties": {
					"kind": { "enum": [
						"authoring-target",
						"block",
						"command",
						"design-vocabulary",
						"field-adapter",
						"inspector",
						"locale",
						"migration",
						"panel",
						"pattern",
						"renderer-capability",
						"test-fixture",
						"transform"
					] },
					"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"resource": { "$ref": "common.schema.json#/$defs/packageRelativePath" },
					"integrity": { "$ref": "common.schema.json#/$defs/integrity" },
					"executable": {
						"type": "boolean",
						"default": false
					}
				}
			}
		},
		"requiredCapabilities": {
			"type": "array",
			"maxItems": 100,
			"items": { "$ref": "#/$defs/capabilityRequirement" }
		},
		"optionalCapabilities": {
			"type": "array",
			"maxItems": 100,
			"items": { "$ref": "#/$defs/capabilityRequirement" }
		},
		"dependencies": {
			"type": "array",
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"versions",
					"optional"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"versions": { "$ref": "common.schema.json#/$defs/versionRange" },
					"optional": { "type": "boolean" }
				}
			}
		},
		"permissions": {
			"type": "array",
			"maxItems": 100,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
		},
		"locales": {
			"type": "array",
			"maxItems": 100,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/locale" }
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	},
	$defs: { "capabilityRequirement": {
		"type": "object",
		"additionalProperties": false,
		"required": ["id", "versions"],
		"properties": {
			"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
			"versions": { "$ref": "common.schema.json#/$defs/versionRange" }
		}
	} }
};
var preview_message_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/preview-message.schema.json",
	title: "Studio preview channel message",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"channelId",
		"sessionGeneration",
		"sequence",
		"type",
		"payload"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "preview-message" },
		"channelId": { "$ref": "common.schema.json#/$defs/stableId" },
		"sessionGeneration": { "$ref": "common.schema.json#/$defs/revision" },
		"sequence": {
			"type": "integer",
			"minimum": 0
		},
		"type": { "enum": [
			"studio.preview/activated",
			"studio.preview/dispose",
			"studio.preview/error",
			"studio.preview/measure",
			"studio.preview/measurements",
			"studio.preview/ready",
			"studio.preview/reload",
			"studio.preview/render",
			"studio.preview/rendered",
			"studio.preview/select",
			"studio.preview/teardown",
			"studio.preview/viewport"
		] },
		"payload": {
			"type": "object",
			"maxProperties": 1e3,
			"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
			"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
		}
	},
	allOf: [
		{
			"if": { "properties": { "type": { "const": "studio.preview/ready" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/ready" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/render" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/render" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/rendered" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/rendered" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/select" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/select" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/measure" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/measure" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/measurements" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/measurements" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/error" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/error" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/reload" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/reload" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/teardown" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/teardown" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/activated" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/activated" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/viewport" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/viewport" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.preview/dispose" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/dispose" } } }
		}
	],
	$defs: {
		"previewMarker": {
			"description": "A deterministic marker for one node in a canonical draft: the draft digest followed by its zero-based Blueprint preorder ordinal.",
			"type": "string",
			"pattern": "^studio\\.preview/node/[0-9a-f]{64}/(?:0|[1-9][0-9]{0,4})(?![\\s\\S])",
			"maxLength": 90
		},
		"ready": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"protocolVersion",
				"renderer",
				"viewports"
			],
			"properties": {
				"protocolVersion": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"renderer": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"viewports": {
					"type": "array",
					"maxItems": 20,
					"items": { "$ref": "common.schema.json#/$defs/localName" }
				}
			}
		},
		"render": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"artifactId",
				"draftDigest",
				"draftRevision",
				"requestId",
				"viewport"
			],
			"properties": {
				"artifactId": { "$ref": "common.schema.json#/$defs/stableId" },
				"draftDigest": {
					"type": "string",
					"pattern": "^[a-f0-9]{64}(?![\\s\\S])"
				},
				"draftRevision": { "$ref": "common.schema.json#/$defs/revision" },
				"requestId": {
					"$ref": "common.schema.json#/$defs/stableId",
					"description": "A session-unique render attempt identifier. Retries use a new identifier even when draft and viewport are unchanged."
				},
				"viewport": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"rendered": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"requestId",
				"draftDigest",
				"markers",
				"markerMap",
				"diagnostics"
			],
			"properties": {
				"draftDigest": {
					"type": "string",
					"pattern": "^[a-f0-9]{64}(?![\\s\\S])"
				},
				"requestId": {
					"$ref": "common.schema.json#/$defs/stableId",
					"description": "The exact render attempt this response settles."
				},
				"markers": {
					"type": "array",
					"maxItems": 1e5,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/previewMarker" }
				},
				"markerMap": {
					"type": "object",
					"maxProperties": 1e5,
					"propertyNames": { "$ref": "#/$defs/previewMarker" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/stableId" }
				},
				"diagnostics": {
					"type": "array",
					"maxItems": 1e4,
					"items": { "$ref": "common.schema.json#/$defs/diagnostic" }
				}
			}
		},
		"select": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"reveal": {
					"type": "boolean",
					"default": true
				}
			}
		},
		"measure": {
			"type": "object",
			"additionalProperties": false,
			"required": ["requestId", "markers"],
			"properties": {
				"requestId": {
					"$ref": "common.schema.json#/$defs/stableId",
					"description": "A session-unique measurement attempt identifier, never reused for another render or measurement."
				},
				"markers": {
					"type": "array",
					"minItems": 1,
					"maxItems": 1e3,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/previewMarker" }
				}
			}
		},
		"measurements": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"requestId",
				"draftDigest",
				"measurements",
				"unknown",
				"viewport"
			],
			"properties": {
				"requestId": { "$ref": "common.schema.json#/$defs/stableId" },
				"draftDigest": {
					"type": "string",
					"pattern": "^[a-f0-9]{64}(?![\\s\\S])"
				},
				"measurements": {
					"type": "object",
					"maxProperties": 1e3,
					"propertyNames": { "$ref": "#/$defs/previewMarker" },
					"additionalProperties": {
						"type": "array",
						"minItems": 1,
						"maxItems": 1e3,
						"items": { "$ref": "#/$defs/markerRect" }
					}
				},
				"unknown": {
					"type": "array",
					"maxItems": 1e3,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/previewMarker" }
				},
				"viewport": { "$ref": "#/$defs/viewportMetrics" }
			}
		},
		"markerRect": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"x",
				"y",
				"width",
				"height"
			],
			"properties": {
				"x": {
					"type": "number",
					"minimum": -1e8,
					"maximum": 1e8
				},
				"y": {
					"type": "number",
					"minimum": -1e8,
					"maximum": 1e8
				},
				"width": {
					"type": "number",
					"minimum": 0,
					"maximum": 1e8
				},
				"height": {
					"type": "number",
					"minimum": 0,
					"maximum": 1e8
				}
			}
		},
		"viewportMetrics": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"width",
				"height",
				"scrollX",
				"scrollY",
				"devicePixelRatio"
			],
			"properties": {
				"width": {
					"type": "number",
					"minimum": 0,
					"maximum": 1e8
				},
				"height": {
					"type": "number",
					"minimum": 0,
					"maximum": 1e8
				},
				"scrollX": {
					"type": "number",
					"minimum": -1e8,
					"maximum": 1e8
				},
				"scrollY": {
					"type": "number",
					"minimum": -1e8,
					"maximum": 1e8
				},
				"devicePixelRatio": {
					"type": "number",
					"exclusiveMinimum": 0,
					"maximum": 100
				}
			}
		},
		"error": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"code",
				"message",
				"retryable"
			],
			"properties": {
				"code": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"message": { "$ref": "common.schema.json#/$defs/messageReference" },
				"retryable": { "type": "boolean" },
				"correlationId": { "$ref": "common.schema.json#/$defs/stableId" }
			}
		},
		"reload": {
			"type": "object",
			"additionalProperties": false,
			"required": ["reason"],
			"properties": { "reason": { "$ref": "common.schema.json#/$defs/qualifiedName" } }
		},
		"teardown": {
			"type": "object",
			"additionalProperties": false,
			"required": ["reason"],
			"properties": { "reason": { "$ref": "common.schema.json#/$defs/qualifiedName" } }
		},
		"activated": {
			"type": "object",
			"additionalProperties": false,
			"required": ["interaction", "marker"],
			"properties": {
				"interaction": {
					"description": "How the author reached the region. The renderer reports intent, never raw input events.",
					"enum": [
						"activate",
						"context-menu",
						"focus"
					]
				},
				"marker": {
					"description": "A marker from the renderer's currently accepted inventory. The channel drops invented and stale markers.",
					"$ref": "#/$defs/previewMarker"
				}
			}
		},
		"viewport": {
			"description": "A semantic viewport role and explicit dimensions are alternatives, never a merge. Each branch is closed, so a payload naming both matches neither.",
			"oneOf": [{
				"type": "object",
				"additionalProperties": false,
				"required": ["viewport"],
				"properties": { "viewport": {
					"$ref": "common.schema.json#/$defs/localName",
					"description": "The theme-declared semantic viewport role to render at."
				} }
			}, {
				"type": "object",
				"additionalProperties": false,
				"minProperties": 1,
				"properties": {
					"height": {
						"description": "Bounded CSS-pixel height.",
						"type": "integer",
						"minimum": 240,
						"maximum": 1e4
					},
					"width": {
						"description": "Bounded CSS-pixel width.",
						"type": "integer",
						"minimum": 240,
						"maximum": 1e4
					}
				}
			}]
		},
		"dispose": {
			"type": "object",
			"additionalProperties": false,
			"required": ["reason"],
			"properties": {
				"draftDigest": {
					"description": "Revoke only the resources held for this render. Absent revokes every draft resource the renderer holds.",
					"type": "string",
					"pattern": "^[0-9a-f]{64}(?![\\s\\S])"
				},
				"reason": { "$ref": "common.schema.json#/$defs/qualifiedName" }
			}
		}
	}
};
var preview_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/preview-vector.schema.json",
	title: "Studio preview identity conformance vector",
	description: "One complete Blueprint draft, its exact render-attempt identity, and the SHA-256 plus deterministic marker inventory every implementation must reproduce under the preview identity profile.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"profile",
		"protocolVersion",
		"draft",
		"render",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "preview-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 1e3
		},
		"profile": { "const": "studio.profile/preview-identity-v1" },
		"protocolVersion": { "const": "0.1.0-draft.2" },
		"draft": { "$ref": "blueprint.schema.json" },
		"render": { "$ref": "preview-message.schema.json#/$defs/render" },
		"expect": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"draftDigest",
				"markers",
				"markerMap"
			],
			"properties": {
				"draftDigest": {
					"type": "string",
					"pattern": "^[0-9a-f]{64}(?![\\s\\S])"
				},
				"markers": {
					"type": "array",
					"maxItems": 1e5,
					"uniqueItems": true,
					"items": { "$ref": "preview-message.schema.json#/$defs/previewMarker" }
				},
				"markerMap": {
					"type": "object",
					"maxProperties": 1e5,
					"propertyNames": { "$ref": "preview-message.schema.json#/$defs/previewMarker" },
					"additionalProperties": { "$ref": "common.schema.json#/$defs/stableId" }
				}
			}
		}
	}
};
var renderer_web_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/renderer-web-vector.schema.json",
	title: "Studio renderer-web conformance vector",
	type: "object",
	additionalProperties: false,
	required: [
		"id",
		"coverage",
		"roots",
		"bindings",
		"media",
		"expect"
	],
	properties: {
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"coverage": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"blockTypes",
				"behaviors",
				"presentation",
				"security"
			],
			"properties": {
				"blockTypes": {
					"type": "array",
					"maxItems": 100,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				},
				"behaviors": {
					"type": "array",
					"maxItems": 50,
					"uniqueItems": true,
					"items": { "enum": [
						"accordion-native",
						"countdown",
						"dialog",
						"lightbox",
						"navigation-disclosure",
						"notice-dismiss",
						"popover",
						"slideshow",
						"tabs"
					] }
				},
				"presentation": {
					"type": "array",
					"maxItems": 50,
					"uniqueItems": true,
					"items": { "enum": [
						"alignment",
						"inverse",
						"markers",
						"motion",
						"position",
						"print",
						"responsive-visibility",
						"scrolling",
						"sizing",
						"spacing"
					] }
				},
				"security": {
					"type": "array",
					"maxItems": 50,
					"uniqueItems": true,
					"items": { "enum": [
						"active-media-deny",
						"blob-default-deny",
						"escaped-text",
						"safe-url-deny",
						"typed-data-fallback"
					] }
				}
			}
		},
		"context": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"allowBlobMedia": { "type": "boolean" },
				"scopedStyles": {
					"description": "Trusted structured host style input keyed by the exact Blueprint node ID.",
					"type": "object",
					"maxProperties": 100,
					"propertyNames": { "$ref": "common.schema.json#/$defs/stableId" },
					"additionalProperties": {
						"type": "object",
						"additionalProperties": false,
						"required": ["rules"],
						"properties": { "rules": {
							"type": "array",
							"maxItems": 100,
							"items": {
								"type": "object",
								"additionalProperties": false,
								"required": ["target", "declarations"],
								"properties": {
									"target": { "enum": [
										"action",
										"content",
										"heading",
										"media",
										"self"
									] },
									"declarations": {
										"type": "object",
										"maxProperties": 50,
										"propertyNames": { "enum": [
											"background-color",
											"border-color",
											"border-radius",
											"border-style",
											"border-width",
											"color",
											"font-family",
											"font-size",
											"font-style",
											"font-weight",
											"gap",
											"letter-spacing",
											"line-height",
											"margin-block",
											"margin-inline",
											"max-inline-size",
											"min-block-size",
											"opacity",
											"padding-block",
											"padding-inline",
											"text-align",
											"text-decoration",
											"text-transform"
										] },
										"additionalProperties": {
											"type": "string",
											"maxLength": 256,
											"pattern": "^(?:#[0-9A-Fa-f]{3,8}|-?[0-9]+(?:\\.[0-9]+)?(?:ch|em|rem|%|px)?|[a-z][a-z0-9 -]{0,126}|var\\(--studio-[a-z0-9-]{1,100}\\))$"
										}
									}
								}
							}
						} }
					}
				}
			}
		},
		"roots": {
			"type": "array",
			"minItems": 1,
			"maxItems": 100,
			"items": { "$ref": "blueprint.schema.json#/$defs/node" }
		},
		"bindings": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"nodeId",
					"port",
					"value"
				],
				"properties": {
					"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
					"port": { "$ref": "common.schema.json#/$defs/localName" },
					"value": { "$ref": "common.schema.json#/$defs/jsonValue" }
				}
			}
		},
		"media": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"assetId",
					"src",
					"altText"
				],
				"properties": {
					"assetId": { "$ref": "common.schema.json#/$defs/stableId" },
					"src": {
						"type": "string",
						"minLength": 1,
						"maxLength": 2048
					},
					"altText": {
						"type": "string",
						"maxLength": 5e3
					},
					"mediaType": {
						"type": "string",
						"maxLength": 255
					},
					"caption": {
						"type": "string",
						"maxLength": 2e4
					},
					"width": {
						"type": "integer",
						"minimum": 1,
						"maximum": 1e5
					},
					"height": {
						"type": "integer",
						"minimum": 1,
						"maximum": 1e5
					}
				}
			}
		},
		"expect": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"htmlContains",
				"htmlExcludes",
				"htmlBytes",
				"htmlSha256",
				"cssBytes",
				"cssContains",
				"cssSha256",
				"publicStyleAsset",
				"enhancements",
				"activationMarkers"
			],
			"properties": {
				"activationMarkers": {
					"description": "The complete renderer-emitted data-attribute vocabulary a public enhancement runtime is allowed to discover in this vector.",
					"type": "array",
					"maxItems": 100,
					"uniqueItems": true,
					"items": {
						"type": "string",
						"minLength": 12,
						"maxLength": 100,
						"pattern": "^data-studio-[a-z0-9]+(?:-[a-z0-9]+)*$"
					}
				},
				"htmlContains": {
					"type": "array",
					"maxItems": 100,
					"items": {
						"type": "string",
						"maxLength": 1e4
					}
				},
				"htmlExcludes": {
					"type": "array",
					"maxItems": 100,
					"items": {
						"type": "string",
						"maxLength": 1e4
					}
				},
				"htmlBytes": {
					"description": "Exact UTF-8 byte length of the canonical renderer HTML, closing activation-marker topology as wire output.",
					"type": "integer",
					"minimum": 1,
					"maximum": 1048576
				},
				"htmlSha256": {
					"description": "Lowercase SHA-256 of the exact canonical renderer HTML bytes.",
					"type": "string",
					"pattern": "^[a-f0-9]{64}$"
				},
				"cssContains": {
					"type": "array",
					"maxItems": 100,
					"items": {
						"type": "string",
						"maxLength": 1e4
					}
				},
				"cssBytes": {
					"description": "Exact UTF-8 byte length of the canonical compact renderer stylesheet.",
					"type": "integer",
					"minimum": 1,
					"maximum": 262144
				},
				"cssSha256": {
					"description": "Lowercase SHA-256 of the exact canonical renderer stylesheet bytes.",
					"type": "string",
					"pattern": "^[a-f0-9]{64}$"
				},
				"publicStyleAsset": { "$ref": "studio-browser-assets.schema.json#/$defs/publicStyleAsset" },
				"enhancements": {
					"type": "array",
					"maxItems": 100,
					"items": { "enum": [
						"chart",
						"countdown",
						"diagram",
						"dialog",
						"lightbox",
						"math",
						"motion",
						"navigation",
						"notice",
						"popover",
						"slideshow",
						"tabs"
					] }
				}
			}
		}
	}
};
var rich_text_projection_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/rich-text-projection.schema.json",
	title: "Studio rich-text renderer-conformance fixture",
	type: "object",
	additionalProperties: false,
	required: [
		"description",
		"document",
		"projection"
	],
	properties: {
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"document": { "$ref": "rich-text.schema.json" },
		"projection": {
			"type": "array",
			"maxItems": 1e5,
			"items": { "$ref": "#/$defs/blockProjection" }
		}
	},
	$defs: {
		"blockProjection": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"type",
				"text",
				"spans",
				"embeds"
			],
			"properties": {
				"type": { "enum": [
					"checklistItem",
					"codeBlock",
					"heading",
					"horizontalRule",
					"paragraph",
					"tableCell"
				] },
				"text": {
					"type": "string",
					"maxLength": 25e4
				},
				"spans": {
					"type": "array",
					"maxItems": 1e5,
					"items": { "$ref": "#/$defs/span" }
				},
				"embeds": {
					"type": "array",
					"maxItems": 1e5,
					"items": { "$ref": "#/$defs/embed" }
				}
			}
		},
		"span": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"start",
				"end",
				"marks"
			],
			"properties": {
				"start": {
					"type": "integer",
					"minimum": 0,
					"maximum": 25e4
				},
				"end": {
					"type": "integer",
					"minimum": 1,
					"maximum": 25e4
				},
				"marks": {
					"type": "array",
					"minItems": 1,
					"maxItems": 5,
					"uniqueItems": true,
					"items": { "enum": [
						"bold",
						"code",
						"highlight",
						"italic",
						"strike"
					] }
				}
			}
		},
		"embed": {
			"type": "object",
			"additionalProperties": false,
			"required": ["index", "kind"],
			"properties": {
				"index": {
					"type": "integer",
					"minimum": 0,
					"maximum": 25e4
				},
				"kind": { "enum": ["hardBreak"] }
			}
		}
	}
};
var provenance_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/provenance.schema.json",
	title: "Studio artifact provenance record",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"artifact",
		"chain"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "provenance" },
		"artifact": {
			"type": "object",
			"additionalProperties": false,
			"required": ["id", "revision"],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"revision": { "$ref": "common.schema.json#/$defs/revision" }
			}
		},
		"chain": {
			"type": "array",
			"minItems": 1,
			"maxItems": 1e4,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"origin",
					"toRevision",
					"recordedAt",
					"actor"
				],
				"properties": {
					"origin": { "enum": [
						"authoring",
						"import",
						"migration",
						"pattern",
						"plugin",
						"system"
					] },
					"fromRevision": { "$ref": "common.schema.json#/$defs/revision" },
					"toRevision": { "$ref": "common.schema.json#/$defs/revision" },
					"recordedAt": { "$ref": "common.schema.json#/$defs/rfc3339Instant" },
					"actor": {
						"type": "object",
						"additionalProperties": false,
						"required": ["id"],
						"properties": {
							"id": { "$ref": "common.schema.json#/$defs/stableId" },
							"displayName": {
								"type": "string",
								"minLength": 1,
								"maxLength": 200
							}
						}
					},
					"sessionId": { "$ref": "common.schema.json#/$defs/stableId" },
					"commandCount": {
						"type": "integer",
						"minimum": 0,
						"maximum": 1e5
					},
					"source": { "$ref": "common.schema.json#/$defs/artifactReference" },
					"migrationId": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var rich_text_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/rich-text.schema.json",
	title: "Studio portable rich text",
	$ref: "#/$defs/doc",
	$defs: {
		"doc": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type"],
			"properties": {
				"type": { "const": "doc" },
				"content": {
					"type": "array",
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/block" }
				}
			}
		},
		"block": { "oneOf": [
			{ "$ref": "#/$defs/paragraph" },
			{ "$ref": "#/$defs/heading" },
			{ "$ref": "#/$defs/blockquote" },
			{ "$ref": "#/$defs/bulletList" },
			{ "$ref": "#/$defs/orderedList" },
			{ "$ref": "#/$defs/horizontalRule" },
			{ "$ref": "#/$defs/checklist" },
			{ "$ref": "#/$defs/table" },
			{ "$ref": "#/$defs/callout" },
			{ "$ref": "#/$defs/codeBlock" }
		] },
		"paragraph": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type"],
			"properties": {
				"type": { "const": "paragraph" },
				"content": {
					"type": "array",
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/inline" }
				}
			}
		},
		"heading": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "attrs"],
			"properties": {
				"type": { "const": "heading" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["level"],
					"properties": { "level": { "enum": [
						2,
						3,
						4
					] } }
				},
				"content": {
					"type": "array",
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/inline" }
				}
			}
		},
		"blockquote": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "content"],
			"properties": {
				"type": { "const": "blockquote" },
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/block" }
				}
			}
		},
		"bulletList": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "content"],
			"properties": {
				"type": { "const": "bulletList" },
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/listItem" }
				}
			}
		},
		"orderedList": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "content"],
			"properties": {
				"type": { "const": "orderedList" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["start"],
					"properties": { "start": {
						"type": "integer",
						"minimum": 1,
						"maximum": 1e6
					} }
				},
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/listItem" }
				}
			}
		},
		"listItem": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "content"],
			"properties": {
				"type": { "const": "listItem" },
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/block" }
				}
			}
		},
		"horizontalRule": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type"],
			"properties": { "type": { "const": "horizontalRule" } }
		},
		"checklist": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "content"],
			"properties": {
				"type": { "const": "checklist" },
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 500,
					"items": { "$ref": "#/$defs/checklistItem" }
				}
			}
		},
		"checklistItem": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "attrs"],
			"properties": {
				"type": { "const": "checklistItem" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["checked", "level"],
					"properties": {
						"checked": { "type": "boolean" },
						"level": {
							"type": "integer",
							"minimum": 0,
							"maximum": 4
						}
					}
				},
				"content": {
					"type": "array",
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/inline" }
				}
			}
		},
		"table": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"type",
				"attrs",
				"content"
			],
			"properties": {
				"type": { "const": "table" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["header"],
					"properties": { "header": { "type": "boolean" } }
				},
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 200,
					"items": { "$ref": "#/$defs/tableRow" }
				}
			}
		},
		"tableRow": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "content"],
			"properties": {
				"type": { "const": "tableRow" },
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 50,
					"items": { "$ref": "#/$defs/tableCell" }
				}
			}
		},
		"tableCell": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type"],
			"properties": {
				"type": { "const": "tableCell" },
				"content": {
					"type": "array",
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/inline" }
				}
			}
		},
		"callout": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"type",
				"attrs",
				"content"
			],
			"properties": {
				"type": { "const": "callout" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["tone"],
					"properties": { "tone": { "enum": [
						"danger",
						"info",
						"success",
						"warning"
					] } }
				},
				"content": {
					"type": "array",
					"minItems": 1,
					"maxItems": 5e3,
					"items": { "$ref": "#/$defs/block" }
				}
			}
		},
		"codeBlock": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"type",
				"attrs",
				"text"
			],
			"properties": {
				"type": { "const": "codeBlock" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["language"],
					"properties": { "language": {
						"type": "string",
						"pattern": "^[A-Za-z0-9][A-Za-z0-9+_.#-]{0,63}$"
					} }
				},
				"text": {
					"type": "string",
					"maxLength": 25e4
				}
			}
		},
		"hardBreak": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type"],
			"properties": { "type": { "const": "hardBreak" } }
		},
		"text": {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "text"],
			"properties": {
				"type": { "const": "text" },
				"text": {
					"type": "string",
					"minLength": 1,
					"maxLength": 25e4
				},
				"marks": {
					"type": "array",
					"maxItems": 4,
					"items": { "$ref": "#/$defs/mark" }
				}
			}
		},
		"inline": { "oneOf": [{ "$ref": "#/$defs/text" }, { "$ref": "#/$defs/hardBreak" }] },
		"mark": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["type"],
			"properties": { "type": { "enum": [
				"bold",
				"code",
				"italic",
				"strike"
			] } }
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": ["type", "attrs"],
			"properties": {
				"type": { "const": "highlight" },
				"attrs": {
					"type": "object",
					"additionalProperties": false,
					"required": ["tone"],
					"properties": { "tone": { "enum": [
						"accent",
						"danger",
						"info",
						"success",
						"warning"
					] } }
				}
			}
		}] }
	}
};
var reusable_content_type_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/reusable-content-type.schema.json",
	title: "Studio host-owned reusable content type projection",
	description: "The host-facing definition that coordinates exact Model and Blueprint revisions. It is not a portable Studio artifact and never contains Entry values.",
	$ref: "#/$defs/definition",
	$defs: {
		"reference": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"id",
				"version",
				"revision"
			],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"revision": { "$ref": "common.schema.json#/$defs/revision" }
			}
		},
		"authoringPolicy": {
			"type": "object",
			"additionalProperties": false,
			"required": ["modes", "itemComposition"],
			"properties": {
				"modes": {
					"type": "array",
					"minItems": 1,
					"maxItems": 3,
					"uniqueItems": true,
					"items": { "enum": [
						"model",
						"blueprint",
						"content"
					] }
				},
				"itemComposition": { "enum": ["denied", "overrides"] }
			}
		},
		"definition": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contractVersion",
				"kind",
				"id",
				"version",
				"revision",
				"label",
				"status",
				"model",
				"blueprint",
				"authoringPolicy"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "reusable-content-type" },
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"revision": { "$ref": "common.schema.json#/$defs/revision" },
				"label": { "$ref": "common.schema.json#/$defs/messageReference" },
				"status": { "enum": [
					"draft",
					"published",
					"retired"
				] },
				"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"blueprint": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"authoringPolicy": { "$ref": "#/$defs/authoringPolicy" },
				"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
			}
		},
		"summary": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"reference",
				"label",
				"model",
				"blueprint"
			],
			"properties": {
				"reference": { "$ref": "#/$defs/reference" },
				"label": { "$ref": "common.schema.json#/$defs/messageReference" },
				"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"blueprint": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" }
			}
		},
		"listQuery": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"targetId",
				"resourceContext",
				"limit"
			],
			"properties": {
				"targetId": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
				"cursor": {
					"type": "string",
					"minLength": 1,
					"maxLength": 500
				},
				"limit": {
					"type": "integer",
					"minimum": 1,
					"maximum": 100
				},
				"search": {
					"type": "string",
					"maxLength": 500
				}
			}
		},
		"listPage": {
			"type": "object",
			"additionalProperties": false,
			"required": ["items"],
			"properties": {
				"items": {
					"type": "array",
					"maxItems": 100,
					"items": { "$ref": "#/$defs/summary" }
				},
				"nextCursor": {
					"type": "string",
					"minLength": 1,
					"maxLength": 500
				}
			}
		}
	}
};
var schema_profile_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/schema-profile.schema.json",
	title: "Studio Schema Profile meta-schema",
	allOf: [{ "$ref": "#/$defs/schema" }, {
		"type": "object",
		"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
		"required": ["type", "additionalProperties"],
		"properties": {
			"type": { "const": "object" },
			"additionalProperties": { "const": false }
		}
	}],
	$defs: {
		"schema": {
			"type": "object",
			"propertyNames": { "enum": [
				"$defs",
				"$ref",
				"$schema",
				"additionalProperties",
				"allOf",
				"anyOf",
				"const",
				"default",
				"dependentRequired",
				"description",
				"else",
				"enum",
				"examples",
				"exclusiveMaximum",
				"exclusiveMinimum",
				"if",
				"items",
				"maxItems",
				"maxLength",
				"maxProperties",
				"maximum",
				"minItems",
				"minLength",
				"minProperties",
				"minimum",
				"multipleOf",
				"not",
				"oneOf",
				"prefixItems",
				"properties",
				"propertyNames",
				"readOnly",
				"required",
				"then",
				"title",
				"type",
				"uniqueItems",
				"writeOnly"
			] },
			"properties": {
				"$defs": { "$ref": "#/$defs/schemaMap" },
				"$ref": {
					"type": "string",
					"maxLength": 500,
					"pattern": "^#(?:/(?:[A-Za-z0-9._!$&'()*+,;=:@-]|~[01])*)*(?![\\s\\S])"
				},
				"$schema": { "const": "https://json-schema.org/draft/2020-12/schema" },
				"additionalProperties": { "$ref": "#/$defs/subschema" },
				"allOf": { "$ref": "#/$defs/schemaArray" },
				"anyOf": { "$ref": "#/$defs/schemaArray" },
				"const": { "$ref": "#/$defs/jsonValue" },
				"default": { "$ref": "#/$defs/jsonValue" },
				"dependentRequired": {
					"type": "object",
					"maxProperties": 512,
					"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
					"additionalProperties": {
						"type": "array",
						"maxItems": 512,
						"uniqueItems": true,
						"items": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" }
					}
				},
				"description": {
					"type": "string",
					"maxLength": 1e4
				},
				"else": { "$ref": "#/$defs/subschema" },
				"enum": {
					"type": "array",
					"minItems": 1,
					"maxItems": 1024,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/jsonValue" }
				},
				"examples": {
					"type": "array",
					"maxItems": 100,
					"items": { "$ref": "#/$defs/jsonValue" }
				},
				"exclusiveMaximum": { "type": "number" },
				"exclusiveMinimum": { "type": "number" },
				"if": { "$ref": "#/$defs/subschema" },
				"items": { "$ref": "#/$defs/subschema" },
				"maxItems": {
					"type": "integer",
					"minimum": 0
				},
				"maxLength": {
					"type": "integer",
					"minimum": 0
				},
				"maxProperties": {
					"type": "integer",
					"minimum": 0
				},
				"maximum": { "type": "number" },
				"minItems": {
					"type": "integer",
					"minimum": 0
				},
				"minLength": {
					"type": "integer",
					"minimum": 0
				},
				"minProperties": {
					"type": "integer",
					"minimum": 0
				},
				"minimum": { "type": "number" },
				"multipleOf": {
					"type": "number",
					"exclusiveMinimum": 0
				},
				"not": { "$ref": "#/$defs/subschema" },
				"oneOf": { "$ref": "#/$defs/schemaArray" },
				"prefixItems": { "$ref": "#/$defs/schemaArray" },
				"properties": { "$ref": "#/$defs/schemaMap" },
				"propertyNames": { "$ref": "#/$defs/subschema" },
				"readOnly": { "type": "boolean" },
				"required": {
					"type": "array",
					"maxItems": 512,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" }
				},
				"then": { "$ref": "#/$defs/subschema" },
				"title": {
					"type": "string",
					"maxLength": 1e3
				},
				"type": { "oneOf": [{ "$ref": "#/$defs/typeName" }, {
					"type": "array",
					"minItems": 1,
					"maxItems": 7,
					"uniqueItems": true,
					"items": { "$ref": "#/$defs/typeName" }
				}] },
				"uniqueItems": { "type": "boolean" },
				"writeOnly": { "type": "boolean" }
			}
		},
		"schemaArray": {
			"type": "array",
			"minItems": 1,
			"maxItems": 64,
			"items": { "$ref": "#/$defs/subschema" }
		},
		"schemaMap": {
			"type": "object",
			"maxProperties": 512,
			"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
			"additionalProperties": { "$ref": "#/$defs/schema" }
		},
		"jsonValue": { "oneOf": [
			{ "type": "null" },
			{ "type": "boolean" },
			{ "type": "number" },
			{ "type": "string" },
			{
				"type": "array",
				"maxItems": 1e4,
				"items": { "$ref": "#/$defs/jsonValue" }
			},
			{
				"type": "object",
				"maxProperties": 1e3,
				"propertyNames": { "$ref": "common.schema.json#/$defs/safeJsonMemberName" },
				"additionalProperties": { "$ref": "#/$defs/jsonValue" }
			}
		] },
		"subschema": { "oneOf": [{ "type": "boolean" }, { "$ref": "#/$defs/schema" }] },
		"typeName": { "enum": [
			"array",
			"boolean",
			"integer",
			"null",
			"number",
			"object",
			"string"
		] },
		"limits": { "const": {
			"maxAlternatives": 64,
			"maxDescriptionLength": 1e4,
			"maxEnumMembers": 1024,
			"maxExamples": 100,
			"maxJsonDepth": 64,
			"maxJsonItems": 1e4,
			"maxJsonProperties": 1e3,
			"maxObjectKeyLength": 200,
			"maxPropertyNames": 512,
			"maxReferenceLength": 500,
			"maxReferences": 128,
			"maxSchemaBytes": 262144,
			"maxSchemaDepth": 32,
			"maxSchemaMapProperties": 512,
			"maxSchemaNodes": 1024,
			"maxTitleLength": 1e3
		} }
	}
};
var schema_profile_vector_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/schema-profile-vector.schema.json",
	title: "Studio property-schema profile conformance vector",
	description: "One portable admission or instance-validation assertion for studio.profile/schema-property. Rejection vectors deliberately carry schemas outside the profile, so the schema member is bounded JSON rather than a reference to the profile meta-schema.",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"description",
		"profile",
		"schema",
		"expect"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "schema-profile-vector" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"description": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500
		},
		"profile": { "const": "studio.profile/schema-property" },
		"boundary": { "$ref": "#/$defs/limitBoundary" },
		"schema": { "description": "The candidate schema. This is intentionally unconstrained so invalid-root and unsafe-member vectors remain expressible; the vector file itself remains bounded by the corpus size policy. Values JSON cannot represent are covered by implementation tests." },
		"expect": { "oneOf": [{
			"type": "object",
			"additionalProperties": false,
			"required": ["outcome", "instances"],
			"properties": {
				"outcome": { "const": "accepted" },
				"instances": {
					"type": "array",
					"minItems": 1,
					"maxItems": 50,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"required": ["value", "valid"],
						"properties": {
							"value": { "$ref": "common.schema.json#/$defs/jsonValue" },
							"valid": { "type": "boolean" },
							"diagnostic": { "$ref": "#/$defs/instanceDiagnostic" }
						},
						"allOf": [{
							"if": { "properties": { "valid": { "const": true } } },
							"then": { "properties": { "diagnostic": false } },
							"else": {
								"required": ["diagnostic"],
								"properties": { "diagnostic": { "$ref": "#/$defs/instanceDiagnostic" } }
							}
						}]
					}
				}
			}
		}, {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"outcome",
				"code",
				"schemaPath"
			],
			"properties": {
				"outcome": { "const": "rejected" },
				"code": { "enum": [
					"invalid-root",
					"unsupported-keyword",
					"invalid-keyword-value",
					"unsafe-member",
					"limit-exceeded",
					"invalid-reference",
					"recursive-schema"
				] },
				"schemaPath": { "$ref": "#/$defs/jsonPointer" }
			}
		}] }
	},
	$defs: {
		"limitBoundary": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"limit",
				"position",
				"value"
			],
			"properties": {
				"limit": { "enum": [
					"maxAlternatives",
					"maxDescriptionLength",
					"maxEnumMembers",
					"maxExamples",
					"maxJsonDepth",
					"maxJsonItems",
					"maxJsonProperties",
					"maxObjectKeyLength",
					"maxPropertyNames",
					"maxReferenceLength",
					"maxReferences",
					"maxSchemaBytes",
					"maxSchemaDepth",
					"maxSchemaMapProperties",
					"maxSchemaNodes",
					"maxTitleLength"
				] },
				"position": { "enum": ["at-limit", "over-limit"] },
				"value": {
					"type": "integer",
					"minimum": 1
				}
			}
		},
		"instanceDiagnostic": {
			"type": "object",
			"additionalProperties": false,
			"required": ["instancePath", "keyword"],
			"properties": {
				"instancePath": { "$ref": "#/$defs/jsonPointer" },
				"keyword": {
					"type": "string",
					"minLength": 1,
					"maxLength": 100,
					"pattern": "^[A-Za-z$][A-Za-z0-9$]*(?![\\s\\S])"
				}
			}
		},
		"jsonPointer": {
			"type": "string",
			"maxLength": 1e3,
			"pattern": "^(?:/(?:[^~\\u0000-\\u001F\\u007F]|~[01])*)*(?![\\s\\S])"
		}
	}
};
var studio_config_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-config.schema.json",
	title: "Studio resolved session configuration",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"protocolVersion",
		"sessionId",
		"sessionGeneration",
		"mode",
		"composite",
		"sessionState",
		"actor",
		"locale",
		"displayPreferences",
		"resourceContext",
		"permissions",
		"artifacts",
		"blocks",
		"plugins",
		"hostCapabilities",
		"limits",
		"features",
		"preview"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"protocolVersion": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"sessionId": { "$ref": "common.schema.json#/$defs/stableId" },
		"sessionGeneration": { "$ref": "common.schema.json#/$defs/revision" },
		"mode": { "enum": [
			"model",
			"blueprint",
			"content"
		] },
		"composite": { "enum": ["single", "hybrid"] },
		"sessionState": { "enum": ["editable", "read-only"] },
		"actor": {
			"type": "object",
			"additionalProperties": false,
			"required": ["id", "displayName"],
			"properties": {
				"id": { "$ref": "common.schema.json#/$defs/stableId" },
				"displayName": {
					"type": "string",
					"minLength": 1,
					"maxLength": 200
				}
			}
		},
		"locale": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"requested",
				"resolved",
				"fallbacks",
				"direction",
				"timeZone"
			],
			"properties": {
				"requested": { "$ref": "common.schema.json#/$defs/locale" },
				"resolved": { "$ref": "common.schema.json#/$defs/locale" },
				"fallbacks": {
					"type": "array",
					"maxItems": 10,
					"uniqueItems": true,
					"items": { "$ref": "common.schema.json#/$defs/locale" }
				},
				"direction": { "enum": ["ltr", "rtl"] },
				"timeZone": {
					"type": "string",
					"minLength": 1,
					"maxLength": 100
				}
			}
		},
		"displayPreferences": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"calendar",
				"numberingSystem",
				"hourCycle"
			],
			"properties": {
				"calendar": { "$ref": "common.schema.json#/$defs/localName" },
				"numberingSystem": { "$ref": "common.schema.json#/$defs/localName" },
				"hourCycle": { "enum": [
					"h11",
					"h12",
					"h23",
					"h24"
				] },
				"measurementSystem": { "enum": [
					"metric",
					"us",
					"uk"
				] }
			}
		},
		"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
		"permissions": {
			"type": "array",
			"maxItems": 500,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
		},
		"artifacts": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"model": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"blueprint": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" },
				"entry": { "$ref": "common.schema.json#/$defs/resolvedEntryReference" },
				"theme": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" }
			}
		},
		"plugins": {
			"type": "array",
			"maxItems": 100,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/lockedArtifactReference" }
		},
		"blocks": {
			"type": "array",
			"maxItems": 5e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"type",
					"version",
					"revision"
				],
				"properties": {
					"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"revision": { "$ref": "common.schema.json#/$defs/revision" },
					"integrity": { "$ref": "common.schema.json#/$defs/integrity" }
				}
			}
		},
		"hostCapabilities": { "$ref": "host-capabilities.schema.json" },
		"limits": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"maxNodes",
				"maxDepth",
				"maxSlotsPerNode",
				"maxChildrenPerSlot",
				"maxPropertyBytes",
				"maxExtensionBytes",
				"maxCommandBatch",
				"maxHistoryEntries",
				"maxRichTextBytes",
				"maxRichTextDepth",
				"maxPreviewRequestsPerMinute",
				"maxPreviewBytes",
				"maxMediaUploadBytes",
				"maxMediaBatch",
				"maxPluginCount",
				"maxContributionsPerPlugin",
				"maxLocaleBytes"
			],
			"properties": {
				"maxNodes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e5
				},
				"maxDepth": {
					"type": "integer",
					"minimum": 1,
					"maximum": 128
				},
				"maxSlotsPerNode": {
					"type": "integer",
					"minimum": 0,
					"maximum": 100
				},
				"maxChildrenPerSlot": {
					"type": "integer",
					"minimum": 0,
					"maximum": 1e4
				},
				"maxPropertyBytes": {
					"type": "integer",
					"minimum": 0,
					"maximum": 10485760
				},
				"maxExtensionBytes": {
					"type": "integer",
					"minimum": 0,
					"maximum": 10485760
				},
				"maxCommandBatch": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e4
				},
				"maxHistoryEntries": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e5
				},
				"maxRichTextBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 10485760
				},
				"maxRichTextDepth": {
					"type": "integer",
					"minimum": 1,
					"maximum": 128
				},
				"maxPreviewRequestsPerMinute": {
					"type": "integer",
					"minimum": 1,
					"maximum": 6e4
				},
				"maxPreviewBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 52428800
				},
				"maxMediaUploadBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1099511627776
				},
				"maxMediaBatch": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1e3
				},
				"maxPluginCount": {
					"type": "integer",
					"minimum": 0,
					"maximum": 100
				},
				"maxContributionsPerPlugin": {
					"type": "integer",
					"minimum": 0,
					"maximum": 5e3
				},
				"maxLocaleBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 104857600
				}
			}
		},
		"features": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"executablePlugins",
				"customInspectors",
				"externalMediaImport",
				"clipboardMediaUpload",
				"collaboration",
				"offlineRecovery"
			],
			"properties": {
				"executablePlugins": { "type": "boolean" },
				"customInspectors": { "type": "boolean" },
				"externalMediaImport": { "type": "boolean" },
				"clipboardMediaUpload": { "type": "boolean" },
				"collaboration": { "type": "boolean" },
				"offlineRecovery": { "type": "boolean" }
			}
		},
		"preview": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"enabled",
				"sameOriginRequired",
				"allowApproximateRenderer"
			],
			"properties": {
				"enabled": { "type": "boolean" },
				"sameOriginRequired": { "type": "boolean" },
				"allowApproximateRenderer": { "type": "boolean" },
				"initialViewport": { "$ref": "common.schema.json#/$defs/localName" }
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	},
	allOf: [{
		"if": {
			"properties": { "composite": { "const": "hybrid" } },
			"required": ["composite"]
		},
		"then": { "properties": { "mode": { "enum": ["blueprint", "content"] } } }
	}]
};
var studio_browser_assets_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-browser-assets.schema.json",
	title: "Studio prebuilt browser asset manifest",
	description: "Integrity, CSP, runtime, and public-renderer materialization metadata for Studio's host-neutral prebuilt authoring ESM and published-page enhancement IIFE surfaces.",
	type: "object",
	additionalProperties: false,
	required: [
		"kind",
		"schemaVersion",
		"assets",
		"module",
		"enhancementRuntime",
		"publicRenderer",
		"contentSecurityPolicy",
		"productionRuntime",
		"release"
	],
	properties: {
		"kind": { "const": "studio-browser-assets" },
		"schemaVersion": { "const": 1 },
		"assets": {
			"type": "array",
			"minItems": 1,
			"maxItems": 500,
			"allOf": [{
				"contains": {
					"type": "object",
					"propertyNames": { "enum": [
						"path",
						"role",
						"mediaType",
						"bytes",
						"budgetBytes",
						"contentHash",
						"integrity",
						"minified"
					] },
					"properties": { "role": { "const": "browser-module" } },
					"required": ["role"]
				},
				"minContains": 1,
				"maxContains": 1
			}, {
				"contains": {
					"type": "object",
					"propertyNames": { "enum": [
						"path",
						"role",
						"mediaType",
						"bytes",
						"budgetBytes",
						"contentHash",
						"integrity",
						"minified"
					] },
					"properties": { "role": { "const": "enhancement-runtime" } },
					"required": ["role"]
				},
				"minContains": 1,
				"maxContains": 1
			}],
			"items": { "$ref": "#/$defs/asset" }
		},
		"module": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"entryPoint",
				"format",
				"exports"
			],
			"properties": {
				"entryPoint": {
					"description": "Must equal the path of the one assets member whose role is browser-module; builders and consumers enforce this cross-member equality after schema validation.",
					"$ref": "#/$defs/path"
				},
				"format": { "const": "esm" },
				"exports": {
					"type": "array",
					"minItems": 16,
					"maxItems": 16,
					"uniqueItems": true,
					"prefixItems": [
						{ "const": "mountStudio" },
						{ "const": "mountStudioFromConfigElement" },
						{ "const": "autoMountStudio" },
						{ "const": "parseStudioDeploymentConfiguration" },
						{ "const": "resolveStudioDeploymentRuntime" },
						{ "const": "createBrowserHttpHostAdapter" },
						{ "const": "createCoreProductionBlockDefinitions" },
						{ "const": "createCoreProductionPatterns" },
						{ "const": "createStudioStandaloneRuntime" },
						{ "const": "defineKumweStudio" },
						{ "const": "defineKumweStudioContextual" },
						{ "const": "defineKumweStudioStandalone" },
						{ "const": "defineStudioBrowserElements" },
						{ "const": "mountStudioHosted" },
						{ "const": "mountStudioStandalone" },
						{ "const": "openContextualStudioSession" }
					],
					"items": false
				}
			}
		},
		"enhancementRuntime": {
			"description": "The one trusted public-page behavior file. Producer includes it only when renderer-web output requests at least one member of the closed family set; the file discovers renderer-emitted data attributes and is safe to include unconditionally.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"entryPoint",
				"format",
				"loading",
				"enhancements",
				"needSignal",
				"activation",
				"safeToIncludeUnconditionally",
				"noJavaScriptFallback",
				"contentSecurityPolicy"
			],
			"properties": {
				"entryPoint": { "$ref": "#/$defs/path" },
				"format": { "const": "iife" },
				"loading": { "const": "defer" },
				"enhancements": {
					"type": "array",
					"minItems": 8,
					"maxItems": 8,
					"uniqueItems": true,
					"prefixItems": [
						{ "const": "countdown" },
						{ "const": "dialog" },
						{ "const": "lightbox" },
						{ "const": "navigation" },
						{ "const": "notice" },
						{ "const": "popover" },
						{ "const": "slideshow" },
						{ "const": "tabs" }
					],
					"items": false
				},
				"needSignal": {
					"type": "object",
					"additionalProperties": false,
					"required": ["source", "rule"],
					"properties": {
						"source": { "const": "renderer-web.enhancements" },
						"rule": { "const": "closed-family-intersection-non-empty" }
					}
				},
				"activation": { "const": "renderer-data-attributes" },
				"safeToIncludeUnconditionally": { "const": true },
				"noJavaScriptFallback": { "const": "semantic-renderer-output" },
				"contentSecurityPolicy": { "const": "default-src 'none'; script-src 'self'; require-trusted-types-for 'script'; trusted-types 'none'" }
			}
		},
		"publicRenderer": {
			"description": "The language-neutral rule Producer and other server renderers use to materialize the exact canonical renderer-web CSS bytes without a host-selected minifier.",
			"type": "object",
			"additionalProperties": false,
			"required": ["style"],
			"properties": { "style": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"source",
					"materialization",
					"fileNameTemplate",
					"mediaType",
					"contentHashAlgorithm",
					"integrityAlgorithm",
					"outputSchema",
					"minified",
					"budgetBytes"
				],
				"properties": {
					"source": { "const": "renderer-web.css" },
					"materialization": { "const": "exact-utf8-bytes" },
					"fileNameTemplate": { "const": "studio-public-{{CONTENT_HASH_16}}.min.css" },
					"mediaType": { "const": "text/css" },
					"contentHashAlgorithm": { "const": "sha256" },
					"integrityAlgorithm": { "const": "sha256" },
					"outputSchema": { "const": "https://schemas.kumwe.org/studio/v1/studio-browser-assets.schema.json#/$defs/publicStyleAsset" },
					"minified": { "const": true },
					"budgetBytes": { "const": 262144 }
				}
			} }
		},
		"contentSecurityPolicy": { "$ref": "#/$defs/contentSecurityPolicy" },
		"productionRuntime": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"servingModel",
				"requires",
				"forbidden"
			],
			"properties": {
				"servingModel": { "const": "static-files" },
				"requires": {
					"type": "array",
					"maxItems": 0,
					"uniqueItems": true,
					"items": {
						"type": "string",
						"minLength": 1,
						"maxLength": 100
					}
				},
				"forbidden": {
					"type": "array",
					"minItems": 1,
					"maxItems": 20,
					"uniqueItems": true,
					"items": {
						"type": "string",
						"minLength": 1,
						"maxLength": 100
					}
				}
			}
		},
		"release": { "$ref": "#/$defs/release" }
	},
	$defs: {
		"release": {
			"description": "The exact coordinated Studio release identity copied into every deployment configuration served with this asset generation.",
			"type": "object",
			"additionalProperties": false,
			"required": ["version", "corpusManifestDigest"],
			"properties": {
				"version": {
					"type": "string",
					"pattern": "^(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)(?:-(?:beta|rc)\\.(?:0|[1-9][0-9]*))?$"
				},
				"corpusManifestDigest": {
					"type": "string",
					"pattern": "^sha256-[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=$"
				}
			}
		},
		"contentSecurityPolicy": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"profile",
				"headerTemplate",
				"styleNonce",
				"inertConfigurationScript"
			],
			"properties": {
				"profile": { "const": "same-origin-http" },
				"headerTemplate": { "const": "default-src 'none'; script-src 'self'; require-trusted-types-for 'script'; trusted-types lit-html; style-src 'self' 'nonce-{{STYLE_NONCE}}'; img-src 'self' data:; font-src 'self'; connect-src 'self'; media-src 'self'; worker-src 'none'; frame-src 'none'; manifest-src 'none'; object-src 'none'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'" },
				"styleNonce": {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"placeholder",
						"minimumEntropyBits",
						"scope"
					],
					"properties": {
						"placeholder": { "const": "{{STYLE_NONCE}}" },
						"minimumEntropyBits": { "const": 128 },
						"scope": { "const": "response" }
					}
				},
				"inertConfigurationScript": {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"element",
						"mediaType",
						"requiresHash",
						"requiresNonce"
					],
					"properties": {
						"element": { "const": "script" },
						"mediaType": { "const": "application/json" },
						"requiresHash": { "const": false },
						"requiresNonce": { "const": false }
					}
				}
			}
		},
		"path": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500,
			"pattern": "^(?!/)(?!.*(?:^|/)\\.\\.(?:/|$))(?!.*[\\\\?#])[A-Za-z0-9._/-]+$"
		},
		"publicStyleAsset": {
			"description": "The closed per-page delivery-manifest record for exact canonical renderer-web CSS materialized by Producer or another server renderer.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"path",
				"role",
				"mediaType",
				"bytes",
				"budgetBytes",
				"contentHash",
				"integrity",
				"minified"
			],
			"properties": {
				"path": {
					"type": "string",
					"minLength": 36,
					"maxLength": 500,
					"pattern": "^(?!/)(?!.*(?:^|/)\\.\\.(?:/|$))(?!.*[\\\\?#])(?:[A-Za-z0-9._-]+/)*studio-public-[a-f0-9]{16}\\.min\\.css$"
				},
				"role": { "const": "public-style" },
				"mediaType": { "const": "text/css" },
				"bytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 262144
				},
				"budgetBytes": { "const": 262144 },
				"contentHash": {
					"type": "string",
					"pattern": "^[a-f0-9]{64}$"
				},
				"integrity": {
					"type": "string",
					"pattern": "^sha256-[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=$"
				},
				"minified": { "const": true }
			}
		},
		"asset": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"path",
				"role",
				"mediaType",
				"bytes",
				"integrity"
			],
			"allOf": [{
				"if": {
					"properties": { "role": { "enum": ["browser-module", "enhancement-runtime"] } },
					"required": ["role"]
				},
				"then": {
					"properties": {
						"budgetBytes": {},
						"contentHash": {},
						"mediaType": { "const": "text/javascript" },
						"minified": {}
					},
					"required": [
						"budgetBytes",
						"contentHash",
						"minified"
					]
				}
			}, {
				"if": {
					"properties": { "mediaType": { "const": "text/javascript" } },
					"required": ["mediaType"]
				},
				"then": { "properties": { "role": { "enum": ["browser-module", "enhancement-runtime"] } } }
			}],
			"properties": {
				"path": { "$ref": "#/$defs/path" },
				"role": { "enum": [
					"browser-module",
					"enhancement-runtime",
					"license",
					"notice",
					"release-record",
					"documentation",
					"schema"
				] },
				"mediaType": { "enum": [
					"text/javascript",
					"text/plain",
					"text/markdown",
					"application/json"
				] },
				"bytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1073741824
				},
				"budgetBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 1073741824
				},
				"contentHash": {
					"type": "string",
					"pattern": "^[a-f0-9]{64}$"
				},
				"integrity": {
					"type": "string",
					"pattern": "^sha256-[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=$"
				},
				"minified": { "const": true }
			}
		}
	}
};
var studio_deployment_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-deployment.schema.json",
	title: "Studio browser deployment configuration",
	description: "A bounded, declarative browser bootstrap for one Studio mount, bound to the exact prebuilt browser release that consumes it. An omitted transport selects local standalone authoring; an HTTP transport names exact host routes but never grants server authority.",
	$ref: "#/$defs/configuration",
	$defs: {
		"mountSelector": {
			"type": "string",
			"minLength": 1,
			"maxLength": 500,
			"pattern": "^[^\\u0000-\\u001F\\u007F]+(?![\\s\\S])"
		},
		"endpointUrl": {
			"description": "A bounded HTTP(S) URL reference resolved against the containing document URL. Runtime validation rejects non-HTTP(S), credential-bearing, and fragment-bearing URLs.",
			"type": "string",
			"minLength": 1,
			"maxLength": 2048,
			"pattern": "^[^\\u0000-\\u0020\\u007F]+(?![\\s\\S])"
		},
		"headerName": {
			"type": "string",
			"minLength": 1,
			"maxLength": 100,
			"pattern": "^[!#$%&'*+.^_`|~0-9A-Za-z-]+(?![\\s\\S])"
		},
		"customAuthenticationHeaderName": {
			"description": "A custom authentication field that cannot impersonate bearer authentication or a transport-, browser-, proxy-, or forwarding-owned field.",
			"allOf": [{ "$ref": "#/$defs/headerName" }, {
				"type": "string",
				"not": { "anyOf": [
					{ "pattern": "^[Aa][Cc][Cc][Ee][Pp][Tt]$" },
					{ "pattern": "^[Aa][Cc][Cc][Ee][Ss][Ss]-[Cc][Oo][Nn][Tt][Rr][Oo][Ll]-" },
					{ "pattern": "^[Aa][Uu][Tt][Hh][Oo][Rr][Ii][Zz][Aa][Tt][Ii][Oo][Nn]$" },
					{ "pattern": "^[Cc][Oo][Nn][Nn][Ee][Cc][Tt][Ii][Oo][Nn]$" },
					{ "pattern": "^[Cc][Oo][Nn][Tt][Ee][Nn][Tt]-[Ll][Ee][Nn][Gg][Tt][Hh]$" },
					{ "pattern": "^[Cc][Oo][Nn][Tt][Ee][Nn][Tt]-[Tt][Yy][Pp][Ee]$" },
					{ "pattern": "^[Cc][Oo][Oo][Kk][Ii][Ee]$" },
					{ "pattern": "^[Dd][Aa][Tt][Ee]$" },
					{ "pattern": "^[Ee][Xx][Pp][Ee][Cc][Tt]$" },
					{ "pattern": "^[Ff][Oo][Rr][Ww][Aa][Rr][Dd][Ee][Dd]$" },
					{ "pattern": "^[Hh][Oo][Ss][Tt]$" },
					{ "pattern": "^[Kk][Ee][Ee][Pp]-[Aa][Ll][Ii][Vv][Ee]$" },
					{ "pattern": "^[Oo][Rr][Ii][Gg][Ii][Nn]$" },
					{ "pattern": "^[Pp][Rr][Oo][Xx][Yy]-" },
					{ "pattern": "^[Rr][Ee][Ff][Ee][Rr][Ee][Rr]$" },
					{ "pattern": "^[Ss][Ee][Cc]-" },
					{ "pattern": "^[Ss][Ee][Tt]-[Cc][Oo][Oo][Kk][Ii][Ee]$" },
					{ "pattern": "^[Tt][Ee]$" },
					{ "pattern": "^[Tt][Rr][Aa][Ii][Ll][Ee][Rr]$" },
					{ "pattern": "^[Tt][Rr][Aa][Nn][Ss][Ff][Ee][Rr]-[Ee][Nn][Cc][Oo][Dd][Ii][Nn][Gg]$" },
					{ "pattern": "^[Uu][Pp][Gg][Rr][Aa][Dd][Ee]$" },
					{ "pattern": "^[Uu][Ss][Ee][Rr]-[Aa][Gg][Ee][Nn][Tt]$" },
					{ "pattern": "^[Vv][Ii][Aa]$" },
					{ "pattern": "^[Xx]-[Ff][Oo][Rr][Ww][Aa][Rr][Dd][Ee][Dd]-" },
					{ "pattern": "^[Xx]-[Ss][Tt][Uu][Dd][Ii][Oo]-[Oo][Pp][Ee][Rr][Aa][Tt][Ii][Oo][Nn]$" }
				] }
			}]
		},
		"csrf": {
			"type": "object",
			"additionalProperties": false,
			"required": ["headerName", "token"],
			"properties": {
				"headerName": { "$ref": "#/$defs/customAuthenticationHeaderName" },
				"token": {
					"type": "string",
					"minLength": 1,
					"maxLength": 4096
				}
			}
		},
		"sameOriginSessionAuthentication": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"credentials",
				"csrf"
			],
			"properties": {
				"kind": { "const": "same-origin-session" },
				"credentials": { "const": "same-origin" },
				"csrf": { "$ref": "#/$defs/csrf" }
			}
		},
		"bearerTokenAuthentication": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"credentials",
				"token",
				"issuedAt",
				"expiresAt"
			],
			"properties": {
				"kind": { "const": "bearer-token" },
				"credentials": { "const": "omit" },
				"token": {
					"type": "string",
					"minLength": 1,
					"maxLength": 8192
				},
				"issuedAt": { "$ref": "common.schema.json#/$defs/rfc3339Instant" },
				"expiresAt": { "$ref": "common.schema.json#/$defs/rfc3339Instant" }
			}
		},
		"headerTokenAuthentication": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"credentials",
				"headerName",
				"token",
				"issuedAt",
				"expiresAt"
			],
			"properties": {
				"kind": { "const": "header-token" },
				"credentials": { "const": "omit" },
				"headerName": { "$ref": "#/$defs/customAuthenticationHeaderName" },
				"token": {
					"type": "string",
					"minLength": 1,
					"maxLength": 8192
				},
				"issuedAt": { "$ref": "common.schema.json#/$defs/rfc3339Instant" },
				"expiresAt": { "$ref": "common.schema.json#/$defs/rfc3339Instant" }
			}
		},
		"authentication": { "oneOf": [
			{ "$ref": "#/$defs/sameOriginSessionAuthentication" },
			{ "$ref": "#/$defs/bearerTokenAuthentication" },
			{ "$ref": "#/$defs/headerTokenAuthentication" }
		] },
		"singleEndpointRouting": {
			"type": "object",
			"additionalProperties": false,
			"required": ["kind", "endpoint"],
			"properties": {
				"kind": { "const": "single-endpoint" },
				"endpoint": { "$ref": "#/$defs/endpointUrl" }
			}
		},
		"operationEndpoints": {
			"type": "object",
			"minProperties": 2,
			"required": ["authoring/resolve-target", "authoring/start"],
			"propertyNames": { "$ref": "host-operations.schema.json#/$defs/operationRoute" },
			"properties": {
				"authoring/resolve-target": { "$ref": "#/$defs/endpointUrl" },
				"authoring/start": { "$ref": "#/$defs/endpointUrl" }
			},
			"additionalProperties": { "$ref": "#/$defs/endpointUrl" },
			"allOf": [
				{
					"if": {
						"type": "object",
						"propertyNames": {},
						"properties": { "authoring/save-item": {} },
						"required": ["authoring/save-item"]
					},
					"then": {
						"type": "object",
						"propertyNames": {},
						"properties": { "authoring/plan-save": {} },
						"required": ["authoring/plan-save"]
					}
				},
				{
					"if": {
						"type": "object",
						"propertyNames": {},
						"properties": { "authoring/save-new-type-version": {} },
						"required": ["authoring/save-new-type-version"]
					},
					"then": {
						"type": "object",
						"propertyNames": {},
						"properties": { "authoring/plan-save": {} },
						"required": ["authoring/plan-save"]
					}
				},
				{
					"if": {
						"type": "object",
						"propertyNames": {},
						"properties": { "authoring/save-as-new-type": {} },
						"required": ["authoring/save-as-new-type"]
					},
					"then": {
						"type": "object",
						"propertyNames": {},
						"properties": { "authoring/plan-save": {} },
						"required": ["authoring/plan-save"]
					}
				}
			]
		},
		"operationMapRouting": {
			"type": "object",
			"additionalProperties": false,
			"required": ["kind", "endpoints"],
			"properties": {
				"kind": { "const": "operation-map" },
				"endpoints": { "$ref": "#/$defs/operationEndpoints" }
			}
		},
		"routing": { "oneOf": [{ "$ref": "#/$defs/singleEndpointRouting" }, { "$ref": "#/$defs/operationMapRouting" }] },
		"standaloneTransport": {
			"type": "object",
			"additionalProperties": false,
			"required": ["kind"],
			"properties": { "kind": { "const": "standalone" } }
		},
		"httpTransport": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"routing",
				"authentication"
			],
			"properties": {
				"kind": { "const": "http" },
				"routing": { "$ref": "#/$defs/routing" },
				"authentication": { "$ref": "#/$defs/authentication" },
				"requestTimeoutMilliseconds": {
					"type": "integer",
					"minimum": 100,
					"maximum": 12e4,
					"default": 1e4
				},
				"maximumResponseBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 67108864,
					"default": 67108864
				}
			}
		},
		"transport": { "oneOf": [{ "$ref": "#/$defs/standaloneTransport" }, { "$ref": "#/$defs/httpTransport" }] },
		"contributionPayload": { "oneOf": [
			{ "$ref": "block-definition.schema.json" },
			{ "$ref": "pattern.schema.json" },
			{ "$ref": "field-adapter.schema.json" },
			{ "$ref": "inspector.schema.json" },
			{ "$ref": "design-vocabulary.schema.json" },
			{ "$ref": "migration.schema.json" }
		] },
		"contributionBundle": {
			"type": "object",
			"additionalProperties": false,
			"required": ["generation", "payloads"],
			"properties": {
				"generation": { "$ref": "common.schema.json#/$defs/revision" },
				"payloads": {
					"type": "array",
					"maxItems": 500,
					"items": { "$ref": "#/$defs/contributionPayload" }
				}
			}
		},
		"launch": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"targetId",
				"intent",
				"resourceContext",
				"start",
				"initialPresentation"
			],
			"properties": {
				"targetId": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"intent": { "$ref": "authoring-target.schema.json#/$defs/eligibility" },
				"resourceContext": { "$ref": "common.schema.json#/$defs/resourceContext" },
				"start": { "$ref": "authoring-session.schema.json#/$defs/startSource" },
				"initialPresentation": { "$ref": "authoring-target.schema.json#/$defs/presentationState" }
			}
		},
		"configuration": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"kind",
				"mount",
				"release"
			],
			"properties": {
				"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
				"kind": { "const": "studio-deployment" },
				"instanceId": { "$ref": "common.schema.json#/$defs/stableId" },
				"mount": { "$ref": "#/$defs/mountSelector" },
				"release": { "$ref": "studio-browser-assets.schema.json#/$defs/release" },
				"locale": { "$ref": "common.schema.json#/$defs/locale" },
				"launch": { "$ref": "#/$defs/launch" },
				"session": { "$ref": "studio-config.schema.json" },
				"contributions": { "$ref": "#/$defs/contributionBundle" },
				"transport": { "$ref": "#/$defs/transport" }
			},
			"allOf": [{
				"if": {
					"type": "object",
					"propertyNames": {},
					"required": ["transport"],
					"properties": { "transport": {
						"type": "object",
						"propertyNames": {},
						"required": ["kind"],
						"properties": { "kind": { "const": "http" } }
					} }
				},
				"then": {
					"type": "object",
					"propertyNames": {},
					"properties": {
						"launch": {},
						"locale": false,
						"session": {}
					},
					"required": ["launch", "session"]
				}
			}, {
				"if": {
					"type": "object",
					"propertyNames": {},
					"anyOf": [{ "not": {
						"type": "object",
						"propertyNames": {},
						"properties": { "transport": {} },
						"required": ["transport"]
					} }, {
						"type": "object",
						"propertyNames": {},
						"properties": { "transport": {
							"type": "object",
							"propertyNames": {},
							"required": ["kind"],
							"properties": { "kind": { "const": "standalone" } }
						} }
					}]
				},
				"then": {
					"type": "object",
					"propertyNames": {},
					"properties": {
						"contributions": false,
						"launch": false,
						"session": false
					}
				}
			}]
		}
	}
};
var studio_chart_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-chart.schema.json",
	title: "Studio canonical chart",
	type: "object",
	additionalProperties: false,
	required: [
		"type",
		"labels",
		"datasets"
	],
	properties: {
		"type": { "enum": [
			"bar",
			"doughnut",
			"line",
			"pie"
		] },
		"title": {
			"type": "string",
			"maxLength": 500
		},
		"labels": {
			"type": "array",
			"maxItems": 200,
			"items": {
				"type": "string",
				"maxLength": 500
			}
		},
		"datasets": {
			"type": "array",
			"minItems": 1,
			"maxItems": 20,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": ["label", "values"],
				"properties": {
					"label": {
						"type": "string",
						"maxLength": 500
					},
					"values": {
						"type": "array",
						"maxItems": 200,
						"items": {
							"type": "number",
							"minimum": -0x38d7ea4c68000,
							"maximum": 0x38d7ea4c68000
						}
					}
				}
			}
		}
	}
};
var studio_drawing_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-drawing.schema.json",
	title: "Studio canonical drawing",
	type: "object",
	additionalProperties: false,
	required: [
		"width",
		"height",
		"alt",
		"strokes"
	],
	properties: {
		"width": {
			"type": "integer",
			"minimum": 1,
			"maximum": 4096
		},
		"height": {
			"type": "integer",
			"minimum": 1,
			"maximum": 4096
		},
		"alt": {
			"type": "string",
			"minLength": 1,
			"maxLength": 5e3
		},
		"strokes": {
			"type": "array",
			"maxItems": 5e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"color",
					"width",
					"points"
				],
				"properties": {
					"color": {
						"type": "string",
						"pattern": "^(?:#[0-9A-Fa-f]{6}|[a-z][a-z0-9-]{0,62}/[a-z][a-z0-9-]{0,62})$",
						"maxLength": 127
					},
					"width": {
						"type": "number",
						"minimum": .25,
						"maximum": 64
					},
					"points": {
						"type": "array",
						"minItems": 1,
						"maxItems": 1e4,
						"items": {
							"type": "object",
							"additionalProperties": false,
							"required": ["x", "y"],
							"properties": {
								"x": {
									"type": "number",
									"minimum": 0,
									"maximum": 4096
								},
								"y": {
									"type": "number",
									"minimum": 0,
									"maximum": 4096
								}
							}
						}
					}
				}
			}
		}
	}
};
var studio_money_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-money.schema.json",
	title: "Studio canonical money",
	type: "object",
	additionalProperties: false,
	required: ["amount", "currency"],
	properties: {
		"amount": {
			"type": "string",
			"pattern": "^-?(?:0|[1-9][0-9]{0,17})(?:\\.[0-9]{1,6})?$",
			"maxLength": 26
		},
		"currency": {
			"type": "string",
			"pattern": "^[A-Z]{3}$"
		}
	}
};
var studio_presentation_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-presentation.schema.json",
	title: "Studio presentation intent",
	type: "object",
	maxProperties: 12,
	additionalProperties: false,
	properties: {
		"align": { "enum": [
			"center",
			"end",
			"start",
			"stretch"
		] },
		"animation": { "enum": [
			"fade",
			"none",
			"parallax",
			"scale",
			"slide"
		] },
		"height": { "enum": [
			"auto",
			"content",
			"full",
			"viewport"
		] },
		"inverse": { "type": "boolean" },
		"margin": { "enum": [
			"comfortable",
			"compact",
			"none",
			"spacious"
		] },
		"marker": { "enum": [
			"check",
			"decimal",
			"disc",
			"none"
		] },
		"padding": { "enum": [
			"comfortable",
			"compact",
			"none",
			"spacious"
		] },
		"position": { "enum": [
			"flow",
			"relative",
			"sticky"
		] },
		"print": { "enum": [
			"hide",
			"only",
			"show"
		] },
		"scrolling": { "enum": [
			"auto",
			"clip",
			"snap",
			"visible"
		] },
		"visibility": {
			"type": "object",
			"maxProperties": 3,
			"additionalProperties": false,
			"properties": {
				"compact": { "enum": ["hidden", "visible"] },
				"expanded": { "enum": ["hidden", "visible"] },
				"medium": { "enum": ["hidden", "visible"] }
			}
		},
		"width": { "enum": [
			"auto",
			"content",
			"full"
		] }
	}
};
var studio_release_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-release.schema.json",
	title: "Studio coordinated release record",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"release",
		"packages",
		"browserArtifacts",
		"protocolVersion",
		"corpusManifestDigest",
		"claimedProfiles"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "studio-release" },
		"release": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"packages": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"@kumwe/studio-core",
				"@kumwe/studio-media",
				"@kumwe/studio-preview",
				"@kumwe/studio-protocol",
				"@kumwe/studio-renderer-web",
				"@kumwe/studio-rich-text",
				"@kumwe/studio",
				"@kumwe/studio-testkit"
			],
			"properties": {
				"@kumwe/studio-core": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio-media": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio-preview": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio-protocol": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio-renderer-web": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio-rich-text": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio": { "$ref": "common.schema.json#/$defs/semanticVersion" },
				"@kumwe/studio-testkit": { "$ref": "common.schema.json#/$defs/semanticVersion" }
			}
		},
		"browserArtifacts": {
			"description": "Stable locators for the prebuilt browser delivery surfaces. Exact filenames, bytes, content hashes, SRI values and budgets are authoritative in the named asset manifest; approved release metadata pins the archive bytes without creating a release-record/archive digest cycle.",
			"type": "object",
			"additionalProperties": false,
			"required": [
				"manifest",
				"authoringArchive",
				"enhancementRuntime"
			],
			"properties": {
				"manifest": {
					"type": "object",
					"additionalProperties": false,
					"required": ["name", "schema"],
					"properties": {
						"name": { "const": "studio-assets.json" },
						"schema": { "const": "https://schemas.kumwe.org/studio/v1/studio-browser-assets.schema.json" }
					}
				},
				"authoringArchive": {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"archiveStem",
						"assetRole",
						"loading"
					],
					"properties": {
						"archiveStem": {
							"type": "string",
							"pattern": "^studio-browser-(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)(?:-(?:beta|rc)\\.(?:0|[1-9][0-9]*))?$"
						},
						"assetRole": { "const": "browser-module" },
						"loading": { "const": "module" }
					}
				},
				"enhancementRuntime": {
					"type": "object",
					"additionalProperties": false,
					"required": [
						"assetRole",
						"loading",
						"package",
						"packageBasePath"
					],
					"properties": {
						"assetRole": { "const": "enhancement-runtime" },
						"loading": { "const": "defer" },
						"package": { "const": "@kumwe/studio-renderer-web" },
						"packageBasePath": { "const": "dist/browser/" }
					}
				}
			}
		},
		"protocolVersion": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"corpusManifestDigest": { "$ref": "common.schema.json#/$defs/integrity" },
		"claimedProfiles": {
			"type": "array",
			"maxItems": 32,
			"uniqueItems": true,
			"items": { "$ref": "common.schema.json#/$defs/qualifiedName" }
		}
	}
};
var studio_table_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/studio-table.schema.json",
	title: "Studio table document",
	type: "object",
	additionalProperties: false,
	required: ["columns", "rows"],
	properties: {
		"caption": {
			"type": "string",
			"maxLength": 500
		},
		"columns": {
			"type": "array",
			"minItems": 1,
			"maxItems": 50,
			"items": {
				"type": "string",
				"maxLength": 500
			}
		},
		"rows": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "array",
				"minItems": 1,
				"maxItems": 50,
				"items": {
					"type": "string",
					"maxLength": 5e3
				}
			}
		}
	}
};
var theme_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/theme.schema.json",
	title: "Studio theme design profile",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"id",
		"version",
		"revision",
		"owner",
		"label",
		"viewports",
		"designControls",
		"recipes",
		"renderers",
		"blockSupport"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "theme" },
		"id": { "$ref": "common.schema.json#/$defs/stableId" },
		"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
		"revision": { "$ref": "common.schema.json#/$defs/revision" },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"label": { "$ref": "common.schema.json#/$defs/messageReference" },
		"description": { "$ref": "common.schema.json#/$defs/messageReference" },
		"viewports": {
			"type": "array",
			"minItems": 1,
			"maxItems": 20,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"label",
					"order",
					"base",
					"previewWidth"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"order": {
						"type": "integer",
						"minimum": 0,
						"maximum": 1e3
					},
					"base": { "type": "boolean" },
					"previewWidth": {
						"type": "integer",
						"minimum": 240,
						"maximum": 1e4
					}
				}
			}
		},
		"designControls": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"kind",
					"label",
					"choices"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"kind": { "enum": [
						"color-role",
						"typography-role",
						"spacing-role",
						"size-role",
						"radius-role",
						"shadow-role",
						"motion-role",
						"layer-role",
						"enum",
						"boolean",
						"integer"
					] },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"description": { "$ref": "common.schema.json#/$defs/messageReference" },
					"choices": {
						"type": "array",
						"minItems": 1,
						"maxItems": 500,
						"items": {
							"type": "object",
							"additionalProperties": false,
							"required": ["id", "label"],
							"properties": {
								"id": { "$ref": "common.schema.json#/$defs/localName" },
								"label": { "$ref": "common.schema.json#/$defs/messageReference" },
								"deprecated": { "type": "boolean" }
							}
						}
					}
				}
			}
		},
		"recipes": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"blockType",
					"label",
					"designValues"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/localName" },
					"blockType": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"label": { "$ref": "common.schema.json#/$defs/messageReference" },
					"designValues": {
						"type": "object",
						"maxProperties": 100,
						"propertyNames": { "$ref": "common.schema.json#/$defs/localName" },
						"additionalProperties": { "$ref": "common.schema.json#/$defs/jsonValue" }
					}
				}
			}
		},
		"renderers": {
			"type": "array",
			"minItems": 1,
			"maxItems": 100,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"id",
					"version",
					"surfaces",
					"exactPreview"
				],
				"properties": {
					"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"version": { "$ref": "common.schema.json#/$defs/semanticVersion" },
					"surfaces": {
						"type": "array",
						"minItems": 1,
						"maxItems": 20,
						"uniqueItems": true,
						"items": { "enum": [
							"web",
							"email",
							"document",
							"native",
							"preview"
						] }
					},
					"exactPreview": { "type": "boolean" }
				}
			}
		},
		"blockSupport": {
			"type": "array",
			"maxItems": 5e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"type",
					"versions",
					"renderer"
				],
				"properties": {
					"type": { "$ref": "common.schema.json#/$defs/qualifiedName" },
					"versions": { "$ref": "common.schema.json#/$defs/versionRange" },
					"renderer": { "$ref": "common.schema.json#/$defs/qualifiedName" }
				}
			}
		},
		"aliases": {
			"type": "array",
			"maxItems": 1e3,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"required": [
					"kind",
					"from",
					"to",
					"equivalentMeaning"
				],
				"properties": {
					"kind": { "enum": [
						"viewport",
						"design-control",
						"choice",
						"recipe"
					] },
					"from": { "$ref": "common.schema.json#/$defs/localName" },
					"to": { "$ref": "common.schema.json#/$defs/localName" },
					"equivalentMeaning": {
						"type": "boolean",
						"const": true
					}
				}
			}
		},
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" }
	}
};
var unresolved_contribution_schema_default = {
	$schema: "https://json-schema.org/draft/2020-12/schema",
	$id: "https://schemas.kumwe.org/studio/v1/unresolved-contribution.schema.json",
	title: "Studio unresolved contribution",
	type: "object",
	additionalProperties: false,
	required: [
		"contractVersion",
		"kind",
		"reference",
		"reason"
	],
	properties: {
		"contractVersion": { "$ref": "common.schema.json#/$defs/contractVersion" },
		"kind": { "const": "unresolved-contribution" },
		"reference": {
			"type": "object",
			"additionalProperties": false,
			"required": [
				"contribution",
				"id",
				"version"
			],
			"properties": {
				"contribution": { "enum": [
					"block",
					"command",
					"design-vocabulary",
					"field-adapter",
					"inspector",
					"locale",
					"migration",
					"panel",
					"pattern",
					"renderer-capability",
					"transform"
				] },
				"id": { "$ref": "common.schema.json#/$defs/qualifiedName" },
				"version": { "$ref": "common.schema.json#/$defs/semanticVersion" }
			}
		},
		"reason": { "enum": [
			"incompatible",
			"not-installed",
			"owner-disabled",
			"owner-revoked"
		] },
		"owner": { "$ref": "common.schema.json#/$defs/ownerReference" },
		"affectedNodes": {
			"type": "array",
			"maxItems": 1e4,
			"items": { "$ref": "common.schema.json#/$defs/stableId" }
		},
		"diagnostics": {
			"type": "array",
			"maxItems": 1e3,
			"items": { "$ref": "common.schema.json#/$defs/diagnostic" }
		}
	}
};
// node_modules/@kumwe/studio-protocol/dist/schemas.js
var authoringHttpSchema = authoring_http_schema_default;
var authoringHttpVectorSchema = authoring_http_vector_schema_default;
var authoringMessageCatalogSchema = authoring_message_catalog_schema_default;
var authoringSaveSchema = authoring_save_schema_default;
var authoringSessionSchema = authoring_session_schema_default;
var authoringTargetSchema = authoring_target_schema_default;
var blockDefinitionSchema = block_definition_schema_default;
var bindingProjectionVectorSchema = binding_projection_vector_schema_default;
var authoringWebVectorSchema = authoring_web_vector_schema_default;
var blueprintSchema = blueprint_schema_default;
var commandSchema = command_schema_default;
var commandVectorSchema = command_vector_schema_default;
var commonSchema = common_schema_default;
var contentModelSchema = content_model_schema_default;
var corpusManifestSchema = corpus_manifest_schema_default;
var canonicalVectorSchema = canonical_vector_schema_default;
var designVocabularySchema = design_vocabulary_schema_default;
var entrySchema = entry_schema_default;
var fieldAdapterSchema = field_adapter_schema_default;
var hostCapabilitiesSchema = host_capabilities_schema_default;
var hostErrorSchema = host_error_schema_default;
var hostOperationsSchema = host_operations_schema_default;
var hostRequestSchema = host_request_schema_default;
var hostResultSchema = host_result_schema_default;
var hostVectorSchema = host_vector_schema_default;
var hostSequenceVectorSchema = host_sequence_vector_schema_default;
var inspectorSchema = inspector_schema_default;
var mediaAssetSchema = media_asset_schema_default;
var mediaReferenceSchema = media_reference_schema_default;
var mediaUploadGrantSchema = media_upload_grant_schema_default;
var mediaUploadSessionSchema = media_upload_session_schema_default;
var mediaVectorSchema = media_vector_schema_default;
var migrationSchema = migration_schema_default;
var patternSchema = pattern_schema_default;
var pluginManifestSchema = plugin_manifest_schema_default;
var previewMessageSchema = preview_message_schema_default;
var previewVectorSchema = preview_vector_schema_default;
var rendererWebVectorSchema = renderer_web_vector_schema_default;
var provenanceSchema = provenance_schema_default;
var richTextProjectionSchema = rich_text_projection_schema_default;
var richTextSchema = rich_text_schema_default;
var reusableContentTypeSchema = reusable_content_type_schema_default;
var schemaProfileSchema = schema_profile_schema_default;
var schemaProfileVectorSchema = schema_profile_vector_schema_default;
var studioConfigurationSchema = studio_config_schema_default;
var studioBrowserAssetsSchema = studio_browser_assets_schema_default;
var studioDeploymentSchema = studio_deployment_schema_default;
var studioChartSchema = studio_chart_schema_default;
var studioDrawingSchema = studio_drawing_schema_default;
var studioMoneySchema = studio_money_schema_default;
var studioPresentationSchema = studio_presentation_schema_default;
Object.freeze([
	commonSchema,
	authoringHttpSchema,
	authoringHttpVectorSchema,
	authoringMessageCatalogSchema,
	authoringSaveSchema,
	authoringSessionSchema,
	authoringTargetSchema,
	authoringWebVectorSchema,
	blockDefinitionSchema,
	bindingProjectionVectorSchema,
	blueprintSchema,
	commandSchema,
	commandVectorSchema,
	canonicalVectorSchema,
	contentModelSchema,
	corpusManifestSchema,
	designVocabularySchema,
	entrySchema,
	fieldAdapterSchema,
	hostOperationsSchema,
	hostCapabilitiesSchema,
	hostErrorSchema,
	hostRequestSchema,
	hostResultSchema,
	hostVectorSchema,
	hostSequenceVectorSchema,
	inspectorSchema,
	mediaAssetSchema,
	mediaReferenceSchema,
	mediaUploadGrantSchema,
	mediaUploadSessionSchema,
	mediaVectorSchema,
	migrationSchema,
	patternSchema,
	pluginManifestSchema,
	previewMessageSchema,
	previewVectorSchema,
	rendererWebVectorSchema,
	provenanceSchema,
	richTextProjectionSchema,
	richTextSchema,
	reusableContentTypeSchema,
	schemaProfileSchema,
	schemaProfileVectorSchema,
	studioBrowserAssetsSchema,
	studioConfigurationSchema,
	studioDeploymentSchema,
	studioChartSchema,
	studioDrawingSchema,
	studioMoneySchema,
	studioPresentationSchema,
	studio_release_schema_default,
	studio_table_schema_default,
	theme_schema_default,
	unresolved_contribution_schema_default
]);
// node_modules/@kumwe/studio-core/dist/commands.js
var StudioCommandError = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.name = `StudioCommandError`, this.code = e;
	}
};
function applyCommand(n, r) {
	if (r.artifactId !== n.id) throw new StudioCommandError(`node-not-found`, `Command targets ${r.artifactId}, not Blueprint ${n.id}.`);
	let i = cloneContractValue(n);
	if (r.type === `studio.command/batch`) for (let e of t$13(r.payload.operations)) applyOperation(i, e);
	else r.type === `studio.command/apply-pattern` ? p$12(i, r.payload) : r.type === `studio.command/reset-inherited-property` ? h$11(i, r.payload) : applyOperation(i, r);
	return i;
}
function t$13(e) {
	if (e.length === 0 || e.length > 100) throw new StudioCommandError(`invalid-batch`, `A batch must contain between 1 and 100 operations, not ${e.length}.`);
	for (let t of e) {
		let e = t.type;
		if (e === `studio.command/batch` || e === `studio.command/apply-pattern` || e === `studio.command/reset-inherited-property`) throw new StudioCommandError(`invalid-batch`, `A batch cannot contain a ${e.slice(e.indexOf(`/`) + 1)} operation.`);
	}
	return e;
}
function applyOperation(t, n) {
	switch (n.type) {
		case `studio.command/insert-node`:
		case `studio.command/restore-node`:
			d$11(t, n.payload.node), E$9(S$11(t, n.payload.destination), n.payload.destination.position, cloneContractValue(n.payload.node));
			break;
		case `studio.command/remove-node`: {
			let e = D$8(t.roots, n.payload.nodeId);
			if (e === void 0) throw O$7(n.payload.nodeId);
			e.collection.splice(e.index, 1), _$12(t, e);
			break;
		}
		case `studio.command/move-node`: {
			let e = D$8(t.roots, n.payload.nodeId);
			if (e === void 0) throw O$7(n.payload.nodeId);
			let r = n.payload.destination.parentNodeId;
			if (r === n.payload.nodeId || r !== void 0 && D$8([e.node], r) !== void 0) throw new StudioCommandError(`illegal-move`, `A node cannot be moved into itself.`);
			let [i] = e.collection.splice(e.index, 1);
			if (i === void 0) throw O$7(n.payload.nodeId);
			_$12(t, e), E$9(S$11(t, n.payload.destination), n.payload.destination.position, i);
			break;
		}
		case `studio.command/duplicate-node`: {
			let r = D$8(t.roots, n.payload.nodeId);
			if (r === void 0) throw O$7(n.payload.nodeId);
			let i = c$12(t, r.node, n.payload.idMap), a = f$13(cloneContractValue(r.node), i);
			n.payload.destination === void 0 ? E$9(r.collection, r.index + 1, a) : E$9(S$11(t, n.payload.destination), n.payload.destination.position, a);
			break;
		}
		case `studio.command/reorder-children`: {
			let e = y$12(t, n.payload.parentNodeId, n.payload.slot);
			if (!v$12(e.map((e) => e.id), n.payload.order)) throw new StudioCommandError(`invalid-order`, `The requested order is not a permutation of the current children.`);
			let r = new Map(e.map((e) => [e.id, e])), i = n.payload.order.map((e) => {
				let t = r.get(e);
				if (t === void 0) throw new StudioCommandError(`invalid-order`, `The requested order is not a permutation of the current children.`);
				return t;
			});
			e.splice(0, e.length, ...i);
			break;
		}
		case `studio.command/set-property`: {
			let r = D$8(t.roots, n.payload.nodeId);
			if (r === void 0) throw O$7(n.payload.nodeId);
			if (n.payload.viewport === void 0) w$11(r.node.properties, n.payload.property, cloneContractValue(n.payload.value));
			else {
				let t = r.node.responsive ??= {}, i = C$11(t, n.payload.property);
				i === void 0 && (i = {}, w$11(t, n.payload.property, i)), w$11(i, n.payload.viewport, cloneContractValue(n.payload.value));
			}
			break;
		}
		case `studio.command/unset-property`: {
			let e = D$8(t.roots, n.payload.nodeId);
			if (e === void 0) throw O$7(n.payload.nodeId);
			if (n.payload.viewport === void 0) {
				if (C$11(e.node.properties, n.payload.property) === void 0) throw k$7(n.payload.nodeId, n.payload.property);
				T$10(e.node.properties, n.payload.property);
			} else {
				let t = e.node.responsive, r = t === void 0 ? void 0 : C$11(t, n.payload.property);
				if (t === void 0 || r === void 0 || C$11(r, n.payload.viewport) === void 0) throw k$7(n.payload.nodeId, n.payload.property, n.payload.viewport);
				T$10(r, n.payload.viewport), Object.keys(r).length === 0 && T$10(t, n.payload.property), Object.keys(t).length === 0 && delete e.node.responsive;
			}
			break;
		}
		case `studio.command/set-size-role`: {
			let e = D$8(t.roots, n.payload.nodeId);
			if (e === void 0) throw O$7(n.payload.nodeId);
			if (n.payload.viewport === void 0) w$11(e.node.sizeRoles ??= {}, n.payload.axis, n.payload.role);
			else {
				let t = e.node.responsiveSizeRoles ??= {}, r = C$11(t, n.payload.axis);
				r === void 0 && (r = {}, w$11(t, n.payload.axis, r)), w$11(r, n.payload.viewport, n.payload.role);
			}
			break;
		}
		case `studio.command/unset-size-role`: {
			let e = D$8(t.roots, n.payload.nodeId);
			if (e === void 0) throw O$7(n.payload.nodeId);
			if (n.payload.viewport === void 0) {
				let t = e.node.sizeRoles;
				if (t === void 0 || C$11(t, n.payload.axis) === void 0) throw A$7(n.payload.nodeId, n.payload.axis);
				T$10(t, n.payload.axis), Object.keys(t).length === 0 && delete e.node.sizeRoles;
			} else {
				let t = e.node.responsiveSizeRoles, r = t === void 0 ? void 0 : C$11(t, n.payload.axis);
				if (t === void 0 || r === void 0 || C$11(r, n.payload.viewport) === void 0) throw A$7(n.payload.nodeId, n.payload.axis, n.payload.viewport);
				T$10(r, n.payload.viewport), Object.keys(r).length === 0 && T$10(t, n.payload.axis), Object.keys(t).length === 0 && delete e.node.responsiveSizeRoles;
			}
			break;
		}
		case `studio.command/set-binding`: {
			let r = D$8(t.roots, n.payload.nodeId);
			if (r === void 0) throw O$7(n.payload.nodeId);
			w$11(r.node.bindings, n.payload.port, cloneContractValue(n.payload.binding));
			break;
		}
		case `studio.command/remove-binding`: {
			let e = D$8(t.roots, n.payload.nodeId);
			if (e === void 0) throw O$7(n.payload.nodeId);
			if (C$11(e.node.bindings, n.payload.port) === void 0) throw j$7(n.payload.nodeId, n.payload.port);
			T$10(e.node.bindings, n.payload.port);
			break;
		}
		default: b$12(n);
	}
}
function c$12(e, t, n) {
	let r = u$13(t), i = /* @__PURE__ */ new Map();
	for (let [e, t] of Object.entries(n)) i.set(e, t);
	if (i.size !== r.size) throw l$12();
	let a = /* @__PURE__ */ new Set();
	for (let t of r) {
		let n = i.get(t);
		if (n === void 0) throw l$12();
		if (a.has(n)) throw new StudioCommandError(`invalid-id-map`, `The identifier map assigns ${n} more than once.`);
		if (a.add(n), D$8(e.roots, n) !== void 0) throw new StudioCommandError(`duplicate-node`, `Node identifier ${n} is already present.`);
	}
	return i;
}
function l$12() {
	return new StudioCommandError(`invalid-id-map`, `The identifier map must remap every node of the duplicated subtree exactly once.`);
}
function u$13(e) {
	let t = /* @__PURE__ */ new Set(), n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		t.add(e.id);
		for (let t of Object.values(e.slots)) n.push(...t);
	}
	return t;
}
function d$11(e, t) {
	for (let n of u$13(t)) if (D$8(e.roots, n) !== void 0) throw new StudioCommandError(`duplicate-node`, `Node identifier ${n} is already present.`);
}
function f$13(e, t) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		let r = t.get(e.id);
		if (r === void 0) throw l$12();
		e.id = r;
		for (let t of Object.values(e.slots)) n.push(...t);
	}
	return e;
}
function p$12(t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let e of n.nodes) for (let t of u$13(e)) r.add(t);
	let i = /* @__PURE__ */ new Map();
	for (let [e, t] of Object.entries(n.idMap)) i.set(e, t);
	if (i.size !== r.size) throw l$12();
	let a = /* @__PURE__ */ new Set();
	for (let e of r) {
		let n = i.get(e);
		if (n === void 0) throw l$12();
		if (a.has(n)) throw new StudioCommandError(`invalid-id-map`, `The identifier map assigns ${n} more than once.`);
		if (a.add(n), D$8(t.roots, n) !== void 0) throw new StudioCommandError(`duplicate-node`, `Node identifier ${n} is already present.`);
	}
	let o = S$11(t, n.destination);
	for (let [t, r] of n.nodes.entries()) {
		let a = f$13(cloneContractValue(r), i);
		w$11(a.extensions ??= {}, `studio.pattern/source`, {
			id: n.pattern.id,
			revision: n.pattern.revision,
			version: n.pattern.version
		}), E$9(o, n.destination.position + t, a);
	}
}
function m$11(e, t) {
	let n = D$8(e.roots, t.nodeId);
	if (n === void 0) throw O$7(t.nodeId);
	let r = n.node.responsive, i = r === void 0 ? void 0 : C$11(r, t.property);
	if (r === void 0 || i === void 0 || Object.keys(i).length === 0) throw new StudioCommandError(`property-not-found`, `Property ${t.property} has no responsive overrides on node ${t.nodeId}.`);
	return {
		node: n.node,
		responsive: r,
		values: i
	};
}
function h$11(e, t) {
	let { node: n, responsive: r } = m$11(e, t);
	T$10(r, t.property), Object.keys(r).length === 0 && delete n.responsive;
}
function _$12(e, t) {
	if (t.collection.length > 0 || t.parentNodeId === void 0 || t.slot === void 0) return;
	let n = D$8(e.roots, t.parentNodeId)?.node;
	n !== void 0 && C$11(n.slots, t.slot) === t.collection && T$10(n.slots, t.slot);
}
function v$12(e, t) {
	if (e.length !== t.length) return !1;
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t, (n.get(t) ?? 0) + 1);
	for (let e of t) {
		let t = n.get(e);
		if (t === void 0 || t === 0) return !1;
		n.set(e, t - 1);
	}
	return !0;
}
function y$12(e, t, n) {
	if (t === void 0) return e.roots;
	if (n === void 0) throw new StudioCommandError(`parent-not-found`, `A parent destination requires a named slot.`);
	let r = D$8(e.roots, t)?.node;
	if (r === void 0) throw new StudioCommandError(`parent-not-found`, `Parent node ${t} was not found.`);
	let i = C$11(r.slots, n);
	if (i === void 0) throw new StudioCommandError(`invalid-order`, `Slot ${n} on node ${t} has no children to reorder.`);
	return i;
}
function b$12(e) {
	throw new StudioCommandError(`unsupported-command`, `Unsupported Blueprint command type: ${x$11(e)}.`);
}
function x$11(e) {
	return typeof e == `object` && e && `type` in e && typeof e.type == `string` && e.type.length <= 160 && /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u.test(e.type) ? e.type : `unknown`;
}
function S$11(e, t) {
	if (t.parentNodeId === void 0) return e.roots;
	if (t.slot === void 0) throw new StudioCommandError(`parent-not-found`, `A parent destination requires a named slot.`);
	let n = D$8(e.roots, t.parentNodeId)?.node;
	if (n === void 0) throw new StudioCommandError(`parent-not-found`, `Parent node ${t.parentNodeId} was not found.`);
	let r = C$11(n.slots, t.slot);
	return r === void 0 && (r = [], w$11(n.slots, t.slot, r)), r;
}
function C$11(e, t) {
	return Object.hasOwn(e, t) ? e[t] : void 0;
}
function w$11(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	});
}
function T$10(e, t) {
	Object.hasOwn(e, t) && delete e[t];
}
function E$9(e, t, n) {
	if (!Number.isInteger(t) || t < 0 || t > e.length) throw new StudioCommandError(`invalid-index`, `Insertion index ${t} is outside the slot.`);
	e.splice(t, 0, n);
}
function D$8(e, t, n, r) {
	for (let [i, a] of e.entries()) {
		if (a.id === t) {
			let t = {
				collection: e,
				index: i,
				node: a
			};
			return n !== void 0 && r !== void 0 && (t.parentNodeId = n, t.slot = r), t;
		}
		for (let [e, n] of Object.entries(a.slots)) {
			let r = D$8(n, t, a.id, e);
			if (r !== void 0) return r;
		}
	}
}
function O$7(e) {
	return new StudioCommandError(`node-not-found`, `Node ${e} was not found.`);
}
function k$7(e, t, n) {
	return new StudioCommandError(`property-not-found`, `Property ${n === void 0 ? t : `${t} for viewport ${n}`} is not set on node ${e}.`);
}
function A$7(e, t, n) {
	return new StudioCommandError(`property-not-found`, `No size role is set on node ${e} for ${n === void 0 ? `axis ${t}` : `axis ${t} for viewport ${n}`}.`);
}
function j$7(e, t) {
	return new StudioCommandError(`binding-not-found`, `Binding ${t} is not present on node ${e}.`);
}
// node_modules/@kumwe/studio-core/dist/entry-commands.js
function applyEntryCommand(r, i) {
	if (i.artifactId !== r.id) throw new StudioCommandError(`node-not-found`, `Command targets ${i.artifactId}, not entry ${r.id}.`);
	if (i.payload.locale !== void 0 && r.locale !== void 0 && i.payload.locale !== r.locale) throw new StudioCommandError(`locale-mismatch`, `Command targets locale ${i.payload.locale}, but the entry stores ${r.locale}.`);
	let a = cloneContractValue(r), o = i.payload.fieldPath, s = a.values;
	for (let [r, a] of o.entries()) {
		if (r === o.length - 1) {
			n$16(s, a, cloneContractValue(i.payload.value));
			break;
		}
		let c = Object.hasOwn(s, a) ? s[a] : void 0;
		if (typeof c != `object` || !c || Array.isArray(c)) throw new StudioCommandError(`property-not-found`, `Field path segment ${a} does not resolve to an object value.`);
		s = c;
	}
	return a;
}
function n$16(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	});
}
// node_modules/@kumwe/studio-core/dist/negotiation.js
var t$12 = [`studio.port/artifact`];
function negotiateCapabilities(n, r = {}) {
	let i = r.supportedProtocolVersions ?? ["0.1.0-draft.2"], a = r.requiredPorts ?? t$12, o = r.optionalPorts ?? [], s = [], c = n.ports.map((e) => e.id), l = new Set(c), u = i.find((e) => n.protocolVersions.includes(e));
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
Object.freeze([
	`blueprint`,
	`content`,
	`hybrid`,
	`model`,
	`read-only`
]);
var n$15 = [
	`studio.command/apply-pattern`,
	`studio.command/batch`,
	`studio.command/duplicate-node`,
	`studio.command/insert-node`,
	`studio.command/move-node`,
	`studio.command/remove-binding`,
	`studio.command/remove-node`,
	`studio.command/reorder-children`,
	`studio.command/reset-inherited-property`,
	`studio.command/restore-node`,
	`studio.command/set-binding`,
	`studio.command/set-property`,
	`studio.command/set-size-role`,
	`studio.command/unset-property`,
	`studio.command/unset-size-role`
];
var r$15 = [
	`studio.command/duplicate-node`,
	`studio.command/insert-node`,
	`studio.command/move-node`,
	`studio.command/remove-node`,
	`studio.command/reorder-children`,
	`studio.command/restore-node`
];
var i$15 = Object.freeze({
	blueprint: p$11(n$15),
	content: p$11([`studio.command/set-field-value`]),
	hybrid: p$11([
		`studio.command/batch`,
		...r$15,
		`studio.command/set-field-value`
	]),
	model: p$11([`studio.command/add-model-field`]),
	"read-only": p$11([])
});
var a$12 = p$11(r$15);
function permittedCommandTypes(e) {
	return i$15[e];
}
function resolveSessionMode(e) {
	if (e.sessionState === `read-only`) return `read-only`;
	if (e.composite === `hybrid`) {
		if (e.mode === `model`) throw RangeError(`The hybrid composite is invalid with the model editing mode.`);
		return `hybrid`;
	}
	return e.mode;
}
function assertModePermitsCommandType(e, n) {
	if (!i$15[e].has(n)) throw new StudioCommandError(`mode-forbidden`, `Command type ${n} is not permitted in ${e} mode.`);
}
function assertHybridCommandInBounds(n, r) {
	switch (r.type) {
		case `studio.command/batch`:
			for (let i of r.payload.operations) {
				let r = i.type;
				if (r === `studio.command/batch` || r === `studio.command/apply-pattern` || r === `studio.command/reset-inherited-property`) return;
				if (!a$12.has(i.type)) throw new StudioCommandError(`mode-forbidden`, `Batch operation type ${i.type} is not permitted in hybrid mode.`);
				o$15(n, i);
				try {
					applyOperation(n, i);
				} catch {
					return;
				}
			}
			return;
		case `studio.command/apply-pattern`:
		case `studio.command/reset-inherited-property`: throw new StudioCommandError(`mode-forbidden`, `Command type ${r.type} is not permitted in hybrid mode.`);
		default: o$15(n, r);
	}
}
function o$15(e, n) {
	switch (n.type) {
		case `studio.command/insert-node`:
		case `studio.command/restore-node`:
			d$10(n.payload.node), c$11(e, n.payload.destination, n.payload.node);
			return;
		case `studio.command/remove-node`: {
			let t = s$13(e.roots, n.payload.nodeId);
			if (t === void 0) return;
			d$10(t.node), l$11(t.parent, t.slot);
			return;
		}
		case `studio.command/move-node`: {
			let t = s$13(e.roots, n.payload.nodeId);
			if (t === void 0) return;
			d$10(t.node), l$11(t.parent, t.slot), c$11(e, n.payload.destination, t.node);
			return;
		}
		case `studio.command/duplicate-node`: {
			let t = s$13(e.roots, n.payload.nodeId);
			if (t === void 0) return;
			d$10(t.node), n.payload.destination === void 0 ? (l$11(t.parent, t.slot), t.parent !== void 0 && u$12(t.parent, t.slot, t.node)) : c$11(e, n.payload.destination, t.node);
			return;
		}
		case `studio.command/reorder-children`:
			if (n.payload.parentNodeId === void 0) throw f$12();
			l$11(s$13(e.roots, n.payload.parentNodeId)?.node, n.payload.slot);
			return;
		default: throw new StudioCommandError(`mode-forbidden`, `Batch operation type ${n.type} is not permitted in hybrid mode.`);
	}
}
function s$13(e, t, n, r) {
	for (let i of e) {
		if (i.id === t) return n === void 0 ? { node: i } : r === void 0 ? {
			node: i,
			parent: n
		} : {
			node: i,
			parent: n,
			slot: r
		};
		for (let [e, n] of Object.entries(i.slots)) {
			let r = s$13(n, t, i, e);
			if (r !== void 0) return r;
		}
	}
}
function c$11(e, t, n) {
	if (t.parentNodeId === void 0) throw f$12();
	let r = s$13(e.roots, t.parentNodeId)?.node;
	r !== void 0 && (l$11(r, t.slot), u$12(r, t.slot, n));
}
function l$11(e, n) {
	if (e === void 0) throw f$12();
	if (e.authoring.mode !== `structural` && (n === void 0 || e.authoring.slots?.[n]?.composable !== !0)) throw new StudioCommandError(`mode-forbidden`, `Hybrid composition is bounded to structural slots; node ${e.id} declares neither structural authoring nor a composable marker for the affected slot.`);
}
function u$12(e, n, r) {
	let i = (n === void 0 ? void 0 : e.authoring.slots?.[n])?.allowedBlocks ?? e.authoring.allowedBlocks;
	if (i !== void 0 && !i.includes(r.type)) throw new StudioCommandError(`mode-forbidden`, `Block type ${r.type} is not an allowed block inside the composable region of node ${e.id}.`);
}
function d$10(e) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		if (e.authoring.mode === `locked`) throw new StudioCommandError(`mode-forbidden`, `Node ${e.id} is locked and never changes through hybrid composition.`);
		for (let t of Object.values(e.slots)) n.push(...t);
	}
}
function f$12() {
	return new StudioCommandError(`mode-forbidden`, `Hybrid composition is bounded to structural slots; the document roots are out of bounds.`);
}
function p$11(e) {
	let t = new Set(e), n = () => {
		throw TypeError(`The permitted command-type table is immutable.`);
	};
	return Object.freeze(Object.assign(t, {
		add: n,
		clear: n,
		delete: n
	}));
}
// node_modules/@kumwe/studio-core/dist/profile-validator.js
var e$12 = /* @__PURE__ */ new Set([
	`array`,
	`boolean`,
	`integer`,
	`null`,
	`number`,
	`object`,
	`string`
]);
var t$11 = new Set(`$defs.$id.$ref.$schema.additionalProperties.allOf.anyOf.const.contains.default.dependentRequired.description.else.enum.examples.exclusiveMaximum.exclusiveMinimum.if.items.maxItems.maxContains.maxLength.maxProperties.maximum.minItems.minContains.minLength.minProperties.minimum.multipleOf.not.oneOf.pattern.prefixItems.properties.propertyNames.readOnly.required.then.title.type.uniqueItems.writeOnly`.split(`.`));
var CompiledSchemaValidator = class {
	errors = null;
	#e;
	constructor(e) {
		this.#e = e;
	}
	validate(e) {
		let t = [], n = c$10(this.#e.root, e, ``, t, this.#e, /* @__PURE__ */ new Set(), /* @__PURE__ */ new WeakMap()), r = y$11(t);
		if (n === r.length > 0) throw TypeError(`Schema validation verdict and diagnostics disagree.`);
		return this.errors = r.length > 0 ? r : null, n;
	}
};
function compileProfileSchema(e, t = {}) {
	if (!T$9(e)) throw TypeError(`Schema root must be a plain JSON Schema object.`);
	let r = [], i = /* @__PURE__ */ new Map(), a = (e, t) => {
		let n = e.$id;
		if (n !== void 0 && typeof n != `string`) throw TypeError(`Schema $id must be a string.`);
		if (t && n === void 0) throw TypeError(`Registry schema documents must declare a root $id.`);
		let a = {
			baseUri: n,
			root: e,
			schemaPointers: /* @__PURE__ */ new Set()
		};
		if (n !== void 0) {
			if (i.has(n)) throw TypeError(`Schema registry declares ${n} more than once.`);
			i.set(n, a);
		}
		return r.push(a), a;
	};
	a(e, !1);
	for (let e of t.schemas ?? []) {
		if (!T$9(e)) throw TypeError(`Registry schema documents must be plain JSON Schema objects.`);
		a(e, !0);
	}
	let s = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), l = [];
	for (let e of r) n$14(e, s, l);
	for (let e of l) c.set(e.node, o$14(e, i));
	return new CompiledSchemaValidator({
		patterns: s,
		references: c,
		root: e
	});
}
function n$14(e, n, o) {
	let s = /* @__PURE__ */ new WeakSet(), c = (c, f) => {
		let p = N$5(e, f);
		if (!T$9(c)) throw TypeError(`${p} must be a plain JSON Schema object.`);
		if (s.has(c)) throw TypeError(`${p} reuses or cycles a schema object.`);
		s.add(c), e.schemaPointers.add(f);
		for (let [s, p] of D$7(c)) {
			let m = N$5(e, A$6(f, s));
			if (!t$11.has(s)) throw TypeError(`${m} uses keyword ${JSON.stringify(s)}, which the Studio schema interpreter does not support.`);
			switch (s) {
				case `$id`:
					if (f !== ``) throw TypeError(`${m} may only appear at the document root.`);
					break;
				case `$schema`:
					if (p !== `https://json-schema.org/draft/2020-12/schema`) throw TypeError(`${m} must declare JSON Schema Draft 2020-12.`);
					break;
				case `$ref`:
					if (typeof p != `string` || C$10(p) > 500) throw TypeError(`${m} must be a string of at most 500 characters.`);
					o.push({
						document: e,
						node: c,
						pointer: f,
						reference: p
					});
					break;
				case `$defs`:
				case `properties`:
					u(p, A$6(f, s));
					break;
				case `additionalProperties`:
				case `contains`:
				case `else`:
				case `if`:
				case `items`:
				case `not`:
				case `propertyNames`:
				case `then`:
					l(p, A$6(f, s));
					break;
				case `allOf`:
				case `anyOf`:
				case `oneOf`:
				case `prefixItems`:
					d(p, A$6(f, s));
					break;
				case `type`:
					i$14(p, m);
					break;
				case `enum`:
					if (!E$8(p) || p.length === 0) throw TypeError(`${m} must be a dense, non-empty JSON array.`);
					for (let e = 0; e < p.length; e += 1) if (p.slice(0, e).some((t) => S$10(t, p[e]))) throw TypeError(`${m} must contain unique JSON values.`);
					break;
				case `examples`:
					if (!E$8(p)) throw TypeError(`${m} must be a dense JSON array.`);
					break;
				case `const`:
				case `default`: break;
				case `required`:
					a$11(p, m);
					break;
				case `dependentRequired`:
					if (!T$9(p)) throw TypeError(`${m} must be an object of property-name arrays.`);
					for (let [e, t] of D$7(p)) a$11(t, `${m}.${e}`);
					break;
				case `maxItems`:
				case `maxContains`:
				case `maxLength`:
				case `maxProperties`:
				case `minItems`:
				case `minContains`:
				case `minLength`:
				case `minProperties`:
					if (typeof p != `number` || !Number.isInteger(p) || p < 0) throw TypeError(`${m} must be a non-negative integer.`);
					break;
				case `exclusiveMaximum`:
				case `exclusiveMinimum`:
				case `maximum`:
				case `minimum`:
					if (typeof p != `number` || !Number.isFinite(p)) throw TypeError(`${m} must be a finite number.`);
					break;
				case `multipleOf`:
					if (typeof p != `number` || !Number.isFinite(p) || p <= 0) throw TypeError(`${m} must be a finite number greater than zero.`);
					break;
				case `pattern`:
					n.set(c, r$14(p, m));
					break;
				case `readOnly`:
				case `uniqueItems`:
				case `writeOnly`:
					if (typeof p != `boolean`) throw TypeError(`${m} must be a boolean.`);
					break;
				case `description`:
				case `title`:
					if (typeof p != `string`) throw TypeError(`${m} must be a string.`);
					break;
				default: throw TypeError(`${m} is not interpretable.`);
			}
		}
		if ((c.minContains !== void 0 || c.maxContains !== void 0) && c.contains === void 0) throw TypeError(`${p} declares contains bounds without contains.`);
		if (typeof c.minContains == `number` && typeof c.maxContains == `number` && c.minContains > c.maxContains) throw TypeError(`${p} declares minContains greater than maxContains.`);
	}, l = (t, n) => {
		typeof t == `boolean` ? e.schemaPointers.add(n) : c(t, n);
	}, u = (t, n) => {
		if (!T$9(t)) throw TypeError(`${N$5(e, n)} must be an object of schemas.`);
		for (let [e, r] of D$7(t)) l(r, A$6(n, e));
	}, d = (t, n) => {
		if (!E$8(t) || t.length === 0) throw TypeError(`${N$5(e, n)} must be a dense, non-empty array of schemas.`);
		for (let [e, r] of t.entries()) l(r, A$6(n, String(e)));
	};
	c(e.root, ``);
}
function r$14(e, t) {
	if (typeof e != `string` || C$10(e) > 500) throw TypeError(`${t} must be a lexical pattern of at most 500 characters.`);
	try {
		return new RegExp(e, `u`);
	} catch (e) {
		throw TypeError(`${t} is not a valid Unicode regular expression.`, { cause: e });
	}
}
function i$14(t, n) {
	if (typeof t == `string`) {
		if (!e$12.has(t)) throw TypeError(`${n} names an unknown JSON Schema type.`);
		return;
	}
	if (!E$8(t) || t.length === 0) throw TypeError(`${n} must be a type name or a dense, non-empty array of them.`);
	let r = /* @__PURE__ */ new Set();
	for (let i of t) {
		if (typeof i != `string` || !e$12.has(i) || r.has(i)) throw TypeError(`${n} must list unique, known JSON Schema type names.`);
		r.add(i);
	}
}
function a$11(e, t) {
	if (!E$8(e)) throw TypeError(`${t} must be a dense array of property names.`);
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (typeof r != `string` || n.has(r)) throw TypeError(`${t} must list unique property-name strings.`);
		n.add(r);
	}
}
function o$14(e, t) {
	let n = `${N$5(e.document, e.pointer)}/$ref`, r = e.reference.indexOf(`#`), i = r === -1 ? e.reference : e.reference.slice(0, r), a = r === -1 ? `` : e.reference.slice(r + 1), o;
	if (i === ``) o = e.document;
	else {
		let r = s$12(e.document.baseUri, i, n), a = t.get(r);
		if (a === void 0) throw TypeError(`${n} references ${r}, which is not in the registry.`);
		o = a;
	}
	if (a !== `` && !a.startsWith(`/`)) throw TypeError(`${n} must use a JSON Pointer fragment.`);
	let c = a === `` ? [] : a.slice(1).split(`/`).map((e) => M$5(e, n)), l = c.map((e) => `/${j$6(e)}`).join(``);
	if (l !== `` && !o.schemaPointers.has(l)) throw TypeError(`${n} does not reference a schema position.`);
	let u = o.root;
	for (let e of c) if (Array.isArray(u)) {
		let t = Number(e);
		if (!Number.isInteger(t) || t < 0 || t >= u.length) throw TypeError(`${n} does not resolve to a schema.`);
		u = u[t];
	} else if (T$9(u) && Object.hasOwn(u, e)) u = u[e];
	else throw TypeError(`${n} does not resolve to a schema.`);
	if (typeof u == `boolean` || T$9(u)) return u;
	throw TypeError(`${n} does not resolve to a schema.`);
}
function s$12(e, t, n) {
	if (/^[A-Za-z][A-Za-z0-9+.-]*:/u.test(t)) return t;
	if (e === void 0) throw TypeError(`${n} uses a relative reference without a document base URI.`);
	if (t.startsWith(`/`) || t.split(`/`).some((e) => e === `..` || e === `.`)) throw TypeError(`${n} must stay within the schema registry root.`);
	return e.slice(0, e.lastIndexOf(`/`) + 1) + t;
}
function c$10(e, t, n, r, i, a, o) {
	if (typeof e == `boolean`) return e || r.push({
		instancePath: n,
		keyword: `false`,
		message: `boolean schema is false`
	}), e;
	let s = _$11(o, e, n, t);
	if (s !== void 0) {
		for (let e of s.diagnostics) r.push({ ...e });
		return s.valid;
	}
	if (a.has(e)) throw RangeError(`Schema evaluation cycled without consuming instance input.`);
	a.add(e);
	let c = r.length, u;
	try {
		u = l$10(e, t, n, r, i, a, o);
	} finally {
		a.delete(e);
	}
	let d = y$11(r.slice(c));
	if (u === d.length > 0) throw TypeError(`Subschema validation verdict and diagnostics disagree.`);
	return v$11(o, e, n, t, {
		diagnostics: d,
		valid: u
	}), u;
}
function l$10(e, t, n, r, i, a, o) {
	let s = !0, l = (e, t, i = n) => {
		s = !1, r.push({
			instancePath: i,
			keyword: e,
			message: t
		});
	};
	if (e.$ref !== void 0) {
		let l = i.references.get(e);
		if (l === void 0) throw TypeError(`Schema reference was not resolved at compile time.`);
		c$10(l, t, n, r, i, a, o) || (s = !1);
	}
	let p = e.type;
	return typeof p == `string` ? b$11(p, t) || l(`type`, `must be ${p}`) : Array.isArray(p) && (p.some((e) => typeof e == `string` && b$11(e, t)) || l(`type`, `must be ${p.join(`,`)}`)), e.enum !== void 0 && Array.isArray(e.enum) && (e.enum.some((e) => S$10(e, t)) || l(`enum`, `must be equal to one of the allowed values`)), Object.hasOwn(e, `const`) && !S$10(e.const, t) && l(`const`, `must be equal to constant`), u$11(e, t, n, r, i, a, o, l), typeof t == `string` ? d$9(e, t, l, i) : typeof t == `number` && Number.isFinite(t) ? f$11(e, t, l) : Array.isArray(t) ? h$10(e, t, n, r, i, o, l) || (s = !1) : w$10(t) && (g$10(e, t, n, r, i, o, l) || (s = !1)), s;
}
function u$11(e, t, n, r, i, a, o, s) {
	let l = (e) => c$10(e, t, n, [], i, a, o);
	if (Array.isArray(e.allOf)) for (let l of e.allOf) c$10(l, t, n, r, i, a, o) || s(`allOf`, `must match all schemas in allOf`);
	if (Array.isArray(e.anyOf) && (e.anyOf.some((e) => l(e)) || s(`anyOf`, `must match a schema in anyOf`)), Array.isArray(e.oneOf)) {
		let t = 0;
		for (let n of e.oneOf) if (l(n) && (t += 1) > 1) break;
		t !== 1 && s(`oneOf`, `must match exactly one schema in oneOf`);
	}
	if (e.not !== void 0 && l(e.not) && s(`not`, `must NOT be valid`), e.if !== void 0) {
		let u = l(e.if) ? e.then : e.else;
		u !== void 0 && !c$10(u, t, n, r, i, a, o) && s(`if`, `must match the conditional schema`);
	}
}
function d$9(e, t, n, r) {
	let i = e.minLength, a = e.maxLength;
	if (typeof i == `number` || typeof a == `number`) {
		let e = C$10(t);
		typeof i == `number` && e < i && n(`minLength`, `must NOT have fewer than ${i} characters`), typeof a == `number` && e > a && n(`maxLength`, `must NOT have more than ${a} characters`);
	}
	if (typeof e.pattern == `string`) {
		let i = r.patterns.get(e);
		if (i === void 0) throw TypeError(`Schema pattern was not compiled.`);
		i.test(t) || n(`pattern`, `must match pattern "${e.pattern}"`);
	}
}
function f$11(e, t, n) {
	typeof e.minimum == `number` && t < e.minimum && n(`minimum`, `must be >= ${e.minimum}`), typeof e.maximum == `number` && t > e.maximum && n(`maximum`, `must be <= ${e.maximum}`), typeof e.exclusiveMinimum == `number` && t <= e.exclusiveMinimum && n(`exclusiveMinimum`, `must be > ${e.exclusiveMinimum}`), typeof e.exclusiveMaximum == `number` && t >= e.exclusiveMaximum && n(`exclusiveMaximum`, `must be < ${e.exclusiveMaximum}`), typeof e.multipleOf == `number` && (p$10(t, e.multipleOf) || n(`multipleOf`, `must be multiple of ${e.multipleOf}`));
}
function p$10(e, t) {
	let n = m$10(e), r = m$10(t), i = n.exponent - r.exponent;
	return i >= 0 ? n.coefficient * 10n ** BigInt(i) % r.coefficient == 0n : n.coefficient % (r.coefficient * 10n ** BigInt(-i)) == 0n;
}
function m$10(e) {
	let t = JSON.stringify(Object.is(e, -0) ? 0 : e), n = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/u.exec(t);
	if (n === null) throw TypeError(`Canonical decimal conversion requires a finite number.`);
	let r = n[3] ?? ``, i = BigInt(`${n[1] ?? ``}${n[2]}${r}`), a = Number(n[4] ?? 0) - r.length;
	for (; i !== 0n && i % 10n == 0n;) i /= 10n, a += 1;
	return {
		coefficient: i,
		exponent: a
	};
}
function h$10(e, t, n, r, i, a, o) {
	let s = !0, l = (e, o) => {
		c$10(e, t[o], `${n}/${o}`, r, i, /* @__PURE__ */ new Set(), a) || (s = !1);
	}, u = Array.isArray(e.prefixItems) ? e.prefixItems : void 0, d = u?.length ?? 0;
	if (u !== void 0) for (let e = 0; e < Math.min(d, t.length); e += 1) l(u[e], e);
	let f = e.items;
	if (f !== void 0 && t.length > d) {
		if (f === !1) o(`items`, `must NOT have more than ${d} items`);
		else if (f !== !0) for (let e = d; e < t.length; e += 1) l(f, e);
	}
	if (typeof e.minItems == `number` && t.length < e.minItems && o(`minItems`, `must NOT have fewer than ${e.minItems} items`), typeof e.maxItems == `number` && t.length > e.maxItems && o(`maxItems`, `must NOT have more than ${e.maxItems} items`), e.uniqueItems === !0) {
		let e = x$10(t);
		e !== void 0 && o(`uniqueItems`, `must NOT have duplicate items (items ## ${e[0]} and ${e[1]} are identical)`);
	}
	if (e.contains !== void 0) {
		let r = typeof e.minContains == `number` ? e.minContains : 1, s = typeof e.maxContains == `number` ? e.maxContains : 1 / 0, l = 0;
		for (let r = 0; r < t.length; r += 1) c$10(e.contains, t[r], `${n}/${r}`, [], i, /* @__PURE__ */ new Set(), a) && (l += 1);
		(l < r || l > s) && o(`contains`, `must contain ${Number.isFinite(s) ? `between ${r} and ${s}` : `at least ${r}`} matching items`);
	}
	return s;
}
function g$10(e, t, n, r, i, a, o) {
	let s = !0, l = Object.keys(t).filter((e) => t[e] !== void 0).sort(k$6), u = (e) => Object.hasOwn(t, e) && t[e] !== void 0, d = T$9(e.properties) ? e.properties : void 0;
	if (d !== void 0) for (let [e, o] of D$7(d)) u(e) && !c$10(o, t[e], `${n}/${j$6(e)}`, r, i, /* @__PURE__ */ new Set(), a) && (s = !1);
	if (Array.isArray(e.required)) for (let t of O$6(e.required)) u(t) || o(`required`, `must have required property '${t}'`);
	let f = e.additionalProperties;
	if (f !== void 0) for (let e of l) d !== void 0 && Object.hasOwn(d, e) || (f === !1 ? o(`additionalProperties`, `must NOT have additional properties`) : f !== !0 && !c$10(f, t[e], `${n}/${j$6(e)}`, r, i, /* @__PURE__ */ new Set(), a) && (s = !1));
	let p = e.propertyNames;
	if (p !== void 0) for (let e of l) c$10(p, e, n, [], i, /* @__PURE__ */ new Set(), a) || o(`propertyNames`, `property name '${e}' is invalid`);
	let m = e.dependentRequired;
	if (T$9(m)) {
		for (let [e, t] of D$7(m)) if (u(e) && Array.isArray(t)) for (let n of O$6(t)) u(n) || o(`dependentRequired`, `must have property ${n} when property ${e} is present`);
	}
	return typeof e.minProperties == `number` && l.length < e.minProperties && o(`minProperties`, `must NOT have fewer than ${e.minProperties} properties`), typeof e.maxProperties == `number` && l.length > e.maxProperties && o(`maxProperties`, `must NOT have more than ${e.maxProperties} properties`), s;
}
function _$11(e, t, n, r) {
	return (e.get(t)?.get(n))?.get(r);
}
function v$11(e, t, n, r, i) {
	let a = e.get(t);
	a === void 0 && (a = /* @__PURE__ */ new Map(), e.set(t, a));
	let o = a.get(n);
	o === void 0 && (o = /* @__PURE__ */ new Map(), a.set(n, o)), o.set(r, i);
}
function y$11(e) {
	let t = /* @__PURE__ */ new Set(), n = [];
	for (let r of e) {
		let e = JSON.stringify([
			r.instancePath,
			r.keyword,
			r.message
		]);
		t.has(e) || (t.add(e), n.push({ ...r }));
	}
	return n;
}
function b$11(e, t) {
	switch (e) {
		case `array`: return Array.isArray(t);
		case `boolean`: return typeof t == `boolean`;
		case `integer`: return typeof t == `number` && Number.isFinite(t) && t % 1 == 0;
		case `null`: return t === null;
		case `number`: return typeof t == `number` && Number.isFinite(t);
		case `object`: return w$10(t);
		case `string`: return typeof t == `string`;
		default: return !1;
	}
}
function x$10(e) {
	for (let t = 1; t < e.length; t += 1) for (let n = 0; n < t; n += 1) if (S$10(e[t], e[n])) return [n, t];
}
function S$10(e, t) {
	if (e === t) return !0;
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n += 1) if (!S$10(e[n], t[n])) return !1;
		return !0;
	}
	if (typeof e == `object` && typeof t == `object` && e !== null && t !== null && !Array.isArray(e) && !Array.isArray(t)) {
		let n = Object.keys(e), r = t;
		if (n.length !== Object.keys(t).length) return !1;
		for (let i of n) if (!Object.hasOwn(t, i) || !S$10(e[i], r[i])) return !1;
		return !0;
	}
	return !1;
}
function C$10(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		t += 1;
		let r = e.charCodeAt(n);
		r >= 55296 && r <= 56319 && n + 1 < e.length && (e.charCodeAt(n + 1) & 64512) == 56320 && (n += 1);
	}
	return t;
}
function w$10(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function T$9(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function E$8(e) {
	if (!Array.isArray(e)) return !1;
	let t = Object.keys(e);
	return t.length === e.length && t.every((e, t) => e === String(t));
}
function D$7(e) {
	return Object.entries(e).sort(([e], [t]) => k$6(e, t));
}
function O$6(e) {
	let t = [];
	for (let n of e) typeof n == `string` && t.push(n);
	return t.sort(k$6);
}
function k$6(e, t) {
	return e < t ? -1 : +(e > t);
}
function A$6(e, t) {
	return `${e}/${j$6(t)}`;
}
function j$6(e) {
	return e.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`);
}
function M$5(e, t) {
	if (/(?:~[^01]|~$)/u.test(e)) throw TypeError(`${t} is not a valid JSON Pointer reference.`);
	return e.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`);
}
function N$5(e, t) {
	return `${e.baseUri ?? `schema`}#${t}`;
}
// node_modules/@kumwe/studio-core/dist/session-policy.js
var STUDIO_PROTOCOL_MAXIMUM_COMMAND_POLICY_LIMITS = Object.freeze({
	maxChildrenPerSlot: 1e4,
	maxCommandBatch: 1e4,
	maxDepth: 128,
	maxExtensionBytes: 10485760,
	maxNodes: 1e5,
	maxPropertyBytes: 10485760,
	maxRichTextBytes: 10485760,
	maxRichTextDepth: 128,
	maxSlotsPerNode: 100
});
var r$13 = Object.freeze({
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
		maxChildrenPerSlot: i$13(`maxChildrenPerSlot`, t.maxChildrenPerSlot),
		maxCommandBatch: i$13(`maxCommandBatch`, t.maxCommandBatch),
		maxDepth: i$13(`maxDepth`, t.maxDepth),
		maxExtensionBytes: i$13(`maxExtensionBytes`, t.maxExtensionBytes),
		maxNodes: i$13(`maxNodes`, t.maxNodes),
		maxPropertyBytes: i$13(`maxPropertyBytes`, t.maxPropertyBytes),
		maxRichTextBytes: i$13(`maxRichTextBytes`, t.maxRichTextBytes),
		maxRichTextDepth: i$13(`maxRichTextDepth`, t.maxRichTextDepth),
		maxSlotsPerNode: i$13(`maxSlotsPerNode`, t.maxSlotsPerNode)
	};
	return Object.freeze({
		limits: Object.freeze(n),
		permissions: new Set(e.permissions ?? [])
	});
}
function assertBlueprintCommandPolicy(e, t, n, r) {
	if (t.type === `studio.command/batch` && t.payload.operations.length > r.limits.maxCommandBatch) throw b$10(`maxCommandBatch`, t.payload.operations.length, r.limits.maxCommandBatch);
	a$10(e, t, r.permissions), assertBlueprintWithinSessionPolicy(n, r.limits);
}
function assertBlueprintWithinSessionPolicy(e, t) {
	let n = h$9(e.extensions);
	if (n > t.maxExtensionBytes) throw b$10(`maxExtensionBytes`, n, t.maxExtensionBytes);
	let r = 0, i = 0, a = e.roots.map((e) => ({
		depth: 1,
		node: e
	}));
	for (; a.length > 0;) {
		let e = a.pop();
		if (e === void 0) break;
		if (r += 1, r > t.maxNodes) throw b$10(`maxNodes`, r, t.maxNodes);
		if (e.depth > t.maxDepth) throw b$10(`maxDepth`, e.depth, t.maxDepth);
		let o = Object.entries(e.node.slots);
		if (o.length > t.maxSlotsPerNode) throw b$10(`maxSlotsPerNode`, o.length, t.maxSlotsPerNode);
		if (i += g$9(e.node.properties), i += g$9(e.node.responsive), i > t.maxPropertyBytes) throw b$10(`maxPropertyBytes`, i, t.maxPropertyBytes);
		if (n += h$9(e.node.extensions), n > t.maxExtensionBytes) throw b$10(`maxExtensionBytes`, n, t.maxExtensionBytes);
		for (let [, n] of o) {
			if (n.length > t.maxChildrenPerSlot) throw b$10(`maxChildrenPerSlot`, n.length, t.maxChildrenPerSlot);
			for (let t of n) a.push({
				depth: e.depth + 1,
				node: t
			});
		}
	}
	p$9(e, t);
}
function assertEntryWithinSessionPolicy(e, t) {
	let n = h$9(e.extensions);
	if (n > t.maxExtensionBytes) throw b$10(`maxExtensionBytes`, n, t.maxExtensionBytes);
	p$9(e, t);
}
function assertModelWithinSessionPolicy(e, t) {
	let n = h$9(e.extensions);
	for (let t of e.relationships) n += h$9(t.extensions);
	let r = [...e.fields];
	for (; r.length > 0;) {
		let e = r.pop();
		if (e === void 0) break;
		n += h$9(e.extensions), r.push(...e.fields ?? []);
	}
	if (n > t.maxExtensionBytes) throw b$10(`maxExtensionBytes`, n, t.maxExtensionBytes);
	p$9(e, t);
}
function i$13(e, t) {
	let n = STUDIO_PROTOCOL_MAXIMUM_COMMAND_POLICY_LIMITS[e], i = t ?? n;
	if (!Number.isSafeInteger(i) || i < r$13[e] || i > n) throw RangeError(`${e} must be an integer between ${String(r$13[e])} and ${String(n)}.`);
	return i;
}
function a$10(n, r, i) {
	if (r.type === `studio.command/batch`) {
		let a = cloneContractValue(n);
		for (let e of r.payload.operations) o$13(a, e, i), applyOperation(a, e);
	} else if (r.type === `studio.command/apply-pattern`) {
		s$11(n, r.payload.destination.parentNodeId, i);
		for (let e of r.payload.nodes) l$9(e, i);
	} else r.type === `studio.command/reset-inherited-property` ? c$9(n, r.payload.nodeId, i) : o$13(n, r, i);
}
function o$13(e, t, n) {
	switch (t.type) {
		case `studio.command/insert-node`:
		case `studio.command/restore-node`:
			s$11(e, t.payload.destination.parentNodeId, n), l$9(t.payload.node, n);
			return;
		case `studio.command/remove-node`: {
			let r = d$8(e, t.payload.nodeId);
			u$10(r.parent, n), l$9(r.node, n);
			return;
		}
		case `studio.command/move-node`: {
			let r = d$8(e, t.payload.nodeId);
			u$10(r.parent, n), l$9(r.node, n), s$11(e, t.payload.destination.parentNodeId, n);
			return;
		}
		case `studio.command/duplicate-node`: {
			let r = d$8(e, t.payload.nodeId);
			u$10(r.parent, n), l$9(r.node, n), s$11(e, t.payload.destination?.parentNodeId, n);
			return;
		}
		case `studio.command/reorder-children`:
			s$11(e, t.payload.parentNodeId, n);
			for (let r of t.payload.order) c$9(e, r, n);
			return;
		case `studio.command/remove-binding`:
		case `studio.command/set-binding`:
		case `studio.command/set-property`:
		case `studio.command/set-size-role`:
		case `studio.command/unset-property`:
		case `studio.command/unset-size-role`:
			c$9(e, t.payload.nodeId, n);
			return;
	}
}
function s$11(e, t, n) {
	t !== void 0 && c$9(e, t, n);
}
function c$9(e, t, n) {
	u$10(d$8(e, t).node, n);
}
function l$9(e, t) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		u$10(e, t);
		for (let t of Object.values(e.slots)) n.push(...t);
	}
}
function u$10(e, t) {
	let r = e?.authoring.requiredPermission;
	if (r !== void 0 && !t.has(r)) throw new StudioCommandError(`permission-forbidden`, `Node ${String(e?.id)} requires the ${r} permission for this command.`);
}
function d$8(e, t) {
	let r = f$10(e.roots, t);
	if (r === void 0) throw new StudioCommandError(`node-not-found`, `Node ${t} does not exist.`);
	return r;
}
function f$10(e, t, n) {
	for (let r of e) {
		if (r.id === t) return n === void 0 ? { node: r } : {
			node: r,
			parent: n
		};
		for (let e of Object.values(r.slots)) {
			let n = f$10(e, t, r);
			if (n !== void 0) return n;
		}
	}
}
function p$9(e, t) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (typeof e == `object` && e) {
			if (Array.isArray(e)) n.push(...e);
			else if (e.type === `doc` && Array.isArray(e.content)) {
				let n = _$10(e);
				if (n > t.maxRichTextBytes) throw b$10(`maxRichTextBytes`, n, t.maxRichTextBytes);
				let r = m$9(e);
				if (r > t.maxRichTextDepth) throw b$10(`maxRichTextDepth`, r, t.maxRichTextDepth);
			} else for (let t of Object.values(e)) n.push(t);
		}
	}
}
function m$9(e) {
	let t = 1, n = [{
		depth: 1,
		node: e
	}];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		t = Math.max(t, e.depth);
		let r = e.node.content;
		if (Array.isArray(r)) for (let t of r) y$10(t) && n.push({
			depth: e.depth + 1,
			node: t
		});
	}
	return t;
}
function h$9(e) {
	return g$9(e);
}
function g$9(e) {
	return e === void 0 || Object.keys(e).length === 0 ? 0 : Math.max(0, _$10(e) - 2);
}
function _$10(e) {
	let t;
	try {
		let n = JSON.stringify(e);
		if (n === void 0) throw TypeError(`The value is not JSON serializable.`);
		t = n;
	} catch {
		throw new StudioCommandError(`resource-limit`, `The command value cannot be measured within the finite JSON resource boundary.`);
	}
	return v$10(t);
}
function v$10(e) {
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
function y$10(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function b$10(e, t, r) {
	return new StudioCommandError(`resource-limit`, `${e} permits at most ${String(r)}, but the projected command requires ${String(t)}.`);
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
		this.#n = resolveStudioSessionPolicy({
			...e.limits === void 0 ? {} : { limits: e.limits },
			...e.permissions === void 0 ? {} : { permissions: e.permissions }
		}), this.#e = new StudioHistory(e.document, e.maximumHistoryEntries ?? 100, this.#n), this.#t = l$8(e), this.#r = e.sessionGeneration, this.#i = e.document.revision;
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
function l$8(e) {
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
var p$8 = `studio.port/artifact`;
var m$8 = `studio.port/model`;
var h$8 = `studio.port/recovery`;
var g$8 = `studio.port/resource`;
var _$9 = `studio.operation/artifact.load`;
var v$9 = `studio.operation/artifact.save`;
var y$9 = `studio.operation/model.get`;
var b$9 = `studio.operation/model.list`;
var x$9 = `studio.operation/recovery.store`;
var S$9 = `studio.operation/recovery.load`;
var C$9 = `studio.operation/recovery.discard`;
var w$9 = `studio.operation/resource.search`;
var T$8 = /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u;
var E$7 = /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u;
var D$6 = /* @__PURE__ */ new Set([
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
var O$5 = compileProfileSchema(contentModelSchema, { schemas: [commonSchema] });
var k$5 = compileProfileSchema({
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
	let n = cloneContractValue(t.configuration), r = N$4(n, t.optionalPorts), i = negotiateCapabilities(n.hostCapabilities, {
		optionalPorts: r,
		requiredPorts: [p$8],
		supportedProtocolVersions: [n.protocolVersion]
	});
	n.sessionState === `read-only` && (i.sessionState = `read-only`), M$4(n, i);
	let a = ee$1(e, n, i), o = te$1(e, n, i), u = ne$1(e, n, i);
	if (i.diagnostics.some((e) => e.severity === `blocking`)) throw new StudioHostSessionError(`configuration-blocked`, `The resolved Studio configuration cannot open a Blueprint host session.`, i.diagnostics);
	let m = n.artifacts.blueprint;
	if (m === void 0) throw new StudioHostSessionError(`configuration-blocked`, `A Blueprint host session requires an explicit locked Blueprint reference.`, i.diagnostics);
	let h = new SessionIdentifierAllocator(t.identifiers), g = createContext(n, h.requestId(_$9), { operationId: _$9 }), v = await ie$1(() => e.artifact.load(m, g));
	if (!F$4(v, m.id)) throw new StudioHostSessionError(`unexpected-artifact`, `The host returned an artifact outside the Blueprint session profile.`, [createDiagnostic(`studio.host/unexpected-artifact`, `The artifact port did not return the configured Blueprint.`, `blocking`, { artifactId: m.id })]);
	let y = P$4(v.value, v.revision);
	assertBlueprintWithinSessionPolicy(y, n.limits);
	let b = new StudioSession({
		document: y,
		limits: n.limits,
		maximumHistoryEntries: n.limits.maxHistoryEntries,
		mode: resolveSessionMode(n),
		permissions: n.permissions,
		sessionGeneration: n.sessionGeneration
	});
	return b.markSaved(y.revision), new A$5(e, n, h, i, a, o, u, b, y.revision);
}
var A$5 = class {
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
		this.#e = e, this.#t = t, this.#n = n, this.negotiation = ae$1(r), this.diagnostics = cloneContractValue(r.diagnostics), this.session = c, this.#s = l, this.recovery = i ? Object.freeze({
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
		let t = mutationFingerprint(null, this.#t), n = this.#y(C$9, t), r = createContext(this.#t, this.#n.requestId(C$9), {
			idempotencyKey: n,
			operationId: C$9
		}), i = await this.#v(() => e.discard(r));
		return this.#_(C$9, t), i;
	}
	async #u() {
		this.#g();
		let e = this.#e.recovery;
		if (e === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated recovery adapter is unavailable.`);
		let t = createContext(this.#t, this.#n.requestId(S$9), { operationId: S$9 }), n = await this.#v(() => e.load(t));
		return {
			...n.revision === void 0 ? {} : { revision: n.revision },
			value: n.value === null ? null : cloneContractValue(n.value)
		};
	}
	async #d(e) {
		if (this.#g(), !Y$3(e)) throw new StudioHostSessionError(`invalid-model-reference`, `A model read requires a canonical artifact identifier and semantic version.`);
		let t = this.#e.model;
		if (t === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated model adapter is unavailable.`);
		let n = cloneContractValue(e), r = createContext(this.#t, this.#n.requestId(y$9), { operationId: y$9 }), i = await this.#v(() => t.get(n, r));
		if (!I$4(i, n)) throw adapterContractFailure(`studio.host/unexpected-model-result`, `The model port returned a document outside the requested model coordinate.`);
		return {
			...i.revision === void 0 ? {} : { revision: i.revision },
			value: cloneContractValue(i.value)
		};
	}
	async #f() {
		this.#g();
		let e = this.#e.model;
		if (e === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated model adapter is unavailable.`);
		let t = createContext(this.#t, this.#n.requestId(b$9), { operationId: b$9 }), n = await this.#v(() => e.list(t));
		if (!L$3(n)) throw adapterContractFailure(`studio.host/unexpected-model-result`, `The model port returned a malformed or duplicate model collection.`);
		return {
			...n.revision === void 0 ? {} : { revision: n.revision },
			value: cloneContractValue(n.value).sort(re$1)
		};
	}
	async #p(e, t) {
		this.#g();
		let n = this.#s, r = {
			...e,
			revision: n
		}, i = mutationFingerprint(r, this.#t, n), a = this.#y(v$9, i), o = createContext(this.#t, this.#n.requestId(v$9), {
			expectedRevision: n,
			idempotencyKey: a,
			operationId: v$9
		}), s = await this.#v(() => this.#e.artifact.save(r, o));
		if (s.value !== null || !$$2(s.revision)) throw adapterContractFailure(`studio.host/missing-accepted-revision`, `The artifact save did not return its accepted revision.`);
		return this.#s = s.revision, this.session.markSaved(s.revision, t), this.#_(v$9, i), {
			revision: s.revision,
			value: null
		};
	}
	async #m(e) {
		if (this.#g(), !R$4(e)) throw new StudioHostSessionError(`invalid-resource-query`, `A resource search requires a canonical resource type, bounded limit, cursor, and search text.`);
		let t = this.#e.resource;
		if (t === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated resource adapter is unavailable.`);
		let n = cloneContractValue(e), r = createContext(this.#t, this.#n.requestId(w$9), { operationId: w$9 }), i = await this.#v(() => t.search(n, r));
		if (!z$3(i, n)) throw adapterContractFailure(`studio.host/unexpected-resource-result`, `The resource port returned a malformed, mismatched, duplicate, or oversized search page.`);
		return {
			...i.revision === void 0 ? {} : { revision: i.revision },
			value: cloneContractValue(i.value)
		};
	}
	async #h(e) {
		this.#g();
		let t = this.#e.recovery;
		if (t === void 0) throw adapterContractFailure(`studio.host/adapter-port-unavailable`, `The negotiated recovery adapter is unavailable.`);
		let n = cloneContractValue(e), r = mutationFingerprint(n, this.#t), i = this.#y(x$9, r), a = createContext(this.#t, this.#n.requestId(x$9), {
			idempotencyKey: i,
			operationId: x$9
		}), o = await this.#v(() => t.store(n, a));
		return this.#_(x$9, r), o;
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
		let n = j$5((e) => this.#e.idempotencyKey(e), e, `idempotency`), r = `${e}\u0000${n}`, i = this.#t.get(r);
		if (i !== void 0 && i !== t) throw new StudioHostSessionError(`invalid-identifier`, `The idempotency-key factory reused a key for another mutation intent.`);
		return this.#t.set(r, t), n;
	}
	requestId(e) {
		let t = j$5((e) => this.#e.requestId(e), e, `request`);
		if (this.#n.has(t)) throw new StudioHostSessionError(`invalid-identifier`, `The request-ID factory returned an identifier already used by this session.`);
		return this.#n.add(t), t;
	}
};
function j$5(e, t, n) {
	let r;
	try {
		r = e(t);
	} catch {
		throw new StudioHostSessionError(`invalid-identifier`, `The ${n}-ID factory failed to allocate an identifier.`);
	}
	if (!Q$2(r)) throw new StudioHostSessionError(`invalid-identifier`, `The ${n}-ID factory returned a non-canonical stable identifier.`);
	return r;
}
function ee$1(e, t, n) {
	let r = t.hostCapabilities.ports.find((e) => e.id === p$8);
	if (r !== void 0) {
		let e = [_$9];
		t.sessionState === `editable` && e.push(v$9);
		for (let t of e) r.operations.includes(t) || n.diagnostics.push(createDiagnostic(`studio.host/missing-required-operation`, `The host does not advertise the required ${t} operation.`, `blocking`, { operationId: t }));
	}
	if (!t.features.offlineRecovery) return !1;
	let i = t.hostCapabilities.ports.find((e) => e.id === h$8);
	if (i === void 0) return !1;
	let a = !0;
	for (let e of [
		x$9,
		S$9,
		C$9
	]) i.operations.includes(e) || (a = !1, n.diagnostics.push(createDiagnostic(`studio.host/missing-optional-operation`, `The optional recovery port omits ${e}; recovery is disabled.`, `information`, { operationId: e })));
	return e.recovery === void 0 && (a = !1, n.diagnostics.push(createDiagnostic(`studio.host/adapter-port-unavailable`, `The capability document advertises recovery but the adapter does not implement it.`, `information`, { port: h$8 }))), a;
}
function te$1(e, t, n) {
	let r = t.hostCapabilities.ports.find((e) => e.id === m$8);
	if (r === void 0) return !1;
	let i = !0;
	for (let e of [b$9, y$9]) r.operations.includes(e) || (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/missing-optional-operation`, `The model port omits ${e}; model binding is disabled.`, `information`, { operationId: e })));
	return e.model === void 0 && (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/adapter-port-unavailable`, `The capability document advertises model reads but the adapter does not implement them.`, `information`, { port: m$8 }))), i;
}
function ne$1(e, t, n) {
	let r = t.hostCapabilities.ports.find((e) => e.id === g$8);
	if (r === void 0) return !1;
	let i = !0;
	return r.operations.includes(w$9) || (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/missing-optional-operation`, `The resource port omits ${w$9}; resource discovery is disabled.`, `information`, { operationId: w$9 }))), e.resource === void 0 && (i = !1, n.diagnostics.push(createDiagnostic(`studio.host/adapter-port-unavailable`, `The capability document advertises resource discovery but the adapter does not implement it.`, `information`, { port: g$8 }))), i;
}
function M$4(e, t) {
	e.artifacts.blueprint === void 0 && t.diagnostics.push(createDiagnostic(`studio.host/missing-blueprint-artifact`, `A Blueprint session requires a locked Blueprint artifact reference.`, `blocking`)), (e.mode !== `blueprint` || e.composite !== `single`) && t.diagnostics.push(createDiagnostic(`studio.host/unsupported-session-profile`, `This host-session profile opens only single Blueprint configurations.`, `blocking`, {
		composite: e.composite,
		mode: e.mode
	}));
}
function N$4(e, t) {
	let n = new Set(t ?? []);
	return n.delete(p$8), e.features.offlineRecovery && n.add(h$8), e.hostCapabilities.ports.some((e) => e.id === m$8) && n.add(m$8), e.hostCapabilities.ports.some((e) => e.id === g$8) && n.add(g$8), [...n];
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
function P$4(e, t) {
	let n = t ?? e.revision;
	if (!$$2(n)) throw new StudioHostSessionError(`unexpected-artifact`, `The loaded Blueprint does not carry a valid accepted revision.`, [createDiagnostic(`studio.host/missing-accepted-revision`, `The loaded Blueprint does not carry a valid accepted revision.`, `blocking`)]);
	return cloneContractValue({
		...e,
		revision: n
	});
}
function F$4(e, t) {
	if (typeof e != `object` || !e || Array.isArray(e) || !(`value` in e)) return !1;
	let n = e.value;
	return typeof n == `object` && !!n && !Array.isArray(n) && `kind` in n && n.kind === `blueprint` && `id` in n && n.id === t;
}
function I$4(e, t) {
	if (!q$3(e) || !J$3(e.value)) return !1;
	let n = X$2(t);
	return e.value.id === t.id && e.value.version === t.version && (n === void 0 || e.value.revision === n) && (e.revision === void 0 || e.revision === e.value.revision);
}
function L$3(e) {
	if (!q$3(e) || !Array.isArray(e.value)) return !1;
	let t = /* @__PURE__ */ new Set();
	for (let n of e.value) {
		if (!J$3(n)) return !1;
		let e = `${n.id}\u0000${n.version}\u0000${n.revision}`;
		if (t.has(e)) return !1;
		t.add(e);
	}
	return !0;
}
function R$4(e) {
	return !G$3(e) || !K$3(e, [`limit`, `resourceType`], [`cursor`, `search`]) ? !1 : typeof e.limit == `number` && Number.isSafeInteger(e.limit) && e.limit >= STUDIO_RESOURCE_SEARCH_LIMITS.minimumLimit && e.limit <= STUDIO_RESOURCE_SEARCH_LIMITS.maximumLimit && U$4(e.resourceType) && W$3(e.cursor, STUDIO_RESOURCE_SEARCH_LIMITS.maximumCursorLength, !1) && W$3(e.search, STUDIO_RESOURCE_SEARCH_LIMITS.maximumSearchLength, !0);
}
function z$3(e, t) {
	return !(!q$3(e) || !B$3(e.value, t));
}
function B$3(e, t) {
	if (!G$3(e) || !K$3(e, [`items`], [`nextCursor`]) || !Array.isArray(e.items) || e.items.length > t.limit || !W$3(e.nextCursor, STUDIO_RESOURCE_SEARCH_LIMITS.maximumCursorLength, !1)) return !1;
	let n = /* @__PURE__ */ new Set();
	for (let r of e.items) {
		if (!V$4(r, t.resourceType) || n.has(r.id)) return !1;
		n.add(r.id);
	}
	return !0;
}
function V$4(e, t) {
	return G$3(e) && K$3(e, [
		`id`,
		`label`,
		`resourceType`
	]) && Q$2(e.id) && e.resourceType === t && H$4(e.label);
}
function H$4(e) {
	return G$3(e) && K$3(e, [`key`], [`defaultMessage`]) && U$4(e.key) && (e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length >= 1 && e.defaultMessage.length <= 500);
}
function U$4(e) {
	return typeof e == `string` && e.length <= 160 && E$7.test(e);
}
function W$3(e, t, n) {
	return e === void 0 || typeof e == `string` && e.length <= t && (n || e.length >= 1);
}
function G$3(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function K$3(e, t, n = []) {
	let r = /* @__PURE__ */ new Set([...t, ...n]);
	return t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => r.has(e));
}
function q$3(e) {
	return typeof e != `object` || !e || Array.isArray(e) || !(`value` in e) ? !1 : !(`revision` in e) || $$2(e.revision);
}
function J$3(e) {
	return O$5.validate(e);
}
function Y$3(e) {
	return k$5.validate(e);
}
function X$2(e) {
	let t = e;
	return $$2(t.revision) ? t.revision : void 0;
}
function re$1(e, t) {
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
async function ie$1(e) {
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
function ae$1(e) {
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
	return typeof e == `string` && e.length >= 1 && e.length <= 240 && !D$6.has(e) && T$8.test(e);
}
function $$2(e) {
	return typeof e == `string` && e.length >= 1 && e.length <= 200;
}
// node_modules/@kumwe/studio-core/dist/schema-profile.js
var n$13 = 1e4;
var r$12 = 1024;
var i$12 = 1e4;
var a$9 = 1e3;
var o$12 = 262144;
var s$10 = 1024;
var c$8 = 1e3;
Object.freeze({
	maxAlternatives: 64,
	maxDescriptionLength: n$13,
	maxEnumMembers: r$12,
	maxExamples: 100,
	maxJsonDepth: 64,
	maxJsonItems: i$12,
	maxJsonProperties: a$9,
	maxObjectKeyLength: 200,
	maxPropertyNames: 512,
	maxReferenceLength: 500,
	maxReferences: 128,
	maxSchemaBytes: o$12,
	maxSchemaDepth: 32,
	maxSchemaMapProperties: 512,
	maxSchemaNodes: s$10,
	maxTitleLength: c$8
});
Object.freeze([
	`invalid-root`,
	`unsupported-keyword`,
	`invalid-keyword-value`,
	`unsafe-member`,
	`limit-exceeded`,
	`invalid-reference`,
	`recursive-schema`
]);
var StudioSchemaProfileError = class extends TypeError {
	code;
	schemaPath;
	constructor(e, t, n, r) {
		super(n, r), this.name = `StudioSchemaProfileError`, this.code = e, this.schemaPath = t;
	}
};
var l$7 = new Set(`$defs.$ref.$schema.additionalProperties.allOf.anyOf.const.default.dependentRequired.description.else.enum.examples.exclusiveMaximum.exclusiveMinimum.if.items.maxItems.maxLength.maxProperties.maximum.minItems.minLength.minProperties.minimum.multipleOf.not.oneOf.prefixItems.properties.propertyNames.readOnly.required.then.title.type.uniqueItems.writeOnly`.split(`.`));
var u$8 = /* @__PURE__ */ new Set([
	`array`,
	`boolean`,
	`integer`,
	`null`,
	`number`,
	`object`,
	`string`
]);
var d$7 = class extends RangeError {};
var f$9 = class extends TypeError {};
function compileStudioPropertySchema(e) {
	Y$2(e) || L$2(`invalid-root`, ``, `Studio property schema root must be a JSON Schema object.`);
	try {
		U$3(e);
	} catch (e) {
		e instanceof d$7 && L$2(`limit-exceeded`, ``, `Studio property schema exceeds ${o$12} canonical UTF-8 bytes.`), e instanceof f$9 || L$2(`invalid-root`, ``, `Studio property schema must be a bounded canonical JSON document.`, e);
	}
	let n = {
		references: 0,
		schemaNodes: 0,
		seen: /* @__PURE__ */ new WeakSet()
	}, r = [];
	k$4(() => p$7(e, ``, 1, n), r), k$4(() => P$3(e), r), k$4(() => O$4(e), r);
	let i = A$4(e, r);
	if (i !== void 0) throw i;
	try {
		return compileProfileSchema(e);
	} catch (e) {
		L$2(`invalid-keyword-value`, ``, `Studio property schema does not compile under the strict profile.`, e);
	}
}
function assertStudioPropertySchema(e) {
	compileStudioPropertySchema(e);
}
function p$7(e, t, r, i) {
	Y$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a JSON Schema object.`), J$2(e, t, i), _$8(t, r, i);
	for (let [a, o] of G$2(e)) {
		let e = R$3(t, a);
		switch (N$3(a, t), l$7.has(a) || L$2(`unsupported-keyword`, e, `${z$2(e)} uses keyword ${JSON.stringify(a)}, which is not allowed by the Studio Schema Profile.`), a) {
			case `$defs`:
			case `properties`:
				m$7(o, e, r + 1, i);
				break;
			case `additionalProperties`:
			case `else`:
			case `if`:
			case `items`:
			case `not`:
			case `propertyNames`:
			case `then`:
				g$7(o, e, r + 1, i);
				break;
			case `allOf`:
			case `anyOf`:
			case `oneOf`:
			case `prefixItems`:
				h$7(o, e, r + 1, i);
				break;
			case `$ref`:
				v$8(o, e, i);
				break;
			case `$schema`:
				o !== `https://json-schema.org/draft/2020-12/schema` && L$2(`invalid-keyword-value`, e, `${z$2(e)} must declare JSON Schema Draft 2020-12.`);
				break;
			case `enum`:
				y$8(o, e, 1, i);
				break;
			case `examples`:
				b$8(o, e, 1, i);
				break;
			case `dependentRequired`:
				x$8(o, e, i);
				break;
			case `required`:
				S$8(o, e, 512, i);
				break;
			case `type`:
				C$8(o, e, i);
				break;
			case `description`:
				w$8(o, e, n$13);
				break;
			case `title`:
				w$8(o, e, c$8);
				break;
			case `maxItems`:
			case `maxLength`:
			case `maxProperties`:
			case `minItems`:
			case `minLength`:
			case `minProperties`:
				T$7(o, e);
				break;
			case `exclusiveMaximum`:
			case `exclusiveMinimum`:
			case `maximum`:
			case `minimum`:
				E$6(o, e);
				break;
			case `multipleOf`:
				E$6(o, e), o <= 0 && L$2(`invalid-keyword-value`, e, `${z$2(e)} must be greater than zero.`);
				break;
			case `readOnly`:
			case `uniqueItems`:
			case `writeOnly`:
				typeof o != `boolean` && L$2(`invalid-keyword-value`, e, `${z$2(e)} must be a boolean.`);
				break;
			case `const`:
			case `default`: D$5(o, e, 1, i);
		}
	}
}
function m$7(e, t, n, r) {
	Y$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be an object of schemas.`), J$2(e, t, r);
	let i = Object.keys(e);
	i.length > 512 && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds 512 schema entries.`);
	for (let a of i.sort(q$2)) N$3(a, t), p$7(e[a], R$3(t, a), n, r);
}
function h$7(e, t, n, r) {
	Array.isArray(e) && K$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a dense JSON array of schemas.`), e.length === 0 && L$2(`invalid-keyword-value`, t, `${z$2(t)} must contain at least one schema.`), e.length > 64 && L$2(`limit-exceeded`, t, `${z$2(t)} must contain at most 64 schemas.`), J$2(e, t, r);
	for (let [i, a] of e.entries()) g$7(a, R$3(t, String(i)), n, r);
}
function g$7(e, t, n, r) {
	typeof e == `boolean` ? _$8(t, n, r) : p$7(e, t, n, r);
}
function _$8(e, t, n) {
	t > 32 && L$2(`limit-exceeded`, e, `${z$2(e)} exceeds the Studio Schema Profile depth limit.`), n.schemaNodes += 1, n.schemaNodes > s$10 && L$2(`limit-exceeded`, e, `Studio property schema exceeds ${s$10} schema nodes.`);
}
function v$8(e, t, n) {
	V$3(e) || L$2(`invalid-reference`, t, `${z$2(t)} must be a bounded local JSON Pointer reference.`), n.references += 1, n.references > 128 && L$2(`limit-exceeded`, t, `Studio property schema exceeds 128 references.`);
}
function y$8(t, n, i, a) {
	Array.isArray(t) && K$2(t) || L$2(`invalid-keyword-value`, n, `${z$2(n)} must be a dense JSON array.`), t.length === 0 && L$2(`invalid-keyword-value`, n, `${z$2(n)} must contain at least one value.`), t.length > r$12 && L$2(`limit-exceeded`, n, `${z$2(n)} exceeds ${r$12} members.`), J$2(t, n, a);
	let o = /* @__PURE__ */ new Set();
	for (let [r, s] of t.entries()) {
		D$5(s, R$3(n, String(r)), i, a);
		let t = canonicalStringify(s, { maximumDepth: 65 });
		o.has(t) && L$2(`invalid-keyword-value`, R$3(n, String(r)), `${z$2(n)} must contain unique JSON values.`), o.add(t);
	}
}
function b$8(e, t, n, r) {
	Array.isArray(e) && K$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a dense JSON array.`), e.length > 100 && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds 100 examples.`), J$2(e, t, r);
	for (let [i, a] of e.entries()) D$5(a, R$3(t, String(i)), n, r);
}
function x$8(e, t, n) {
	Y$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be an object of property-name arrays.`), J$2(e, t, n);
	let r = Object.keys(e);
	r.length > 512 && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds 512 dependency entries.`);
	for (let i of r.sort(q$2)) N$3(i, t), S$8(e[i], R$3(t, i), 512, n);
}
function S$8(e, t, n, r) {
	Array.isArray(e) && K$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a dense array of property names.`), e.length > n && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds ${n} property names.`), J$2(e, t, r);
	let i = /* @__PURE__ */ new Set();
	for (let [n, r] of e.entries()) typeof r != `string` && L$2(`invalid-keyword-value`, R$3(t, String(n)), `${z$2(t)} must contain only property-name strings.`), N$3(r, t, R$3(t, String(n))), i.has(r) && L$2(`invalid-keyword-value`, R$3(t, String(n)), `${z$2(t)} must list unique property names.`), i.add(r);
}
function C$8(e, t, n) {
	if (typeof e == `string`) {
		u$8.has(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} names an unknown JSON Schema type.`);
		return;
	}
	(!Array.isArray(e) || !K$2(e) || e.length === 0 || e.length > 7) && L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a type name or a non-empty array of at most seven names.`), J$2(e, t, n);
	let r = /* @__PURE__ */ new Set();
	for (let [n, i] of e.entries()) (typeof i != `string` || !u$8.has(i) || r.has(i)) && L$2(`invalid-keyword-value`, R$3(t, String(n)), `${z$2(t)} must list unique, known JSON Schema type names.`), r.add(i);
}
function w$8(e, t, n) {
	typeof e != `string` && L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a string.`), H$3(e) > n && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds ${n} characters.`);
}
function T$7(e, t) {
	(typeof e != `number` || !Number.isInteger(e) || e < 0) && L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a non-negative integer.`);
}
function E$6(e, t) {
	typeof e == `number` && Number.isFinite(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a finite number.`);
}
function D$5(e, t, n, r) {
	if (!(e === null || typeof e == `boolean` || typeof e == `string` || typeof e == `number` && Number.isFinite(e))) {
		if (n > 64 && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds the Studio Schema Profile JSON depth limit.`), Array.isArray(e)) {
			K$2(e) || L$2(`invalid-keyword-value`, t, `${z$2(t)} must be a dense JSON array.`), J$2(e, t, r), e.length > i$12 && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds ${i$12} JSON items.`);
			for (let [i, a] of e.entries()) D$5(a, R$3(t, String(i)), n + 1, r);
		} else if (Y$2(e)) {
			J$2(e, t, r);
			let i = Object.keys(e);
			i.length > a$9 && L$2(`limit-exceeded`, t, `${z$2(t)} exceeds ${a$9} JSON properties.`);
			for (let a of i.sort(q$2)) N$3(a, t), D$5(e[a], R$3(t, a), n + 1, r);
		} else L$2(`invalid-keyword-value`, t, `${z$2(t)} is not JSON-compatible.`);
	}
}
function O$4(e) {
	e.additionalProperties !== !1 && L$2(`invalid-root`, `/additionalProperties`, `Studio property schema root must declare additionalProperties: false.`), e.type !== `object` && L$2(`invalid-root`, `/type`, `Studio property schema root must declare exactly type "object".`);
}
function k$4(e, t) {
	try {
		e();
	} catch (e) {
		if (e instanceof StudioSchemaProfileError) {
			t.push(e);
			return;
		}
		throw e;
	}
}
function A$4(e, t) {
	let n;
	for (let r of t) (n === void 0 || j$4(e, r.schemaPath, n.schemaPath) < 0) && (n = r);
	return n;
}
function j$4(e, t, n) {
	let r = M$3(t), i = M$3(n), a = e, o = Math.min(r.length, i.length);
	for (let e = 0; e < o; e += 1) {
		let t = r[e], n = i[e];
		if (t === void 0 || n === void 0) break;
		if (t !== n) {
			if (Array.isArray(a)) {
				let e = Number(t), r = Number(n);
				if (Number.isSafeInteger(e) && Number.isSafeInteger(r)) return e - r;
			}
			return q$2(t, n);
		}
		a = (Y$2(a) || Array.isArray(a)) && Object.hasOwn(a, t) ? a[t] : void 0;
	}
	return r.length - i.length;
}
function M$3(e) {
	return e === `` ? [] : e.slice(1).split(`/`).map((e) => e.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`));
}
function N$3(e, t, n = R$3(t, e)) {
	H$3(e) > 200 && L$2(`limit-exceeded`, n, `${z$2(t)} contains an object member name longer than 200 characters.`), (e.length === 0 || e === `__proto__` || e === `constructor` || e === `prototype` || B$2(e)) && L$2(`unsafe-member`, n, `${z$2(t)} contains forbidden object member name ${JSON.stringify(e)}.`);
}
function P$3(e) {
	let t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], a = [], o = /* @__PURE__ */ new WeakSet(), s = 0, c = (e, t) => ({
		parent: e,
		token: t
	}), l = (e) => {
		let t = [], n = e;
		for (; n !== void 0;) t.push(n.token), n = n.parent;
		let r = ``;
		for (let e = t.length - 1; e >= 0; --e) {
			let n = t[e];
			n !== void 0 && (r = R$3(r, n));
		}
		return r;
	}, u = (e) => {
		let t = n.get(e);
		if (t !== void 0) return t;
		let a = r.length;
		return n.set(e, a), r.push([]), i.push([]), a;
	}, d = (e, t) => {
		r[e]?.push(t), i[t]?.push(e);
	};
	u(e);
	let f = [{
		depth: 1,
		diagnosticsEligible: !0,
		node: e,
		path: void 0
	}];
	for (; f.length > 0;) {
		let n = f.pop();
		if (n === void 0 || o.has(n.node)) continue;
		o.add(n.node);
		let r = u(n.node), i = [], p = (e, t, a = n.diagnosticsEligible) => {
			if (!Y$2(e)) return;
			let o = u(e);
			d(r, o);
			let s = n.depth + 1;
			i.push({
				depth: s,
				diagnosticsEligible: a && s <= 32,
				node: e,
				path: t
			});
		};
		for (let [i, o] of G$2(n.node)) {
			let f = c(n.path, i);
			switch (i) {
				case `$defs`:
				case `properties`:
					if (Y$2(o)) {
						let e = Object.keys(o), t = e.length <= 512;
						t && e.sort(q$2);
						for (let r of e) p(o[r], c(f, r), n.diagnosticsEligible && t);
					}
					break;
				case `$ref`:
					if (V$3(o)) {
						let i = n.diagnosticsEligible && (s += 1) <= 128, c = i ? l(f) : ``;
						try {
							let n = I$3(e, o, c);
							if (!n.schemaPosition) i && t.push(new StudioSchemaProfileError(`invalid-reference`, c, `Local schema reference ${o} does not resolve to a schema position.`));
							else if (Y$2(n.value)) {
								let e = u(n.value);
								d(r, e), i && a.push({
									path: c,
									source: r,
									target: e
								});
							}
						} catch (e) {
							if (e instanceof StudioSchemaProfileError) i && t.push(e);
							else throw e;
						}
					}
					break;
				case `additionalProperties`:
				case `else`:
				case `if`:
				case `items`:
				case `not`:
				case `propertyNames`:
				case `then`:
					p(o, f);
					break;
				case `allOf`:
				case `anyOf`:
				case `oneOf`:
				case `prefixItems`: if (Array.isArray(o)) {
					let e = o.length > 0 && o.length <= 64 && K$2(o);
					for (let t = 0; t < o.length; t += 1) Object.hasOwn(o, t) && p(o[t], c(f, String(t)), n.diagnosticsEligible && e);
				}
			}
		}
		for (let e = i.length - 1; e >= 0; --e) {
			let t = i[e];
			t !== void 0 && f.push(t);
		}
	}
	let p = F$3(r, i);
	for (let e of a) p[e.source] === p[e.target] && t.push(new StudioSchemaProfileError(`recursive-schema`, e.path, `Recursive contributed schemas are not admitted by the alpha profile.`));
	let m = A$4(e, t);
	if (m !== void 0) throw m;
}
function F$3(e, t) {
	let n = new Uint8Array(e.length), r = [];
	for (let t = 0; t < e.length; t += 1) {
		if (n[t] !== 0) continue;
		n[t] = 1;
		let i = [{
			edge: 0,
			node: t
		}];
		for (; i.length > 0;) {
			let t = i[i.length - 1];
			if (t === void 0) break;
			let a = (e[t.node] ?? [])[t.edge];
			a === void 0 ? (r.push(t.node), i.pop()) : (t.edge += 1, n[a] === 0 && (n[a] = 1, i.push({
				edge: 0,
				node: a
			})));
		}
	}
	let i = new Int32Array(e.length);
	i.fill(-1);
	let a = 0;
	for (let e = r.length - 1; e >= 0; --e) {
		let n = r[e];
		if (n === void 0 || i[n] !== -1) continue;
		i[n] = a;
		let o = [n];
		for (; o.length > 0;) {
			let e = o.pop();
			if (e !== void 0) for (let n of t[e] ?? []) i[n] === -1 && (i[n] = a, o.push(n));
		}
		a += 1;
	}
	return i;
}
function I$3(e, t, n) {
	if (t === `#`) return {
		schemaPosition: !0,
		value: e
	};
	let r = e, i = `schema`;
	for (let e of t.slice(2).split(`/`)) {
		let a = e.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`), o = `other`;
		if (i === `schema` && Y$2(r)) switch (a) {
			case `$defs`:
			case `properties`:
				o = `schema-map`;
				break;
			case `additionalProperties`:
			case `else`:
			case `if`:
			case `items`:
			case `not`:
			case `propertyNames`:
			case `then`:
				o = `schema`;
				break;
			case `allOf`:
			case `anyOf`:
			case `oneOf`:
			case `prefixItems`: o = `schema-array`;
		}
		else (i === `schema-map` && Y$2(r) || i === `schema-array` && Array.isArray(r)) && (o = `schema`);
		!Y$2(r) && !Array.isArray(r) && L$2(`invalid-reference`, n, `Local schema reference ${t} does not resolve to a schema.`), Object.hasOwn(r, a) || L$2(`invalid-reference`, n, `Local schema reference ${t} does not resolve to a schema.`), r = r[a], i = o;
	}
	return typeof r != `boolean` && !Y$2(r) && L$2(`invalid-reference`, n, `Local schema reference ${t} does not resolve to a schema.`), {
		schemaPosition: i === `schema`,
		value: r
	};
}
function L$2(e, t, n, r) {
	throw new StudioSchemaProfileError(e, t, n, r === void 0 ? void 0 : { cause: r });
}
function R$3(e, t) {
	return `${e}/${t.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`)}`;
}
function z$2(e) {
	return e === `` ? `schema root` : e;
}
function B$2(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !0;
	}
	return !1;
}
function V$3(e) {
	return typeof e == `string` && H$3(e) <= 500 && !B$2(e) && /^#(?:\/(?:[A-Za-z0-9._!$&'()*+,;=:@-]|~[01])*)*$/u.test(e);
}
function H$3(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		t += 1;
		let r = e.charCodeAt(n);
		r >= 55296 && r <= 56319 && n + 1 < e.length && (e.charCodeAt(n + 1) & 64512) == 56320 && (n += 1);
	}
	return t;
}
function U$3(e) {
	let t = [e], n = /* @__PURE__ */ new WeakSet(), r = 0, i = (e) => {
		if (r += e, r > o$12) throw new d$7();
	};
	for (; t.length > 0;) {
		let e = t.pop();
		if (e === null) {
			i(4);
			continue;
		}
		switch (typeof e) {
			case `boolean`:
				i(e ? 4 : 5);
				continue;
			case `number`:
				if (!Number.isFinite(e)) throw new f$9();
				i(JSON.stringify(Object.is(e, -0) ? 0 : e).length);
				continue;
			case `string`:
				W$2(e, i);
				continue;
			case `object`: break;
			default: throw new f$9();
		}
		if (n.has(e)) throw new f$9();
		if (n.add(e), Array.isArray(e)) {
			let n = e;
			if (i(2 + Math.max(0, n.length - 1)), !K$2(n)) throw new f$9();
			for (let e = n.length - 1; e >= 0; --e) {
				let r = n[e];
				if (r === void 0) throw new f$9();
				t.push(r);
			}
			continue;
		}
		if (!Y$2(e)) throw new f$9();
		let r = Object.keys(e);
		i(2 + Math.max(0, r.length - 1));
		for (let n = r.length - 1; n >= 0; --n) {
			let a = r[n];
			if (a === void 0) continue;
			let o = e[a];
			if (o === void 0) throw new f$9();
			W$2(a, i), i(1), t.push(o);
		}
	}
}
function W$2(e, t) {
	t(2);
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (r === 34 || r === 92 || r === 8 || r === 9 || r === 10 || r === 12 || r === 13) t(2);
		else if (r <= 31) t(6);
		else if (r <= 127) t(1);
		else if (r <= 2047) t(2);
		else if (r >= 55296 && r <= 56319) {
			let r = e.charCodeAt(n + 1);
			n + 1 < e.length && (r & 64512) == 56320 ? (t(4), n += 1) : t(6);
		} else t(r >= 56320 && r <= 57343 ? 6 : 3);
	}
}
function G$2(e) {
	let t = Object.keys(e);
	if (t.length <= l$7.size) return t.sort(q$2).map((t) => [t, e[t]]);
	let n = [], r;
	for (let e of t) l$7.has(e) ? n.push(e) : (r === void 0 || q$2(e, r) < 0) && (r = e);
	return r !== void 0 && n.push(r), n.sort(q$2).map((t) => [t, e[t]]);
}
function K$2(e) {
	let t = Object.keys(e);
	return t.length === e.length && t.every((e, t) => e === String(t));
}
function q$2(e, t) {
	return e < t ? -1 : +(e > t);
}
function J$2(e, t, n) {
	n.seen.has(e) && L$2(`invalid-root`, t, `${z$2(t)} reuses or cycles a JSON object.`), n.seen.add(e);
}
function Y$2(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
// node_modules/@kumwe/studio-core/dist/registry.js
var BlockRegistry = class {
	#e = /* @__PURE__ */ new Map();
	constructor(e = []) {
		for (let t of e) this.register(t);
	}
	register(r, i = {}) {
		if (assertStudioPropertySchema(r.propertySchema), i.verifiedIntegrity !== void 0 && !n$12(i.verifiedIntegrity)) throw TypeError(`Host-verified block integrity must be a canonical SRI sha256/384/512 value.`);
		let a = this.#e.get(r.type);
		if (a === void 0 && (a = /* @__PURE__ */ new Map(), this.#e.set(r.type, a)), a.has(r.version)) throw Error(`Block ${r.type}@${r.version} is already registered.`);
		let o = { definition: cloneContractValue(r) };
		i.verifiedIntegrity !== void 0 && (o.verifiedIntegrity = i.verifiedIntegrity), a.set(r.version, o);
	}
	resolve(e, t) {
		return this.resolveRegistration(e, t)?.definition;
	}
	resolveRegistration(t, n) {
		let r = this.#e.get(t)?.get(n);
		if (r === void 0) return;
		let i = { definition: cloneContractValue(r.definition) };
		return r.verifiedIntegrity !== void 0 && (i.verifiedIntegrity = r.verifiedIntegrity), i;
	}
	definitions() {
		return [...this.#e.values()].flatMap((e) => [...e.values()]).map((t) => cloneContractValue(t.definition));
	}
};
function n$12(e) {
	return /^(?:sha256-[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=|sha384-[A-Za-z0-9+/]{64}|sha512-[A-Za-z0-9+/]{85}[AQgw]==)(?![\s\S])/u.test(e);
}
// node_modules/@kumwe/studio-core/dist/semver.js
var e$11 = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(?:-((?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9][0-9]*|[0-9]*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/u;
function parseSemanticVersion(t) {
	let n = t.length <= 100 ? e$11.exec(t) : null;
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
		return t$10(e), e;
	}).join(` `);
}
function satisfiesVersionRange(e, n) {
	return parseSemanticVersion(e), normalizeVersionRange(n).split(/\s+/u).map(t$10).every((t) => {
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
function t$10(e) {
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
var _$7 = {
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
		this.#e = new Map(r.map((e) => [x$7(e.kind, e.id, e.version), cloneContractValue(e.payload)])), this.#t = e, this.#n = t, this.#r = n;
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
		let r = this.#e.get(x$7(e, t, n));
		return r === void 0 ? void 0 : cloneContractValue(r);
	}
	contributions(e) {
		if (e === `block`) return this.blocks();
		let t = `${e}\u0000`;
		return [...this.#e.entries()].filter(([e]) => e.startsWith(t)).sort(([e], [t]) => e.localeCompare(t)).map(([, e]) => cloneContractValue(e));
	}
	authoringTargets() {
		return [...this.#e.entries()].filter(([e]) => e.startsWith(`authoring-target\0`)).sort(([e], [t]) => e.localeCompare(t)).map(([, e]) => cloneContractValue(e));
	}
	resolveAuthoringTarget(e, t) {
		let n = this.authoringTargets().find((t) => t.id === e.targetId);
		if (n === void 0 || !T$6(n, e, t)) return;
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
		let t = C$7(e.kind);
		return w$7(this.#e, t, e.id).filter((t) => satisfiesVersionRange(t.version, e.versions)).sort((e, t) => compareSemanticVersions(t.version, e.version))[0]?.payload;
	}
};
var v$7 = class extends BlockRegistry {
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
		let r = y$7(t), i = this.#i(e, r);
		if (i.length > 0) throw this.#e.has(e.id) || this.#e.set(e.id, {
			contributions: y$7({ blocks: [] }),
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
		if (!S$7(e.contribution)) return { reason: `not-installed` };
		if (this.#t.resolveContribution(e.contribution, e.id, e.version) === void 0) return this.#r(e.contribution, e.id, e.version);
	}
	#n(e, t) {
		return this.#r(`block`, e, t);
	}
	#r(e, t, n) {
		for (let r of this.#e.values()) {
			let i = b$7(r.contributions).filter((n) => n.kind === e && n.id === t).map((e) => e.version);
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
		for (let i of b$7(t)) {
			if (i.owner.id !== e.id || i.owner.version !== e.version) {
				n.push(E$5(`studio.contribution/owner-mismatch`, `${i.kind} ${i.id} declares owner ${i.owner.id}@${i.owner.version}.`));
				continue;
			}
			let t = x$7(i.kind, i.id, i.version);
			if (r.has(t)) {
				n.push(E$5(`studio.contribution/duplicate-contribution`, `${i.kind} ${i.id}@${i.version} is contributed twice by ${e.id}.`));
				continue;
			}
			r.add(t);
			let a = this.#a(i.kind, i.id, e.id);
			a !== void 0 && n.push(E$5(`studio.contribution/cross-owner-collision`, `${i.kind} ${i.id} is owned by ${a}.`));
			let o = _$7[i.kind];
			if (!o.validate(i.payload)) {
				let e = o.errors?.[0];
				n.push(E$5(`studio.contribution/invalid-definition`, `${i.kind} ${i.id}@${i.version} ${e?.instancePath ?? `document`} ${e?.message ?? `violates its canonical schema`}.`));
			}
		}
		if (n.length === 0) try {
			let n = new v$7();
			for (let t of this.#e.values()) if (t.state === `active` && t.owner.id !== e.id) for (let e of t.contributions.blocks) n.register(cloneContractValue(e));
			for (let e of t.blocks) n.register(cloneContractValue(e));
			for (let e of t.fieldAdapters) e.optionSchema !== void 0 && assertStudioPropertySchema(e.optionSchema);
		} catch (e) {
			n.push(E$5(`studio.contribution/invalid-definition`, e instanceof Error ? e.message : `A contributed definition is invalid.`));
		}
		return n;
	}
	#a(e, t, n) {
		for (let r of this.#e.values()) if (r.owner.id !== n && r.state !== `purged` && b$7(r.contributions).some((n) => n.kind === e && n.id === t)) return r.owner.id;
	}
	#o(e) {
		let t = new v$7(), n = [], r = [];
		for (let e of this.#e.values()) if (e.state === `active`) {
			n.push(cloneContractValue(e.owner));
			for (let n of e.contributions.blocks) t.register(cloneContractValue(n));
			r.push(...b$7(e.contributions));
		}
		return t.seal(), new RegistryGeneration(e, n, t, r);
	}
	#s(e) {
		let t = this.#e.get(e);
		if (t === void 0) throw new StudioContributionError(`Extension ${e} is not known to the contribution runtime.`, []);
		return t;
	}
};
function y$7(e) {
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
function b$7(e) {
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
function x$7(e, t, n) {
	return `${e}\u0000${t}\u0000${n}`;
}
function S$7(e) {
	return e === `authoring-target` || e === `block` || e === `design-vocabulary` || e === `field-adapter` || e === `inspector` || e === `migration` || e === `pattern`;
}
function C$7(e) {
	return e === `block-definition` ? `block` : e;
}
function w$7(e, t, n) {
	let r = `${t}\u0000${n}\u0000`;
	return [...e.entries()].filter(([e]) => e.startsWith(r)).map(([e, t]) => ({
		payload: cloneContractValue(t),
		version: e.slice(r.length)
	}));
}
function T$6(e, t, n) {
	return e.surface !== t.resourceContext.surface || t.resourceContext.resource === void 0 || !e.resourceTypes.includes(t.resourceContext.resource.type) || !e.eligibility.includes(t.intent) || t.requestedPresentation !== void 0 && !e.presentationStates.includes(t.requestedPresentation) || n.mode !== void 0 && !e.modes.includes(n.mode) ? !1 : e.requiredCapabilities.every((e) => n.capabilities.some((t) => t.id === e.id && satisfiesVersionRange(t.version, e.versions)));
}
function E$5(e, t) {
	return {
		code: e,
		message: {
			defaultMessage: t,
			key: `studio.contribution/activation`
		},
		severity: `blocking`
	};
}
// node_modules/@kumwe/studio-core/dist/production.js
var CORE_PRODUCTION_BLOCK_TYPES = Object.freeze({
	...CORE_LAYOUT_BLOCK_TYPES,
	accordion: `studio.core/accordion`,
	accordionItem: `studio.core/accordion-item`,
	article: `studio.core/article`,
	attachment: `studio.core/attachment`,
	audio: `studio.core/audio`,
	badge: `studio.core/badge`,
	callToAction: `studio.core/call-to-action`,
	callout: `studio.core/callout`,
	card: `studio.core/card`,
	chart: `studio.core/chart`,
	code: `studio.core/code`,
	contentCollection: `studio.core/content-collection`,
	contentReference: `studio.core/content-reference`,
	countdown: `studio.core/countdown`,
	cover: `studio.core/cover`,
	descriptionItem: `studio.core/description-item`,
	descriptionList: `studio.core/description-list`,
	diagram: `studio.core/diagram`,
	dialog: `studio.core/dialog`,
	divider: `studio.core/divider`,
	drawing: `studio.core/drawing`,
	embed: `studio.core/embed`,
	gallery: `studio.core/gallery`,
	heading: `studio.core/heading`,
	icon: `studio.core/icon`,
	image: `studio.core/image`,
	label: `studio.core/label`,
	math: `studio.core/math`,
	money: `studio.core/money`,
	navigation: `studio.core/navigation`,
	navigationItem: `studio.core/navigation-item`,
	notice: `studio.core/notice`,
	popover: `studio.core/popover`,
	progress: `studio.core/progress`,
	richText: `studio.core/rich-text`,
	search: `studio.core/search`,
	spinner: `studio.core/spinner`,
	tab: `studio.core/tab`,
	table: `studio.core/table`,
	tabs: `studio.core/tabs`,
	video: `studio.core/video`
});
var CORE_PRODUCTION_CONTROL_IDS = Object.freeze({
	chart: `studio.control/chart`,
	drawing: `studio.control/drawing`,
	mediaCollection: `studio.control/media-collection`,
	mediaReference: `studio.control/media-reference`,
	money: `studio.control/money`,
	presentation: `studio.control/presentation`,
	richText: `studio.control/rich-text`,
	scopedCss: `studio.control/scoped-css`,
	source: `studio.control/source`,
	table: `studio.control/table`
});
Object.freeze([
	`studio.pattern/article`,
	`studio.pattern/collection-index`,
	`studio.pattern/document-header`,
	`studio.pattern/faq`,
	`studio.pattern/feature-grid`,
	`studio.pattern/hero`,
	`studio.pattern/media-gallery`,
	`studio.pattern/pricing`,
	`studio.pattern/product`,
	`studio.pattern/tabbed-content`
]);
var s$9 = `1.0.0`;
var c$7 = Object.freeze({
	id: `studio.core/blocks`,
	version: s$9
});
var l$6 = Object.freeze([{
	capability: `studio.renderer/semantic-web`,
	surface: `preview`,
	versions: `^1.0.0`
}, {
	capability: `studio.renderer/semantic-web`,
	surface: `web`,
	versions: `^1.0.0`
}]);
var u$7 = Object.freeze(Object.values(CORE_PRODUCTION_BLOCK_TYPES));
var d$6 = Object.freeze(u$7.filter((e) => e !== CORE_PRODUCTION_BLOCK_TYPES.accordionItem && e !== CORE_PRODUCTION_BLOCK_TYPES.descriptionItem && e !== CORE_PRODUCTION_BLOCK_TYPES.navigationItem && e !== CORE_PRODUCTION_BLOCK_TYPES.tab));
var f$8 = (e, t = !1) => ({
	authoring: { control: `studio.control/single-line-text` },
	id: e,
	label: F$2(`port-${e}`, I$2(e)),
	multiple: !1,
	required: t,
	valueType: `text`
});
var p$6 = (e, t = !1) => ({
	authoring: { control: `studio.control/integer` },
	id: e,
	label: F$2(`port-${e}`, I$2(e)),
	multiple: !1,
	required: t,
	valueType: `integer`
});
var m$6 = (e = `content`) => ({
	authoring: {
		control: CORE_PRODUCTION_CONTROL_IDS.richText,
		profile: `studio.rich-text/marketing`
	},
	id: e,
	label: F$2(`port-${e}`, I$2(e)),
	multiple: !1,
	required: !1,
	valueType: `rich-text`
});
var h$6 = (e, t = !1) => ({
	authoring: { control: t ? CORE_PRODUCTION_CONTROL_IDS.mediaCollection : CORE_PRODUCTION_CONTROL_IDS.mediaReference },
	id: e,
	label: F$2(`port-${e}`, I$2(e)),
	multiple: t,
	required: !1,
	valueType: `media`
});
var g$6 = (e) => ({
	authoring: {
		control: CORE_PRODUCTION_CONTROL_IDS.source,
		profile: e
	},
	id: `source`,
	label: F$2(`port-source`, `Source`),
	multiple: !1,
	required: !0,
	valueType: `text`
});
var _$6 = (e, t) => ({
	authoring: { readOnly: !0 },
	id: e,
	label: F$2(`port-${e}`, I$2(e)),
	multiple: t,
	required: !0,
	valueType: `resource`
});
var v$6 = (e = 2e4) => ({
	maxLength: e,
	type: `string`
});
var y$6 = () => ({ type: `boolean` });
var b$6 = (...e) => ({ enum: e });
var x$6 = (e, t) => ({
	maximum: t,
	minimum: e,
	type: `integer`
});
var S$6 = E$4();
var C$6 = Object.freeze({
	accordion: {
		accessibility: `composite`,
		controls: { "allow-multiple": `studio.control/switch` },
		defaults: { "allow-multiple": !1 },
		properties: { "allow-multiple": y$6() },
		slots: [{
			accepts: [CORE_PRODUCTION_BLOCK_TYPES.accordionItem],
			id: `items`,
			maximum: 50
		}]
	},
	accordionItem: {
		accessibility: `composite`,
		controls: { expanded: `studio.control/switch` },
		defaults: { expanded: !1 },
		ports: [f$8(`title`, !0)],
		properties: { expanded: y$6() },
		slots: [{
			accepts: d$6,
			id: `content`,
			maximum: 100
		}]
	},
	article: {
		accessibility: `landmark`,
		defaults: {},
		ports: [f$8(`title`)],
		slots: [{
			accepts: d$6,
			id: `content`,
			maximum: 200
		}]
	},
	attachment: {
		accessibility: `media`,
		controls: { download: `studio.control/switch` },
		defaults: { download: !0 },
		ports: [h$6(`asset`), f$8(`label`)],
		properties: { download: y$6() }
	},
	audio: {
		accessibility: `media`,
		controls: {
			autoplay: `studio.control/switch`,
			controls: `studio.control/switch`
		},
		defaults: {
			autoplay: !1,
			controls: !0
		},
		ports: [h$6(`asset`), f$8(`transcript`)],
		properties: {
			autoplay: y$6(),
			controls: y$6()
		}
	},
	badge: {
		accessibility: `text`,
		controls: {
			appearance: `studio.control/select`,
			tone: `studio.control/select`
		},
		defaults: {
			appearance: `solid`,
			tone: `neutral`
		},
		ports: [f$8(`label`, !0)],
		properties: {
			appearance: b$6(`outline`, `soft`, `solid`),
			tone: b$6(`error`, `information`, `neutral`, `success`, `warning`)
		}
	},
	callToAction: {
		accessibility: `interactive`,
		controls: {
			appearance: `studio.control/select`,
			href: `studio.control/single-line-text`
		},
		defaults: {
			appearance: `primary`,
			href: ``
		},
		ports: [f$8(`label`, !0)],
		properties: {
			appearance: b$6(`primary`, `secondary`, `link`),
			href: v$6(2048)
		}
	},
	callout: {
		accessibility: `composite`,
		controls: { tone: `studio.control/select` },
		defaults: { tone: `information` },
		ports: [f$8(`title`), m$6()],
		properties: { tone: b$6(`information`, `success`, `warning`, `danger`) }
	},
	card: {
		accessibility: `composite`,
		controls: { appearance: `studio.control/select` },
		defaults: { appearance: `plain` },
		ports: [
			h$6(`media`),
			f$8(`title`),
			m$6(`summary`)
		],
		properties: { appearance: b$6(`plain`, `bordered`, `elevated`) },
		slots: [{
			accepts: d$6,
			id: `actions`,
			maximum: 5
		}]
	},
	chart: {
		accessibility: `data-display`,
		defaults: {},
		ports: [{
			authoring: {
				control: CORE_PRODUCTION_CONTROL_IDS.chart,
				profile: `studio.chart/canonical`
			},
			id: `chart`,
			label: F$2(`port-chart`, `Chart`),
			multiple: !1,
			required: !0,
			valueType: `studio.value/chart`
		}]
	},
	code: {
		accessibility: `text`,
		controls: {
			language: `studio.control/single-line-text`,
			"show-line-numbers": `studio.control/switch`
		},
		defaults: {
			language: `text`,
			"show-line-numbers": !1
		},
		ports: [g$6(`studio.source/code`)],
		properties: {
			language: v$6(100),
			"show-line-numbers": y$6()
		}
	},
	contentCollection: {
		accessibility: `data-display`,
		controls: {
			limit: `studio.control/integer`,
			presentation: `studio.control/select`
		},
		defaults: {
			limit: 12,
			presentation: `cards`
		},
		ports: [_$6(`items`, !0)],
		properties: {
			limit: x$6(1, 100),
			presentation: b$6(`cards`, `grid`, `list`, `slideshow`)
		}
	},
	contentReference: {
		accessibility: `data-display`,
		controls: { presentation: `studio.control/select` },
		defaults: { presentation: `summary` },
		ports: [_$6(`item`, !1)],
		properties: { presentation: b$6(`full`, `summary`, `title`) }
	},
	countdown: {
		accessibility: `data-display`,
		controls: {
			display: `studio.control/select`,
			"expired-behavior": `studio.control/select`
		},
		defaults: {
			display: `detailed`,
			"expired-behavior": `zero`
		},
		ports: [f$8(`target`, !0), f$8(`completion-message`)],
		properties: {
			display: b$6(`compact`, `detailed`),
			"expired-behavior": b$6(`hide`, `message`, `zero`)
		}
	},
	cover: {
		accessibility: `composite`,
		controls: {
			alignment: `studio.control/select`,
			overlay: `studio.control/select`
		},
		defaults: {
			alignment: `center`,
			overlay: `medium`
		},
		ports: [h$6(`background`)],
		properties: {
			alignment: b$6(`center`, `end`, `start`),
			overlay: b$6(`light`, `medium`, `none`, `strong`)
		},
		slots: [{
			accepts: d$6,
			id: `content`,
			maximum: 100
		}]
	},
	descriptionItem: {
		accessibility: `text`,
		defaults: {},
		ports: [f$8(`term`, !0), m$6(`description`)]
	},
	descriptionList: {
		accessibility: `data-display`,
		defaults: {},
		ports: [f$8(`title`)],
		slots: [{
			accepts: [CORE_PRODUCTION_BLOCK_TYPES.descriptionItem],
			id: `items`,
			maximum: 100
		}]
	},
	diagram: {
		accessibility: `data-display`,
		controls: { theme: `studio.control/select` },
		defaults: { theme: `neutral` },
		ports: [g$6(`studio.source/mermaid`)],
		properties: { theme: b$6(`dark`, `forest`, `neutral`) }
	},
	dialog: {
		accessibility: `interactive`,
		controls: {
			modal: `studio.control/switch`,
			presentation: `studio.control/select`
		},
		defaults: {
			modal: !0,
			presentation: `modal`
		},
		ports: [f$8(`trigger-label`, !0), f$8(`title`, !0)],
		properties: {
			modal: y$6(),
			presentation: b$6(`modal`, `offcanvas`, `overlay`)
		},
		slots: [{
			accepts: d$6,
			id: `content`,
			maximum: 100
		}]
	},
	divider: {
		accessibility: `structural`,
		controls: { style: `studio.control/select` },
		defaults: { style: `solid` },
		ports: [f$8(`label`)],
		properties: { style: b$6(`dashed`, `dotted`, `solid`) }
	},
	drawing: {
		accessibility: `media`,
		defaults: {},
		ports: [{
			authoring: {
				control: CORE_PRODUCTION_CONTROL_IDS.drawing,
				profile: `studio.drawing/canonical`
			},
			id: `drawing`,
			label: F$2(`port-drawing`, `Drawing`),
			multiple: !1,
			required: !0,
			valueType: `studio.value/drawing`
		}]
	},
	embed: {
		accessibility: `media`,
		controls: { "aspect-ratio": `studio.control/select` },
		defaults: { "aspect-ratio": `16:9` },
		ports: [_$6(`resource`, !1)],
		properties: { "aspect-ratio": b$6(`1:1`, `4:3`, `16:9`, `21:9`) }
	},
	gallery: {
		accessibility: `composite`,
		controls: {
			autoplay: `studio.control/switch`,
			columns: `studio.control/integer`,
			lightbox: `studio.control/switch`,
			presentation: `studio.control/select`
		},
		defaults: {
			autoplay: !1,
			columns: 4,
			lightbox: !1,
			presentation: `grid`
		},
		ports: [h$6(`items`, !0)],
		properties: {
			autoplay: y$6(),
			columns: x$6(1, 12),
			lightbox: y$6(),
			presentation: b$6(`grid`, `slideshow`)
		}
	},
	heading: {
		accessibility: `text`,
		controls: { level: `studio.control/select` },
		defaults: { level: 2 },
		ports: [f$8(`text`, !0)],
		properties: { level: x$6(1, 6) }
	},
	icon: {
		accessibility: `media`,
		controls: {
			decorative: `studio.control/switch`,
			name: `studio.control/single-line-text`
		},
		defaults: {
			decorative: !0,
			name: `symbol`
		},
		ports: [f$8(`alternative-text`)],
		properties: {
			decorative: y$6(),
			name: v$6(200)
		}
	},
	image: {
		accessibility: `media`,
		controls: {
			fit: `studio.control/select`,
			loading: `studio.control/select`
		},
		defaults: {
			fit: `cover`,
			loading: `lazy`
		},
		ports: [h$6(`asset`)],
		properties: {
			fit: b$6(`contain`, `cover`, `fill`, `scale-down`),
			loading: b$6(`eager`, `lazy`)
		}
	},
	label: {
		accessibility: `text`,
		controls: { tone: `studio.control/select` },
		defaults: { tone: `neutral` },
		ports: [f$8(`text`, !0)],
		properties: { tone: b$6(`error`, `information`, `neutral`, `success`, `warning`) }
	},
	math: {
		accessibility: `text`,
		controls: { "display-mode": `studio.control/switch` },
		defaults: { "display-mode": !0 },
		ports: [g$6(`studio.source/latex`)],
		properties: { "display-mode": y$6() }
	},
	money: {
		accessibility: `data-display`,
		defaults: {},
		ports: [{
			authoring: {
				control: CORE_PRODUCTION_CONTROL_IDS.money,
				profile: `studio.money/canonical`
			},
			id: `amount`,
			label: F$2(`port-amount`, `Amount`),
			multiple: !1,
			required: !0,
			valueType: `money`
		}]
	},
	navigation: {
		accessibility: `landmark`,
		controls: { presentation: `studio.control/select` },
		defaults: { presentation: `nav` },
		ports: [f$8(`label`)],
		properties: { presentation: b$6(`breadcrumbs`, `dotnav`, `dropnav`, `navbar`, `nav`, `pagination`, `subnav`, `thumbnav`) },
		slots: [{
			accepts: [CORE_PRODUCTION_BLOCK_TYPES.navigationItem],
			id: `items`,
			maximum: 100
		}]
	},
	navigationItem: {
		accessibility: `interactive`,
		controls: {
			current: `studio.control/switch`,
			href: `studio.control/single-line-text`
		},
		defaults: {
			current: !1,
			href: ``
		},
		ports: [f$8(`label`, !0)],
		properties: {
			current: y$6(),
			href: v$6(2048)
		},
		slots: [{
			accepts: [CORE_PRODUCTION_BLOCK_TYPES.navigationItem],
			id: `children`,
			maximum: 50
		}]
	},
	notice: {
		accessibility: `composite`,
		controls: {
			dismissible: `studio.control/switch`,
			tone: `studio.control/select`
		},
		defaults: {
			dismissible: !1,
			tone: `information`
		},
		ports: [f$8(`title`), m$6()],
		properties: {
			dismissible: y$6(),
			tone: b$6(`comment`, `error`, `information`, `success`, `warning`)
		}
	},
	popover: {
		accessibility: `interactive`,
		controls: {
			"dismiss-on-blur": `studio.control/switch`,
			placement: `studio.control/select`,
			presentation: `studio.control/select`
		},
		defaults: {
			"dismiss-on-blur": !0,
			placement: `auto`,
			presentation: `popover`
		},
		ports: [f$8(`trigger-label`, !0), f$8(`title`)],
		properties: {
			"dismiss-on-blur": y$6(),
			placement: b$6(`auto`, `bottom`, `left`, `right`, `top`),
			presentation: b$6(`dropbar`, `dropdown`, `popover`, `tooltip`)
		},
		slots: [{
			accepts: d$6,
			id: `content`,
			maximum: 100
		}]
	},
	progress: {
		accessibility: `data-display`,
		controls: { maximum: `studio.control/integer` },
		defaults: { maximum: 100 },
		ports: [f$8(`label`), p$6(`value`, !0)],
		properties: { maximum: x$6(1, 1e6) }
	},
	richText: {
		accessibility: `text`,
		defaults: {},
		ports: [m$6()]
	},
	search: {
		accessibility: `interactive`,
		controls: {
			action: `studio.control/single-line-text`,
			"query-parameter": `studio.control/single-line-text`
		},
		defaults: {
			action: ``,
			"query-parameter": `q`
		},
		ports: [f$8(`label`), f$8(`placeholder`)],
		properties: {
			action: v$6(2048),
			"query-parameter": v$6(100)
		}
	},
	spinner: {
		accessibility: `data-display`,
		controls: {
			active: `studio.control/switch`,
			size: `studio.control/select`
		},
		defaults: {
			active: !0,
			size: `medium`
		},
		ports: [f$8(`label`)],
		properties: {
			active: y$6(),
			size: b$6(`large`, `medium`, `small`)
		}
	},
	tab: {
		accessibility: `composite`,
		defaults: {},
		ports: [f$8(`title`, !0)],
		slots: [{
			accepts: d$6,
			id: `content`,
			maximum: 100
		}]
	},
	tabs: {
		accessibility: `composite`,
		controls: { activation: `studio.control/select` },
		defaults: { activation: `automatic` },
		properties: { activation: b$6(`automatic`, `manual`) },
		slots: [{
			accepts: [CORE_PRODUCTION_BLOCK_TYPES.tab],
			id: `items`,
			maximum: 30
		}]
	},
	table: {
		accessibility: `data-display`,
		defaults: {},
		ports: [{
			authoring: {
				control: CORE_PRODUCTION_CONTROL_IDS.table,
				profile: `studio.table/canonical`
			},
			id: `table`,
			label: F$2(`port-table`, `Table`),
			multiple: !1,
			required: !0,
			valueType: `studio.value/table`
		}]
	},
	video: {
		accessibility: `media`,
		controls: {
			autoplay: `studio.control/switch`,
			controls: `studio.control/switch`,
			muted: `studio.control/switch`
		},
		defaults: {
			autoplay: !1,
			controls: !0,
			muted: !1
		},
		ports: [
			h$6(`asset`),
			h$6(`poster`),
			f$8(`captions`)
		],
		properties: {
			autoplay: y$6(),
			controls: y$6(),
			muted: y$6()
		}
	}
});
function createCoreProductionBlockDefinitions() {
	let e = buildCoreLayoutFamily(d$6, l$6, (e) => `layout-${e}-r1`).map(T$5), t = Object.keys(C$6).map((e) => w$6(e, C$6[e]));
	return [...e, ...t];
}
function coreProductionInitialProperties(e) {
	if (isCoreLayoutBlockType(e)) return coreLayoutInitialProperties(e);
	let t = P$2(e);
	return cloneContractValue(C$6[t].defaults);
}
function isCoreProductionBlockType(e) {
	return u$7.includes(e);
}
function createCoreProductionPatterns() {
	return [
		O$3(`article`, [k$3(`article`, `stack`, {}, [k$3(`article-title`, `heading`, { text: `Article title` }), k$3(`article-body`, `richText`, { content: N$2(`Start writing…`) })])]),
		O$3(`collection-index`, [k$3(`collection-index`, `section`, {}, [k$3(`collection-heading`, `heading`, { text: `Latest content` }), k$3(`collection`, `contentCollection`, {}, void 0, { items: j$3(`studio.query/content`) })])]),
		O$3(`document-header`, [k$3(`document-header`, `columns`, {}, [k$3(`document-logo`, `image`), k$3(`document-title`, `heading`, { text: `Document title` })])]),
		O$3(`faq`, [k$3(`faq`, `accordion`, {}, [k$3(`faq-item`, `accordionItem`, { title: `Question` }, [k$3(`faq-answer`, `richText`, { content: N$2(`Answer`) })])])]),
		O$3(`feature-grid`, [k$3(`features`, `grid`, {}, [
			k$3(`feature-one`, `card`, { title: `Feature one` }),
			k$3(`feature-two`, `card`, { title: `Feature two` }),
			k$3(`feature-three`, `card`, { title: `Feature three` })
		])]),
		O$3(`hero`, [k$3(`hero`, `section`, {}, [k$3(`hero-stack`, `stack`, {}, [
			k$3(`hero-title`, `heading`, { text: `Build something meaningful` }),
			k$3(`hero-copy`, `richText`, { content: N$2(`A portable Studio page.`) }),
			k$3(`hero-action`, `callToAction`, { label: `Get started` })
		])])]),
		O$3(`media-gallery`, [k$3(`media-gallery`, `gallery`)]),
		O$3(`pricing`, [k$3(`pricing`, `card`, { title: `Plan` }, [k$3(`price`, `money`, { amount: {
			amount: `0.00`,
			currency: `USD`
		} }), k$3(`price-action`, `callToAction`, { label: `Choose plan` })])]),
		O$3(`product`, [k$3(`product`, `columns`, {}, [k$3(`product-media`, `gallery`), k$3(`product-copy`, `stack`, {}, [
			k$3(`product-title`, `heading`, { text: `Product` }),
			k$3(`product-description`, `richText`, { content: N$2(`Product description`) }),
			k$3(`product-price`, `money`, {}, void 0, { amount: M$2(`catalog/product-price`, `studio.resource/money`) })
		])])]),
		O$3(`tabbed-content`, [k$3(`tabbed-content`, `tabs`, {}, [k$3(`tab-one`, `tab`, { title: `First` }, [k$3(`tab-one-copy`, `richText`, { content: N$2(`First panel`) })]), k$3(`tab-two`, `tab`, { title: `Second` }, [k$3(`tab-two-copy`, `richText`, { content: N$2(`Second panel`) })])])])
	];
}
function w$6(t, r) {
	let i = CORE_PRODUCTION_BLOCK_TYPES[t];
	return {
		accessibility: {
			accessibleName: r.accessibility === `decorative` || r.accessibility === `structural` ? `not-applicable` : `derived`,
			category: r.accessibility,
			keyboard: F$2(`block-keyboard`, `Use Studio controls to edit and reorder this block.`),
			outputChecks: [`studio.check/accessible-name`, `studio.check/reflow`],
			reducedMotion: [
				`audio`,
				`gallery`,
				`video`
			].includes(t) ? `disable-motion` : `not-applicable`
		},
		category: `studio.category/${R$2(r.accessibility)}`,
		contractVersion: STUDIO_CONTRACT_VERSION,
		editingModes: [`blueprint`, `content`],
		icon: {
			kind: `symbol`,
			value: L$1(t)
		},
		kind: `block-definition`,
		label: F$2(`block-${L$1(t)}`, I$2(t)),
		owner: c$7,
		ports: cloneContractValue([...r.ports ?? []]),
		propertyControls: [...Object.entries(r.controls ?? {}).map(([e, t]) => ({
			control: t,
			property: e
		})), {
			control: CORE_PRODUCTION_CONTROL_IDS.presentation,
			property: `design`
		}],
		propertySchema: {
			additionalProperties: !1,
			properties: cloneContractValue({
				...r.properties ?? {},
				design: S$6
			}),
			...r.required === void 0 ? {} : { required: [...r.required] },
			type: `object`
		},
		rendererRequirements: cloneContractValue([...l$6]),
		revision: `production-${L$1(t)}-r1`,
		slots: (r.slots ?? []).map((e) => ({
			accepts: { types: cloneContractValue([...e.accepts]) },
			id: e.id,
			label: F$2(`slot-${e.id}`, I$2(e.id)),
			maximum: e.maximum ?? 100,
			minimum: e.minimum ?? 0,
			ordered: !0
		})),
		themeControls: [],
		type: i,
		version: s$9
	};
}
function T$5(e) {
	let t = e.propertySchema.properties;
	if (!D$4(t)) throw TypeError(`${e.type} property schema must declare an object property map.`);
	return {
		...e,
		propertyControls: [...e.propertyControls ?? [], {
			control: CORE_PRODUCTION_CONTROL_IDS.presentation,
			property: `design`
		}],
		propertySchema: {
			...e.propertySchema,
			properties: cloneContractValue({
				...t,
				design: S$6
			})
		}
	};
}
function E$4() {
	let e = cloneContractValue(studioPresentationSchema);
	return delete e.$id, delete e.$schema, delete e.title, e;
}
function D$4(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function O$3(t, n) {
	let r = new Map(createCoreProductionBlockDefinitions().map((e) => [e.type, e])), i = /* @__PURE__ */ new Set(), a = (e) => {
		i.add(e.type), Object.values(e.slots).flat().forEach(a);
	};
	return n.forEach(a), {
		blockDependencies: [...i].sort().map((e) => {
			let n = r.get(e);
			if (n === void 0) throw Error(`Pattern ${t} uses unknown block ${e}.`);
			return {
				revision: n.revision,
				type: e,
				version: n.version
			};
		}),
		contractVersion: STUDIO_CONTRACT_VERSION,
		id: `studio.pattern/${t}`,
		kind: `pattern`,
		label: F$2(`pattern-${t}`, I$2(t)),
		owner: c$7,
		revision: `production-pattern-${t}-r1`,
		roots: n,
		version: s$9
	};
}
function k$3(e, t, n = {}, r, i = {}) {
	let a = CORE_PRODUCTION_BLOCK_TYPES[t], c = t === `section` || t === `accordionItem` || t === `dialog` || t === `popover` || t === `tab` ? `content` : t === `card` ? `actions` : `items`, l = {};
	for (let [e, t] of Object.entries(n)) l[e] = A$3({
		kind: `static-value`,
		value: t
	});
	for (let [e, t] of Object.entries(i)) l[e] = A$3(t);
	let u = {
		authoring: { mode: isCoreLayoutBlockType(a) || r !== void 0 ? `structural` : `content` },
		bindings: l,
		id: e,
		properties: coreProductionInitialProperties(a),
		slots: r === void 0 ? {} : { [c]: r },
		type: a,
		version: s$9
	};
	return t === `grid` && (u.responsive = { columns: {
		expanded: 4,
		medium: 2
	} }), u;
}
function A$3(e) {
	return {
		onError: `error`,
		onNull: `empty`,
		source: e,
		transforms: []
	};
}
function j$3(e) {
	return {
		kind: `query-reference`,
		parameters: {},
		query: e,
		version: s$9
	};
}
function M$2(e, t) {
	return {
		id: e,
		kind: `resource-reference`,
		resourceType: t
	};
}
function N$2(e) {
	return {
		content: [{
			content: [{
				text: e,
				type: `text`
			}],
			type: `paragraph`
		}],
		type: `doc`
	};
}
function P$2(e) {
	let t = Object.entries(CORE_PRODUCTION_BLOCK_TYPES).find(([, t]) => t === e);
	if (t === void 0 || isCoreLayoutBlockType(e)) throw TypeError(`Unsupported production block ${e}.`);
	return t[0];
}
function F$2(e, t) {
	return {
		defaultMessage: t,
		key: `studio.blocks/${e}`
	};
}
function I$2(e) {
	return e.replace(/([a-z])([A-Z])/gu, `$1 $2`).replaceAll(`-`, ` `).replace(/^./u, (e) => e.toUpperCase());
}
function L$1(e) {
	return e.replace(/([a-z])([A-Z])/gu, `$1-$2`).toLowerCase();
}
function R$2(e) {
	return e === `structural` || e === `landmark` ? `layout` : e;
}
// node_modules/@kumwe/studio-core/dist/production-values.js
var e$10 = /* @__PURE__ */ new Set([
	`bar`,
	`doughnut`,
	`line`,
	`pie`
]);
var t$9 = /^-?(?:0|[1-9][0-9]{0,17})(?:\.[0-9]{1,6})?$/u;
var n$11 = /^[A-Z]{3}$/u;
var r$11 = /^(?:#[0-9A-Fa-f]{6}|[a-z][a-z0-9-]{0,62}\/[a-z][a-z0-9-]{0,62})$/u;
function parseStudioChartSpec(t) {
	let n = i$11(t, [
		`datasets`,
		`labels`,
		`title`,
		`type`
	], `Chart`);
	if (typeof n.type != `string` || !e$10.has(n.type)) throw TypeError(`Chart type must be bar, doughnut, line, or pie.`);
	let r = a$8(n.labels, 200, 500, `Chart labels`);
	if (!Array.isArray(n.datasets) || n.datasets.length < 1 || n.datasets.length > 20) throw RangeError(`Chart datasets must contain between 1 and 20 datasets.`);
	let o = {
		datasets: n.datasets.map((e, t) => {
			let n = i$11(e, [`label`, `values`], `Chart dataset ${t}`);
			if (typeof n.label != `string` || n.label.length > 500) throw TypeError(`Chart dataset ${t} label must be a bounded string.`);
			if (!Array.isArray(n.values) || n.values.length > 200) throw RangeError(`Chart dataset ${t} values exceed the 200-value limit.`);
			let a = n.values.map((e) => {
				if (typeof e != `number` || !Number.isFinite(e) || Math.abs(e) > 0x38d7ea4c68000) throw TypeError(`Chart dataset ${t} contains an invalid finite number.`);
				return e;
			});
			if (a.length !== r.length) throw RangeError(`Chart dataset ${t} must have one value per label.`);
			return {
				label: n.label,
				values: a
			};
		}),
		labels: r,
		type: n.type
	};
	if (n.title !== void 0) {
		if (typeof n.title != `string` || n.title.length > 500) throw TypeError(`Chart title must be a bounded string.`);
		o.title = n.title;
	}
	return o;
}
function parseStudioDrawingDocument(e) {
	let t = i$11(e, [
		`alt`,
		`height`,
		`strokes`,
		`width`
	], `Drawing`), n = o$11(t.width, 1, 4096, `Drawing width`), a = o$11(t.height, 1, 4096, `Drawing height`);
	if (typeof t.alt != `string` || t.alt.length < 1 || t.alt.length > 5e3) throw TypeError(`Drawing alternative text must contain between 1 and 5000 characters.`);
	if (!Array.isArray(t.strokes) || t.strokes.length > 5e3) throw RangeError(`Drawing strokes exceed the 5000-stroke limit.`);
	let c = t.strokes.map((e, t) => {
		let o = i$11(e, [
			`color`,
			`points`,
			`width`
		], `Drawing stroke ${t}`);
		if (typeof o.color != `string` || !r$11.test(o.color)) throw TypeError(`Drawing stroke ${t} uses an invalid color token.`);
		if (typeof o.width != `number` || !Number.isFinite(o.width) || o.width < .25 || o.width > 64) throw RangeError(`Drawing stroke ${t} width is outside 0.25 through 64.`);
		if (!Array.isArray(o.points) || o.points.length < 1 || o.points.length > 1e4) throw RangeError(`Drawing stroke ${t} must contain 1 through 10000 points.`);
		let c = o.points.map((e, t) => {
			let r = i$11(e, [`x`, `y`], `Drawing point ${t}`);
			return {
				x: s$8(r.x, n, `Drawing point ${t} x`),
				y: s$8(r.y, a, `Drawing point ${t} y`)
			};
		});
		return {
			color: o.color,
			points: c,
			width: o.width
		};
	});
	return {
		alt: t.alt,
		height: a,
		strokes: c,
		width: n
	};
}
function parseStudioMoneyValue(e) {
	let r = i$11(e, [`amount`, `currency`], `Money`);
	if (typeof r.amount != `string` || !t$9.test(r.amount)) throw TypeError(`Money amount must be a canonical decimal string with at most six places.`);
	if (typeof r.currency != `string` || !n$11.test(r.currency)) throw TypeError(`Money currency must be an uppercase ISO-style three-letter code.`);
	return {
		amount: r.amount,
		currency: r.currency
	};
}
function parseStudioPresentationIntent(e) {
	let t = i$11(e, [
		`align`,
		`animation`,
		`height`,
		`inverse`,
		`margin`,
		`marker`,
		`padding`,
		`position`,
		`print`,
		`scrolling`,
		`visibility`,
		`width`
	], `Presentation intent`), n = c$6(t.align, [
		`center`,
		`end`,
		`start`,
		`stretch`
	], `align`), r = c$6(t.animation, [
		`fade`,
		`none`,
		`parallax`,
		`scale`,
		`slide`
	], `animation`), a = c$6(t.height, [
		`auto`,
		`content`,
		`full`,
		`viewport`
	], `height`), o;
	if (t.inverse !== void 0) {
		if (typeof t.inverse != `boolean`) throw TypeError(`inverse must be a boolean.`);
		o = t.inverse;
	}
	let s = c$6(t.margin, [
		`comfortable`,
		`compact`,
		`none`,
		`spacious`
	], `margin`), l = c$6(t.marker, [
		`check`,
		`decimal`,
		`disc`,
		`none`
	], `marker`), u = c$6(t.padding, [
		`comfortable`,
		`compact`,
		`none`,
		`spacious`
	], `padding`), d = c$6(t.position, [
		`flow`,
		`relative`,
		`sticky`
	], `position`), f = c$6(t.print, [
		`hide`,
		`only`,
		`show`
	], `print`), p = c$6(t.scrolling, [
		`auto`,
		`clip`,
		`snap`,
		`visible`
	], `scrolling`), m = c$6(t.width, [
		`auto`,
		`content`,
		`full`
	], `width`), h;
	if (t.visibility !== void 0) {
		let e = i$11(t.visibility, [
			`compact`,
			`expanded`,
			`medium`
		], `Presentation visibility`), n = c$6(e.compact, [`hidden`, `visible`], `compact visibility`), r = c$6(e.expanded, [`hidden`, `visible`], `expanded visibility`), a = c$6(e.medium, [`hidden`, `visible`], `medium visibility`);
		h = {
			...n === void 0 ? {} : { compact: n },
			...r === void 0 ? {} : { expanded: r },
			...a === void 0 ? {} : { medium: a }
		};
	}
	return {
		...n === void 0 ? {} : { align: n },
		...r === void 0 ? {} : { animation: r },
		...a === void 0 ? {} : { height: a },
		...o === void 0 ? {} : { inverse: o },
		...s === void 0 ? {} : { margin: s },
		...l === void 0 ? {} : { marker: l },
		...u === void 0 ? {} : { padding: u },
		...d === void 0 ? {} : { position: d },
		...f === void 0 ? {} : { print: f },
		...p === void 0 ? {} : { scrolling: p },
		...h === void 0 ? {} : { visibility: h },
		...m === void 0 ? {} : { width: m }
	};
}
function parseStudioTableDocument(e) {
	let t = i$11(e, [
		`caption`,
		`columns`,
		`rows`
	], `Table`), n = a$8(t.columns, 50, 500, `Table columns`);
	if (n.length === 0) throw RangeError(`Table must declare at least one column.`);
	if (!Array.isArray(t.rows) || t.rows.length > 1e3) throw RangeError(`Table rows exceed the 1000-row limit.`);
	let r = t.rows.map((e, t) => {
		let r = a$8(e, 50, 5e3, `Table row ${t}`);
		if (r.length !== n.length) throw RangeError(`Table row ${t} must contain one cell per column.`);
		return r;
	}), o;
	if (t.caption !== void 0) {
		if (typeof t.caption != `string` || t.caption.length > 500) throw TypeError(`Table caption must be a bounded string.`);
		o = t.caption;
	}
	return {
		...o === void 0 ? {} : { caption: o },
		columns: n,
		rows: r
	};
}
function i$11(e, t, n) {
	if (typeof e != `object` || !e || Array.isArray(e) || Object.getPrototypeOf(e) !== Object.prototype) throw TypeError(`${n} must be a plain JSON object.`);
	let r = e, i = new Set(t), a = Object.keys(r).find((e) => !i.has(e));
	if (a !== void 0) throw TypeError(`${n} contains unknown member ${a}.`);
	return r;
}
function a$8(e, t, n, r) {
	if (!Array.isArray(e) || e.length > t) throw RangeError(`${r} exceed their item limit.`);
	return e.map((e) => {
		if (typeof e != `string` || e.length > n) throw TypeError(`${r} must be bounded strings.`);
		return e;
	});
}
function o$11(e, t, n, r) {
	if (typeof e != `number` || !Number.isInteger(e) || e < t || e > n) throw RangeError(`${r} must be an integer from ${t} through ${n}.`);
	return e;
}
function s$8(e, t, n) {
	if (typeof e != `number` || !Number.isFinite(e) || e < 0 || e > t) throw RangeError(`${n} must be a finite coordinate inside the drawing bounds.`);
	return e;
}
function c$6(e, t, n) {
	if (e !== void 0) {
		if (typeof e != `string` || !t.some((t) => t === e)) throw TypeError(`${n} is not an allowed presentation value.`);
		return e;
	}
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
// node_modules/@kumwe/studio-core/dist/validation.js
var r$10 = compileProfileSchema(blueprintSchema, { schemas: [commonSchema] });
var i$10 = /* @__PURE__ */ new WeakMap();
var a$7 = 16777216;
var o$10 = 1e6;
var s$7 = 1e4;
function validateBlueprint(e, t, n = {}) {
	let i = [], a = m$5(n.maximumDepth, 32, `maximumDepth`), o = m$5(n.maximumNodes, 5e3, `maximumNodes`), s = c$5(e, a, o);
	if (s.length > 0) return {
		diagnostics: s,
		valid: !1
	};
	let u = l$5(e);
	if (u !== void 0) return {
		diagnostics: [u],
		valid: !1
	};
	if (!r$10.validate(e)) return i.push(...g$5(r$10.errors)), {
		diagnostics: i,
		valid: !1
	};
	let d = e, f = /* @__PURE__ */ new Set(), p = x$5(d.dependencyLock.blocks, i), h = 0, v = d.roots.map((e) => ({
		depth: 1,
		node: e
	})).reverse();
	for (; v.length > 0;) {
		let e = v.pop();
		if (e === void 0) break;
		let { depth: r, node: s } = e;
		if (h += 1, h > o) break;
		if (r > a) {
			i.push(E$3(`maximum-depth`, `Node depth exceeds the configured limit of ${a}.`, s.id));
			continue;
		}
		f.has(s.id) && i.push(E$3(`duplicate-node-id`, `Node identifier ${s.id} is not unique.`, s.id)), f.add(s.id);
		let c = t.resolveRegistration(s.type, s.version);
		c === void 0 ? i.push(E$3(`block-unavailable`, `Block ${s.type}@${s.version} is not registered.`, s.id)) : (S$5(s, c.definition, c.verifiedIntegrity, p.get(C$5(s.type, s.version)), i), _$5(s, c.definition, t, i), w$5(s, c.definition, i)), T$4(s, n.fieldPaths, i);
		let l = Object.values(s.slots);
		for (let e = l.length - 1; e >= 0; --e) {
			let t = l[e];
			if (t !== void 0) for (let e = t.length - 1; e >= 0; --e) {
				let n = t[e];
				n !== void 0 && v.push({
					depth: r + 1,
					node: n
				});
			}
		}
	}
	return h > o && i.push(E$3(`maximum-nodes`, `Blueprint contains more than the configured limit of ${o} nodes.`)), {
		diagnostics: i,
		valid: i.every((e) => e.severity !== `blocking` && e.severity !== `error`)
	};
}
function c$5(e, t, n) {
	if (!h$5(e) || !Array.isArray(e.roots)) return [];
	let r = e.roots;
	if (r.length > n) return [E$3(`maximum-nodes`, `Blueprint contains more than the configured limit of ${n} nodes.`)];
	let i = /* @__PURE__ */ new WeakSet(), a = r.length, o = r.map((e) => ({
		depth: 1,
		value: e
	})).reverse();
	for (; o.length > 0;) {
		let e = o.pop();
		if (e !== void 0 && h$5(e.value)) {
			if (i.has(e.value)) return [E$3(`cyclic-blueprint`, `Blueprint nodes must form an acyclic JSON tree.`)];
			if (i.add(e.value), e.depth > t) return [E$3(`maximum-depth`, `Node depth exceeds the configured limit of ${t}.`, typeof e.value.id == `string` ? e.value.id : void 0)];
			if (h$5(e.value.slots)) {
				for (let t of Object.values(e.value.slots)) if (Array.isArray(t)) {
					if (a += t.length, a > n) return [E$3(`maximum-nodes`, `Blueprint contains more than the configured limit of ${n} nodes.`)];
					for (let n = t.length - 1; n >= 0; --n) o.push({
						depth: e.depth + 1,
						value: t[n]
					});
				}
			}
		}
	}
	return [];
}
function l$5(e) {
	let t = /* @__PURE__ */ new WeakSet(), n = [{
		depth: 0,
		value: e
	}], r = 0, i = 0;
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		if (i += 1, i > o$10) return E$3(`maximum-json-values`, `Blueprint exceeds the fixed alpha limit of ${o$10} JSON values.`);
		if (e.depth > 64) return E$3(`maximum-value-depth`, `Blueprint JSON value depth exceeds the fixed alpha limit of 64.`);
		let { value: c } = e;
		if (c === null) r += 4;
		else if (typeof c == `boolean`) r += c ? 4 : 5;
		else if (typeof c == `number` && Number.isFinite(c)) r += String(c).length;
		else if (typeof c == `string`) r += p$5(c);
		else if (Array.isArray(c)) {
			if (!u$6(c)) return E$3(`non-json-value`, `Blueprint arrays must be dense JSON arrays.`);
			if (c.length > s$7) return E$3(`maximum-array-items`, `Blueprint arrays cannot exceed ${s$7} items.`);
			if (t.has(c)) return E$3(`cyclic-blueprint`, `Blueprint must be an acyclic JSON document.`);
			t.add(c), r += c.length + 2;
			for (let t = c.length - 1; t >= 0; --t) n.push({
				depth: e.depth + 1,
				value: c[t]
			});
		} else if (d$5(c)) {
			if (t.has(c)) return E$3(`cyclic-blueprint`, `Blueprint must be an acyclic JSON document.`);
			t.add(c);
			let i = Object.entries(c);
			if (i.length > s$7) return E$3(`maximum-object-properties`, `Blueprint objects cannot exceed ${s$7} properties.`);
			r += i.length + 2;
			for (let t = i.length - 1; t >= 0; --t) {
				let a = i[t];
				if (a === void 0) continue;
				let [o, s] = a;
				if (!f$7(o)) return E$3(`unsafe-json-member`, `Blueprint contains an unsafe JSON object member name.`);
				r += p$5(o) + 1, n.push({
					depth: e.depth + 1,
					value: s
				});
			}
		} else return E$3(`non-json-value`, `Blueprint must contain only JSON-compatible values.`);
		if (r > a$7) return E$3(`maximum-json-bytes`, `Blueprint exceeds the fixed alpha limit of ${a$7} encoded bytes.`);
	}
}
function u$6(e) {
	if (Object.getPrototypeOf(e) !== Array.prototype || Object.getOwnPropertySymbols(e).length) return !1;
	let t = Object.getOwnPropertyNames(e);
	return t.length === e.length + 1 && t[e.length] === `length` && t.slice(0, -1).every((e, t) => e === String(t));
}
function d$5(e) {
	if (!h$5(e) || Object.getOwnPropertySymbols(e).length > 0) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== Object.prototype && t !== null ? !1 : Object.getOwnPropertyNames(e).length === Object.keys(e).length;
}
function f$7(e) {
	if (e.length === 0 || e.length > 200 || e === `__proto__` || e === `prototype` || e === `constructor`) return !1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !1;
	}
	return !0;
}
function p$5(e) {
	let t = 2;
	for (let n = 0; n < e.length; n += 1) {
		let r = e.charCodeAt(n);
		if (r <= 31) t += 6;
		else if (r === 34 || r === 92) t += 2;
		else if (r <= 127) t += 1;
		else if (r <= 2047) t += 2;
		else if (r >= 55296 && r <= 56319) {
			let r = e.charCodeAt(n + 1);
			r >= 56320 && r <= 57343 ? (t += 4, n += 1) : t += 3;
		} else t += 3;
	}
	return t;
}
function m$5(e, t, n) {
	let r = e ?? t;
	if (!Number.isInteger(r) || r < 1) throw RangeError(`${n} must be a positive integer.`);
	return r;
}
function h$5(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function g$5(e) {
	return (e ?? []).map((e) => E$3(`schema-${e.keyword}`, e.message, void 0, e.instancePath));
}
function _$5(e, t, r, a) {
	let o = `${t.type}@${t.version}`, s = i$10.get(r);
	s === void 0 && (s = /* @__PURE__ */ new Map(), i$10.set(r, s));
	let c = s.get(o);
	if (c === void 0) {
		let e = compileProfileSchema(t.propertySchema);
		s.set(o, e), c = e;
	}
	v$5(e, c, e.properties, void 0, a);
	let l = /* @__PURE__ */ new Map();
	for (let t of Object.keys(e.responsive ?? {}).sort(D$3)) {
		let n = e.responsive?.[t];
		if (n !== void 0) for (let r of Object.keys(n).sort(D$3)) {
			let i = n[r];
			if (i === void 0) continue;
			let a = l.get(r) ?? { ...e.properties };
			a[t] = i, l.set(r, a);
		}
	}
	for (let t of [...l.keys()].sort(D$3)) {
		let n = l.get(t);
		n !== void 0 && v$5(e, c, n, t, a);
	}
}
function v$5(e, t, n, r, i) {
	t.validate(n) || i.push(...g$5(t.errors).map((t) => ({
		...t,
		code: `studio.validation/block-properties-${t.code.split(`/`).at(-1) ?? `invalid`}`,
		location: {
			...t.location,
			nodeId: e.id,
			...r === void 0 ? {} : { jsonPointer: y$5(t.location?.jsonPointer, r) }
		}
	})));
}
function y$5(e, t) {
	let n = e?.split(`/`).slice(1) ?? [], r = n.shift();
	return r === void 0 ? `/responsive/${b$5(t)}` : [
		``,
		`responsive`,
		r,
		b$5(t),
		...n
	].join(`/`);
}
function b$5(e) {
	return e.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`);
}
function x$5(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = C$5(r.type, r.version);
		n.has(e) ? t.push(E$3(`block-lock-duplicate`, `Blueprint dependency lock repeats block ${r.type}@${r.version}.`)) : n.set(e, r);
	}
	return n;
}
function S$5(e, t, n, r, i) {
	r === void 0 ? i.push(E$3(`block-lock-missing`, `Block ${e.type}@${e.version} is absent from the Blueprint dependency lock.`, e.id)) : (r.revision !== t.revision && i.push(E$3(`block-lock-revision-mismatch`, `Block ${e.type}@${e.version} resolves to revision ${t.revision}, not locked revision ${r.revision}.`, e.id)), r.integrity !== void 0 && n === void 0 ? i.push(E$3(`block-lock-integrity-unverified`, `Block ${e.type}@${e.version} has a locked integrity value that the registry cannot verify.`, e.id)) : r.integrity !== void 0 && r.integrity !== n && i.push(E$3(`block-lock-integrity-mismatch`, `Block ${e.type}@${e.version} does not match its locked integrity value.`, e.id)));
}
function C$5(e, t) {
	return `${e}@${t}`;
}
function w$5(e, t, n) {
	let r = new Map(t.slots.map((e) => [e.id, e]));
	for (let [t, i] of Object.entries(e.slots)) {
		let a = r.get(t);
		if (a === void 0) n.push(E$3(`slot-unknown`, `Slot ${t} is not declared by ${e.type}.`, e.id));
		else {
			i.length > a.maximum && n.push(E$3(`slot-maximum`, `Slot ${t} accepts at most ${a.maximum} children.`, e.id));
			for (let e of i) a.accepts.types !== void 0 && !a.accepts.types.includes(e.type) && n.push(E$3(`slot-rejects-type`, `Slot ${t} does not accept ${e.type}.`, e.id));
		}
	}
	for (let t of r.values()) (Object.hasOwn(e.slots, t.id) ? e.slots[t.id]?.length ?? 0 : 0) < t.minimum && n.push(E$3(`slot-minimum`, `Slot ${t.id} requires at least ${t.minimum} children.`, e.id));
}
function T$4(e, t, n) {
	if (t !== void 0) for (let r of Object.values(e.bindings)) {
		if (r.source.kind !== `entry-field`) continue;
		let i = r.source.fieldPath.join(`.`);
		t.has(i) || n.push(E$3(`field-unavailable`, `Field ${i} is not available to this Studio configuration.`, e.id));
	}
}
function E$3(e, t, n, r) {
	let i = {
		code: `studio.validation/${e}`,
		message: {
			defaultMessage: t,
			key: `studio.validation/${e}`
		},
		severity: `error`
	};
	return (n !== void 0 || r !== void 0) && (i.location = {}, n !== void 0 && (i.location.nodeId = n), r !== void 0 && (i.location.jsonPointer = r)), i;
}
function D$3(e, t) {
	return e < t ? -1 : +(e > t);
}
// node_modules/lit-html/directive.js
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var t$8 = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
};
var e$9 = (t) => (...e) => ({
	_$litDirective$: t,
	values: e
});
var i$9 = class {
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
// node_modules/lit-html/directives/unsafe-html.js
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/ var e$8 = class extends i$9 {
	constructor(i) {
		if (super(i), this.it = A$9, i.type !== t$8.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(r) {
		if (r === A$9 || null == r) return this._t = void 0, this.it = r;
		if (r === E$11) return r;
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
e$8.directiveName = "unsafeHTML", e$8.resultType = 1;
var o$9 = e$9(e$8);
// node_modules/@kumwe/studio-preview/dist/preview-client.js
var PreviewChannelError = class extends Error {
	code;
	retryable;
	constructor(e, t, n = !1) {
		super(t), this.name = `PreviewChannelError`, this.code = e, this.retryable = n;
	}
};
function r$9(e) {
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
			i = r$9(e);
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
			a = r$9(t);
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
			this.#O(i, o$8());
			return;
		}
		Promise.resolve(s).then((e) => {
			try {
				this.#A(i, a, e);
			} catch {
				this.#O(i, o$8());
			}
		}, () => {
			this.#O(i, o$8());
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
		};
		this.#g = t;
		let n;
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
		isPreviewMessage(c) ? (this.#h = void 0, this.#E(c)) : this.#O(e, o$8());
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
function o$8() {
	return {
		code: `studio.preview/measure-failed`,
		defaultMessage: `Preview measurement failed.`,
		retryable: !0
	};
}
// node_modules/@kumwe/studio-renderer-web/dist/enhance.js
async function enhanceStudioWeb(n, r, i = {}) {
	let a = [], s = i.signal;
	for (let o of r.enhancements) {
		if (s?.aborted === !0) break;
		let r = n.querySelector(`[data-studio-scope="${o.scope}"]`);
		if (r !== null) switch (o.kind) {
			case `tabs`:
				a.push(enhanceTabs(r, o));
				break;
			case `dialog`:
				a.push(enhanceDialog(r));
				break;
			case `notice`:
				a.push(enhanceNotice(r));
				break;
			case `popover`:
				a.push(enhancePopover(r, o));
				break;
			case `motion`:
				a.push(e$7(r, o));
				break;
			case `countdown`:
				a.push(enhanceCountdown(r, o));
				break;
			case `lightbox`:
				a.push(enhanceLightbox(r));
				break;
			case `navigation`:
				a.push(enhanceNavigation(r));
				break;
			case `slideshow`:
				a.push(enhanceSlideshow(r, o));
				break;
			case `chart`:
				if (i.adapters?.chart !== void 0) {
					let e = r.querySelector(`[data-studio-chart-visual]`);
					if (e !== null) {
						let t = document.createElement(`canvas`);
						t.setAttribute(`aria-hidden`, `true`), e.replaceChildren(t), a.push(await i.adapters.chart.enhance(t, o.spec));
					}
				}
				break;
			case `diagram`:
				await t$7(r.querySelector(`[data-studio-diagram-source]`), i.adapters, `diagram`, o.source);
				break;
			case `math`: await t$7(r.querySelector(`[data-studio-math-source]`), i.adapters, `math`, {
				displayMode: o.displayMode,
				source: o.source
			});
		}
	}
	let c = () => o$7(a);
	s?.addEventListener(`abort`, c, { once: !0 });
	let l = !1;
	return { dispose() {
		l || (l = !0, s?.removeEventListener(`abort`, c), o$7(a));
	} };
}
function enhanceTabs(e, t) {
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
		let c = `${t.scope}-tab-${r}`, l = `${t.scope}-panel-${r}`;
		e.id = c, e.setAttribute(`role`, `tab`), e.setAttribute(`aria-controls`, l);
		let u = a[r];
		u?.setAttribute(`role`, `tabpanel`), u?.setAttribute(`aria-labelledby`, c), u !== void 0 && (u.id = l), n$10(s, e, `click`, () => o(r, !1)), n$10(s, e, `keydown`, (e) => {
			if (!(e instanceof KeyboardEvent)) return;
			let n = e.key === `Home` ? 0 : e.key === `End` ? i.length - 1 : e.key === `ArrowRight` || e.key === `ArrowDown` ? (r + 1) % i.length : e.key === `ArrowLeft` || e.key === `ArrowUp` ? (r - 1 + i.length) % i.length : void 0;
			n === void 0 ? (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), o(r, !1)) : (e.preventDefault(), t.activation === `automatic` ? o(n, !0) : i[n]?.focus());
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
	let t = e.querySelector(`[data-studio-dialog]`);
	if (t === null) return () => void 0;
	let r = t.querySelector(`[data-studio-dialog-trigger]`), o = t.querySelector(`[data-studio-dialog-panel]`), s = t.querySelector(`[data-studio-dialog-close]`);
	if (r === null || o === null) return () => void 0;
	let c = [], l, u = () => {
		t.open = !1, r.setAttribute(`aria-expanded`, `false`), l?.focus();
	};
	return n$10(c, t, `toggle`, () => {
		r.setAttribute(`aria-expanded`, String(t.open)), t.open && (l = r, i$8(o)?.focus());
	}), s !== null && n$10(c, s, `click`, u), n$10(c, o, `keydown`, (e) => {
		if (!(e instanceof KeyboardEvent)) return;
		if (e.key === `Escape`) {
			e.preventDefault(), u();
			return;
		}
		if (e.key !== `Tab` || t.dataset.studioDialogModal !== `true`) return;
		let n = a$6(o);
		if (n.length === 0) {
			e.preventDefault(), o.focus();
			return;
		}
		let r = n.indexOf(document.activeElement), i = e.shiftKey ? r <= 0 ? n.length - 1 : r - 1 : r < 0 || r === n.length - 1 ? 0 : r + 1;
		(e.shiftKey && r <= 0 || !e.shiftKey && r === n.length - 1) && (e.preventDefault(), n[i]?.focus());
	}), r.setAttribute(`aria-expanded`, String(t.open)), () => {
		c.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), t.open = !1, r.removeAttribute(`aria-expanded`);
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
function enhancePopover(e, t) {
	let r = e.querySelector(`[data-studio-popover]`);
	if (r === null) return () => void 0;
	let i = r.querySelector(`[data-studio-popover-trigger]`);
	if (i === null) return () => void 0;
	let a = [];
	if (n$10(a, r, `toggle`, () => i.setAttribute(`aria-expanded`, String(r.open))), n$10(a, r, `keydown`, (e) => {
		e instanceof KeyboardEvent && e.key === `Escape` && (e.preventDefault(), r.open = !1, i.focus());
	}), t.dismissOnBlur && n$10(a, document, `pointerdown`, (e) => {
		e.target instanceof Node && !r.contains(e.target) && (r.open = !1);
	}), t.presentation === `tooltip`) {
		let e = () => {
			r.open = !0;
		}, t = (e) => {
			let t = e instanceof FocusEvent || e instanceof MouseEvent ? e.relatedTarget : null;
			t instanceof Node && r.contains(t) || (r.open = !1);
		};
		n$10(a, i, `mouseenter`, e), n$10(a, i, `focus`, e), n$10(a, r, `mouseleave`, t), n$10(a, r, `focusout`, t);
	}
	return i.setAttribute(`aria-expanded`, String(r.open)), () => {
		a.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), r.open = !1, i.removeAttribute(`aria-expanded`);
	};
}
function e$7(e, t) {
	if (r$8()) return () => void 0;
	if (e.dataset.studioMotion = t.animation, t.animation === `parallax`) {
		let t = () => {
			let t = e.getBoundingClientRect().top / Math.max(window.innerHeight, 1) - .5, n = Math.max(-24, Math.min(24, t * 24));
			e.style.setProperty(`--studio-parallax-offset`, `${n.toFixed(2)}px`);
		};
		return window.addEventListener(`scroll`, t, { passive: !0 }), window.addEventListener(`resize`, t), t(), () => {
			window.removeEventListener(`scroll`, t), window.removeEventListener(`resize`, t), e.style.removeProperty(`--studio-parallax-offset`), delete e.dataset.studioMotion;
		};
	}
	if (typeof IntersectionObserver != `function`) return e.dataset.studioMotionVisible = ``, () => {
		delete e.dataset.studioMotion, delete e.dataset.studioMotionVisible;
	};
	let n = new IntersectionObserver((t) => {
		t.some((e) => e.isIntersecting) && (e.dataset.studioMotionVisible = ``, n.disconnect());
	});
	return n.observe(e), () => {
		n.disconnect(), delete e.dataset.studioMotion, delete e.dataset.studioMotionVisible;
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
	let t = [...e.querySelectorAll(`[data-studio-lightbox-open]`)];
	if (t.length === 0) return () => void 0;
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
		c = (e + t.length) % t.length;
		let n = t[c], r = n?.querySelector(`img`);
		n !== void 0 && r != null && (i.src = n.href, i.alt = r.alt);
	}, d = (e, t) => {
		l = t, u(e), typeof r.showModal == `function` ? r.showModal() : r.setAttribute(`open`, ``), a.focus();
	}, f = () => {
		typeof r.close == `function` ? r.close() : r.removeAttribute(`open`), l?.focus();
	}, p = [];
	return t.forEach((e, t) => n$10(p, e, `click`, (n) => {
		n.preventDefault(), d(t, e);
	})), n$10(p, o, `click`, () => u(c - 1)), n$10(p, s, `click`, () => u(c + 1)), n$10(p, a, `click`, f), n$10(p, r, `cancel`, (e) => {
		e.preventDefault(), f();
	}), () => {
		p.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), r.open && f(), r.remove();
	};
}
function enhanceNavigation(e) {
	let t = [...e.querySelectorAll(`[data-studio-navigation-toggle]`)], r = [];
	for (let e of t) {
		let t = e.closest(`[data-studio-navigation-item]`), i = t?.querySelector(`:scope > [data-studio-navigation-children]`);
		t !== null && i != null && (i.hidden = !0, e.setAttribute(`aria-expanded`, `false`), n$10(r, e, `click`, () => {
			i.hidden = !i.hidden, e.setAttribute(`aria-expanded`, String(!i.hidden));
		}), n$10(r, t, `keydown`, (t) => {
			t instanceof KeyboardEvent && t.key === `Escape` && !i.hidden && (t.preventDefault(), i.hidden = !0, e.setAttribute(`aria-expanded`, `false`), e.focus());
		}));
	}
	return () => {
		r.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e));
		for (let e of t) {
			e.removeAttribute(`aria-expanded`);
			let t = e.closest(`[data-studio-navigation-item]`)?.querySelector(`:scope > [data-studio-navigation-children]`);
			t != null && (t.hidden = !1);
		}
	};
}
function enhanceSlideshow(e, t) {
	let i = [...e.querySelectorAll(`[data-studio-slide]`)], a = e.querySelector(`[data-studio-slide-previous]`), o = e.querySelector(`[data-studio-slide-next]`);
	if (i.length === 0) return () => void 0;
	let s = 0, c = (e) => {
		s = (e + i.length) % i.length, i[s]?.scrollIntoView({
			behavior: r$8() ? `auto` : `smooth`,
			block: `nearest`,
			inline: `start`
		});
	}, l = [];
	a !== null && n$10(l, a, `click`, () => c(s - 1)), o !== null && n$10(l, o, `click`, () => c(s + 1));
	let u = t.autoplay && !r$8() ? window.setInterval(() => c(s + 1), 5e3) : void 0;
	return () => {
		l.forEach(({ listener: e, target: t, type: n }) => t.removeEventListener(n, e)), u !== void 0 && window.clearInterval(u);
	};
}
async function t$7(e, t, n, r) {
	e !== null && (n === `diagram` && typeof r == `string` && t?.diagram !== void 0 && e.replaceWith(await t.diagram.render(r)), n === `math` && typeof r != `string` && t?.math !== void 0 && e.replaceWith(await t.math.render(r)));
}
function n$10(e, t, n, r) {
	t.addEventListener(n, r), e.push({
		listener: r,
		target: t,
		type: n
	});
}
function r$8() {
	return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
}
function i$8(e) {
	return a$6(e)[0] ?? e;
}
function a$6(e) {
	return [...e.querySelectorAll(`a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])`)].filter((e) => !e.hidden);
}
function o$7(e) {
	for (; e.length > 0;) e.pop()?.();
}
// node_modules/@kumwe/studio-rich-text/dist/profiles.js
var e$6 = Object.freeze([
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
var t$6 = Object.freeze([
	`bold`,
	`code`,
	`highlight`,
	`italic`,
	`strike`
]);
var n$9 = Object.freeze({
	maximumDepth: 8,
	maximumItemsPerArray: 256,
	maximumPropertiesPerObject: 64,
	maximumStringLength: 4096,
	maximumTotalBytes: 65536
});
function r$7(r, i) {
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
		allowedMarks: t$6,
		allowedNodes: e$6,
		attributeLimits: n$9,
		headingLevels: Object.freeze([
			2,
			3,
			4
		]),
		maximumDepth: 32,
		maximumDocumentBytes: 1048576,
		maximumMarks: 2e4,
		maximumMarksPerNode: t$6.length,
		maximumNodes: i,
		maximumTextLength: r
	});
}
var PORTABLE_RICH_TEXT_PROFILE = r$7(25e4, 5e3);
var MARKETING_RICH_TEXT_PROFILE = r$7(1e5, 2e3);
var DOCUMENTATION_RICH_TEXT_PROFILE = r$7(5e5, 1e4);
var i$7 = Object.freeze({
	"studio.rich-text/documentation": DOCUMENTATION_RICH_TEXT_PROFILE,
	"studio.rich-text/marketing": MARKETING_RICH_TEXT_PROFILE,
	"studio.rich-text/portable": PORTABLE_RICH_TEXT_PROFILE
});
function resolveRichTextProfile(e = `studio.rich-text/portable`) {
	let t = i$7[e];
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
		type: e$5(t)
	}));
}
function fromStudioEditorJsBlocks(t) {
	if (!w$4(t) || !Array.isArray(t.blocks)) throw TypeError(`Editor surface returned an invalid block collection.`);
	let n = t.blocks.map((t, n) => {
		if (!w$4(t) || !STUDIO_EDITOR_JS_TOOL_NAMES.includes(t.type) || !w$4(t.data) || !w$4(t.data.node)) throw TypeError(`Editor block ${n} is not a Studio first-party block.`);
		let r = structuredClone(t.data.node);
		if (e$5(r) !== t.type) throw TypeError(`Editor block ${n} has a mismatched Studio node type.`);
		return r;
	});
	return {
		content: n.length > 0 ? n : [{ type: `paragraph` }],
		type: `doc`
	};
}
function e$5(e) {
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
var t$5 = class {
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
		for (let e of t) n$8(r, e);
		return r.addEventListener(`paste`, c$4), this.field = r, r;
	}
	saveInline(e) {
		return this.field === void 0 ? structuredClone([...e]) : a$5(e, i$6(this.field));
	}
};
var StudioParagraphTool = class extends t$5 {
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
var StudioHeaderTool = class extends t$5 {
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
var StudioQuoteTool = class extends t$5 {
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
		return this.renderInline(`Quotation`, h$4(this.node.content ?? []));
	}
	save() {
		let e = structuredClone(this.node), t = h$4(e.content ?? []);
		return e.content = g$4(e.content ?? [], this.saveInline(t)), { node: e };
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
var StudioCalloutTool = class extends t$5 {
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
		], T$3(this.node.attrs?.tone, `info`), this.readOnly), e.append(this.#e, this.renderInline(`Callout text`, h$4(this.node.content ?? []))), e;
	}
	save() {
		let e = structuredClone(this.node);
		e.attrs = { tone: this.#e?.value ?? `info` };
		let t = h$4(e.content ?? []);
		return e.content = g$4(e.content ?? [], this.saveInline(t)), { node: e };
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
		return this.#n = b$4(`Code language`, T$3(this.#e.attrs?.language, `text`), this.#t), this.#n.pattern = `[A-Za-z0-9][A-Za-z0-9+_.#-]{0,63}`, this.#n.maxLength = 64, this.#r = document.createElement(`textarea`), this.#r.setAttribute(`aria-label`, `Inert code source`), this.#r.disabled = this.#t, this.#r.rows = 8, this.#r.value = this.#e.text ?? ``, e.append(this.#n, this.#r), e;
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
		this.#t = t, this.#e = e.readOnly === !0, this.#n = l$4(t);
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
			let e = t.value === `ordered`, n = u$5(this.#t);
			this.#t.type = e ? `orderedList` : `bulletList`, e && n !== 1 ? this.#t.attrs = { start: n } : delete this.#t.attrs, this.#i();
		}), e.append(t), this.#t.type === `orderedList`) {
			let t = b$4(`Ordered list start`, String(u$5(this.#t)), this.#e);
			t.type = `number`, t.min = `1`, t.max = `1000000`, t.addEventListener(`change`, () => {
				let e = Math.max(1, Math.min(1e6, Number(t.value) || 1));
				e !== u$5(this.#t) && (e === 1 ? delete this.#t.attrs : this.#t.attrs = { start: e });
			}), e.append(t);
		}
		this.#n = l$4(this.#t);
		let n = document.createElement(`ol`);
		n.setAttribute(`aria-label`, `List items`);
		for (let [e, t] of this.#n.entries()) {
			let r = document.createElement(`li`);
			r.dataset.index = String(e), r.dataset.studioDepth = String(t.depth), r.setAttribute(`aria-level`, String(t.depth + 1));
			let i = _$4(`List item ${e + 1}`, t.editableBlock.content ?? [], this.#e);
			i.dataset.listText = String(e), r.append(i), this.#e || r.append(S$4(`Move item up`, () => this.#l(e, -1), !d$4(t, -1)), S$4(`Move item down`, () => this.#l(e, 1), !d$4(t, 1)), S$4(`Indent item`, () => this.#s(e), !f$6(t)), S$4(`Outdent item`, () => this.#c(e), t.ownerItem === void 0), S$4(`Remove item`, () => this.#u(e), !p$4(t, this.#t))), n.append(r);
		}
		e.append(n), this.#e || e.append(S$4(`Add list item`, () => this.#o()));
	}
	#a() {
		for (let e of this.#r?.querySelectorAll(`[data-list-text]`) ?? []) {
			let t = Number(e.dataset.listText), n = this.#n[t];
			if (n === void 0) continue;
			let r = a$5(n.editableBlock.content ?? [], i$6(e));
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
		if (t === void 0 || !f$6(t)) return;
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
		}]), n.length === 0 && m$4(t.ownerItem, t.parentList);
		let a = t.parentListParent.content ?? [], o = a.indexOf(t.ownerItem);
		o < 0 || (a.splice(o + 1, 0, t.item), this.#i());
	}
	#l(e, t) {
		this.#a();
		let n = this.#n[e];
		if (n === void 0 || !d$4(n, t)) return;
		let r = n.parentList.content ?? [], i = r.indexOf(n.item), [a] = r.splice(i, 1);
		a !== void 0 && r.splice(i + t, 0, a), this.#i();
	}
	#u(e) {
		this.#a();
		let t = this.#n[e];
		if (t === void 0 || !p$4(t, this.#t)) return;
		let n = t.parentList.content ?? [], r = n.indexOf(t.item);
		r < 0 || (n.splice(r, 1), n.length === 0 && t.ownerItem !== void 0 && m$4(t.ownerItem, t.parentList), this.#i());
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
			t !== void 0 && (t.content = a$5(t.content, i$6(e)));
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
			o !== void 0 && (o.content = a$5(o.content, i$6(e)));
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
function n$8(e, t) {
	if (t.type === `hardBreak`) {
		e.appendChild(document.createElement(`br`));
		return;
	}
	if (t.type !== `text` || (t.text ?? ``).length === 0) return;
	let n = document.createTextNode(t.text ?? ``);
	for (let e of [...t.marks ?? []].reverse()) {
		let t = document.createElement(r$6(e));
		e.type === `highlight` && (t.dataset.studioTone = T$3(e.attrs?.tone, `accent`)), t.append(n), n = t;
	}
	e.appendChild(n);
}
function r$6(e) {
	return e.type === `bold` ? `strong` : e.type === `italic` ? `em` : e.type === `strike` ? `s` : e.type === `code` ? `code` : `mark`;
}
function i$6(e) {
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
		let i = [...r], a = s$6(e);
		a !== void 0 && !i.some((e) => e.type === a.type) && (a.type === `code` ? i.splice(0, i.length, a) : i.some((e) => e.type === `code`) || i.push(a));
		for (let t of e.childNodes) n(t, i);
	};
	for (let t of e.childNodes) n(t, []);
	return t;
}
function a$5(e, t) {
	return v$4(o$6(e), o$6(t)) ? structuredClone([...e]) : t;
}
function o$6(e) {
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
function s$6(e) {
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
function c$4(e) {
	e.preventDefault();
	let t = e.clipboardData?.getData(`text/plain`) ?? ``, n = globalThis.getSelection();
	if (n === null || n.rangeCount === 0) return;
	let r = n.getRangeAt(0);
	r.deleteContents(), r.insertNode(document.createTextNode(t.slice(0, 25e4))), r.collapse(!1);
}
function l$4(e, t = 0, n, r) {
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
		for (let n of a.content ?? []) (n.type === `bulletList` || n.type === `orderedList`) && i.push(...l$4(n, t + 1, a, e));
	}
	return i;
}
function u$5(e) {
	let t = Number(e.attrs?.start ?? 1);
	return Number.isSafeInteger(t) && t >= 1 && t <= 1e6 ? t : 1;
}
function d$4(e, t) {
	let n = e.parentList.content ?? [], r = n.indexOf(e.item);
	return r >= 0 && r + t >= 0 && r + t < n.length;
}
function f$6(e) {
	return e.depth >= 4 ? !1 : (e.parentList.content ?? []).indexOf(e.item) > 0;
}
function p$4(e, t) {
	return e.parentList !== t || (t.content?.length ?? 0) > 1;
}
function m$4(e, t) {
	e.content = (e.content ?? []).filter((e) => e !== t);
}
function h$4(e) {
	return e.find((e) => e.type === `paragraph` || e.type === `heading`)?.content ?? [];
}
function g$4(e, t) {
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
	for (let e of t) n$8(i, e);
	return i.addEventListener(`paste`, c$4), i;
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
function T$3(e, t) {
	return typeof e == `string` ? e : t;
}
// node_modules/@kumwe/studio-rich-text/dist/studio-rich-text-editor.js
var StudioRichTextEditorFactory = class {
	#e;
	constructor(e = new c$3()) {
		this.#e = e;
	}
	async create(r) {
		let a = resolveRichTextProfile(r.profile ?? (r.containerType === void 0 ? `studio.rich-text/portable` : resolveContainerRichTextProfile(r.containerType))), o = parseRichTextDocument(r.value, a), c = r.readOnly === !0 || r.binding !== void 0 && r.binding.source.kind !== `static-value`, l = {}, u = Promise.resolve(), d = async () => {
			if (l.surface === void 0) return o;
			return o = parseRichTextDocument(await l.surface.read(), a), o;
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
							diagnostics: [s$5()],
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
function s$5() {
	return {
		code: `studio.rich-text/invalid-editor-state`,
		message: {
			defaultMessage: `The latest edit is not valid for this rich-text profile.`,
			key: `studio.rich-text/invalid-editor-state`
		},
		severity: `error`
	};
}
var c$3 = class {
	async mount(e) {
		let t = new (await (__vitePreload(async () => {
			const { default: __vite_default__ } = await import("./editorjs-eyam8ohn.js");
			return { default: __vite_default__ };
		}, []))).default({
			data: l$3(e.initialValue),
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
			read: async () => u$4(await t.save()),
			replace: async (e) => t.render(l$3(e))
		};
	}
};
function l$3(e) {
	return {
		blocks: toStudioEditorJsBlocks(e),
		version: `2.31.6`
	};
}
function u$4(e) {
	return fromStudioEditorJsBlocks(e);
}
// node_modules/@kumwe/studio-rich-text/dist/strict-csp-surface.js
var StudioStrictCspRichTextSurfaceAdapter = class {
	mount(e) {
		return Promise.resolve(new r$5(e));
	}
};
var r$5 = class {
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
		let e = this.#n.querySelector(`[contenteditable="true"], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled)`);
		e === null ? (this.#n.tabIndex = -1, this.#n.focus()) : e.focus();
	}
	read() {
		return Promise.resolve(structuredClone(this.#p()));
	}
	replace(e) {
		return this.#l(e), Promise.resolve();
	}
	#i = () => {
		this.#t.onChange();
	};
	#a(e) {
		let t = this.#p();
		t.content.push(f$5(e)), this.#l(t), this.#t.onChange();
	}
	#o(e, t) {
		let n = this.#p(), r = e + t;
		if (r < 0 || r >= n.content.length) return;
		let [i] = n.content.splice(e, 1);
		i !== void 0 && (n.content.splice(r, 0, i), this.#l(n), this.#t.onChange(), this.#c(r));
	}
	#s(e) {
		let t = this.#p();
		t.content.splice(e, 1), t.content.length === 0 && t.content.push(f$5(`paragraph`)), this.#l(t), this.#t.onChange(), this.#c(Math.min(e, t.content.length - 1));
	}
	#c(e) {
		this.#e.querySelector(`[data-studio-rich-text-index="${String(e)}"]`)?.querySelector(`[contenteditable="true"], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), button:not(:disabled)`)?.focus();
	}
	#l(e) {
		let r = studioEditorJsTools(), i = toStudioEditorJsBlocks(e);
		this.#r = i.map((e) => ({
			tool: new r[e.type]({
				data: e.data,
				readOnly: this.#t.readOnly
			}),
			type: e.type
		})), this.#n.replaceChildren(), this.#t.readOnly || this.#n.append(this.#d()), this.#e.replaceChildren(...this.#r.map((e, t) => this.#u(e, t))), this.#n.append(this.#e);
	}
	#u(e, n) {
		let r = document.createElement(`section`), a = studioEditorJsTools()[e.type].toolbox.title;
		if (r.className = `studio-rich-text-strict-block`, r.dataset.studioRichTextIndex = String(n), r.setAttribute(`aria-label`, `${a} block ${String(n + 1)}`), r.setAttribute(`role`, `group`), !this.#t.readOnly) {
			let e = document.createElement(`div`);
			e.className = `studio-rich-text-strict-block-controls`, e.setAttribute(`aria-label`, `${a} block actions`), e.setAttribute(`role`, `toolbar`), e.append(i$5(`Move block up`, () => this.#o(n, -1), n === 0), i$5(`Move block down`, () => this.#o(n, 1), n === this.#r.length - 1), i$5(`Remove block`, () => this.#s(n))), r.append(e);
		}
		return r.append(e.tool.render()), r;
	}
	#d() {
		let n = studioEditorJsTools(), r = document.createElement(`div`), s = document.createElement(`select`);
		s.setAttribute(`aria-label`, `Rich text block type`);
		for (let t of STUDIO_EDITOR_JS_TOOL_NAMES) {
			let e = document.createElement(`option`);
			e.textContent = n[t].toolbox.title, e.value = t, s.append(e);
		}
		r.className = `studio-rich-text-strict-toolbar`, r.setAttribute(`aria-label`, `Rich text tools`), r.setAttribute(`role`, `toolbar`), r.append(s, i$5(`Add rich text block`, () => {
			u$3(s.value) && this.#a(s.value);
		}));
		let c = o$5();
		return r.append(a$4(`Bold selected text`, () => this.#f(`bold`)), a$4(`Italicize selected text`, () => this.#f(`italic`)), a$4(`Strike selected text`, () => this.#f(`strike`)), a$4(`Format selected text as code`, () => this.#f(`code`)), c, a$4(`Highlight selected text`, () => this.#f(`highlight`, d$3(c.value))), a$4(`Insert line break`, () => this.#f(`hard-break`))), r;
	}
	#f(e, t = `accent`) {
		let n = globalThis.getSelection();
		if (n === null || n.rangeCount === 0) return;
		let r = n.getRangeAt(0), i = s$4(r.startContainer, this.#n), a = s$4(r.endContainer, this.#n);
		if (i === void 0 || i !== a) return;
		if (e === `hard-break`) {
			r.deleteContents();
			let e = document.createElement(`br`);
			r.insertNode(e), r.setStartAfter(e), r.collapse(!0), n.removeAllRanges(), n.addRange(r), this.#t.onChange();
			return;
		}
		if (r.collapsed) return;
		let o = l$2(e), u = c$2(r.commonAncestorContainer, i, o);
		if (u !== void 0) {
			let e = u.parentNode;
			for (; u.firstChild !== null;) e?.insertBefore(u.firstChild, u);
			u.remove(), this.#t.onChange();
			return;
		}
		let d = document.createElement(o);
		e === `highlight` && (d.dataset.studioTone = t), d.append(r.extractContents()), r.insertNode(d), r.selectNodeContents(d), n.removeAllRanges(), n.addRange(r), this.#t.onChange();
	}
	#p() {
		return {
			content: this.#r.map((e) => e.tool.save().node),
			type: `doc`
		};
	}
};
function i$5(e, t, n = !1) {
	let r = document.createElement(`button`);
	return r.disabled = n, r.textContent = e, r.type = `button`, r.setAttribute(`aria-label`, e), r.addEventListener(`click`, t), r;
}
function a$4(e, t) {
	let n = i$5(e, t);
	return n.addEventListener(`mousedown`, (e) => e.preventDefault()), n;
}
function o$5() {
	let e = document.createElement(`select`);
	e.setAttribute(`aria-label`, `Highlight tone`);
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
function s$4(e, t) {
	let n = e instanceof HTMLElement ? e : e.parentElement;
	for (; n !== null;) {
		if (n.getAttribute(`contenteditable`) === `true`) return n;
		if (n === t) return;
		n = n.parentElement;
	}
}
function c$2(e, t, n) {
	let r = e instanceof HTMLElement ? e : e.parentElement;
	for (; r !== null && r !== t;) {
		if (r.localName === n) return r;
		r = r.parentElement;
	}
}
function l$2(e) {
	return e === `bold` ? `strong` : e === `italic` ? `em` : e === `strike` ? `s` : e === `code` ? `code` : `mark`;
}
function u$3(t) {
	return STUDIO_EDITOR_JS_TOOL_NAMES.some((e) => e === t);
}
function d$3(e) {
	return [
		`accent`,
		`danger`,
		`info`,
		`success`,
		`warning`
	].includes(e) ? e : `accent`;
}
function f$5(e) {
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
var e$4 = Object.freeze([
	`bold`,
	`code`,
	`highlight`,
	`italic`,
	`strike`
]);
var t$4 = Object.freeze([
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
var n$7 = Object.freeze([
	2,
	3,
	4
]);
var r$4 = 1048576;
var i$4 = 2e4;
var a$3 = e$4.length;
var o$4 = Object.freeze({
	maximumDepth: 128,
	maximumDocumentBytes: 10485760,
	maximumMarks: 4e5,
	maximumMarksPerNode: e$4.length,
	maximumNodes: 1e5,
	maximumTextLength: 10485760
});
var s$3 = Object.freeze({
	maximumDepth: 32,
	maximumItemsPerArray: 1e4,
	maximumPropertiesPerObject: 1e3,
	maximumStringLength: 1048576,
	maximumTotalBytes: o$4.maximumDocumentBytes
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
	allowedMarks: e$4,
	allowedNodes: t$4,
	attributeLimits: DEFAULT_RICH_TEXT_ATTRIBUTE_LIMITS,
	headingLevels: n$7,
	maximumDepth: 32,
	maximumDocumentBytes: r$4,
	maximumMarks: i$4,
	maximumMarksPerNode: a$3,
	maximumNodes: 5e3,
	maximumTextLength: 25e4
});
function parseRichTextDocument(e, t = DEFAULT_RICH_TEXT_PROFILE) {
	z$1(t);
	let n = f$4(e, `$`, 1, t, U$2(t), {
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
	if (I$1(JSON.stringify(r)) > H$2(t)) throw RangeError(`Rich-text document exceeds its total-byte limit.`);
	return r;
}
function f$4(e, t, n, r, o, s) {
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
		N$1(e.content, `${t}.content`), c.content = e.content.map((e, i) => f$4(e, `${t}.content[${i}]`, n + 1, r, o, s));
	}
	if (e.marks !== void 0) {
		if (!Array.isArray(e.marks)) throw TypeError(`${t}.marks must be an array.`);
		N$1(e.marks, `${t}.marks`);
		let n = r.maximumMarksPerNode ?? a$3, l = r.maximumMarks ?? i$4;
		if (e.marks.length > n) throw RangeError(`${t}.marks exceeds the per-node mark limit.`);
		if (s.markCount + e.marks.length > l) throw RangeError(`Rich-text document exceeds its aggregate mark limit.`);
		s.markCount += e.marks.length, c.marks = e.marks.map((e, n) => p$3(e, `${t}.marks[${n}]`, r, o, s)), h$3(c.marks, `${t}.marks`);
	}
	return m$3(c, t, r), c;
}
function p$3(e, t, n, r, i) {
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
function m$3(e, t, r) {
	switch (e.type) {
		case `doc`:
			if (C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), e.content === void 0 || e.content.length === 0) throw TypeError(`${t}.content must contain at least one block node.`);
			w$3(e.content, t, g$3);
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
			let i = e.attrs?.level, a = r.headingLevels ?? n$7;
			if (typeof i != `number` || !Number.isInteger(i) || !a.includes(i)) throw TypeError(`${t}.attrs.level must be a configured heading level.`);
			break;
		}
		case `orderedList`: {
			C$3(e, t, [`marks`, `text`]), T$2(e.content, t, v$3);
			let n = e.attrs?.start;
			if (n !== void 0 && (!Number.isSafeInteger(n) || Number(n) < 1)) throw TypeError(`${t}.attrs.start must be a positive integer.`);
			break;
		}
		case `bulletList`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$2(e.content, t, v$3);
			break;
		case `listItem`:
			if (C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$2(e.content, t, g$3), e.content?.[0]?.type !== `paragraph`) throw TypeError(`${t}.content must begin with a paragraph node.`);
			break;
		case `blockquote`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$2(e.content, t, g$3);
			break;
		case `callout`:
			if (C$3(e, t, [`marks`, `text`]), T$2(e.content, t, g$3), typeof e.attrs?.tone != `string` || ![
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
			]), T$2(e.content, t, y$3);
			break;
		case `checklistItem`:
			if (C$3(e, t, [`marks`, `text`]), w$3(e.content ?? [], t, _$3), typeof e.attrs?.checked != `boolean`) throw TypeError(`${t}.attrs.checked must be a boolean.`);
			if (!Number.isSafeInteger(e.attrs.level) || Number(e.attrs.level) < 0 || Number(e.attrs.level) > 4) throw TypeError(`${t}.attrs.level must be an integer from zero through four.`);
			break;
		case `table`:
			if (C$3(e, t, [`marks`, `text`]), T$2(e.content, t, b$3), typeof e.attrs?.header != `boolean`) throw TypeError(`${t}.attrs.header must be a boolean.`);
			S$3(e.content, t);
			break;
		case `tableRow`:
			C$3(e, t, [
				`attrs`,
				`marks`,
				`text`
			]), T$2(e.content, t, x$3);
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
function h$3(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (n.has(r.type)) throw TypeError(`${t} cannot contain duplicate ${r.type} marks.`);
		n.add(r.type);
	}
	if (n.has(`code`) && n.size > 1) throw TypeError(`${t} cannot combine code with another mark.`);
}
var g$3 = /* @__PURE__ */ new Set([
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
function T$2(e, t, n) {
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
	]) B$1(e, t, o$4[e]);
	for (let [e, t] of [
		[`maximumDocumentBytes`, H$2(r)],
		[`maximumMarks`, r.maximumMarks ?? i$4],
		[`maximumMarksPerNode`, r.maximumMarksPerNode ?? a$3]
	]) B$1(e, t, o$4[e]);
	if ((r.maximumMarksPerNode ?? a$3) > (r.maximumMarks ?? i$4)) throw RangeError(`maximumMarksPerNode cannot exceed maximumMarks.`);
	if (!r.allowedNodes.includes(`doc`) || !r.allowedNodes.includes(`text`)) throw TypeError(`Rich-text profile must allow doc and text nodes.`);
	if (new Set(r.allowedNodes).size !== r.allowedNodes.length) throw TypeError(`Rich-text profile node names must be unique.`);
	if (new Set(r.allowedMarks).size !== r.allowedMarks.length) throw TypeError(`Rich-text profile mark names must be unique.`);
	let s = r.allowedNodes.find((e) => !t$4.includes(e));
	if (s !== void 0) throw TypeError(`Rich-text profile node "${s}" has no portable grammar.`);
	let c = r.allowedMarks.find((t) => !e$4.includes(t));
	if (c !== void 0) throw TypeError(`Rich-text profile mark "${c}" has no portable grammar.`);
	V$2(r.headingLevels ?? n$7), U$2(r);
}
function B$1(e, t, n) {
	if (!Number.isInteger(t) || t < 1) throw RangeError(`${e} must be a positive integer.`);
	if (t > n) throw RangeError(`${e} exceeds the immutable safety ceiling of ${n}.`);
}
function V$2(e) {
	if (e.length === 0 || new Set(e).size !== e.length || e.some((e) => !Number.isInteger(e) || e < 1 || e > 6)) throw RangeError(`headingLevels must contain unique integer levels from 1 through 6.`);
}
function H$2(e) {
	return e.maximumDocumentBytes ?? r$4;
}
function U$2(e) {
	let t = {
		...DEFAULT_RICH_TEXT_ATTRIBUTE_LIMITS,
		...e.attributeLimits
	};
	for (let [e, n] of Object.entries(t)) B$1(e, n, s$3[e]);
	return t;
}
// node_modules/@kumwe/studio-renderer-web/dist/scoped-css.js
var e$3 = Object.freeze({
	action: `[data-studio-part="action"]`,
	content: `[data-studio-part="content"]`,
	heading: `[data-studio-part="heading"]`,
	media: `[data-studio-part="media"]`,
	self: ``
});
var t$3 = /* @__PURE__ */ new Set([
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
var n$6 = /^(?:#[0-9A-Fa-f]{3,8}|-?[0-9]+(?:\.[0-9]+)?(?:ch|em|rem|%|px)?|[a-z][a-z0-9 -]{0,126}|var\(--studio-[a-z0-9-]{1,100}\))$/u;
function compileStudioScopedStyleSheet(r, i) {
	if (!/^[A-Za-z][A-Za-z0-9_-]{0,511}$/u.test(r)) throw TypeError(`Scoped CSS scope must be a bounded CSS-safe identifier.`);
	if (i.rules.length > 100) throw RangeError(`Scoped stylesheet exceeds 100 rules.`);
	let a = `[data-studio-scope=${r}]`;
	return i.rules.map((r) => {
		if (!Object.hasOwn(e$3, r.target)) throw TypeError(`Scoped CSS target ${r.target} is not allowed.`);
		let i = Object.entries(r.declarations);
		if (i.length > 50) throw RangeError(`Scoped style rule exceeds 50 declarations.`);
		let o = i.sort(([e], [t]) => e.localeCompare(t)).map(([e, r]) => {
			if (!t$3.has(e)) throw TypeError(`Scoped CSS property ${e} is not allowed.`);
			if (r.length > 256 || !n$6.test(r) || /(?:url|expression|javascript|@|[;{}])/iu.test(r)) throw TypeError(`Scoped CSS value for ${e} is not allowed.`);
			return `${e}:${r}`;
		}).join(`;`);
		return `${a}${e$3[r.target]}{${o}}`;
	}).join(``);
}
function assertCspNonce(e) {
	if (!/^[A-Za-z0-9+/_=-]{8,256}$/u.test(e)) throw TypeError(`CSP nonce must be an 8 through 256 character base64-style token.`);
}
// node_modules/@kumwe/studio-renderer-web/dist/safe-markup.js
var e$2 = new Set(`a.abbr.blockquote.br.code.del.em.h2.h3.h4.h5.h6.hr.li.mark.ol.p.pre.strong.sub.sup.table.tbody.td.th.thead.tr.ul`.split(`.`));
var t$2 = /* @__PURE__ */ new Set([`br`, `hr`]);
var n$5 = /* @__PURE__ */ new Set([
	`aria-label`,
	`dir`,
	`lang`,
	`title`
]);
var r$3 = Object.freeze({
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
	return e.nodes.map((e) => i$3(e, 1)).join(``);
}
function i$3(e, t) {
	if (t > 64) throw RangeError(`Safe markup exceeds 64 levels.`);
	return e.kind === `text` ? escapeHtml(e.value) : a$2(e, t);
}
function a$2(a, s) {
	if (!e$2.has(a.tag)) throw TypeError(`Safe markup tag ${a.tag} is not allowed.`);
	if (a.children.length > 1e4) throw RangeError(`Safe markup element exceeds its child limit.`);
	let c = r$3[a.tag] ?? /* @__PURE__ */ new Set(), l = Object.entries(a.attributes ?? {}).sort(([e], [t]) => e.localeCompare(t)).map(([e, t]) => {
		if (!n$5.has(e) && !c.has(e)) throw TypeError(`Attribute ${e} is not allowed on ${a.tag}.`);
		if (e === `href` && !o$3(t)) throw TypeError(`Safe markup link uses a forbidden URL.`);
		return ` ${e}="${escapeAttribute(t)}"`;
	}).join(``);
	if (t$2.has(a.tag)) {
		if (a.children.length > 0) throw TypeError(`Void tag ${a.tag} cannot have children.`);
		return `<${a.tag}${l}>`;
	}
	return `<${a.tag}${l}>${a.children.map((e) => i$3(e, s + 1)).join(``)}</${a.tag}>`;
}
function o$3(e) {
	return e.startsWith(`/`) || e.startsWith(`#`) || /^https:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?(?:[/#?]|$)/u.test(e);
}
function escapeHtml(e) {
	return e.replaceAll(`&`, `&amp;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`);
}
function escapeAttribute(e) {
	return escapeHtml(e).replaceAll(`"`, `&quot;`).replaceAll(`'`, `&#39;`);
}
// node_modules/@kumwe/studio-renderer-web/dist/renderer.js
async function renderStudioWeb(e, t = {}) {
	let n = {
		context: t,
		css: [],
		enhancements: []
	}, r = (await p$2(e.roots, n)).join(``), i = [`[data-studio-block]{box-sizing:border-box;min-inline-size:0}.studio-visually-hidden{clip-path:inset(50%);white-space:nowrap;block-size:1px;inline-size:1px;position:absolute;overflow:hidden}[data-studio-align=center]{text-align:center}[data-studio-align=end]{text-align:end}[data-studio-align=stretch]{align-self:stretch}[data-studio-height=content]{block-size:fit-content}[data-studio-height=full]{block-size:100%}[data-studio-height=viewport]{min-block-size:100dvb}[data-studio-inverse=true]{background:var(--studio-inverse-background,CanvasText);color:var(--studio-inverse-foreground,Canvas)}[data-studio-margin=none]{margin:0}[data-studio-margin=compact]{margin:.5rem}[data-studio-margin=comfortable]{margin:1rem}[data-studio-margin=spacious]{margin:2rem}[data-studio-padding=none]{padding:0}[data-studio-padding=compact]{padding:.5rem}[data-studio-padding=comfortable]{padding:1rem}[data-studio-padding=spacious]{padding:2rem}[data-studio-marker=none]{list-style:none}[data-studio-marker=disc]{list-style:outside}[data-studio-marker=decimal]{list-style:decimal}[data-studio-marker=check]{list-style:"✓  "}[data-studio-position=relative]{position:relative}[data-studio-position=sticky]{z-index:10;position:sticky;inset-block-start:0}[data-studio-scroll=auto]{overflow:auto}[data-studio-scroll=clip]{overflow:clip}[data-studio-scroll=snap]{scroll-snap-type:block mandatory;overflow:auto}[data-studio-width=content]{inline-size:fit-content;max-inline-size:100%}[data-studio-width=full]{inline-size:100%}[data-studio-print=only],[data-studio-visible-compact=hidden]{display:none}[data-studio-motion]{opacity:0;transition:opacity .25s,transform .25s}[data-studio-motion=scale]{transform:scale(.98)}[data-studio-motion=slide]{transform:translateY(1rem)}[data-studio-motion-visible]{opacity:1;transform:none}[data-studio-motion=parallax]{opacity:1;transform:translateY(var(--studio-parallax-offset,0))}@media (width>=48rem){[data-studio-visible-medium=hidden]{display:none}[data-studio-visible-medium=visible]{display:block}}@media (width>=75rem){[data-studio-visible-expanded=hidden]{display:none}[data-studio-visible-expanded=visible]{display:block}}@media print{[data-studio-print=hide]{display:none!important}[data-studio-print=only]{display:block}}[data-studio-layout=section]{inline-size:100%}[data-studio-layout=stack]{gap:var(--studio-space,1rem);flex-direction:column;display:flex}[data-studio-layout=grid],[data-studio-layout=columns]{gap:var(--studio-space,1rem);grid-template-columns:repeat(var(--studio-columns-compact,1),minmax(0,1fr));display:grid}@media (width>=48rem){[data-studio-layout=grid],[data-studio-layout=columns]{grid-template-columns:repeat(var(--studio-columns-medium,var(--studio-columns-compact,1)),minmax(0,1fr))}}@media (width>=75rem){[data-studio-layout=grid],[data-studio-layout=columns]{grid-template-columns:repeat(var(--studio-columns-expanded,var(--studio-columns-medium,var(--studio-columns-compact,1))),minmax(0,1fr))}}[data-studio-gallery=grid]{grid-template-columns:repeat(var(--studio-gallery-columns,1),minmax(0,1fr));gap:1rem;display:grid}[data-studio-gallery=slideshow] [data-studio-slide]{scroll-snap-align:start}[data-studio-gallery=slideshow] [data-studio-part=content]{scroll-snap-type:x mandatory;display:flex;overflow-x:auto}[data-studio-gallery] figure{margin:0}[data-studio-block=drawing] svg,[data-studio-part=media]{block-size:auto;max-inline-size:100%}[data-studio-block=tabs] [data-studio-tab-list][hidden]{display:none}[data-studio-dialog],[data-studio-popover]{position:relative}[data-studio-dialog] summary,[data-studio-popover] summary{cursor:pointer}[data-studio-dialog-panel],[data-studio-popover-panel]{color:canvastext;background:canvas;border:1px solid;max-block-size:min(80vh,50rem);max-inline-size:min(90vw,50rem);padding:1rem;overflow:auto}[data-studio-dialog][open][data-studio-dialog-modal=true] [data-studio-dialog-panel]{z-index:1000;position:fixed;inset:50% auto auto 50%;transform:translate(-50%,-50%)}[data-studio-dialog-presentation=offcanvas][open] [data-studio-dialog-panel]{z-index:1000;block-size:100dvb;max-block-size:none;max-inline-size:min(90vw,30rem);position:fixed;inset:0 0 0 auto;transform:none}[data-studio-dialog-presentation=overlay][open] [data-studio-dialog-panel]{z-index:1000;max-inline-size:none;position:fixed;inset:auto 1rem 1rem}[data-studio-popover-panel]{z-index:100;position:absolute;inset-block-start:100%;inset-inline-start:0}[data-studio-popover-placement=top] [data-studio-popover-panel]{inset-block:auto 100%}[data-studio-notice]{border-inline-start:.25rem solid;padding:.75rem 1rem}[data-studio-cover]{isolation:isolate;place-items:center;min-block-size:20rem;display:grid;position:relative;overflow:hidden}[data-studio-cover] img{object-fit:cover;z-index:-2;block-size:100%;inline-size:100%;position:absolute;inset:0}[data-studio-cover]:after{background:rgb(0 0 0/var(--studio-cover-overlay,.35));content:"";z-index:-1;position:absolute;inset:0}[data-studio-navigation] ul{flex-wrap:wrap;gap:.75rem;margin:0;padding:0;list-style:none;display:flex}[data-studio-navigation=breadcrumbs] li+li:before{content:"/";margin-inline-end:.75rem}[data-studio-navigation=navbar]{justify-content:space-between;align-items:center;display:flex}[data-studio-badge],[data-studio-label]{border-radius:.25rem;padding:.15em .5em;display:inline-block}[data-studio-badge=soft]{opacity:.85}[data-studio-badge=outline]{border:1px solid}[data-studio-spinner]{border:.2em solid;border-inline-end-color:#0000;border-radius:50%;block-size:1.5em;inline-size:1.5em;animation:1s linear infinite studio-spin;display:inline-block}@keyframes studio-spin{to{transform:rotate(1turn)}}[data-studio-lightbox-dialog]{color:canvastext;background:canvas;max-block-size:90dvb;inline-size:min(90vw,70rem);padding:1rem}[data-studio-lightbox-dialog] img{block-size:auto;max-block-size:75dvb;max-inline-size:100%}[data-studio-chart-table]{border-collapse:collapse;inline-size:100%}[data-studio-chart-table] th,[data-studio-chart-table] td{text-align:end;border:1px solid;padding:.35rem}[data-studio-chart-table] th:first-child{text-align:start}@media (prefers-reduced-motion:reduce){[data-studio-gallery=slideshow] [data-studio-part=content]{scroll-behavior:auto}[data-studio-motion]{opacity:1!important;transition:none!important;transform:none!important}}`, ...n.css].filter((e) => e.length > 0).join(``), a = ``;
	return t.cspNonce !== void 0 && (assertCspNonce(t.cspNonce), a = ` nonce="${escapeAttribute(t.cspNonce)}"`), {
		css: i,
		enhancements: n.enhancements,
		html: r,
		styleElement: `<style${a} data-studio-renderer="semantic-web">${i}</style>`
	};
}
async function f$3(t, n) {
	let r = Le(t.id), i = n.context.scopedStyles, a = i !== void 0 && Object.hasOwn(i, t.id) ? i[t.id] : void 0;
	a !== void 0 && n.css.push(compileStudioScopedStyleSheet(r, a));
	let o = Re(t, r, n), s = await ee(t, r, n), u = `data-studio-block="${escapeAttribute(Ie(t.type))}" data-studio-node="${escapeAttribute(t.id)}" data-studio-scope="${r}"${o}`;
	return t.type === CORE_PRODUCTION_BLOCK_TYPES.descriptionItem ? `<div data-studio-description-item ${u}>${s}</div>` : t.type === CORE_PRODUCTION_BLOCK_TYPES.navigationItem ? `<li data-studio-navigation-item ${u}>${s}</li>` : `<div ${u}>${s}</div>`;
}
async function p$2(e, t) {
	let n = await Promise.all(e.map(async (e) => {
		let n = {
			context: t.context,
			css: [],
			enhancements: []
		}, r = await f$3(e, n);
		return {
			css: n.css,
			enhancements: n.enhancements,
			html: r
		};
	}));
	for (let e of n) t.css.push(...e.css), t.enhancements.push(...e.enhancements);
	return n.map((e) => e.html);
}
async function ee(t, n, r) {
	switch (t.type) {
		case CORE_PRODUCTION_BLOCK_TYPES.section: return g$2(t, `section`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.stack: return g$2(t, `stack`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.grid: return _$2(t, `grid`, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.columns: return _$2(t, `columns`, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.heading: return re(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.richText: return ie(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.image: return ae(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.gallery: return oe(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.video: return se(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.audio: return ce(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.attachment: return le(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.code: return ue$1(t, `code`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.math: return de$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.diagram: return fe$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.dialog: return pe$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.chart: return me$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.drawing: return he$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.embed: return ge$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.callToAction: return _e(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.card: return ve(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.accordion: return N(t, `items`, r);
		case CORE_PRODUCTION_BLOCK_TYPES.accordionItem: return ye(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.tabs: return be(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.tab: return xe(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.callout: return v$2(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.contentReference: return y$2(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.contentCollection: return b$2(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.money: return x$2(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.notice: return S$2(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.popover: return C$2(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.article: return w$2(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.badge: return T$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.countdown: return E$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.cover: return D$1(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.descriptionItem: return O$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.descriptionList: return k$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.divider: return A$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.icon: return j$1(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.label: return M(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.navigation: return Se(t, n, r);
		case CORE_PRODUCTION_BLOCK_TYPES.navigationItem: return Ce(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.progress: return we(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.search: return Te(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.spinner: return Ee(t, r);
		case CORE_PRODUCTION_BLOCK_TYPES.table: return De(t, r);
		default: return te(t, r) ?? `<p role="status">Unsupported Studio block ${escapeHtml(t.type)}</p>`;
	}
}
var m$2 = 1e5;
var h$2 = m$2 * 2;
function te(e, t) {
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
			i = ne(r());
			break;
		default: return;
	}
	let a = n.valueType === `rich-text` ? `article` : `p`;
	return `<${a} data-studio-part="value">${escapeHtml(i.length > m$2 ? Array.from(i.slice(0, h$2)).slice(0, m$2).join(``) : i)}</${a}>`;
}
function ne(e) {
	let t = ``, n = 1e5;
	function r(e, i) {
		if (--n, typeof e == `string`) t += e.slice(0, h$2 - t.length);
		else {
			if ($$1(e)) {
				if (Object.hasOwn(e, `text`) && (t += Z$1(e.text).slice(0, h$2 - t.length)), !Object.hasOwn(e, `content`)) return;
				e = e.content;
			}
			if (i !== 128 && Array.isArray(e)) for (let a of e) {
				if (n === 0 || t.length >= h$2) break;
				r(a, i + 1);
			}
		}
	}
	return r(e, 0), t;
}
async function g$2(e, t, n) {
	return `<div data-studio-layout="${t}" data-studio-part="content">${await N(e, t === `section` ? `content` : `items`, n)}</div>`;
}
async function _$2(e, t, n, r) {
	let i = J$1(e.properties.columns, 1, 12, 1), a = J$1(e.responsive?.columns?.medium, 1, 12, i), o = J$1(e.responsive?.columns?.expanded, 1, 12, a);
	return r.css.push(`[data-studio-scope=${n}]{--studio-columns-compact:${i};--studio-columns-medium:${a};--studio-columns-expanded:${o}}`), `<div data-studio-layout="${t}" data-studio-part="content">${await N(e, `items`, r)}</div>`;
}
async function re(e, t) {
	let n = J$1(e.properties.level, 1, 6, 2);
	return `<h${n} data-studio-part="heading">${escapeHtml(Z$1(await P(e, `text`, t)))}</h${n}>`;
}
async function ie(e, t) {
	let n = await P(e, `content`, t);
	if (G$1(n)) return `<div data-studio-part="content">${renderSafeMarkupFragment(n)}</div>`;
	try {
		return `<div data-studio-part="content">${R(parseRichTextDocument(n))}</div>`;
	} catch {
		return `<div data-studio-part="content"></div>`;
	}
}
async function ae(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Image unavailable</p>`;
	let r = K$1(n), i = n.caption === void 0 ? `` : `<figcaption>${escapeHtml(n.caption)}</figcaption>`;
	return `<figure><img data-studio-part="media" src="${escapeAttribute(n.src)}" alt="${escapeAttribute(n.altText)}" loading="${e.properties.loading === `eager` ? `eager` : `lazy`}"${r}>${i}</figure>`;
}
async function oe(e, t, n) {
	let r = await P(e, `items`, n), i = Array.isArray(r) ? r : [], a = (await Promise.all(i.map((e) => F(e, n)))).filter((e) => e !== void 0), o = e.properties.presentation === `slideshow` ? `slideshow` : `grid`, s = e.properties.lightbox === !0, c = e.properties.autoplay === !0, d = J$1(e.properties.columns, 1, 12, 4);
	n.css.push(`[data-studio-scope=${t}]{--studio-gallery-columns:${d}}`), o === `slideshow` && a.length > 0 && n.enhancements.push({
		autoplay: c,
		kind: `slideshow`,
		nodeId: e.id,
		scope: t
	}), s && a.length > 0 && n.enhancements.push({
		kind: `lightbox`,
		nodeId: e.id,
		scope: t
	});
	let f = a.map((e, t) => `<figure data-studio-slide="${t}">${s ? `<a data-studio-lightbox-open="${t}" href="${escapeAttribute(e.src)}">` : ``}<img data-studio-part="media" src="${escapeAttribute(e.src)}" alt="${escapeAttribute(e.altText)}"${K$1(e)}>${s ? `</a>` : ``}${e.caption === void 0 ? `` : `<figcaption>${escapeHtml(e.caption)}</figcaption>`}</figure>`).join(``);
	return `<section data-studio-gallery="${o}"${o === `slideshow` ? ` data-studio-slideshow-autoplay="${String(c)}"` : ``} aria-label="Media gallery"><div data-studio-part="content">${f}</div>${o === `slideshow` && a.length > 0 ? `<p><button type="button" data-studio-slide-previous>Previous</button><button type="button" data-studio-slide-next>Next</button></p>` : ``}</section>`;
}
async function se(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Video unavailable</p>`;
	let r = await F(await P(e, `poster`, t), t), i = `${e.properties.controls === !1 ? `` : ` controls`}${e.properties.autoplay === !0 ? ` autoplay` : ``}${e.properties.muted === !0 ? ` muted` : ``}`;
	return `<video data-studio-part="media" src="${escapeAttribute(n.src)}"${r === void 0 ? `` : ` poster="${escapeAttribute(r.src)}"`}${i}>${escapeHtml(Z$1(await P(e, `captions`, t)))}</video>`;
}
async function ce(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Audio unavailable</p>`;
	let r = `${e.properties.controls === !1 ? `` : ` controls`}${e.properties.autoplay === !0 ? ` autoplay` : ``}`, i = Z$1(await P(e, `transcript`, t));
	return `<audio data-studio-part="media" src="${escapeAttribute(n.src)}"${r}></audio>${i.length === 0 ? `` : `<details><summary>Transcript</summary><p>${escapeHtml(i)}</p></details>`}`;
}
async function le(e, t) {
	let n = await F(await P(e, `asset`, t), t);
	if (n === void 0) return `<p role="status">Attachment unavailable</p>`;
	let r = Z$1(await P(e, `label`, t)) || `Download attachment`;
	return `<a data-studio-part="action" href="${escapeAttribute(n.src)}"${e.properties.download === !1 ? `` : ` download`}>${escapeHtml(r)}</a>`;
}
async function ue$1(e, t, n) {
	let r = Z$1(await P(e, `source`, n));
	return `<pre data-studio-part="content"><code data-language="${escapeAttribute(Y$1(e.properties.language, t))}">${escapeHtml(r)}</code></pre>`;
}
async function de$1(e, t, n) {
	let r = Z$1(await P(e, `source`, n)), i = e.properties[`display-mode`] !== !1;
	return n.enhancements.push({
		displayMode: i,
		kind: `math`,
		nodeId: e.id,
		scope: t,
		source: r
	}), `<code data-studio-math-source>${escapeHtml(r)}</code>`;
}
async function fe$1(e, t, n) {
	let r = Z$1(await P(e, `source`, n));
	return n.enhancements.push({
		kind: `diagram`,
		nodeId: e.id,
		scope: t,
		source: r
	}), `<pre data-studio-diagram-source><code>${escapeHtml(r)}</code></pre>`;
}
async function pe$1(e, t, n) {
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
async function me$1(e, n, r) {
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
async function he$1(e, t) {
	let r;
	try {
		r = parseStudioDrawingDocument(await P(e, `drawing`, t));
	} catch {
		return `<p role="status">Drawing unavailable</p>`;
	}
	let i = r.strokes.map((e) => `<polyline fill="none" stroke="${e.color.startsWith(`#`) ? e.color : `currentColor`}" stroke-width="${e.width}" points="${e.points.map((e) => `${e.x},${e.y}`).join(` `)}"></polyline>`).join(``);
	return `<svg data-studio-part="media" viewBox="0 0 ${r.width} ${r.height}" role="img" aria-label="${escapeAttribute(r.alt)}" xmlns="http://www.w3.org/2000/svg">${i}</svg>`;
}
async function ge$1(e, t) {
	let n = I(await P(e, `resource`, t));
	return n === void 0 ? `<p role="status">Embedded resource unavailable</p>` : L(n, !0);
}
async function _e(e, t) {
	let n = Z$1(await P(e, `label`, t)), r = Q$1(Y$1(e.properties.href, ``));
	return r === void 0 ? `<span data-studio-part="action">${escapeHtml(n)}</span>` : `<a data-studio-part="action" href="${escapeAttribute(r)}">${escapeHtml(n)}</a>`;
}
async function ve(e, t) {
	let n = await F(await P(e, `media`, t), t), r = Z$1(await P(e, `title`, t)), i = await P(e, `summary`, t), a;
	try {
		a = R(parseRichTextDocument(i));
	} catch {
		a = escapeHtml(Z$1(i));
	}
	return `<article>${n === void 0 ? `` : `<img data-studio-part="media" src="${escapeAttribute(n.src)}" alt="${escapeAttribute(n.altText)}"${K$1(n)}>`}<h3 data-studio-part="heading">${escapeHtml(r)}</h3><div data-studio-part="content">${a}</div><div data-studio-part="action">${await N(e, `actions`, t)}</div></article>`;
}
async function ye(e, t) {
	let n = Z$1(await P(e, `title`, t));
	return `<details${e.properties.expanded === !0 ? ` open` : ``}><summary>${escapeHtml(n)}</summary><div data-studio-part="content">${await N(e, `content`, t)}</div></details>`;
}
async function be(e, t, n) {
	let r = e.properties.activation === `manual` ? `manual` : `automatic`, i = e.slots.items ?? [];
	return i.length > 0 && n.enhancements.push({
		activation: r,
		kind: `tabs`,
		nodeId: e.id,
		scope: t
	}), `<div data-studio-tabs data-studio-tabs-activation="${r}"><div data-studio-tab-list hidden>${(await Promise.all(i.map(async (e, t) => `<button type="button" data-studio-tab="${t}">${escapeHtml(Z$1(await P(e, `title`, n)))}</button>`))).join(``)}</div><div data-studio-part="content">${(await p$2(i, n)).join(``)}</div></div>`;
}
async function xe(e, t) {
	return `<section data-studio-tab-panel><h3 data-studio-part="heading">${escapeHtml(Z$1(await P(e, `title`, t)))}</h3><div data-studio-part="content">${await N(e, `content`, t)}</div></section>`;
}
async function v$2(e, t) {
	let n = Z$1(await P(e, `title`, t)), r = await P(e, `content`, t), i;
	try {
		i = R(parseRichTextDocument(r));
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
async function y$2(e, t) {
	let n = I(await P(e, `item`, t));
	return n === void 0 ? `<p role="status">Content unavailable</p>` : L(n, e.properties.presentation !== `title`);
}
async function b$2(e, t, n) {
	let r = await P(e, `items`, n), i = (Array.isArray(r) ? r : []).map(I).filter((e) => e !== void 0).slice(0, J$1(e.properties.limit, 1, 100, 12)), a = typeof e.properties.presentation == `string` ? e.properties.presentation : ``, o = [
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
	}), `<div data-studio-collection="${o}"${o === `slideshow` ? ` data-studio-slideshow-autoplay="false"` : ``} data-studio-part="content">${i.map((e, t) => `<article${o === `slideshow` ? ` data-studio-slide="${t}"` : ``}>${L(e, !0)}</article>`).join(``)}</div>`;
}
async function x$2(e, t) {
	try {
		let n = parseStudioMoneyValue(await P(e, `amount`, t));
		return `<data value="${escapeAttribute(`${n.currency} ${n.amount}`)}">${escapeHtml(`${n.amount} ${n.currency}`)}</data>`;
	} catch {
		return `<span role="status">Amount unavailable</span>`;
	}
}
async function S$2(e, t, n) {
	let r = Z$1(await P(e, `title`, n)), i = await P(e, `content`, n), a = typeof e.properties.tone == `string` ? e.properties.tone : ``, s = [
		`comment`,
		`error`,
		`information`,
		`success`,
		`warning`
	].includes(a) ? a : `information`, c = s === `error` || s === `warning`, l = e.properties.dismissible === !0;
	l && n.enhancements.push({
		kind: `notice`,
		nodeId: e.id,
		scope: t
	});
	let d;
	try {
		d = R(parseRichTextDocument(i));
	} catch {
		d = escapeHtml(Z$1(i));
	}
	return `<aside data-studio-notice data-studio-tone="${s}" role="${c ? `alert` : `status`}" aria-live="${c ? `assertive` : `polite`}">${r.length === 0 ? `` : `<h3 data-studio-part="heading">${escapeHtml(r)}</h3>`}<div data-studio-part="content">${d}</div>${l ? `<button type="button" data-studio-notice-dismiss>Dismiss</button>` : ``}</aside>`;
}
async function C$2(e, t, n) {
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
async function w$2(e, t) {
	let n = Z$1(await P(e, `title`, t));
	return `<article>${n.length === 0 ? `` : `<h2 data-studio-part="heading">${escapeHtml(n)}</h2>`}<div data-studio-part="content">${await N(e, `content`, t)}</div></article>`;
}
async function T$1(e, t) {
	return `<span data-studio-badge="${[
		`outline`,
		`soft`,
		`solid`
	].includes(Y$1(e.properties.appearance, ``)) ? Y$1(e.properties.appearance, ``) : `solid`}" data-studio-tone="${X$1(e.properties.tone)}">${escapeHtml(Z$1(await P(e, `label`, t)))}</span>`;
}
async function E$1(e, t, n) {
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
async function D$1(e, t, n) {
	let r = await F(await P(e, `background`, n), n), i = Y$1(e.properties.overlay, `medium`), a = i === `none` ? 0 : i === `light` ? .2 : i === `strong` ? .65 : .4;
	return n.css.push(`[data-studio-scope=${t}]{--studio-cover-overlay:${a}}`), `<section data-studio-cover data-studio-cover-align="${[
		`center`,
		`end`,
		`start`
	].includes(Y$1(e.properties.alignment, ``)) ? Y$1(e.properties.alignment, ``) : `center`}">${r === void 0 ? `` : `<img src="${escapeAttribute(r.src)}" alt="" aria-hidden="true"${K$1(r)}>`}<div data-studio-part="content">${await N(e, `content`, n)}</div></section>`;
}
async function O$1(e, t) {
	let n = Z$1(await P(e, `term`, t)), r = await P(e, `description`, t), i;
	try {
		i = R(parseRichTextDocument(r));
	} catch {
		i = escapeHtml(Z$1(r));
	}
	return `<dt>${escapeHtml(n)}</dt><dd>${i}</dd>`;
}
async function k$1(e, t) {
	let n = Z$1(await P(e, `title`, t)), r = await p$2(e.slots.items ?? [], t);
	return `${n.length === 0 ? `` : `<h3 data-studio-part="heading">${escapeHtml(n)}</h3>`}<dl>${r.join(``)}</dl>`;
}
async function A$1(e, t) {
	let n = [
		`dashed`,
		`dotted`,
		`solid`
	].includes(Y$1(e.properties.style, ``)) ? Y$1(e.properties.style, ``) : `solid`, r = Z$1(await P(e, `label`, t));
	return `<hr data-studio-divider="${n}"${r.length === 0 ? `` : ` aria-label="${escapeAttribute(r)}"`}>`;
}
async function j$1(e, t) {
	let n = Y$1(e.properties.name, `symbol`), r = /^[a-z][a-z0-9-]{0,62}(?:\/[a-z][a-z0-9-]{0,62})?$/u.test(n) ? n : `symbol`, i = e.properties.decorative !== !1, a = Z$1(await P(e, `alternative-text`, t)) || `Icon`;
	return `<span data-studio-icon="${escapeAttribute(r)}" aria-hidden="true"></span>${i ? `` : `<span class="studio-visually-hidden">${escapeHtml(a)}</span>`}`;
}
async function M(e, t) {
	return `<span data-studio-label data-studio-tone="${X$1(e.properties.tone)}">${escapeHtml(Z$1(await P(e, `text`, t)))}</span>`;
}
async function Se(e, t, n) {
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
	let o = await p$2(e.slots.items ?? [], n);
	return `<nav data-studio-navigation="${i}" aria-label="${escapeAttribute(a)}"><ul>${o.join(``)}</ul></nav>`;
}
async function Ce(e, t) {
	let n = Z$1(await P(e, `label`, t)), r = Q$1(Y$1(e.properties.href, ``)), i = r === void 0 ? `<span>${escapeHtml(n)}</span>` : `<a href="${escapeAttribute(r)}"${e.properties.current === !0 ? ` aria-current="page"` : ``}>${escapeHtml(n)}</a>`, a = await p$2(e.slots.children ?? [], t);
	return `${i}${a.length === 0 ? `` : `<button type="button" data-studio-navigation-toggle aria-label="Toggle ${escapeAttribute(n)} navigation">Expand</button><ul data-studio-navigation-children>${a.join(``)}</ul>`}`;
}
async function we(e, t) {
	let n = J$1(e.properties.maximum, 1, 1e6, 100), r = await P(e, `value`, t), i = typeof r == `number` && Number.isFinite(r) ? Math.max(0, Math.min(n, r)) : 0;
	return `<label>${escapeHtml(Z$1(await P(e, `label`, t)) || `Progress`)} <progress max="${n}" value="${i}">${i} / ${n}</progress></label>`;
}
async function Te(e, t) {
	let n = Q$1(Y$1(e.properties.action, ``)), r = Y$1(e.properties[`query-parameter`], `q`), i = /^[A-Za-z][A-Za-z0-9_-]{0,99}$/u.test(r) ? r : `q`, a = Z$1(await P(e, `label`, t)) || `Search`, o = Z$1(await P(e, `placeholder`, t));
	return `<form role="search" method="get"${n === void 0 ? `` : ` action="${escapeAttribute(n)}"`}><label>${escapeHtml(a)} <input type="search" name="${i}"${o.length === 0 ? `` : ` placeholder="${escapeAttribute(o)}"`}></label><button type="submit">Search</button></form>`;
}
async function Ee(e, t) {
	let n = Z$1(await P(e, `label`, t)) || `Loading`;
	return e.properties.active === !1 ? `<span role="status">${escapeHtml(n)}</span>` : `<span role="status"><span data-studio-spinner data-studio-spinner-size="${[
		`large`,
		`medium`,
		`small`
	].includes(Y$1(e.properties.size, ``)) ? Y$1(e.properties.size, ``) : `medium`}" aria-hidden="true"></span><span class="studio-visually-hidden">${escapeHtml(n)}</span></span>`;
}
async function De(e, t) {
	try {
		let n = parseStudioTableDocument(await P(e, `table`, t)), r = n.columns.map((e) => `<th scope="col">${escapeHtml(e)}</th>`).join(``), i = n.rows.map((e) => `<tr>${e.map((e) => `<td>${escapeHtml(e)}</td>`).join(``)}</tr>`).join(``);
		return `<table data-studio-table>${n.caption === void 0 ? `` : `<caption>${escapeHtml(n.caption)}</caption>`}<thead><tr>${r}</tr></thead><tbody>${i}</tbody></table>`;
	} catch {
		return `<p role="status">Table data unavailable</p>`;
	}
}
async function N(e, t, n) {
	return (await p$2(e.slots[t] ?? [], n)).join(``);
}
function P(e, t, n) {
	if (n.context.resolveBinding !== void 0) return n.context.resolveBinding(e, t);
	let r = e.bindings[t];
	return r?.source.kind === `static-value` ? r.source.value : void 0;
}
async function F(e, t) {
	if (!ke(e) || t.context.resolveMedia === void 0) return;
	let n = await t.context.resolveMedia(e), r = Oe(n, t.context.allowBlobMedia === !0);
	return r === void 0 ? void 0 : {
		...n,
		src: r
	};
}
function Oe(e, t) {
	let n = Q$1(e.src);
	if (n !== void 0) return n;
	if (!t || !/^blob:https?:\/\/[A-Za-z0-9.-]+(?::[0-9]+)?\/[A-Za-z0-9._~-]+$/u.test(e.src)) return;
	let r = e.mediaType?.toLowerCase();
	if (r !== `image/svg+xml` && r !== `text/html` && r !== `application/xhtml+xml`) return e.src;
}
function ke(e) {
	return $$1(e) && e.kind === `media-reference` && typeof e.assetId == `string`;
}
function I(e) {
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
function L(e, t) {
	let n = `<span>${escapeHtml(e.label)}</span>${t && e.summary !== void 0 ? `<p>${escapeHtml(e.summary)}</p>` : ``}`;
	return e.url === void 0 ? n : `<a href="${escapeAttribute(e.url)}">${n}</a>`;
}
function R(e) {
	return e.content.map(z).join(``);
}
function z(e) {
	let t = (e.content ?? []).map(z).join(``);
	switch (e.type) {
		case `doc`: return t;
		case `paragraph`: return `<p>${t}</p>`;
		case `heading`: return `<h${W$1(e.attrs?.level)}>${t}</h${W$1(e.attrs?.level)}>`;
		case `blockquote`: return `<blockquote>${t}</blockquote>`;
		case `callout`: return `<aside data-studio-rich-text-callout data-studio-tone="${Ne(e.attrs?.tone)}">${t}</aside>`;
		case `bulletList`: return `<ul>${t}</ul>`;
		case `orderedList`: return `<ol${typeof e.attrs?.start == `number` ? ` start="${e.attrs.start}"` : ``}>${t}</ol>`;
		case `listItem`: return `<li>${t}</li>`;
		case `checklist`: return Me(e);
		case `checklistItem`: return V$1(e, U$1(e.attrs?.level), []);
		case `table`: return je(e);
		case `tableRow`: return `<tr>${t}</tr>`;
		case `tableCell`: return `<td>${t}</td>`;
		case `codeBlock`: return `<pre><code data-language="${escapeAttribute(Fe(e.attrs?.language, `text`))}">${escapeHtml(e.text ?? ``)}</code></pre>`;
		case `horizontalRule`: return `<hr>`;
		case `hardBreak`: return `<br>`;
		case `text`: return Ae(escapeHtml(e.text ?? ``), e.marks ?? []);
		default: return ``;
	}
}
function Ae(e, t) {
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
			n = `<mark data-studio-tone="${Pe(r.attrs?.tone)}">${n}</mark>`;
			continue;
		}
		let i = e === `bold` ? `strong` : e === `italic` ? `em` : e === `strike` ? `del` : `code`;
		n = `<${i}>${n}</${i}>`;
	}
	return n;
}
function je(e) {
	let t = e.content ?? [], n = (e, t) => `<tr>${(e.content ?? []).map((e) => {
		let n = (e.content ?? []).map(z).join(``);
		return t ? `<th scope="col">${n}</th>` : `<td>${n}</td>`;
	}).join(``)}</tr>`;
	if (e.attrs?.header === !0) {
		let [e, ...r] = t;
		return `<table data-studio-rich-text-table>${e === void 0 ? `` : `<thead>${n(e, !0)}</thead>`}${r.length === 0 ? `` : `<tbody>${r.map((e) => n(e, !1)).join(``)}</tbody>`}</table>`;
	}
	return `<table data-studio-rich-text-table><tbody>${t.map((e) => n(e, !1)).join(``)}</tbody></table>`;
}
function Me(e) {
	let t = [], n = [t];
	for (let t of e.content ?? []) {
		let e = U$1(t.attrs?.level);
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
	return `<ul data-studio-rich-text-checklist>${B(t)}</ul>`;
}
function B(e) {
	return e.map((e) => {
		let t = e.children.length === 0 ? `` : `<ul data-studio-rich-text-checklist-level="${e.level + 1}">${B(e.children)}</ul>`;
		return e.node === void 0 ? `<li role="none" data-studio-rich-text-checklist-bridge>${t}</li>` : V$1(e.node, e.level, e.children);
	}).join(``);
}
function V$1(e, t, n) {
	let r = e.attrs?.checked === !0, i = (e.content ?? []).map(z).join(``), a = H$1(e) ? `` : ` aria-label="Checklist item"`, o = n.length === 0 ? `` : `<ul data-studio-rich-text-checklist-level="${t + 1}">${B(n)}</ul>`;
	return `<li data-studio-rich-text-checklist-item data-studio-checked="${String(r)}" data-studio-level="${t}" aria-level="${t + 1}"><label><input type="checkbox" disabled${a}${r ? ` checked` : ``}><span data-studio-rich-text-checklist-content>${i}</span></label>${o}</li>`;
}
function H$1(e) {
	return (e.content ?? []).some((e) => e.type === `text` && (e.text?.length ?? 0) > 0 || H$1(e));
}
function Ne(e) {
	return e === `danger` || e === `success` || e === `warning` ? e : `info`;
}
function Pe(e) {
	return e === `danger` || e === `info` || e === `success` || e === `warning` ? e : `accent`;
}
function U$1(e) {
	return e === 1 || e === 2 || e === 3 || e === 4 ? e : 0;
}
function Fe(e, t) {
	return typeof e == `string` ? e : t;
}
function W$1(e) {
	return e === 3 || e === 4 ? e : 2;
}
function G$1(e) {
	return $$1(e) && e.kind === `safe-markup-fragment` && Array.isArray(e.nodes) && typeof e.policy == `string`;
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
function Ie(e) {
	return e.slice(e.indexOf(`/`) + 1);
}
function Le(e) {
	if (!/^[A-Za-z0-9][A-Za-z0-9._:/-]{0,239}$/u.test(e)) throw TypeError(`Studio node id must be a schema-valid stable identifier.`);
	let t = `s`;
	for (let n = 0; n < e.length; n += 1) t += e.charCodeAt(n).toString(16).padStart(2, `0`);
	return t;
}
function Re(e, t, n) {
	if (e.properties.design === void 0) return ``;
	let r;
	try {
		r = parseStudioPresentationIntent(e.properties.design);
	} catch {
		return ``;
	}
	return r.animation !== void 0 && r.animation !== `none` && n.enhancements.push({
		animation: r.animation,
		kind: `motion`,
		nodeId: e.id,
		scope: t
	}), [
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
Object.freeze([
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
	constructor(e, t) {
		this.#e = e, this.#n = t, this.#t = e.shadowRoot ?? e.attachShadow({ mode: `open` }), this.#r = new CSSStyleSheet(), this.#i = new CSSStyleSheet(), this.#t.adoptedStyleSheets = [this.#r, this.#i], this.#t.addEventListener(`click`, this.#y), this.#t.addEventListener(`submit`, this.#v), this.#t.addEventListener(`load`, this.#b, !0), e.ownerDocument.defaultView?.addEventListener(`resize`, this.#b), e.ownerDocument.defaultView?.addEventListener(`scroll`, this.#b, !0), this.#a = typeof ResizeObserver > `u` ? void 0 : new ResizeObserver(this.#b), this.#a?.observe(e), e.ownerDocument.fonts?.ready.then(this.#b);
	}
	get ready() {
		return this.#h;
	}
	update(e, t, n) {
		if (this.#c) return Promise.resolve();
		this.#l += 1;
		let r = this.#l;
		this.#o?.abort();
		let i = new AbortController();
		return this.#o = i, this.#u = void 0, this.#n.onGeometry(void 0), this.#n.onState(`rendering`), this.#h = this.#g(e, t, n, r, i), this.#h;
	}
	refreshGeometry() {
		this.#b();
	}
	reveal(e) {
		for (let t of this.#t.querySelectorAll(`[data-studio-node]`)) if (t.dataset.studioNode === e) {
			t.scrollIntoView?.({
				block: `nearest`,
				inline: `nearest`
			});
			break;
		}
		this.#b();
	}
	dispose() {
		this.#c || (this.#c = !0, this.#l += 1, this.#o?.abort(), this.#s?.dispose(), this.#a?.disconnect(), this.#m !== void 0 && this.#e.ownerDocument.defaultView?.cancelAnimationFrame(this.#m), this.#t.removeEventListener(`click`, this.#y), this.#t.removeEventListener(`submit`, this.#v), this.#t.removeEventListener(`load`, this.#b, !0), this.#e.ownerDocument.defaultView?.removeEventListener(`resize`, this.#b), this.#e.ownerDocument.defaultView?.removeEventListener(`scroll`, this.#b, !0), D$10(null, this.#t), this.#t.adoptedStyleSheets = [], this.#n.onGeometry(void 0));
	}
	async #g(c, l, u, d, f) {
		try {
			if (!Number.isFinite(u) || u < 1 || u > 1e4) throw RangeError(`The canvas width is outside the supported viewport bounds.`);
			let p = structuredClone(c), m = l.entry === void 0 ? void 0 : structuredClone(l.entry), h = {
				...l.renderContext,
				resolveBinding: l.renderContext?.resolveBinding ?? ((e, t) => s$2(e, t, m))
			}, [g, _] = await Promise.all([renderStudioWeb(p, h), computePreviewDraftDigest(p)]);
			if (!this.#_(d, f)) return;
			this.#s?.dispose(), this.#s = void 0, this.#f = u;
			let v = g.css.replaceAll(/@media\s*\(width\s*>=\s*(48|75)rem\)/gu, `@container studio-local-canvas (width >= $1rem)`);
			this.#r.replaceSync(`
:host{display:block;min-inline-size:0;color:#18202a;background:white}
.canvas-frame{position:relative;min-block-size:20rem;overflow:hidden}
.canvas-viewport{position:absolute;inset-block-start:0;inset-inline-start:0;transform-origin:top left;container-type:inline-size;container-name:studio-local-canvas;font:400 16px/1.5 system-ui,sans-serif}
.canvas-page{display:flow-root;min-block-size:320px;padding:24px;box-sizing:border-box;overflow-wrap:anywhere}
.canvas-page :is(h1,h2,h3,h4,h5,h6){line-height:1.2}
.canvas-page [data-studio-layout]:empty{min-block-size:4rem;outline:1px dashed #c5cad2;outline-offset:-1px}
.canvas-page :is(h1,h2,h3,h4,h5,h6,[data-studio-part=value]):empty{min-block-size:1.2em;outline:1px dashed #c5cad2}
.canvas-page [data-studio-block]{position:relative}
.canvas-page img{max-inline-size:100%;block-size:auto}
.canvas-page [data-studio-part=action]{display:inline-block;padding:.7em 1.2em;border:1px solid currentColor;border-radius:.3rem;text-decoration:none}
` + v), D$10(b$14`<div class="canvas-frame">
          <div class="canvas-viewport">
            <div class="canvas-page">${o$9(g.html)}</div>
          </div>
        </div>`, this.#t);
			let y = this.#t.querySelector(`.canvas-page`);
			if (y === null) throw Error(`The local canvas has no rendered page.`);
			this.#d = o$2(p.roots);
			let b = [...y.querySelectorAll(`[data-studio-node]`)].map((e) => e.dataset.studioNode ?? ``);
			if (b.length !== this.#d.size || new Set(b).size !== b.length || b.some((e) => !this.#d.has(e))) throw Error(`The local canvas renderer did not preserve the exact node inventory.`);
			let x = await enhanceStudioWeb(y, g, { signal: f.signal });
			if (!this.#_(d, f)) {
				x.dispose();
				return;
			}
			this.#s = x, this.#u = _, this.#a?.disconnect(), this.#a?.observe(this.#e), this.#a?.observe(y), this.#x(), this.#n.onState(`current`), this.#b();
		} catch {
			if (!this.#_(d, f)) return;
			this.#u = void 0, this.#s?.dispose(), this.#s = void 0, D$10(null, this.#t), this.#n.onGeometry(void 0), this.#n.onState(`unavailable`);
		}
	}
	#_(e, t) {
		return !this.#c && !t.signal.aborted && e === this.#l;
	}
	#v = (e) => {
		e.preventDefault();
	};
	#y = (e) => {
		let t = e.composedPath();
		t.some((e) => e instanceof Element && e.matches(`a,form`)) && e.preventDefault();
		let n = t.find((e) => e instanceof HTMLElement && e.dataset.studioNode !== void 0);
		n instanceof HTMLElement && n.dataset.studioNode !== void 0 && this.#d.has(n.dataset.studioNode) && this.#n.onActivated(n.dataset.studioNode);
	};
	#b = () => {
		if (this.#c || this.#m !== void 0) return;
		let e = this.#e.ownerDocument.defaultView;
		e !== null && (this.#m = e.requestAnimationFrame(() => {
			this.#m = void 0, this.#x();
		}));
	};
	#x() {
		if (this.#c || this.#u === void 0 || !this.#e.isConnected) return;
		let e = this.#t.querySelector(`.canvas-page`);
		if (e === null) return;
		let t = this.#e.clientWidth, n = t > 0 ? Math.min(1, t / this.#f) : 1, r = Math.max(320, e.scrollHeight, e.offsetHeight), i = `.canvas-viewport{inline-size:${this.#f}px;transform:scale(${n})}.canvas-frame{block-size:${Math.ceil(r * n)}px}`;
		i !== this.#p && (this.#p = i, this.#i.replaceSync(i));
		let a = this.#e.getBoundingClientRect();
		if (a.width <= 0 || a.height <= 0) return;
		let o = {}, s = [];
		for (let t of e.querySelectorAll(`[data-studio-node]`)) {
			let e = t.dataset.studioNode;
			if (e === void 0 || !this.#d.has(e)) continue;
			let n = [...t.getClientRects()].filter((e) => e.width > 0 && e.height > 0).map((e) => ({
				height: e.height,
				width: e.width,
				x: e.x - a.x,
				y: e.y - a.y
			}));
			n.length === 0 ? s.push(e) : o[e] = n;
		}
		this.#n.onGeometry({
			draftDigest: this.#u,
			measurements: o,
			unknownNodeIds: s,
			viewport: {
				devicePixelRatio: this.#e.ownerDocument.defaultView?.devicePixelRatio ?? 1,
				height: a.height,
				scrollX: 0,
				scrollY: 0,
				width: a.width
			}
		});
	}
};
function o$2(e) {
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
function s$2(e, t, n) {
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
	let { label: a, key: o, schema: s, value: c, readOnly: l, onChange: u } = i, d = Array.isArray(s.enum) ? s.enum.filter(r$2) : void 0;
	if (d !== void 0) return b$14`<label class="scalar-control" data-scalar-key=${o}>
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
        ${d.map((t, n) => b$14`<option value=${String(n)} .selected=${t === c}>
              ${String(t)}
            </option>`)}
      </select>
    </label>`;
	if (s.type === `boolean`) return b$14`<label class="scalar-control scalar-checkbox" data-scalar-key=${o}>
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
	if (i.multiline === !0) return b$14`<label class="scalar-control" data-scalar-key=${o}>
      <span>${a}</span>
      <textarea
        rows="4"
        .value=${typeof c == `string` ? c : ``}
        ?disabled=${l}
        minlength=${n$4(s.minLength)}
        maxlength=${n$4(s.maxLength)}
        @input=${f}
      ></textarea>
    </label>`;
	let p = s.type === `integer` || s.type === `number`;
	return b$14`<label class="scalar-control" data-scalar-key=${o}>
    <span>${a}</span>
    <input
      type=${p ? `number` : `text`}
      .value=${typeof c == `string` || typeof c == `number` ? String(c) : ``}
      ?disabled=${l}
      step=${p ? s.type === `integer` ? `1` : `any` : A$9}
      min=${n$4(s.minimum)}
      max=${n$4(s.maximum)}
      minlength=${n$4(s.minLength)}
      maxlength=${n$4(s.maxLength)}
      @input=${f}
    />
  </label>`;
}
function n$4(e) {
	return typeof e == `number` && Number.isFinite(e) ? String(e) : A$9;
}
function r$2(e) {
	return e === null || typeof e == `string` || typeof e == `boolean` || typeof e == `number` && Number.isFinite(e);
}
// node_modules/@kumwe/studio/dist/workspace-styles.js
var canvasWorkspaceStyles = i$18`
  :host {
    container: studio-workspace / inline-size;
    min-inline-size: 0;
    --studio-border: #dfe3eb;
    --studio-panel: #ffffff;
    --studio-primary: #3157d5;
    --studio-muted: #596579;
    --studio-panel-width: clamp(18rem, 24vw, 22rem);
  }

  /* One structure column (outline, library disclosure, inspector) beside a
     page column that main.canvas spans. The middle row holds the library and
     collapses to nothing while the disclosure is closed. */
  .workspace {
    background: #eef1f6;
    block-size: var(--studio-workspace-height, clamp(32rem, 74vh, 62rem));
    grid-template-columns: var(--studio-panel-width) minmax(0, 1fr);
    grid-template-rows: minmax(8rem, 1fr) 0 minmax(10rem, 1fr) auto auto;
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
    grid-row: 2;
    overflow: auto;
    scrollbar-gutter: stable;
  }

  .outline {
    grid-column: 1;
    grid-row: 1;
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

  .palette-block {
    touch-action: none;
  }

  .library-search {
    display: grid;
    font-size: 0.8125rem;
    gap: 0.375rem;
    margin-block-end: 0.75rem;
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
    gap: 0.45rem;
    inline-size: 100%;
    justify-content: center;
    min-block-size: 4.5rem;
    overflow-wrap: break-word;
    padding: 0.625rem 0.375rem;
    text-align: center;
  }

  .palette button:hover:not(:disabled) {
    background: #f2f5ff;
    border-color: var(--studio-primary);
  }

  .block-symbol {
    align-items: center;
    border: 1px solid currentColor;
    border-radius: 0.2rem;
    display: inline-flex;
    font-size: 1rem;
    font-weight: 600;
    inline-size: 1.6rem;
    justify-content: center;
    line-height: 1.5;
  }

  .pattern-heading {
    margin-block-start: 1.25rem;
  }

  .pattern-palette {
    grid-template-columns: minmax(0, 1fr);
  }

  .pattern-palette button {
    align-items: flex-start;
    min-block-size: 2.5rem;
    padding-inline: 0.625rem;
    text-align: start;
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
    font-weight: 600;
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
      grid-template-rows: minmax(8rem, 1fr) 0 0 auto auto;
    }

    .workspace[data-panel-view='structure'][data-library='open'] {
      grid-template-rows: minmax(8rem, 0.9fr) minmax(8rem, 1.1fr) 0 auto auto;
    }

    .workspace[data-panel-view='details'],
    .workspace[data-panel-view='details'][data-library='open'] {
      grid-template-rows: 0 0 minmax(10rem, 1fr) auto auto;
    }
  }

  @container studio-workspace (width < 56rem) {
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
	catalogVersion: "1.11.0",
	locale: "en",
	messages: /* @__PURE__ */ JSON.parse("{\"studio.contextual/add-field\":{\"defaultMessage\":\"Add field\",\"parameters\":[]},\"studio.contextual/add-typed-field\":{\"defaultMessage\":\"Add typed field\",\"parameters\":[]},\"studio.contextual/all-saved\":{\"defaultMessage\":\"All local changes saved\",\"parameters\":[]},\"studio.contextual/announce-field-added\":{\"defaultMessage\":\"Field {label} added.\",\"parameters\":[\"label\"]},\"studio.contextual/announce-mode\":{\"defaultMessage\":\"{mode} mode selected.\",\"parameters\":[\"mode\"]},\"studio.contextual/announce-presentation\":{\"defaultMessage\":\"{presentation} presentation selected.\",\"parameters\":[\"presentation\"]},\"studio.contextual/announce-save-requested\":{\"defaultMessage\":\"{outcome} requested. The host must confirm and accept it.\",\"parameters\":[\"outcome\"]},\"studio.contextual/authoring-mode\":{\"defaultMessage\":\"Authoring mode\",\"parameters\":[]},\"studio.contextual/bind-in-blueprint\":{\"defaultMessage\":\"Bind in Blueprint\",\"parameters\":[]},\"studio.contextual/binding-heading\":{\"defaultMessage\":\"Field binding\",\"parameters\":[]},\"studio.contextual/binding-help\":{\"defaultMessage\":\"Choose Blueprint mode, select a block, and bind one of these exact Model fields to a compatible block port. Studio keeps the Model definition, Blueprint binding, and Entry value separate while they remain in this resource session.\",\"parameters\":[]},\"studio.contextual/blueprint-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact Blueprint revision.\",\"parameters\":[]},\"studio.contextual/blueprint-model-mismatch\":{\"defaultMessage\":\"The Blueprint does not lock the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/cardinality\":{\"defaultMessage\":\"Cardinality\",\"parameters\":[]},\"studio.contextual/cardinality-many\":{\"defaultMessage\":\"Multiple values\",\"parameters\":[]},\"studio.contextual/cardinality-one\":{\"defaultMessage\":\"One value\",\"parameters\":[]},\"studio.contextual/choose-start\":{\"defaultMessage\":\"Choose how to start\",\"parameters\":[]},\"studio.contextual/choose-value\":{\"defaultMessage\":\"Choose a value\",\"parameters\":[]},\"studio.contextual/collection-item-type\":{\"defaultMessage\":\"Collection item type (used only for a collection field)\",\"parameters\":[]},\"studio.contextual/configuration-generation-mismatch\":{\"defaultMessage\":\"The Studio configuration and contextual session generations do not match.\",\"parameters\":[]},\"studio.contextual/control-unavailable\":{\"defaultMessage\":\"This field control is unavailable.\",\"parameters\":[]},\"studio.contextual/diagnostic-count\":{\"defaultMessage\":\"{count} diagnostics\",\"parameters\":[\"count\"]},\"studio.contextual/diagnostic-count-one\":{\"defaultMessage\":\"1 diagnostic\",\"parameters\":[]},\"studio.contextual/dirty-artifacts\":{\"defaultMessage\":\"Model {model} · Blueprint {blueprint} · Content {entry}\",\"parameters\":[\"blueprint\",\"entry\",\"model\"]},\"studio.contextual/entry-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact Entry revision.\",\"parameters\":[]},\"studio.contextual/entry-model-mismatch\":{\"defaultMessage\":\"The Entry does not lock the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/entry-resource-mismatch\":{\"defaultMessage\":\"The existing-item target does not identify the supplied Entry.\",\"parameters\":[]},\"studio.contextual/enum-values\":{\"defaultMessage\":\"Enum choices (one identifier per line; used only for an enum field)\",\"parameters\":[]},\"studio.contextual/field-identifier\":{\"defaultMessage\":\"Field identifier\",\"parameters\":[]},\"studio.contextual/field-kind-boolean\":{\"defaultMessage\":\"Boolean\",\"parameters\":[]},\"studio.contextual/field-kind-collection\":{\"defaultMessage\":\"Collection\",\"parameters\":[]},\"studio.contextual/field-kind-date\":{\"defaultMessage\":\"Date\",\"parameters\":[]},\"studio.contextual/field-kind-date-time\":{\"defaultMessage\":\"Date and time\",\"parameters\":[]},\"studio.contextual/field-kind-decimal\":{\"defaultMessage\":\"Decimal\",\"parameters\":[]},\"studio.contextual/field-kind-enum\":{\"defaultMessage\":\"Choice\",\"parameters\":[]},\"studio.contextual/field-kind-integer\":{\"defaultMessage\":\"Integer\",\"parameters\":[]},\"studio.contextual/field-kind-media\":{\"defaultMessage\":\"Media\",\"parameters\":[]},\"studio.contextual/field-kind-money\":{\"defaultMessage\":\"Money\",\"parameters\":[]},\"studio.contextual/field-kind-object\":{\"defaultMessage\":\"Object\",\"parameters\":[]},\"studio.contextual/field-kind-resource\":{\"defaultMessage\":\"Resource\",\"parameters\":[]},\"studio.contextual/field-kind-rich-text\":{\"defaultMessage\":\"Rich text\",\"parameters\":[]},\"studio.contextual/field-kind-string\":{\"defaultMessage\":\"Text\",\"parameters\":[]},\"studio.contextual/field-label\":{\"defaultMessage\":\"Label\",\"parameters\":[]},\"studio.contextual/field-optional\":{\"defaultMessage\":\"optional\",\"parameters\":[]},\"studio.contextual/field-required\":{\"defaultMessage\":\"required\",\"parameters\":[]},\"studio.contextual/field-summary\":{\"defaultMessage\":\"{path} · {kind} · {cardinality} · {requirement}\",\"parameters\":[\"cardinality\",\"kind\",\"path\",\"requirement\"]},\"studio.contextual/field-type\":{\"defaultMessage\":\"Field type\",\"parameters\":[]},\"studio.contextual/json-array\":{\"defaultMessage\":\"JSON array\",\"parameters\":[]},\"studio.contextual/json-value\":{\"defaultMessage\":\"Canonical JSON value\",\"parameters\":[]},\"studio.contextual/load-more-types\":{\"defaultMessage\":\"Load more types\",\"parameters\":[]},\"studio.contextual/localized\":{\"defaultMessage\":\"Localized\",\"parameters\":[]},\"studio.contextual/mode-blueprint\":{\"defaultMessage\":\"Blueprint\",\"parameters\":[]},\"studio.contextual/mode-content\":{\"defaultMessage\":\"Content\",\"parameters\":[]},\"studio.contextual/mode-model\":{\"defaultMessage\":\"Model\",\"parameters\":[]},\"studio.contextual/model-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/model-fields\":{\"defaultMessage\":\"Model fields\",\"parameters\":[]},\"studio.contextual/model-status\":{\"defaultMessage\":\"This Model is {status}. The host must open a draft successor before fields can change.\",\"parameters\":[\"status\"]},\"studio.contextual/no-authorable-fields\":{\"defaultMessage\":\"This Model exposes no authorable fields.\",\"parameters\":[]},\"studio.contextual/no-canonical-value\":{\"defaultMessage\":\"No canonical value is available for this field yet.\",\"parameters\":[]},\"studio.contextual/no-fields\":{\"defaultMessage\":\"No fields have been defined.\",\"parameters\":[]},\"studio.contextual/presentation-fullscreen\":{\"defaultMessage\":\"Fullscreen\",\"parameters\":[]},\"studio.contextual/presentation-inline\":{\"defaultMessage\":\"Inline\",\"parameters\":[]},\"studio.contextual/presentation-maximized\":{\"defaultMessage\":\"Maximized\",\"parameters\":[]},\"studio.contextual/presentation-minimized\":{\"defaultMessage\":\"Minimized\",\"parameters\":[]},\"studio.contextual/presentation-not-authorized\":{\"defaultMessage\":\"The current presentation is not authorized by this contextual session.\",\"parameters\":[]},\"studio.contextual/required\":{\"defaultMessage\":\"Required\",\"parameters\":[]},\"studio.contextual/return\":{\"defaultMessage\":\"Return to {destination}\",\"parameters\":[\"destination\"]},\"studio.contextual/return-destination\":{\"defaultMessage\":\"the host\",\"parameters\":[]},\"studio.contextual/save-as-new-type\":{\"defaultMessage\":\"Save as new type\",\"parameters\":[]},\"studio.contextual/save-confirmation-cancel\":{\"defaultMessage\":\"Cancel\",\"parameters\":[]},\"studio.contextual/save-confirmation-confirm\":{\"defaultMessage\":\"Confirm and save\",\"parameters\":[]},\"studio.contextual/save-confirmation-explanation\":{\"defaultMessage\":\"The configured server requires confirmation of these consequences before saving.\",\"parameters\":[]},\"studio.contextual/save-confirmation-heading\":{\"defaultMessage\":\"Confirm save\",\"parameters\":[]},\"studio.contextual/save-item\":{\"defaultMessage\":\"Save item\",\"parameters\":[]},\"studio.contextual/save-new-type-version\":{\"defaultMessage\":\"Save new type version\",\"parameters\":[]},\"studio.contextual/save-outcome\":{\"defaultMessage\":\"Save outcome\",\"parameters\":[]},\"studio.contextual/save-plan-help\":{\"defaultMessage\":\"The authoritative host will plan and show affected artifacts and consequences before confirmation.\",\"parameters\":[]},\"studio.contextual/search\":{\"defaultMessage\":\"Search\",\"parameters\":[]},\"studio.contextual/session-generation-missing\":{\"defaultMessage\":\"The contextual session has no authoritative generation.\",\"parameters\":[]},\"studio.contextual/start\":{\"defaultMessage\":\"Start Studio\",\"parameters\":[]},\"studio.contextual/start-blank\":{\"defaultMessage\":\"Blank start\",\"parameters\":[]},\"studio.contextual/start-blank-help\":{\"defaultMessage\":\"Create a new layout and content structure for this resource.\",\"parameters\":[]},\"studio.contextual/start-existing\":{\"defaultMessage\":\"Existing item\",\"parameters\":[]},\"studio.contextual/start-from-type\":{\"defaultMessage\":\"Reusable type · {type}\",\"parameters\":[\"type\"]},\"studio.contextual/start-source\":{\"defaultMessage\":\"Starting point\",\"parameters\":[]},\"studio.contextual/starting\":{\"defaultMessage\":\"Starting…\",\"parameters\":[]},\"studio.contextual/state-changed\":{\"defaultMessage\":\"changed\",\"parameters\":[]},\"studio.contextual/state-unchanged\":{\"defaultMessage\":\"unchanged\",\"parameters\":[]},\"studio.contextual/type-blueprint-mismatch\":{\"defaultMessage\":\"The reusable type does not identify the supplied exact Blueprint revision.\",\"parameters\":[]},\"studio.contextual/type-coordinate-mismatch\":{\"defaultMessage\":\"The session coordinates do not identify the supplied exact reusable type version.\",\"parameters\":[]},\"studio.contextual/type-model-mismatch\":{\"defaultMessage\":\"The reusable type does not identify the supplied exact Model revision.\",\"parameters\":[]},\"studio.contextual/type-search\":{\"defaultMessage\":\"Find a reusable type\",\"parameters\":[]},\"studio.contextual/types-empty\":{\"defaultMessage\":\"No authorized reusable types match this search.\",\"parameters\":[]},\"studio.contextual/types-loading\":{\"defaultMessage\":\"Loading authorized reusable types…\",\"parameters\":[]},\"studio.contextual/unavailable\":{\"defaultMessage\":\"Load one authorized content resource to open Studio.\",\"parameters\":[]},\"studio.contextual/unsaved\":{\"defaultMessage\":\"Unsaved changes\",\"parameters\":[]},\"studio.contextual/value-coordinate\":{\"defaultMessage\":\"Values belong to {entry}; they are not part of the reusable type.\",\"parameters\":[\"entry\"]},\"studio.contextual/values-heading\":{\"defaultMessage\":\"Content values\",\"parameters\":[]},\"studio.contextual/workspace-size\":{\"defaultMessage\":\"Workspace size\",\"parameters\":[]},\"studio.shell/add-block-after\":{\"defaultMessage\":\"Add block after\",\"parameters\":[]},\"studio.shell/add-block-before\":{\"defaultMessage\":\"Add block before\",\"parameters\":[]},\"studio.shell/add-block-into\":{\"defaultMessage\":\"Add block into {slot}\",\"parameters\":[\"slot\"]},\"studio.shell/add-blocks-toggle\":{\"defaultMessage\":\"Add blocks\",\"parameters\":[]},\"studio.shell/add-columns\":{\"defaultMessage\":\"{count} columns\",\"parameters\":[\"count\"]},\"studio.shell/add-destination\":{\"defaultMessage\":\"Adding to {destination}\",\"parameters\":[\"destination\"]},\"studio.shell/add-to-page\":{\"defaultMessage\":\"Add to page\",\"parameters\":[]},\"studio.shell/announce-binding-removed\":{\"defaultMessage\":\"Removed the {port} binding\",\"parameters\":[\"port\"]},\"studio.shell/announce-binding-set\":{\"defaultMessage\":\"Set the {port} binding\",\"parameters\":[\"port\"]},\"studio.shell/announce-canvas-mode\":{\"defaultMessage\":\"Canvas mode: {state}\",\"parameters\":[\"state\"]},\"studio.shell/announce-command-failed\":{\"defaultMessage\":\"Command failed: {message}\",\"parameters\":[\"message\"]},\"studio.shell/announce-conflict\":{\"defaultMessage\":\"The change was rejected: {message} The document is unchanged; refresh the session or undo before retrying.\",\"parameters\":[\"message\"]},\"studio.shell/announce-deleted\":{\"defaultMessage\":\"Deleted {label} block\",\"parameters\":[\"label\"]},\"studio.shell/announce-drag-cancelled\":{\"defaultMessage\":\"Reorder cancelled. {label} kept its position.\",\"parameters\":[\"label\"]},\"studio.shell/announce-dropped\":{\"defaultMessage\":\"Moved {label} to position {position} of {count}\",\"parameters\":[\"count\",\"label\",\"position\"]},\"studio.shell/announce-duplicated\":{\"defaultMessage\":\"Duplicated {label}\",\"parameters\":[\"label\"]},\"studio.shell/announce-edit-cancelled\":{\"defaultMessage\":\"Edit cancelled. {property} kept its value.\",\"parameters\":[\"property\"]},\"studio.shell/announce-field-bound\":{\"defaultMessage\":\"Bound {port} to the {field} model field\",\"parameters\":[\"field\",\"port\"]},\"studio.shell/announce-inheritance-reset\":{\"defaultMessage\":\"Reset every responsive override for {property}; all viewports now inherit the base value\",\"parameters\":[\"property\"]},\"studio.shell/announce-inserted\":{\"defaultMessage\":\"Inserted {label}\",\"parameters\":[\"label\"]},\"studio.shell/announce-invalid-value\":{\"defaultMessage\":\"The {label} value is not valid JSON. Nothing was changed.\",\"parameters\":[\"label\"]},\"studio.shell/announce-moved-down\":{\"defaultMessage\":\"Moved {label} down\",\"parameters\":[\"label\"]},\"studio.shell/announce-moved-to\":{\"defaultMessage\":\"Moved {label} to {destination}\",\"parameters\":[\"destination\",\"label\"]},\"studio.shell/announce-moved-up\":{\"defaultMessage\":\"Moved {label} up\",\"parameters\":[\"label\"]},\"studio.shell/announce-name-required\":{\"defaultMessage\":\"Enter a name before applying the change.\",\"parameters\":[]},\"studio.shell/announce-override-removed\":{\"defaultMessage\":\"Removed the {property} override for the {viewport} viewport\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/announce-override-set\":{\"defaultMessage\":\"Set the {property} override for the {viewport} viewport\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/announce-panel-layer\":{\"defaultMessage\":\"Showing {layer} for {label}\",\"parameters\":[\"label\",\"layer\"]},\"studio.shell/announce-pattern-applied\":{\"defaultMessage\":\"Applied the {pattern} pattern\",\"parameters\":[\"pattern\"]},\"studio.shell/announce-preview-reloaded\":{\"defaultMessage\":\"The preview reloaded ({reason}). The document is unchanged.\",\"parameters\":[\"reason\"]},\"studio.shell/announce-preview-torn-down\":{\"defaultMessage\":\"The preview closed ({reason}). The document is unchanged.\",\"parameters\":[\"reason\"]},\"studio.shell/announce-property-set\":{\"defaultMessage\":\"Set {property}\",\"parameters\":[\"property\"]},\"studio.shell/announce-property-unset\":{\"defaultMessage\":\"Unset {property}\",\"parameters\":[\"property\"]},\"studio.shell/announce-recipe-applied\":{\"defaultMessage\":\"Applied the {recipe} recipe\",\"parameters\":[\"recipe\"]},\"studio.shell/announce-redid\":{\"defaultMessage\":\"Redid change\",\"parameters\":[]},\"studio.shell/announce-restored\":{\"defaultMessage\":\"Restored {label} block\",\"parameters\":[\"label\"]},\"studio.shell/announce-selection-cleared\":{\"defaultMessage\":\"Selection cleared\",\"parameters\":[]},\"studio.shell/announce-size-role-invalid\":{\"defaultMessage\":\"The {axis} role must be a lower-case identifier such as half or full-width. Nothing was changed.\",\"parameters\":[\"axis\"]},\"studio.shell/announce-size-role-removed\":{\"defaultMessage\":\"Removed the {axis} role\",\"parameters\":[\"axis\"]},\"studio.shell/announce-size-role-removed-viewport\":{\"defaultMessage\":\"Removed the {axis} role for the {viewport} viewport\",\"parameters\":[\"axis\",\"viewport\"]},\"studio.shell/announce-size-role-set\":{\"defaultMessage\":\"Set the {axis} role to {role}\",\"parameters\":[\"axis\",\"role\"]},\"studio.shell/announce-size-role-set-viewport\":{\"defaultMessage\":\"Set the {axis} role to {role} for the {viewport} viewport\",\"parameters\":[\"axis\",\"role\",\"viewport\"]},\"studio.shell/announce-undid\":{\"defaultMessage\":\"Undid change\",\"parameters\":[]},\"studio.shell/announce-viewport-changed\":{\"defaultMessage\":\"Previewing the {label} viewport\",\"parameters\":[\"label\"]},\"studio.shell/block-actions\":{\"defaultMessage\":\"Block actions\",\"parameters\":[]},\"studio.shell/breadcrumb-label\":{\"defaultMessage\":\"Selection path\",\"parameters\":[]},\"studio.shell/canvas-add-into\":{\"defaultMessage\":\"Add block into {slot} of {parent}\",\"parameters\":[\"parent\",\"slot\"]},\"studio.shell/canvas-add-zones\":{\"defaultMessage\":\"Empty containers\",\"parameters\":[]},\"studio.shell/canvas-edit-toggle\":{\"defaultMessage\":\"Select and move rendered blocks\",\"parameters\":[]},\"studio.shell/canvas-empty\":{\"defaultMessage\":\"Choose a block to begin composing.\",\"parameters\":[]},\"studio.shell/canvas-label\":{\"defaultMessage\":\"Blueprint structure\",\"parameters\":[]},\"studio.shell/canvas-mode-editing\":{\"defaultMessage\":\"selecting and moving blocks\",\"parameters\":[]},\"studio.shell/canvas-mode-interacting\":{\"defaultMessage\":\"interacting with the rendered preview\",\"parameters\":[]},\"studio.shell/canvas-pane\":{\"defaultMessage\":\"Canvas\",\"parameters\":[]},\"studio.shell/command-apply-pattern\":{\"defaultMessage\":\"Apply pattern {pattern}\",\"parameters\":[\"pattern\"]},\"studio.shell/command-clear-selection\":{\"defaultMessage\":\"Clear selection\",\"parameters\":[]},\"studio.shell/command-insert\":{\"defaultMessage\":\"Insert {label}\",\"parameters\":[\"label\"]},\"studio.shell/command-move-to\":{\"defaultMessage\":\"Move to {destination}\",\"parameters\":[\"destination\"]},\"studio.shell/command-palette-empty\":{\"defaultMessage\":\"No commands match the filter.\",\"parameters\":[]},\"studio.shell/command-palette-hint\":{\"defaultMessage\":\"Type to filter commands. Arrow Down moves into the results, Arrow Up returns to the filter, Enter runs a command, Escape closes.\",\"parameters\":[]},\"studio.shell/command-palette-input-label\":{\"defaultMessage\":\"Filter commands\",\"parameters\":[]},\"studio.shell/command-palette-label\":{\"defaultMessage\":\"Command palette\",\"parameters\":[]},\"studio.shell/command-palette-results-label\":{\"defaultMessage\":\"Matching commands\",\"parameters\":[]},\"studio.shell/command-palette-toggle\":{\"defaultMessage\":\"Commands\",\"parameters\":[]},\"studio.shell/delete\":{\"defaultMessage\":\"Delete\",\"parameters\":[]},\"studio.shell/diagnostics-empty\":{\"defaultMessage\":\"No issues\",\"parameters\":[]},\"studio.shell/diagnostics-heading\":{\"defaultMessage\":\"Diagnostics\",\"parameters\":[]},\"studio.shell/document-roots\":{\"defaultMessage\":\"document roots\",\"parameters\":[]},\"studio.shell/drag-drop-position\":{\"defaultMessage\":\"Moving {label} to position {position} of {count}\",\"parameters\":[\"count\",\"label\",\"position\"]},\"studio.shell/duplicate\":{\"defaultMessage\":\"Duplicate\",\"parameters\":[]},\"studio.shell/history-label\":{\"defaultMessage\":\"History\",\"parameters\":[]},\"studio.shell/inspector-add-override\":{\"defaultMessage\":\"Add override\",\"parameters\":[]},\"studio.shell/inspector-add-override-name-label\":{\"defaultMessage\":\"Override property name\",\"parameters\":[]},\"studio.shell/inspector-add-override-value-label\":{\"defaultMessage\":\"Override value as JSON\",\"parameters\":[]},\"studio.shell/inspector-add-property\":{\"defaultMessage\":\"Add property\",\"parameters\":[]},\"studio.shell/inspector-add-property-name-label\":{\"defaultMessage\":\"New property name\",\"parameters\":[]},\"studio.shell/inspector-add-property-value-label\":{\"defaultMessage\":\"New property value as JSON\",\"parameters\":[]},\"studio.shell/inspector-advanced\":{\"defaultMessage\":\"Advanced properties and bindings\",\"parameters\":[]},\"studio.shell/inspector-binding-accepts\":{\"defaultMessage\":\"Accepts {cardinality} {value-type} value\",\"parameters\":[\"cardinality\",\"value-type\"]},\"studio.shell/inspector-binding-control-label\":{\"defaultMessage\":\"Declared {control} control for {field}\",\"parameters\":[\"control\",\"field\"]},\"studio.shell/inspector-binding-control-preview\":{\"defaultMessage\":\"Control preview\",\"parameters\":[]},\"studio.shell/inspector-binding-control-unavailable\":{\"defaultMessage\":\"The declared {control} control requires a host field-adapter contribution.\",\"parameters\":[\"control\"]},\"studio.shell/inspector-binding-control-undeclared\":{\"defaultMessage\":\"This field declares no authoring control.\",\"parameters\":[]},\"studio.shell/inspector-binding-field-placeholder\":{\"defaultMessage\":\"Choose a model field\",\"parameters\":[]},\"studio.shell/inspector-binding-invalid\":{\"defaultMessage\":\"This binding no longer resolves and requires migration.\",\"parameters\":[]},\"studio.shell/inspector-binding-model\":{\"defaultMessage\":\"Fields from locked model {model}\",\"parameters\":[\"model\"]},\"studio.shell/inspector-binding-model-mismatch\":{\"defaultMessage\":\"The projected model does not match the Blueprint lock. Binding choices are disabled; see diagnostics.\",\"parameters\":[]},\"studio.shell/inspector-binding-model-unavailable\":{\"defaultMessage\":\"The session advertises model reads, but no active model projection is loaded. Binding choices are disabled.\",\"parameters\":[]},\"studio.shell/inspector-binding-no-compatible-fields\":{\"defaultMessage\":\"No compatible model fields\",\"parameters\":[]},\"studio.shell/inspector-binding-non-field-source\":{\"defaultMessage\":\"This port uses a non-field source. Choosing a model field replaces that source explicitly.\",\"parameters\":[]},\"studio.shell/inspector-binding-port-label\":{\"defaultMessage\":\"Binding port name\",\"parameters\":[]},\"studio.shell/inspector-binding-required\":{\"defaultMessage\":\" (required)\",\"parameters\":[]},\"studio.shell/inspector-binding-value-label\":{\"defaultMessage\":\"Binding value as JSON\",\"parameters\":[]},\"studio.shell/inspector-bindings-empty\":{\"defaultMessage\":\"No bindings\",\"parameters\":[]},\"studio.shell/inspector-bindings-heading\":{\"defaultMessage\":\"Bindings\",\"parameters\":[]},\"studio.shell/inspector-design-heading\":{\"defaultMessage\":\"Design\",\"parameters\":[]},\"studio.shell/inspector-design-placeholder\":{\"defaultMessage\":\"Choose a token\",\"parameters\":[]},\"studio.shell/inspector-design-unset\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-empty\":{\"defaultMessage\":\"Select a block to inspect its contract.\",\"parameters\":[]},\"studio.shell/inspector-heading\":{\"defaultMessage\":\"Inspector\",\"parameters\":[]},\"studio.shell/inspector-hint\":{\"defaultMessage\":\"Inputs hold JSON values. Enter applies the edit, Escape reverts it.\",\"parameters\":[]},\"studio.shell/inspector-identifier\":{\"defaultMessage\":\"Identifier\",\"parameters\":[]},\"studio.shell/inspector-layout-axis-block\":{\"defaultMessage\":\"Block size\",\"parameters\":[]},\"studio.shell/inspector-layout-axis-inline\":{\"defaultMessage\":\"Inline size\",\"parameters\":[]},\"studio.shell/inspector-layout-base-none\":{\"defaultMessage\":\"Base: none\",\"parameters\":[]},\"studio.shell/inspector-layout-base-role\":{\"defaultMessage\":\"Base: {role}\",\"parameters\":[\"role\"]},\"studio.shell/inspector-layout-fallback-hint\":{\"defaultMessage\":\"No theme size-role vocabulary is available. Enter a lower-case role identifier; Enter applies it, Escape cancels.\",\"parameters\":[]},\"studio.shell/inspector-layout-heading\":{\"defaultMessage\":\"Layout\",\"parameters\":[]},\"studio.shell/inspector-layout-no-roles\":{\"defaultMessage\":\"The active theme declares no size roles, so none can be assigned.\",\"parameters\":[]},\"studio.shell/inspector-layout-role-label-base\":{\"defaultMessage\":\"{axis} role (base)\",\"parameters\":[\"axis\"]},\"studio.shell/inspector-layout-role-label-viewport\":{\"defaultMessage\":\"{axis} role override for the {viewport} viewport\",\"parameters\":[\"axis\",\"viewport\"]},\"studio.shell/inspector-layout-role-placeholder\":{\"defaultMessage\":\"Choose a role\",\"parameters\":[]},\"studio.shell/inspector-layout-unset\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-layout-unset-label-base\":{\"defaultMessage\":\"Remove the {axis} base role\",\"parameters\":[\"axis\"]},\"studio.shell/inspector-layout-unset-label-viewport\":{\"defaultMessage\":\"Remove the {axis} role override for the {viewport} viewport\",\"parameters\":[\"axis\",\"viewport\"]},\"studio.shell/inspector-override-value-label\":{\"defaultMessage\":\"Override of {property} for the {viewport} viewport as JSON\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/inspector-overrides-empty\":{\"defaultMessage\":\"No overrides for the {viewport} viewport\",\"parameters\":[\"viewport\"]},\"studio.shell/inspector-overrides-heading\":{\"defaultMessage\":\"Overrides for the {viewport} viewport\",\"parameters\":[\"viewport\"]},\"studio.shell/inspector-properties\":{\"defaultMessage\":\"Properties\",\"parameters\":[]},\"studio.shell/inspector-properties-empty\":{\"defaultMessage\":\"No properties\",\"parameters\":[]},\"studio.shell/inspector-property-value-label\":{\"defaultMessage\":\"Value of {property} as JSON\",\"parameters\":[\"property\"]},\"studio.shell/inspector-provenance-base\":{\"defaultMessage\":\"Base value\",\"parameters\":[]},\"studio.shell/inspector-provenance-inherited\":{\"defaultMessage\":\"Inherited from base: {value}\",\"parameters\":[\"value\"]},\"studio.shell/inspector-provenance-inherited-none\":{\"defaultMessage\":\"Inherited from base: none\",\"parameters\":[]},\"studio.shell/inspector-provenance-overridden\":{\"defaultMessage\":\"Overridden for the {viewport} viewport: {value}\",\"parameters\":[\"value\",\"viewport\"]},\"studio.shell/inspector-read-only\":{\"defaultMessage\":\"Editing is disabled because this session is read-only.\",\"parameters\":[]},\"studio.shell/inspector-recipe-label\":{\"defaultMessage\":\"Recipe\",\"parameters\":[]},\"studio.shell/inspector-recipe-placeholder\":{\"defaultMessage\":\"Choose a recipe\",\"parameters\":[]},\"studio.shell/inspector-recipes-heading\":{\"defaultMessage\":\"Recipes\",\"parameters\":[]},\"studio.shell/inspector-remove-binding\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-remove-binding-label\":{\"defaultMessage\":\"Remove the {port} binding\",\"parameters\":[\"port\"]},\"studio.shell/inspector-remove-override\":{\"defaultMessage\":\"Remove\",\"parameters\":[]},\"studio.shell/inspector-remove-override-label\":{\"defaultMessage\":\"Remove the {property} override for the {viewport} viewport\",\"parameters\":[\"property\",\"viewport\"]},\"studio.shell/inspector-reset-inheritance\":{\"defaultMessage\":\"Reset all viewport overrides\",\"parameters\":[]},\"studio.shell/inspector-set-binding\":{\"defaultMessage\":\"Set binding\",\"parameters\":[]},\"studio.shell/inspector-type\":{\"defaultMessage\":\"Type\",\"parameters\":[]},\"studio.shell/inspector-unset\":{\"defaultMessage\":\"Unset\",\"parameters\":[]},\"studio.shell/inspector-unset-label\":{\"defaultMessage\":\"Unset {property}\",\"parameters\":[\"property\"]},\"studio.shell/library-search\":{\"defaultMessage\":\"Search blocks and patterns\",\"parameters\":[]},\"studio.shell/local-canvas-description\":{\"defaultMessage\":\"Local rendering · not an authoritative host preview.\",\"parameters\":[]},\"studio.shell/local-canvas-label\":{\"defaultMessage\":\"Page canvas\",\"parameters\":[]},\"studio.shell/local-canvas-unavailable\":{\"defaultMessage\":\"The local canvas could not render this draft. The document and structural controls remain available.\",\"parameters\":[]},\"studio.shell/move-destination-label\":{\"defaultMessage\":\"Move block to another position or slot\",\"parameters\":[]},\"studio.shell/move-destination-option\":{\"defaultMessage\":\"{collection}, position {position} of {count}\",\"parameters\":[\"collection\",\"count\",\"position\"]},\"studio.shell/move-destination-placeholder\":{\"defaultMessage\":\"Choose a destination\",\"parameters\":[]},\"studio.shell/move-down\":{\"defaultMessage\":\"Move down\",\"parameters\":[]},\"studio.shell/move-slot-collection\":{\"defaultMessage\":\"{parent}: {slot} slot\",\"parameters\":[\"parent\",\"slot\"]},\"studio.shell/move-up\":{\"defaultMessage\":\"Move up\",\"parameters\":[]},\"studio.shell/outline-column-of\":{\"defaultMessage\":\"{label}, column {position} of {count}\",\"parameters\":[\"count\",\"label\",\"position\"]},\"studio.shell/outline-edit\":{\"defaultMessage\":\"Edit\",\"parameters\":[]},\"studio.shell/outline-empty\":{\"defaultMessage\":\"The outline lists blocks once the document has content.\",\"parameters\":[]},\"studio.shell/outline-heading\":{\"defaultMessage\":\"Outline\",\"parameters\":[]},\"studio.shell/outline-hint\":{\"defaultMessage\":\"Arrow keys move focus. Alt+Arrow moves the block. Delete removes it. Ctrl+D or Cmd+D duplicates it. Arrow Right opens a container, or a block's details. Arrow Left, Back or Escape returns.\",\"parameters\":[]},\"studio.shell/outline-open\":{\"defaultMessage\":\"Open\",\"parameters\":[]},\"studio.shell/outline-slot\":{\"defaultMessage\":\"Slot: {slot}\",\"parameters\":[\"slot\"]},\"studio.shell/outline-whole-tree\":{\"defaultMessage\":\"Show whole tree\",\"parameters\":[]},\"studio.shell/palette-heading\":{\"defaultMessage\":\"Blocks\",\"parameters\":[]},\"studio.shell/palette-label\":{\"defaultMessage\":\"Block palette\",\"parameters\":[]},\"studio.shell/panel-back\":{\"defaultMessage\":\"Back\",\"parameters\":[]},\"studio.shell/panel-back-to\":{\"defaultMessage\":\"Back to {label}\",\"parameters\":[\"label\"]},\"studio.shell/panel-page\":{\"defaultMessage\":\"Page\",\"parameters\":[]},\"studio.shell/patterns-heading\":{\"defaultMessage\":\"Patterns\",\"parameters\":[]},\"studio.shell/preview-closed\":{\"defaultMessage\":\"Preview is disconnected. Editing remains available.\",\"parameters\":[]},\"studio.shell/preview-connecting\":{\"defaultMessage\":\"Preview is connecting.\",\"parameters\":[]},\"studio.shell/preview-current\":{\"defaultMessage\":\"Preview is current.\",\"parameters\":[]},\"studio.shell/preview-heading\":{\"defaultMessage\":\"Preview\",\"parameters\":[]},\"studio.shell/preview-label\":{\"defaultMessage\":\"Rendered preview\",\"parameters\":[]},\"studio.shell/preview-rendering\":{\"defaultMessage\":\"Preview is updating.\",\"parameters\":[]},\"studio.shell/preview-stale\":{\"defaultMessage\":\"Preview is stale. Editing remains available.\",\"parameters\":[]},\"studio.shell/preview-unavailable\":{\"defaultMessage\":\"Preview is unavailable for this session. Editing remains available.\",\"parameters\":[]},\"studio.shell/redo\":{\"defaultMessage\":\"Redo\",\"parameters\":[]},\"studio.shell/restore-last-deleted\":{\"defaultMessage\":\"Restore last deleted block\",\"parameters\":[]},\"studio.shell/save-state-saved\":{\"defaultMessage\":\"Saved\",\"parameters\":[]},\"studio.shell/save-state-unsaved\":{\"defaultMessage\":\"Unsaved changes\",\"parameters\":[]},\"studio.shell/severity-blocking\":{\"defaultMessage\":\"Blocking\",\"parameters\":[]},\"studio.shell/severity-error\":{\"defaultMessage\":\"Error\",\"parameters\":[]},\"studio.shell/severity-information\":{\"defaultMessage\":\"Information\",\"parameters\":[]},\"studio.shell/severity-warning\":{\"defaultMessage\":\"Warning\",\"parameters\":[]},\"studio.shell/status-label\":{\"defaultMessage\":\"Status\",\"parameters\":[]},\"studio.shell/undo\":{\"defaultMessage\":\"Undo\",\"parameters\":[]},\"studio.shell/unresolved-block\":{\"defaultMessage\":\"(unresolved)\",\"parameters\":[]},\"studio.shell/viewport-label\":{\"defaultMessage\":\"Preview width\",\"parameters\":[]},\"studio.shell/visual-drop-target\":{\"defaultMessage\":\"Moving {label} to {destination}\",\"parameters\":[\"destination\",\"label\"]},\"studio.shell/visual-insert-target\":{\"defaultMessage\":\"Inserting {label} at {destination}\",\"parameters\":[\"destination\",\"label\"]},\"studio.shell/workspace-panels\":{\"defaultMessage\":\"Workspace panels\",\"parameters\":[]},\"studio.standalone/change-local\":{\"defaultMessage\":\"{artifact} changed in this browser session only.\",\"parameters\":[\"artifact\"]},\"studio.standalone/current-in-memory-draft\":{\"defaultMessage\":\"Current in-memory draft\",\"parameters\":[]},\"studio.standalone/download-project\":{\"defaultMessage\":\"Download project JSON\",\"parameters\":[]},\"studio.standalone/download-save-intent\":{\"defaultMessage\":\"Download save-intent JSON\",\"parameters\":[]},\"studio.standalone/heading\":{\"defaultMessage\":\"Local Studio workspace\",\"parameters\":[]},\"studio.standalone/import-failed\":{\"defaultMessage\":\"Project import failed: {message}\",\"parameters\":[\"message\"]},\"studio.standalone/import-project\":{\"defaultMessage\":\"Import project JSON\",\"parameters\":[]},\"studio.standalone/imported\":{\"defaultMessage\":\"Project imported into this browser session.\",\"parameters\":[]},\"studio.standalone/json-actions\":{\"defaultMessage\":\"Local project import and download actions\",\"parameters\":[]},\"studio.standalone/no-in-memory-edits\":{\"defaultMessage\":\"No in-memory edits\",\"parameters\":[]},\"studio.standalone/no-persistence\":{\"defaultMessage\":\"Nothing is sent to or saved by a server. Changes live only in this page and are lost when it closes or reloads unless you download project JSON.\",\"parameters\":[]},\"studio.standalone/project-downloaded\":{\"defaultMessage\":\"The complete Studio project JSON was downloaded.\",\"parameters\":[]},\"studio.standalone/save-button-announcement\":{\"defaultMessage\":\"{outcome} intent downloaded. No save occurred.\",\"parameters\":[\"outcome\"]},\"studio.standalone/save-button-help\":{\"defaultMessage\":\"Downloads the selected host save-intent JSON. Nothing is sent or saved.\",\"parameters\":[]},\"studio.standalone/save-intent-downloaded\":{\"defaultMessage\":\"The {outcome} host save-intent JSON was downloaded. No save occurred.\",\"parameters\":[\"outcome\"]},\"studio.standalone/save-intent-outcome\":{\"defaultMessage\":\"Save-intent outcome\",\"parameters\":[]}}")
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
	return e$1(t, n, void 0, void 0);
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
function e$1(t, n, r, i) {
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
			let i = e$1(r, n, o.id, t);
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
function scopeChildren(e, n) {
	let r = findOutlineLocation(e, n)?.node;
	return r === void 0 ? [] : Object.entries(r.slots).filter(([, e]) => e.length > 0).map(([e, t]) => ({
		children: t,
		slot: e
	}));
}
function hasListedChildren(e) {
	return Object.values(e.slots).some((e) => e.length > 0);
}
function parentScopeOf(e, n) {
	return findOutlineLocation(e, n)?.parentNodeId;
}
function listingScopeFor(e, n) {
	return findOutlineLocation(e, n)?.parentNodeId;
}
function isNodeListed(e, n, r) {
	let i = findOutlineLocation(e, r);
	return i === void 0 ? !1 : n === void 0 || i.parentNodeId === n;
}
function listedAncestorOf(t, n, r) {
	let i = findAncestry(t, r);
	if (i.length === 0) return;
	if (n === void 0) return r;
	let a = i.findIndex((e) => e.id === n);
	if (a !== -1 && a !== i.length - 1) return i[a + 1]?.id;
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
	if (typeof r != `number` || !Number.isInteger(r) || r < 1 || r > 1099511627776 || typeof i != `boolean` || Object.hasOwn(n, `chunkBytes`) && (typeof a != `number` || !Number.isInteger(a) || a < 1024 || a > 1073741824)) throw TypeError(`The host returned an invalid bounded upload plan.`);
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
	#l = {
		assets: [],
		status: `idle`
	};
	#u;
	#d;
	#f;
	constructor(e) {
		this.#i = e.provider, this.#s = e.usage, this.#n = e.mediaTypes === void 0 ? void 0 : [...e.mediaTypes], this.#r = e.onChange, this.#a = e.readOnly === !0 || e.binding !== void 0 && e.binding.source.kind !== `static-value`, this.#f = e.value === void 0 ? void 0 : structuredClone(e.value), this.#o = e.uploadTransport === void 0 ? void 0 : new MediaUploadController(e.uploadTransport), this.#u = this.#f === void 0 ? `empty` : `browsing`, this.#e = new MediaLibrary(e.provider), this.#e.subscribe((e) => {
			this.#l = e, e.status === `error` && (this.#u = `error`), this.#h(!1);
		}), this.#o !== void 0 && this.#o.subscribe((e) => {
			this.#d = e, this.#u = e.state === `failed` ? `error` : e.state === `complete` ? `browsing` : `uploading`, this.#h(!1);
		});
	}
	get state() {
		let e = {
			diagnostics: this.#f === void 0 ? [] : validateMediaReference(this.#f),
			library: structuredClone(this.#l),
			readOnly: this.#a,
			status: this.#u
		};
		return this.#c !== void 0 && (e.asset = structuredClone(this.#c)), this.#d !== void 0 && (e.upload = structuredClone(this.#d)), this.#f !== void 0 && (e.value = structuredClone(this.#f)), e;
	}
	cancelUpload() {
		this.#p(), this.#o?.cancel();
	}
	clear() {
		this.#p(), this.#c = void 0, this.#f = void 0, this.#u = `empty`, this.#h(!0);
	}
	dispose() {
		this.#e.dispose(), this.#t.clear();
	}
	async drop(e) {
		return this.#_([...e]);
	}
	async loadNext() {
		return this.#u = `browsing`, await this.#e.loadNext(), this.state;
	}
	async open() {
		return this.search(``);
	}
	async paste(e) {
		let t = [...e].filter((e) => e.kind === `file`).map((e) => e.getAsFile()).filter((e) => e !== null);
		return this.#_(t);
	}
	async resolve() {
		if (this.#f === void 0) return this.state;
		this.#u = `browsing`, this.#h(!1);
		try {
			let e = await this.#i.get(this.#f.assetId);
			e === null ? (this.#c = void 0, this.#u = `orphaned`) : (this.#c = e, this.#u = e.state === `rejected` || e.state === `quarantined` ? `error` : `ready`);
		} catch {
			this.#u = `error`;
		}
		return this.#h(!1), this.state;
	}
	async retryUpload() {
		if (this.#p(), this.#o === void 0) throw Error(`This media field has no upload transport.`);
		let e = await this.#o.retry();
		return await this.#m(e), this.state;
	}
	async search(e) {
		return this.#u = `browsing`, await this.#e.search({
			limit: 40,
			...this.#n === void 0 ? {} : { mediaTypes: this.#n },
			...e.trim().length === 0 ? {} : { search: e.trim().slice(0, 500) }
		}), this.state;
	}
	select(t) {
		this.#p(), this.#c = structuredClone(t);
		let n = t.metadata.altText?.trim();
		this.#f = {
			accessibility: {
				altText: n === void 0 || n.length === 0 ? t.filename : n,
				...t.metadata.caption === void 0 ? {} : { caption: t.metadata.caption },
				mode: `informative`
			},
			assetId: t.id,
			assetRevision: t.revision,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `media-reference`,
			usage: this.#s
		}, this.#u = t.state === `ready` ? `ready` : t.state === `processing` ? `uploading` : `error`, this.#h(!0);
	}
	setAltText(e) {
		this.#p();
		let t = this.#g(), n = t.accessibility.mode === `informative` ? t.accessibility.caption : void 0;
		t.accessibility = {
			altText: e.trim().slice(0, 5e3),
			...n === void 0 ? {} : { caption: n },
			mode: `informative`
		}, this.#h(!0);
	}
	setCaption(e) {
		this.#p();
		let t = this.#g();
		t.accessibility.mode === `informative` && (t.accessibility = {
			...t.accessibility,
			...e === void 0 || e.length === 0 ? {} : { caption: e.slice(0, 2e4) }
		}, this.#h(!0));
	}
	setDecorative(e) {
		this.#p();
		let t = this.#g();
		if (e) t.accessibility = { mode: `decorative` };
		else {
			let e = this.#c?.metadata.altText?.trim() ?? ``, n = this.#c?.filename ?? ``;
			t.accessibility = {
				altText: e.length > 0 ? e : n.length > 0 ? n : `Media`,
				mode: `informative`
			};
		}
		this.#h(!0);
	}
	setFocalPoint(e) {
		this.#p();
		let t = this.#g();
		e === void 0 ? delete t.focalPoint : t.focalPoint = {
			x: i$2(e.x),
			y: i$2(e.y)
		}, this.#h(!0);
	}
	setRenditionIntent(e) {
		this.#p();
		let t = this.#g();
		e === void 0 ? delete t.renditionIntent : t.renditionIntent = structuredClone(e), this.#h(!0);
	}
	subscribe(e) {
		return this.#t.add(e), e(this.state), () => {
			this.#t.delete(e);
		};
	}
	async upload(e) {
		return this.#_([e]);
	}
	#p() {
		if (this.#a) throw Error(`Dynamic and read-only media fields cannot be mutated.`);
	}
	async #m(t) {
		if (t.state !== `complete` || t.asset === void 0) return;
		let n = await this.#i.get(t.asset.id);
		n === null ? (this.#f = {
			accessibility: {
				altText: t.request.filename,
				mode: `informative`
			},
			assetId: t.asset.id,
			assetRevision: t.asset.revision,
			contractVersion: STUDIO_CONTRACT_VERSION,
			kind: `media-reference`,
			usage: this.#s
		}, this.#c = void 0, this.#u = `orphaned`, this.#h(!0)) : this.select(n);
	}
	#h(e) {
		let t = this.state;
		e && this.#r?.(t);
		for (let e of this.#t) e(t);
	}
	#g() {
		if (this.#f === void 0) throw Error(`Select media before editing its usage.`);
		return this.#f;
	}
	async #_(e) {
		this.#p();
		let t = e[0];
		if (t === void 0) return this.state;
		if (this.#n !== void 0 && !this.#n.includes(t.type)) throw TypeError(`Media type "${t.type}" is not accepted by this field.`);
		if (this.#u = `uploading`, this.#h(!1), this.#o === void 0) {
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
		return await this.#m(n), this.state;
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
	constructor(t, n) {
		this.#t = y$1(t.holder, `Media picker`), this.#n = t.onChange, this.#i = n.uploadsEnabled !== !1, this.#o = i$1(t.value);
		let r = n.uploadTransportFactory?.() ?? n.uploadTransport;
		this.#e = new StudioMediaFieldController({
			...t.binding === void 0 ? {} : { binding: t.binding },
			...t.mediaTypes === void 0 ? {} : { mediaTypes: [...t.mediaTypes] },
			onChange: (e) => this.#s(e),
			provider: n.provider,
			...t.readOnly === void 0 ? {} : { readOnly: t.readOnly },
			...r === void 0 ? {} : { uploadTransport: r },
			usage: t.usage ?? this.#o?.usage ?? `studio.media/content`,
			...this.#o === void 0 ? {} : { value: this.#o }
		}), this.readOnly = this.#e.state.readOnly, this.#t.addEventListener(`dragover`, (e) => {
			!this.readOnly && this.#i && e.preventDefault();
		}), this.#t.addEventListener(`drop`, (e) => {
			!this.readOnly && this.#i && e.dataTransfer !== null && (e.preventDefault(), this.#u(() => this.#e.drop(e.dataTransfer?.files ?? [])));
		}), this.#t.addEventListener(`paste`, (e) => {
			!this.readOnly && this.#i && e.clipboardData !== null && this.#u(() => this.#e.paste(e.clipboardData?.items ?? []));
		}), this.#r = this.#e.subscribe(() => this.#c()), this.#o === void 0 ? this.#u(() => this.#e.open()) : this.#u(() => this.#e.resolve());
	}
	destroy() {
		this.#r(), this.#e.dispose(), this.#t.remove();
	}
	focus() {
		this.#t.querySelector(`[aria-label="Search media"]`)?.focus();
	}
	value() {
		return this.#o === void 0 ? void 0 : structuredClone(this.#o);
	}
	#s(e) {
		let t = !e.diagnostics.some((e) => e.severity === `error`);
		if (t && e.value !== void 0) try {
			this.#o = o$1(e.value);
		} catch {
			t = !1;
		}
		else t && (this.#o = void 0);
		this.#n?.({
			valid: t,
			value: this.value()
		});
	}
	#c() {
		let e = this.#e.state, t = document.createElement(`section`);
		t.setAttribute(`aria-label`, `Media library`);
		let n = b$1(`Search media`, ``, this.readOnly), r = C$1(`Search media library`, () => {
			this.#u(() => this.#e.search(n.value));
		});
		r.disabled = this.readOnly, t.append(n, r);
		for (let n of e.library.assets) t.append(C$1(`Select ${w$1(n)}`, () => this.#e.select(n), this.readOnly));
		e.library.nextCursor !== void 0 && t.append(C$1(`Load more media`, () => {
			this.#u(() => this.#e.loadNext());
		}, this.readOnly));
		let i = document.createElement(`input`);
		i.type = `file`, i.setAttribute(`aria-label`, `Upload media`), i.disabled = this.readOnly || !this.#i, e.library.query?.mediaTypes !== void 0 && (i.accept = e.library.query.mediaTypes.join(`,`)), i.addEventListener(`change`, () => {
			if (!this.#i) return;
			let e = i.files?.[0];
			e !== void 0 && this.#u(() => this.#e.upload(e));
		}), t.append(i);
		let a = document.createElement(`p`);
		a.setAttribute(`role`, e.status === `error` ? `alert` : `status`), a.setAttribute(`aria-live`, `polite`), a.textContent = this.#d(e), t.append(a), e.upload?.state === `failed` && t.append(C$1(`Retry media upload`, () => {
			this.#u(() => this.#e.retryUpload());
		}, this.readOnly)), e.upload !== void 0 && ![
			`cancelled`,
			`complete`,
			`failed`
		].includes(e.upload.state) && t.append(C$1(`Cancel media upload`, () => this.#e.cancelUpload()));
		let o = document.createElement(`section`);
		o.setAttribute(`aria-label`, `Selected media usage`), e.value === void 0 ? o.append(document.createTextNode(`No media selected.`)) : this.#l(o, e), this.#t.replaceChildren(t, o);
	}
	#l(e, t) {
		let n = t.value;
		if (n === void 0) return;
		let r = document.createElement(`p`);
		r.textContent = t.status === `orphaned` ? `Missing media ${n.assetId}. Select a replacement.` : `Selected media ${t.asset?.filename ?? n.assetId}.`, e.append(r);
		let i = document.createElement(`input`);
		i.type = `checkbox`, i.checked = n.accessibility.mode === `decorative`, i.disabled = this.readOnly, i.setAttribute(`aria-label`, `Media is decorative`), i.addEventListener(`change`, () => this.#e.setDecorative(i.checked)), e.append(i);
		let a = n.accessibility, o = a.mode === `informative`, s = b$1(`Media alternative text`, a.mode === `informative` ? a.altText : ``, this.readOnly || !o);
		s.maxLength = 5e3, s.addEventListener(`input`, () => this.#e.setAltText(s.value));
		let c = b$1(`Media caption`, a.mode === `informative` ? a.caption ?? `` : ``, this.readOnly || !o);
		c.maxLength = 2e4, c.addEventListener(`input`, () => this.#e.setCaption(c.value)), e.append(s, c);
		let l = x$1(`Media focal point x`, n.focalPoint?.x ?? .5, this.readOnly), u = x$1(`Media focal point y`, n.focalPoint?.y ?? .5, this.readOnly), d = () => {
			this.#e.setFocalPoint({
				x: l.valueAsNumber,
				y: u.valueAsNumber
			});
		};
		l.addEventListener(`change`, d), u.addEventListener(`change`, d), e.append(l, u);
		let f = b$1(`Media rendition role`, n.renditionIntent?.role ?? `content`, this.readOnly);
		f.maxLength = 64;
		let p = S$1(`Media rendition fit`, [
			`contain`,
			`cover`,
			`fill`,
			`scale-down`
		], n.renditionIntent?.fit ?? `cover`, this.readOnly), m = () => {
			this.#e.setRenditionIntent({
				fit: p.value,
				role: f.value.trim() || `content`
			});
		};
		f.addEventListener(`change`, m), p.addEventListener(`change`, m), e.append(f, p), e.append(C$1(`Replace media`, () => this.focus(), this.readOnly), C$1(`Clear media`, () => this.#e.clear(), this.readOnly));
	}
	async #u(e) {
		try {
			this.#a = void 0, await e();
		} catch (e) {
			this.#a = e instanceof Error ? e.message : `Media operation failed.`, this.#c();
		}
	}
	#d(e) {
		if (this.#a !== void 0) return this.#a;
		if (e.upload !== void 0 && e.status === `uploading`) {
			let { totalBytes: t, transferredBytes: n } = e.upload.progress;
			return `Uploading media: ${n} of ${t} bytes.`;
		}
		switch (e.status) {
			case `browsing`: return `Browse, search, paste, drop, or upload media.`;
			case `empty`: return `No media selected.`;
			case `error`: return `The media operation needs attention.`;
			case `orphaned`: return `The stored media reference is missing. Select a replacement.`;
			case `ready`: return `Media is ready.`;
			case `uploading`: return `Media is processing.`;
		}
	}
};
var r$1 = class {
	#e;
	#t;
	#n;
	#r;
	readOnly;
	#i;
	constructor(e, t) {
		this.#e = y$1(e.holder, `Media collection editor`), this.#t = document.createElement(`ol`), this.#t.setAttribute(`aria-label`, `Selected media order`), this.#n = e.onChange, this.#i = a$1(e.value), this.readOnly = v$1(e);
		let r = document.createElement(`div`);
		this.#r = new n$1({
			...e.binding === void 0 ? {} : { binding: e.binding },
			holder: r,
			...e.mediaTypes === void 0 ? {} : { mediaTypes: e.mediaTypes },
			onChange: (e) => {
				e.valid && e.value !== void 0 && this.#a(o$1(e.value));
			},
			readOnly: this.readOnly,
			usage: e.usage ?? `studio.media/collection`,
			value: void 0
		}, t), this.#e.append(r, this.#t), this.#c();
	}
	destroy() {
		this.#r.destroy(), this.#e.remove();
	}
	focus() {
		this.#r.focus();
	}
	value() {
		return structuredClone(this.#i);
	}
	#a(e) {
		this.readOnly || this.#i.length >= 100 || this.#i.some((t) => t.assetId === e.assetId) || this.#o([...this.#i, o$1(e)]);
	}
	#o(e) {
		try {
			this.#i = a$1(e), this.#n?.({
				valid: !0,
				value: this.value()
			}), this.#c();
		} catch {
			this.#n?.({
				valid: !1,
				value: this.value()
			});
		}
	}
	#s(e, t) {
		let n = e + t;
		if (this.readOnly || n < 0 || n >= this.#i.length) return;
		let r = [...this.#i], i = r[e], a = r[n];
		i !== void 0 && a !== void 0 && (r[e] = a, r[n] = i, this.#o(r));
	}
	#c() {
		this.#t.replaceChildren();
		for (let [e, t] of this.#i.entries()) {
			let n = document.createElement(`li`), r = document.createElement(`p`);
			r.textContent = `${e + 1}. ${t.assetId}`, n.append(r);
			let i = document.createElement(`input`);
			i.type = `checkbox`, i.checked = t.accessibility.mode === `decorative`, i.disabled = this.readOnly, i.setAttribute(`aria-label`, `Media ${e + 1} is decorative`), i.addEventListener(`change`, () => {
				let t = structuredClone(this.#i), n = t[e];
				n !== void 0 && (n.accessibility = i.checked ? { mode: `decorative` } : {
					altText: n.assetId,
					mode: `informative`
				}, this.#o(t));
			}), n.append(i);
			let a = b$1(`Media ${e + 1} alternative text`, t.accessibility.mode === `informative` ? t.accessibility.altText : ``, this.readOnly || t.accessibility.mode !== `informative`);
			a.addEventListener(`change`, () => {
				let t = structuredClone(this.#i), n = t[e];
				n?.accessibility.mode === `informative` && (n.accessibility.altText = a.value, this.#o(t));
			}), n.append(a), n.append(C$1(`Move media ${e + 1} up`, () => this.#s(e, -1), this.readOnly || e === 0), C$1(`Move media ${e + 1} down`, () => this.#s(e, 1), this.readOnly || e === this.#i.length - 1), C$1(`Remove media ${e + 1}`, () => this.#o(this.#i.filter((t, n) => n !== e)), this.readOnly)), this.#t.append(n);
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
	let n = f$2(e, [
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
	let r = m$1(n.assetId, /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u, 240, `asset id`), i = m$1(n.usage, /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u, 160, `usage`), a = {
		accessibility: s$1(n.accessibility),
		assetId: r,
		contractVersion: `0.1-draft`,
		kind: `media-reference`,
		usage: i
	};
	if (n.assetRevision !== void 0 && (a.assetRevision = m$1(n.assetRevision, /^.{1,200}$/u, 200, `revision`)), n.focalPoint !== void 0 && (a.focalPoint = c$1(n.focalPoint)), n.cropIntent !== void 0 && (a.cropIntent = l$1(n.cropIntent)), n.renditionIntent !== void 0 && (a.renditionIntent = u$2(n.renditionIntent)), validateMediaReference(a).some((e) => e.severity === `error`)) throw TypeError(`Media value must be a canonical Studio media reference.`);
	return a;
}
function s$1(e) {
	let t = f$2(e, [
		`altFieldPath`,
		`altText`,
		`caption`,
		`captionFieldPath`,
		`mode`
	], `Media accessibility`);
	switch (t.mode) {
		case `decorative`: return p$1(t, [`mode`], `Decorative media accessibility`), { mode: `decorative` };
		case `informative`: {
			p$1(t, [
				`altText`,
				`caption`,
				`mode`
			], `Informative media accessibility`);
			let e = h$1(t.altText, 1, 5e3, `Media alternative text`), n = t.caption === void 0 ? void 0 : h$1(t.caption, 0, 2e4, `Media caption`);
			return {
				altText: e,
				...n === void 0 ? {} : { caption: n },
				mode: `informative`
			};
		}
		case `bound`: {
			p$1(t, [
				`altFieldPath`,
				`captionFieldPath`,
				`mode`
			], `Bound media accessibility`);
			let e = d$2(t.altFieldPath, `Alternative-text field path`), n = t.captionFieldPath === void 0 ? void 0 : d$2(t.captionFieldPath, `Caption field path`);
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
	let t = f$2(e, [`x`, `y`], `Media focal point`);
	return {
		x: _$1(t.x, `Focal x`),
		y: _$1(t.y, `Focal y`)
	};
}
function l$1(e) {
	let t = f$2(e, [
		`height`,
		`mode`,
		`width`,
		`x`,
		`y`
	], `Media crop intent`);
	if (t.mode === `aspect-ratio`) return p$1(t, [
		`height`,
		`mode`,
		`width`
	], `Aspect-ratio crop`), {
		height: g$1(t.height, 1, 1e4, `Crop height`),
		mode: `aspect-ratio`,
		width: g$1(t.width, 1, 1e4, `Crop width`)
	};
	if (t.mode === `rectangle`) {
		p$1(t, [
			`height`,
			`mode`,
			`width`,
			`x`,
			`y`
		], `Rectangle crop`);
		let e = _$1(t.width, `Crop width`), n = _$1(t.height, `Crop height`);
		if (e === 0 || n === 0) throw RangeError(`Crop dimensions must be positive.`);
		return {
			height: n,
			mode: `rectangle`,
			width: e,
			x: _$1(t.x, `Crop x`),
			y: _$1(t.y, `Crop y`)
		};
	}
	throw TypeError(`Media crop mode is invalid.`);
}
function u$2(e) {
	let t = f$2(e, [
		`fit`,
		`preferredMediaTypes`,
		`role`
	], `Media rendition intent`), n = m$1(t.role, /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u, 100, `rendition role`), r = t.fit;
	if (r !== void 0 && r !== `contain` && r !== `cover` && r !== `fill` && r !== `scale-down`) throw TypeError(`Media rendition fit is invalid.`);
	let i;
	if (t.preferredMediaTypes !== void 0) {
		if (!Array.isArray(t.preferredMediaTypes) || t.preferredMediaTypes.length > 10) throw RangeError(`Preferred media types exceed their item limit.`);
		if (i = t.preferredMediaTypes.map((e) => m$1(e, /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/u, 200, `preferred media type`)), new Set(i).size !== i.length) throw TypeError(`Preferred media types must be unique.`);
	}
	return {
		...r === void 0 ? {} : { fit: r },
		...i === void 0 ? {} : { preferredMediaTypes: i },
		role: n
	};
}
function d$2(e, t) {
	if (!Array.isArray(e) || e.length < 1 || e.length > 32) throw RangeError(`${t} must have 1 through 32 segments.`);
	return e.map((e) => m$1(e, /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u, 100, `${t} segment`));
}
function f$2(e, t, n) {
	if (typeof e != `object` || !e || Array.isArray(e) || Object.getPrototypeOf(e) !== Object.prototype) throw TypeError(`${n} must be a plain JSON object.`);
	let r = e;
	return p$1(r, t, n), r;
}
function p$1(e, t, n) {
	let r = new Set(t), i = Object.keys(e).find((e) => !r.has(e));
	if (i !== void 0) throw TypeError(`${n} contains unknown member ${i}.`);
}
function m$1(e, t, n, r) {
	if (typeof e != `string` || e.length > n || [
		`__proto__`,
		`constructor`,
		`prototype`
	].includes(e) || !t.test(e)) throw TypeError(`Media ${r} is invalid.`);
	return e;
}
function h$1(e, t, n, r) {
	if (typeof e != `string` || e.length < t || e.length > n) throw RangeError(`${r} must contain ${t} through ${n} characters.`);
	return e;
}
function g$1(e, t, n, r) {
	if (typeof e != `number` || !Number.isInteger(e) || e < t || e > n) throw RangeError(`${r} must be an integer from ${t} through ${n}.`);
	return e;
}
function _$1(e, t) {
	if (typeof e != `number` || !Number.isFinite(e) || e < 0 || e > 1) throw RangeError(`${t} must be a finite number from 0 through 1.`);
	return e;
}
function v$1(e) {
	return e.readOnly === !0 || e.binding !== void 0 && e.binding.source.kind !== `static-value`;
}
function y$1(e, t) {
	let n = document.createElement(`section`);
	return n.className = `studio-authoring-control studio-media-control`, n.setAttribute(`aria-label`, t), e.append(n), n;
}
function b$1(e, t, n) {
	let r = document.createElement(`input`);
	return r.type = `text`, r.value = t, r.disabled = n, r.setAttribute(`aria-label`, e), r;
}
function x$1(e, t, n) {
	let r = document.createElement(`input`);
	return r.type = `number`, r.min = `0`, r.max = `1`, r.step = `0.01`, r.value = String(t), r.disabled = n, r.setAttribute(`aria-label`, e), r;
}
function S$1(e, t, n, r) {
	let i = document.createElement(`select`);
	i.disabled = r, i.setAttribute(`aria-label`, e);
	for (let e of t) {
		let t = document.createElement(`option`);
		t.value = e, t.textContent = e, t.selected = e === n, i.append(t);
	}
	return i;
}
function C$1(e, t, n = !1) {
	let r = document.createElement(`button`);
	return r.type = `button`, r.textContent = e, r.disabled = n, r.setAttribute(`aria-label`, e), r.addEventListener(`click`, t), r;
}
function w$1(e) {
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
			case `studio.control/chart`: return new f$1(t);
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
		if (this.#n === void 0) throw Error(`Studio media controls require host-injected media services.`);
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
var f$1 = class {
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
		return `${e.target} {\n${t}\n}`;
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
	return new e(t);
}
function isStudioResourceReference(e) {
	return !d(e) || !c(e, [
		`id`,
		`kind`,
		`resourceType`
	]) ? !1 : e.kind === `resource-reference` && f(e.id) && u(e.resourceType);
}
var e = class {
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
		this.readOnly = e.readOnly || i(e.binding), this.#h = s(e.binding), this.#r = document.createElement(`section`), this.#r.className = `studio-resource-binding-control`, this.#r.setAttribute(`aria-label`, `Resource browser for ${e.label}`), this.#a = e.onChange, this.#u = e.service, this.#p = o(e.service.resourceTypes), this.#n = document.createElement(`p`), this.#n.className = `studio-resource-current`, this.#n.setAttribute(`aria-live`, `polite`), this.#f = document.createElement(`select`), this.#f.setAttribute(`aria-label`, `Resource type`);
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
	let n = new Set(e.map((e) => `${e.resourceType}\u0000${e.id}`));
	for (let e of t) {
		let t = `${e.resourceType}\u0000${e.id}`;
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
	if (!d(e) || !c(e, [`items`, `nextCursor`]) || !Array.isArray(e.items)) throw TypeError(`Resource search returned an invalid page.`);
	if (e.items.length > t.limit) throw RangeError(`Resource search returned too many items.`);
	let n = e.items.map((e) => a(e, t.resourceType));
	if (new Set(n.map((e) => `${e.resourceType}\u0000${e.id}`)).size !== n.length) throw TypeError(`Resource search returned duplicate items.`);
	let r = e.nextCursor;
	if (r !== void 0 && (typeof r != `string` || r.length === 0 || r.length > 500)) throw TypeError(`Resource search returned an invalid cursor.`);
	return {
		items: n,
		...r === void 0 ? {} : { nextCursor: r }
	};
}
function a(e, t) {
	if (!d(e) || !c(e, [
		`id`,
		`label`,
		`resourceType`
	]) || !f(e.id) || e.resourceType !== t || !l(e.label)) throw TypeError(`Resource search returned an invalid item.`);
	return {
		id: e.id,
		label: structuredClone(e.label),
		resourceType: t
	};
}
function o(e) {
	if (e.length > 100) throw RangeError(`Resource type inventory exceeds 100 entries.`);
	let t = /* @__PURE__ */ new Set();
	return e.map((e) => {
		if (!d(e) || !c(e, [`id`, `label`]) || !u(e.id) || !l(e.label) || t.has(e.id)) throw TypeError(`Resource type inventory is invalid or duplicated.`);
		return t.add(e.id), structuredClone(e);
	});
}
function s(e) {
	if (e?.source.kind === `resource-reference`) {
		if (!isStudioResourceReference(e.source)) throw TypeError(`Resource binding is not canonical.`);
		return structuredClone(e.source);
	}
}
function c(e, t) {
	let n = Object.keys(e);
	return n.length <= t.length && n.every((e) => t.includes(e));
}
function l(e) {
	return !d(e) || !c(e, [`key`, `defaultMessage`]) || !u(e.key) ? !1 : e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length >= 1 && e.defaultMessage.length <= 500;
}
function u(e) {
	return typeof e == `string` && e.length <= 160 && /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u.test(e);
}
function d(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function f(e) {
	return typeof e == `string` && e.length <= 240 && ![
		`__proto__`,
		`prototype`,
		`constructor`
	].includes(e) && /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u.test(e);
}
// node_modules/@kumwe/studio/dist/kumwe-studio.js
var KumweStudioElement = class extends i$19 {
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
		theme: { attribute: !1 },
		viewports: { attribute: !1 }
	};
	static styles = i$18`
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
      font-weight: 600;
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

    /* The header stays in view while the tree scrolls, so the disclosure
       control is reachable from any entry the panel has scrolled to. */
    .panel-header {
      align-items: center;
      background: var(--studio-panel);
      /* A sticky box holds at the scrollport's content edge, so the panel's
         own top padding is painted by the shadow rather than pulled over by
         a negative margin, which would only push the header onto the row
         below it. */
      box-shadow: 0 -0.875rem 0 0 var(--studio-panel);
      display: flex;
      gap: 0.5rem;
      inset-block-start: 0;
      justify-content: space-between;
      padding-block: 0 0.25rem;
      position: sticky;
      z-index: 1;
    }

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

    .panel-header[data-scope] > .add-blocks-toggle,
    .panel-header[data-scope] > .outline-whole-tree {
      justify-self: end;
    }

    .outline-scope-heading {
      overflow-wrap: anywhere;
    }

    /* The inset ring is the non-colour hover indicator, mirrored by the page
       rect; it composes with the pressed bar so a hovered selected entry
       still shows both states. */
    .outline-entry[data-hovered='true'] {
      background: color-mix(in srgb, var(--studio-primary), transparent 92%);
      box-shadow: inset 0 0 0 1px var(--studio-primary);
    }

    .outline-entry[data-hovered='true'][aria-pressed='true'] {
      box-shadow:
        inset 0.1875rem 0 0 var(--studio-primary),
        inset 0 0 0 1px var(--studio-primary);
    }

    .unresolved {
      background: #fbe9e9;
      border: 1px solid #e5b6b6;
      border-radius: 0.25rem;
      color: #7c1d1d;
      font-size: 0.75rem;
      padding: 0 0.25rem;
    }

    .outline-controls {
      display: flex;
      flex-wrap: wrap;
      gap: 0.375rem;
      margin-top: 0.375rem;
    }

    .outline-controls button,
    .outline-level-add button,
    .canvas-add-zones button {
      font-size: 0.8125rem;
      padding: 0.375rem 0.5rem;
    }

    .outline-move-destination-label {
      display: grid;
      flex-basis: 100%;
      font-size: 0.75rem;
      gap: 0.25rem;
      min-inline-size: 0;
    }

    .outline-move-destination {
      border: 1px solid var(--studio-border);
      border-radius: 0.375rem;
      box-sizing: border-box;
      font: inherit;
      inline-size: 100%;
      max-inline-size: 100%;
      min-inline-size: 0;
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
      font-weight: 600;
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
      font-weight: 600;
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
      font-weight: 600;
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
      font-weight: 600;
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
		e.key === `Escape` && (this.#g !== void 0 || this.#j !== void 0 || this.#M !== void 0) && this.#K() && (e.preventDefault(), e.stopPropagation());
	};
	#D = [];
	#O;
	#k;
	#A;
	#j;
	#M;
	#N = !1;
	#P = [];
	#F;
	#I = /* @__PURE__ */ new Map();
	#L;
	#R = ``;
	constructor() {
		super(), this.libraryQuery = ``, this.activePane = `canvas`, this.libraryOpen = !0, this.panelView = `structure`, this.panelScopeId = void 0, this.pendingInsertDestination = void 0;
	}
	get activeViewport() {
		let e = this.#Je();
		if (e.length === 0) return;
		let t = e.find((e) => e.id === this.#i), n = e.find((e) => e.id === this.configuration?.session.preview.initialViewport);
		return t ?? n ?? e.find((e) => e.base) ?? e[0];
	}
	get stateVersion() {
		return this.#L?.stateVersion ?? 0;
	}
	get dirty() {
		return this.#L?.dirty ?? !1;
	}
	get diagnostics() {
		return [...this.#h, ...this.#c.values()].map((e) => structuredClone(e));
	}
	get selection() {
		return this.#L?.selection ?? [];
	}
	get authoringReady() {
		return this.#s;
	}
	get canvasReady() {
		return this.#t?.ready ?? Promise.resolve();
	}
	get sessionMode() {
		return this.#L?.mode;
	}
	execute(e) {
		if (this.configuration?.session.sessionState === `read-only`) {
			let e = `The current Studio session is read-only.`;
			throw this.#H(`studio.shell/announce-conflict`, { message: e }), Error(e);
		}
		let t = this.#L;
		if (t === void 0) throw Error(`Load a blueprint document before executing a command.`);
		let n;
		try {
			n = t.execute(e);
		} catch (e) {
			throw e instanceof StudioCommandError && V.has(e.code) ? this.#H(`studio.shell/announce-conflict`, { message: e.message }) : this.#H(`studio.shell/announce-command-failed`, { message: e instanceof Error ? e.message : String(e) }), e;
		}
		return this.#U(n), this.selectedNodeId = t.selection[0], this.#ne({
			command: e,
			document: n,
			source: `command`
		}), this.#Nr(), n;
	}
	revealInspector() {
		let e = this.#lr();
		this.activePane = `inspector`, this.panelView = `details`, e && this.updateComplete.then(() => {
			this.panelView === `details` && this.#ur();
		});
	}
	selectNode(e) {
		let t = this.#L;
		if (t === void 0) throw Error(`Load a blueprint document before selecting a node.`);
		e === void 0 ? t.clearSelection() : t.select([e]), e !== this.selectedNodeId && this.#Ce(), this.selectedNodeId = e, this.#A?.selectNode(e);
	}
	markSaved(e, t) {
		let n = this.#L;
		n !== void 0 && (n.markSaved(e ?? n.savedRevision, t), this.#U(n.document), this.#Nr());
	}
	refreshPreviewGeometry() {
		this.#A?.refreshGeometry(), this.#t?.refreshGeometry();
	}
	teardownPreview(e) {
		this.#A !== void 0 && (this.#ot(`studio.shell/announce-preview-torn-down`, { reason: e }), this.#A.teardown(e));
	}
	disconnectedCallback() {
		this.#vr(), this.#At(), this.#Lt(), this.ownerDocument.removeEventListener(`keydown`, this.#E, !0), this.teardownPreview(`studio.preview/surface-disconnected`), super.disconnectedCallback();
	}
	connectedCallback() {
		super.connectedCallback(), this.ownerDocument.addEventListener(`keydown`, this.#E, !0), this.requestUpdate();
	}
	notifyPreviewMessage(e) {
		e.type === `studio.preview/reload` ? this.#ot(`studio.shell/announce-preview-reloaded`, { reason: e.payload.reason }) : e.type === `studio.preview/teardown` && this.#ot(`studio.shell/announce-preview-torn-down`, { reason: e.payload.reason });
	}
	redo() {
		let e = this.#L;
		if (this.#ue() || e?.canRedo !== !0) return this.document;
		this.#q();
		let t = e.redo();
		return this.#U(t), this.selectedNodeId = e.selection[0], this.#ne({
			command: null,
			document: t,
			source: `redo`
		}), this.#Nr(), this.#H(`studio.shell/announce-redid`), t;
	}
	undo() {
		let e = this.#L;
		if (this.#ue() || e?.canUndo !== !0) return this.document;
		this.#q();
		let t = e.undo();
		return this.#U(t), this.selectedNodeId = e.selection[0], this.#ne({
			command: null,
			document: t,
			source: `undo`
		}), this.#Nr(), this.#H(`studio.shell/announce-undid`), t;
	}
	willUpdate(e) {
		if ((e.has(`viewports`) || e.has(`theme`)) && (this.#i = void 0), this.#ar(), e.has(`inspectorMode`) && this.inspectorMode !== void 0 && (this.activePane = this.inspectorMode === `blueprint` ? `canvas` : `inspector`), e.has(`activePane`) || e.has(`inspectorMode`) && this.inspectorMode !== void 0) {
			let t = this.panelView;
			this.activePane === `outline` ? this.panelView = `structure` : this.activePane === `inspector` ? this.panelView = `details` : e.has(`inspectorMode`) && this.inspectorMode === `blueprint` && (this.panelView = `structure`), this.panelView !== t && (this.#b = void 0);
		}
		e.has(`configuration`) && this.#st(), (e.has(`configuration`) || e.has(`previewBinding`)) && this.#xr(), (e.has(`document`) || e.has(`configuration`) || e.has(`commandSession`)) && (this.#_ ? this.#_ = !1 : this.#ct()), (e.has(`document`) || e.has(`configuration`) || e.has(`contentModel`)) && this.#zn();
		let t = this.pendingInsertDestination;
		t !== void 0 && (this.panelView !== `structure` || !isDestinationCurrent(this.document?.roots ?? [], t) || e.has(`document`) && !this.#we(t)) && (this.pendingInsertDestination = void 0);
	}
	updated(e) {
		this.#_r(e), this.selectedNodeId !== this.#e && (this.#e = this.selectedNodeId, this.dispatchEvent(new CustomEvent(`studio-selection-change`, {
			bubbles: !0,
			composed: !0,
			detail: { nodeId: this.selectedNodeId }
		}))), e.has(`authoringControlRegistry`) && this.#At(), e.has(`resourceSearchService`) && this.#Lt();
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
		let n = this.#Qn(), r = n instanceof HTMLElement && n.classList.contains(`outline-entry`) ? n.dataset.nodeId : void 0;
		r !== this.focusedEntryNodeId && (this.focusedEntryNodeId = r);
		for (let e of this.shadowRoot?.querySelectorAll(`select.layout-role-select`) ?? []) e.value = e.dataset.role ?? ``;
		(e.has(`document`) || e.has(`configuration`) || e.has(`previewBinding`) || e.has(`theme`) || e.has(`viewports`)) && this.#br(), this.#s = this.#s.catch(() => void 0).then(async () => {
			await this.#wt(), this.#Nt();
		});
		let i = this.#C;
		i !== void 0 && (this.#C = void 0, this.activePane === `canvas` && this.#pr() ? (this.shadowRoot?.querySelector(`.preview-stage`) ?? this.shadowRoot?.querySelector(`.canvas-chip[aria-pressed="true"]`) ?? this.shadowRoot?.querySelector(`.pane-switcher button[aria-pressed="true"]`))?.focus() : this.#se(i));
	}
	render() {
		this.#a = void 0;
		let e = this.#L, n = this.#ue(), i = this.document?.roots ?? [], a = this.document === void 0 || this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(this.document.roots, this.selectedNodeId)?.node, s = [...this.#h, ...this.#c.values()].sort((e, t) => W[e.severity] - W[t.severity]), c = this.#ie().filter((e) => this.#z(Q(e.label))), l = this.#cn();
		return b$14`
      <div
        class="workspace"
        data-pane=${this.activePane}
        data-contextual=${this.inspectorMode === void 0 ? `false` : `true`}
        data-library=${this.libraryOpen ? `open` : `closed`}
        data-panel-view=${this.panelView}
        data-panel-scope=${this.panelScopeId ?? A$9}
        @keydown=${(e) => {
			this.#Ke(e);
		}}
      >
        <nav class="pane-switcher" aria-label=${this.#Pr(`studio.shell/workspace-panels`)}>
          ${[
			`canvas`,
			`library`,
			`outline`,
			`inspector`
		].map((e) => b$14` <button
                type="button"
                aria-pressed=${this.activePane === e ? `true` : `false`}
                @click=${() => {
			this.activePane = e;
		}}
              >
                ${this.#Pr(ge[e])}
              </button>`)}
        </nav>
        ${this.#ht()}
        <aside
          class="panel outline"
          aria-label=${this.#Pr(`studio.shell/outline-heading`)}
          tabindex="0"
        >
          ${this.#Qt(`structure`)}
          <p class="hint">${this.#Pr(`studio.shell/outline-hint`)}</p>
          ${this.#Yt(i)}
        </aside>

        <aside
          class="panel library"
          id="library"
          aria-label=${this.#Pr(`studio.shell/palette-label`)}
        >
          <h2>${this.#Pr(`studio.shell/palette-heading`)}</h2>
          ${this.#sn()}
          <label class="library-search">
            ${this.#Pr(`studio.shell/library-search`)}
            <input
              type="search"
              aria-describedby=${this.pendingInsertDestination === void 0 ? A$9 : `library-destination`}
              .value=${this.libraryQuery}
              @input=${(e) => {
			e.currentTarget instanceof HTMLInputElement && (this.libraryQuery = e.currentTarget.value);
		}}
            />
          </label>
          <ul class="palette">
            ${c.map((e) => b$14`
                <li>
                  <button
                    type="button"
                    class="palette-block"
                    data-block-type=${e.type}
                    ?disabled=${!this.#de(e)}
                    @click=${() => this.#Nn(e)}
                    @pointerdown=${(t) => {
			this.#Cn(t, e);
		}}
                    @pointermove=${(e) => {
			this.#wn(e);
		}}
                    @pointerup=${(e) => {
			this.#Tn(e);
		}}
                    @pointercancel=${(e) => {
			this.#En(e);
		}}
                  >
                    <span class="block-symbol" aria-hidden="true"
                      >${e.slots.length > 0 ? `⊞` : Q(e.label).slice(0, 1)}</span
                    >
                    ${Q(e.label)}
                  </button>
                </li>
                ${e.type === CORE_LAYOUT_BLOCK_TYPES.columns ? l : A$9}
              `)}
            ${c.some((e) => e.type === CORE_LAYOUT_BLOCK_TYPES.columns) ? A$9 : l}
          </ul>
          ${this.#ae().length === 0 ? A$9 : b$14`
                  <h2 class="pattern-heading">${this.#Pr(`studio.shell/patterns-heading`)}</h2>
                  <ul class="palette pattern-palette">
                    ${this.#ae().filter((e) => this.#z(Q(e.label))).map((e) => b$14`
                          <li>
                            <button
                              type="button"
                              class="pattern-apply"
                              data-pattern-id=${e.id}
                              ?disabled=${this.#tt(e) === void 0}
                              @click=${() => {
			this.#$e(e);
		}}
                            >
                              ${Q(e.label)}
                            </button>
                          </li>
                        `)}
                  </ul>
                `}
        </aside>

        <aside
          class="panel inspector"
          aria-label=${this.#Pr(`studio.shell/inspector-heading`)}
          tabindex="-1"
        >
          ${this.#Qt(`details`)} ${this.#pt()}
          <slot class="inspector-slot" name="contextual-inspector"></slot>
          <div
            class="inspector-default"
            ?hidden=${this.inspectorMode !== void 0 && this.inspectorMode !== `blueprint`}
          >
            ${a === void 0 ? b$14`<p>${this.#Pr(`studio.shell/inspector-empty`)}</p>` : this.#vt(a)}
          </div>
        </aside>

        <main
          class="canvas"
          aria-label=${this.#Pr(`studio.shell/canvas-label`)}
          data-empty=${i.length === 0 ? `true` : `false`}
          data-viewport=${this.activeViewport?.id ?? A$9}
          @pointermove=${(e) => {
			this.#Le(e);
		}}
          @pointerup=${(e) => {
			this.#Re(e);
		}}
          @pointercancel=${(e) => {
			this.#Ie(e);
		}}
        >
          <div class="canvas-toolbar">
            ${this.#Mn()}
            <button
              type="button"
              class="command-palette-toggle"
              aria-expanded=${this.paletteOpen === !0 ? `true` : `false`}
              @click=${(e) => {
			this.#Fr(e);
		}}
            >
              ${this.#Pr(`studio.shell/command-palette-toggle`)}
            </button>
            <div
              class="toolbar"
              role="group"
              aria-label=${this.#Pr(`studio.shell/history-label`)}
            >
              <button
                type="button"
                ?disabled=${e?.canUndo !== !0 || n}
                @click=${() => {
			this.undo();
		}}
              >
                ${this.#Pr(`studio.shell/undo`)}
              </button>
              <button
                type="button"
                ?disabled=${e?.canRedo !== !0 || n}
                @click=${() => {
			this.redo();
		}}
              >
                ${this.#Pr(`studio.shell/redo`)}
              </button>
            </div>
            ${this.#tn()}
          </div>
          ${i.length === 0 ? this.#on() : A$9} ${this.#nn()}
          ${this.#an()} ${this.#_t()}
          ${i.length === 0 || this.#hr() || this.#yr() && this.previewBinding !== void 0 ? A$9 : b$14`<ul class="tree structural-canvas-fallback">
                    ${i.map((e) => this.#mt(e))}
                  </ul>`}
        </main>

        <section
          class="panel diagnostics"
          data-empty=${s.length === 0 ? `true` : `false`}
          aria-label=${this.#Pr(`studio.shell/diagnostics-heading`)}
        >
          <h2>${this.#Pr(`studio.shell/diagnostics-heading`)}</h2>
          ${s.length === 0 ? b$14`<p class="diagnostics-empty">
                  ${this.#Pr(`studio.shell/diagnostics-empty`)}
                </p>` : b$14`<ul class="diagnostics-list">
                  ${s.map((e) => this.#gt(e))}
                </ul>`}
        </section>

        <footer class="statusbar" aria-label=${this.#Pr(`studio.shell/status-label`)}>
          ${e === void 0 ? A$9 : b$14`<span class="save-state" data-dirty=${e.dirty ? `true` : `false`}>
                  ${this.#Pr(e.dirty ? `studio.shell/save-state-unsaved` : `studio.shell/save-state-saved`)}
                </span>`}
          <p class="assistive" aria-live="polite">${this.announcement ?? ``}</p>
        </footer>
      </div>
    `;
	}
	#z(e) {
		return e.toLocaleLowerCase().includes(this.libraryQuery.trim().toLocaleLowerCase());
	}
	#B(e, t) {
		let n = this.shadowRoot?.querySelector(`input.inspector-add-override-name`) ?? null, r = this.shadowRoot?.querySelector(`input.inspector-add-override-value`) ?? null;
		if (n === null || r === null) return;
		let i = n.value.trim();
		if (i.length === 0) {
			this.#H(`studio.shell/announce-name-required`);
			return;
		}
		let a = this.#at(r.value, i);
		a !== void 0 && this.#Or(e, i, a.value, t) && (n.value = ``, r.value = ``);
	}
	#V(e) {
		let t = this.shadowRoot?.querySelector(`input.inspector-add-property-name`) ?? null, n = this.shadowRoot?.querySelector(`input.inspector-add-property-value`) ?? null;
		if (t === null || n === null) return;
		let r = t.value.trim();
		if (r.length === 0) {
			this.#H(`studio.shell/announce-name-required`);
			return;
		}
		let i = this.#at(n.value, r);
		i !== void 0 && this.#Or(e, r, i.value, void 0) && (t.value = ``, n.value = ``);
	}
	#H(e, t) {
		this.announcement = messageText(e, this.messages, t), this.#u = !0;
	}
	#U(e) {
		this.#_ = !0, this.document = e;
	}
	#W(e, t, n) {
		return n === void 0 ? e.sizeRoles?.[t] : e.responsiveSizeRoles?.[t]?.[n.id];
	}
	#G(e) {
		return this.#Pr(H[e]);
	}
	#K() {
		let e = this.#j;
		if (e !== void 0) return this.#j = void 0, this.#mn(e), e.active && this.#H(`studio.shell/announce-drag-cancelled`, { label: e.label }), this.requestUpdate(), !0;
		let t = this.#M;
		if (t !== void 0 && !t.cancelled) return t.cancelled = !0, delete t.target, this.#On(t), t.active && this.#H(`studio.shell/announce-drag-cancelled`, { label: t.label }), this.requestUpdate(), !0;
		let n = this.#g;
		return n !== void 0 && (this.#g = void 0, this.#ut(n), n.active && this.#H(`studio.shell/announce-drag-cancelled`, { label: n.label }), this.requestUpdate(), !0);
	}
	#q() {
		let e = this.shadowRoot?.activeElement;
		e instanceof HTMLElement && e.classList.contains(`outline-entry`) && e.dataset.nodeId !== void 0 && (this.#C = e.dataset.nodeId);
	}
	#J(e) {
		this.paletteOpen = !1, this.paletteFilter = ``;
		let t = this.#S;
		this.#S = void 0, e && t?.isConnected === !0 && t.focus();
	}
	#Y(e, t) {
		return this.#d += 1, {
			artifactId: e.id,
			baseStateVersion: t.stateVersion,
			contractVersion: e.contractVersion,
			id: `studio-shell-command-${this.#d}`,
			kind: `command`,
			sessionGeneration: this.#R
		};
	}
	#X(e) {
		return this.document === void 0 ? void 0 : findOutlineLocation(this.document.roots, e)?.node;
	}
	#Z(e) {
		let t = this.#L, n = this.document;
		if (t === void 0 || n === void 0 || !this.#fe(e, `studio.command/remove-node`)) return;
		let r = findOutlineLocation(n.roots, e.id);
		if (r === void 0) return;
		let i = r.index > 0 ? r.collection[r.index - 1]?.id : void 0, a = r.parentNodeId, o = this.#Fe(e), s = { position: r.index };
		r.parentNodeId !== void 0 && r.slot !== void 0 && (s.parentNodeId = r.parentNodeId, s.slot = r.slot);
		let c = structuredClone(r.node), l = {
			...this.#Y(n, t),
			payload: { nodeId: e.id },
			type: `studio.command/remove-node`
		};
		if (this.#Hn(l)) {
			this.#P.push({
				destination: s,
				label: o,
				node: c
			});
			let e = this.configuration?.session.limits.maxHistoryEntries ?? 100;
			this.#P.length > e && this.#P.splice(0, this.#P.length - e);
			let t = i ?? a ?? this.document?.roots[0]?.id;
			t !== void 0 && (this.#Un(t), this.#C = t), this.#H(`studio.shell/announce-deleted`, { label: o });
		}
	}
	#Q() {
		let e = this.#L, t = this.document, n = this.#$(), r = n === void 0 ? void 0 : this.#ee(n);
		if (e === void 0 || t === void 0 || n === void 0 || r === void 0 || !this.#lt(`studio.command/restore-node`)) return;
		let i = {
			...this.#Y(t, e),
			payload: {
				destination: r,
				node: structuredClone(n.node)
			},
			type: `studio.command/restore-node`
		};
		this.#Hn(i) && (this.#P.splice(this.#P.lastIndexOf(n), 1), this.#Un(n.node.id), this.#C = n.node.id, this.#H(`studio.shell/announce-restored`, { label: n.label }));
	}
	#$() {
		let e = this.document;
		if (e === void 0) return;
		let t = collectDocumentIds(e.roots);
		for (let e = this.#P.length - 1; e >= 0; --e) {
			let n = this.#P[e];
			if (!(n === void 0 || [...collectDocumentIds([n.node])].some((e) => t.has(e))) && this.#ee(n) !== void 0) return n;
		}
	}
	#ee(e) {
		let t = this.document;
		if (t === void 0) return;
		let n = e.destination.parentNodeId;
		if (n === void 0) return this.#L?.mode === `hybrid` ? void 0 : { position: Math.min(e.destination.position, t.roots.length) };
		let r = e.destination.slot, i = findOutlineLocation(t.roots, n)?.node, a = this.#oe(i ?? e.node)?.slots.find((e) => e.id === r);
		if (i === void 0 || r === void 0 || a?.accepts.types.includes(e.node.type) !== !0) return;
		let o = i.slots[r] ?? [];
		if (!(o.length >= a.maximum)) {
			if (this.#L?.mode === `hybrid`) {
				let t = i.authoring.slots?.[r]?.allowedBlocks ?? i.authoring.allowedBlocks;
				if (!this.#De(i, r) || t?.includes(e.node.type) === !1) return;
			}
			return {
				parentNodeId: n,
				position: Math.min(e.destination.position, o.length),
				slot: r
			};
		}
	}
	#te(e) {
		let t = this.#L, n = this.document;
		if (t === void 0 || n === void 0 || !this.#fe(e, `studio.command/duplicate-node`)) return;
		let r = allocateDuplicateIdMap(n.roots, e), i = r[e.id];
		if (i === void 0) return;
		let a = {
			...this.#Y(n, t),
			payload: {
				idMap: r,
				nodeId: e.id
			},
			type: `studio.command/duplicate-node`
		};
		this.#Hn(a) && (this.#Un(i), this.#C = i, this.#H(`studio.shell/announce-duplicated`, { label: this.#Fe(e) }));
	}
	#ne(e) {
		this.dispatchEvent(new CustomEvent(`studio-document-change`, {
			bubbles: !0,
			composed: !0,
			detail: e
		}));
	}
	#re() {
		let e = (this.paletteFilter ?? ``).trim().toLowerCase(), t = this.#rt();
		return e.length === 0 ? t : t.filter((t) => t.label.toLowerCase().includes(e));
	}
	#ie() {
		return this.configuration?.blockDefinitions ?? this.#p;
	}
	#ae() {
		return this.patterns ?? (this.configuration?.blockDefinitions === void 0 ? this.#m : []);
	}
	#oe(e) {
		return this.#ie().find((t) => t.type === e.type && t.version === e.version);
	}
	#se(e) {
		let t = this.shadowRoot?.querySelectorAll(`button.outline-entry`);
		if (t !== void 0) {
			for (let n of t) if (n.dataset.nodeId === e) {
				n.focus();
				return;
			}
		}
	}
	#ce(e, t) {
		let n = this.#L, r = this.document, i = t ?? this.#_e(e);
		if (n === void 0 || r === void 0 || i === void 0) return;
		let a = e.type.slice(e.type.indexOf(`/`) + 1), o = this.#Se(a, collectDocumentIds(r.roots)), s = {
			authoring: { mode: isCoreProductionBlockType(e.type) && e.slots.length > 0 ? `structural` : `content` },
			bindings: {},
			id: o,
			properties: isCoreProductionBlockType(e.type) ? coreProductionInitialProperties(e.type) : {},
			slots: Object.fromEntries(e.slots.map((e) => [e.id, []])),
			type: e.type,
			version: e.version
		}, l = {
			...this.#Y(r, n),
			payload: {
				destination: i,
				node: s
			},
			type: `studio.command/insert-node`
		};
		this.#Hn(l) && this.#le(o, Q(e.label));
	}
	#le(e, t) {
		this.#Un(e), this.activePane = `canvas`, this.#C = e, this.#H(`studio.shell/announce-inserted`, { label: t }), this.#Ce();
	}
	#ue() {
		return this.configuration?.session.sessionState === `read-only` || this.#L?.sessionState === `read-only`;
	}
	#de(e) {
		return this.#_e(e) !== void 0;
	}
	#fe(e, t) {
		if (!this.#lt(t)) return !1;
		if (this.#L?.mode !== `hybrid`) return !0;
		let n = this.document;
		if (n === void 0) return !1;
		let r = findOutlineLocation(n.roots, e.id);
		if (r?.parentNodeId === void 0 || r.slot === void 0 || this.#Oe(e)) return !1;
		let i = findOutlineLocation(n.roots, r.parentNodeId)?.node;
		if (i === void 0 || !this.#De(i, r.slot)) return !1;
		let a = i.authoring.slots?.[r.slot]?.allowedBlocks ?? i.authoring.allowedBlocks;
		return t !== `studio.command/duplicate-node` || a?.includes(e.type) !== !1;
	}
	#pe(e) {
		if (!this.#lt(`studio.command/insert-node`)) return;
		let t = this.document;
		if (t === void 0) return;
		let n = this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(t.roots, this.selectedNodeId)?.node, r = n === void 0 ? void 0 : this.#oe(n);
		if (n === void 0 || r === void 0) return this.#L?.mode === `hybrid` ? void 0 : { position: t.roots.length };
		for (let t of r.slots) if (t.accepts.types.includes(e.type) && (this.#L?.mode !== `hybrid` || this.#De(n, t.id) && (n.authoring.slots?.[t.id]?.allowedBlocks ?? n.authoring.allowedBlocks)?.includes(e.type) !== !1)) return {
			parentNodeId: n.id,
			position: n.slots[t.id]?.length ?? 0,
			slot: t.id
		};
		return this.#L?.mode === `hybrid` ? void 0 : { position: t.roots.length };
	}
	#me(e, t) {
		let n = this.document?.roots, r = this.#he(t);
		return n !== void 0 && this.#lt(`studio.command/insert-node`) && isDestinationCurrent(n, t) && (t.parentNodeId === void 0 ? this.#L?.mode !== `hybrid` : r !== void 0 && this.#ge(r.parent, r.slot, e));
	}
	#he(e) {
		let { parentNodeId: t } = e, n = t === void 0 ? void 0 : findOutlineLocation(this.document?.roots ?? [], t)?.node, r = n === void 0 ? void 0 : this.#oe(n)?.slots.find((t) => t.id === e.slot);
		return n === void 0 || r === void 0 ? void 0 : {
			parent: n,
			slot: r
		};
	}
	#ge(e, t, n) {
		if (!t.accepts.types.includes(n.type) || this.#L?.mode === `hybrid` && (!this.#De(e, t.id) || (e.authoring.slots?.[t.id]?.allowedBlocks ?? e.authoring.allowedBlocks)?.includes(n.type) === !1)) return !1;
		let r = e.slots[t.id] ?? [];
		return typeof t.maximum != `number` || r.length < t.maximum;
	}
	#_e(e) {
		let t = this.pendingInsertDestination;
		return t === void 0 ? this.#pe(e) : this.#me(e, t) ? t : void 0;
	}
	#ve(e) {
		return e !== void 0 && this.inspectorMode !== `content` && this.inspectorMode !== `model` && this.#ie().some((t) => this.#me(t, e)) ? e : void 0;
	}
	#ye() {
		let e = this.document?.roots;
		return e === void 0 ? void 0 : this.#ve(pageEndDestination(e));
	}
	#be(e, t) {
		return this.#ve(slotEndDestination(e, t));
	}
	#xe() {
		return this.#a ??= emptySlots(this.document?.roots ?? [], (e) => this.#oe(e)).flatMap(({ node: e, slot: t }) => {
			let n = this.#be(e, t);
			return n === void 0 ? [] : [{
				destination: n,
				node: e,
				slot: t
			}];
		}), this.#a;
	}
	#Se(e, t) {
		let n = 1, r = `${e}-${n}`;
		for (; t.has(r);) n += 1, r = `${e}-${n}`;
		return t.add(r), r;
	}
	#Ce() {
		this.pendingInsertDestination = void 0;
	}
	#we(e) {
		let t = this.#w, n = destinationEntries(this.document?.roots ?? [], e);
		return t !== void 0 && n?.length === t.length && n.every((e, n) => e === t[n]);
	}
	#Te(e) {
		let t = this.document?.roots;
		if (t === void 0) return;
		let n, r;
		if (e.parentNodeId === void 0 || e.slot === void 0) n = this.#Pr(`studio.shell/document-roots`), r = t.length;
		else {
			let i = findOutlineLocation(t, e.parentNodeId)?.node;
			if (i === void 0) return;
			n = this.#Pr(`studio.shell/move-slot-collection`, {
				parent: `${this.#Fe(i)} (${i.id})`,
				slot: this.#Ee(i, e.slot)
			}), r = i.slots[e.slot]?.length ?? 0;
		}
		return this.#Pr(`studio.shell/move-destination-option`, {
			collection: n,
			count: String(r + 1),
			position: String(e.position + 1)
		});
	}
	#Ee(e, t) {
		let n = this.#oe(e)?.slots.find((e) => e.id === t);
		return n === void 0 ? t : Q(n.label);
	}
	#De(e, t) {
		return e.authoring.mode === `structural` || e.authoring.slots?.[t]?.composable === !0;
	}
	#Oe(e) {
		let t = [e];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e === void 0) break;
			if (e.authoring.mode === `locked`) return !0;
			for (let n of Object.values(e.slots)) t.push(...n);
		}
		return !1;
	}
	#ke(e, t) {
		let n = this.#L, r = this.document;
		if (n === void 0 || r === void 0 || !this.#fe(e, `studio.command/reorder-children`)) return;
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
			...this.#Y(r, n),
			payload: c,
			type: `studio.command/reorder-children`
		};
		this.#Hn(l) && (this.#C = e.id, this.#H(t === -1 ? `studio.shell/announce-moved-up` : `studio.shell/announce-moved-down`, { label: this.#Fe(e) }));
	}
	#Ae(e) {
		let t = this.document, n = t === void 0 ? void 0 : findOutlineLocation(t.roots, e.id);
		if (t === void 0 || n === void 0 || !this.#lt(`studio.command/move-node`)) return [];
		let r = [];
		for (let t of this.#je(e)) {
			let i = n.parentNodeId === t.parentNodeId && n.slot === t.slot, a = t.collection.filter((t) => t.id !== e.id);
			for (let o = 0; o <= a.length; o += 1) {
				if (i && o === n.index) continue;
				let s = { position: o };
				if (t.parentNodeId !== void 0 && t.slot !== void 0 && (s.parentNodeId = t.parentNodeId, s.slot = t.slot), !this.#Me(e, s)) continue;
				let c = {
					destination: s,
					id: `${t.parentNodeId ?? `document`}--${t.slot ?? `roots`}--${o}`,
					label: this.#Pr(`studio.shell/move-destination-option`, {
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
	#je(e) {
		let t = this.document;
		if (t === void 0) return [];
		let n = [{
			collection: t.roots,
			label: this.#Pr(`studio.shell/document-roots`),
			specificity: 0
		}], r = t.roots.map((e) => ({
			node: e,
			specificity: 1
		}));
		for (; r.length > 0;) {
			let t = r.shift();
			if (t === void 0) break;
			let { node: i, specificity: a } = t, o = this.#oe(i);
			for (let e of Object.values(i.slots)) r.push(...e.map((e) => ({
				node: e,
				specificity: a + 1
			})));
			for (let t of o?.slots ?? []) t.accepts.types.includes(e.type) && n.push({
				collection: i.slots[t.id] ?? [],
				label: this.#Pr(`studio.shell/move-slot-collection`, {
					parent: `${this.#Fe(i)} (${i.id})`,
					slot: Q(t.label)
				}),
				parentNodeId: i.id,
				slot: t.id,
				specificity: a
			});
		}
		return n;
	}
	#Me(e, t) {
		let n = this.document, r = n === void 0 ? void 0 : findOutlineLocation(n.roots, e.id);
		if (n === void 0 || r === void 0 || !this.#lt(`studio.command/move-node`)) return !1;
		let i = t.parentNodeId;
		if (i === e.id || i !== void 0 && findAncestry([e], i).length > 0) return !1;
		let a = r.parentNodeId === t.parentNodeId && r.slot === t.slot;
		if (!a && r.parentNodeId !== void 0 && r.slot !== void 0) {
			let t = findOutlineLocation(n.roots, r.parentNodeId)?.node, i = this.#oe(t ?? e)?.slots.find((e) => e.id === r.slot);
			if (t === void 0 || i === void 0 || r.collection.length - 1 < i.minimum) return !1;
		}
		if (i === void 0) {
			let e = n.roots.length - +(r.parentNodeId === void 0);
			return this.#L?.mode !== `hybrid` && t.position <= e;
		}
		if (t.slot === void 0) return !1;
		let o = findOutlineLocation(n.roots, i)?.node, s = (o === void 0 ? void 0 : this.#oe(o))?.slots.find((e) => e.id === t.slot);
		if (o === void 0 || s?.accepts.types.includes(e.type) !== !0) return !1;
		let c = (o.slots[t.slot] ?? []).length - +!!a;
		if (t.position > c || c + 1 > s.maximum) return !1;
		if (this.#L?.mode !== `hybrid`) return !0;
		if (r.parentNodeId === void 0 || r.slot === void 0 || this.#Oe(e) || !this.#De(o, t.slot)) return !1;
		let l = findOutlineLocation(n.roots, r.parentNodeId)?.node;
		return l === void 0 || !this.#De(l, r.slot) ? !1 : (o.authoring.slots?.[t.slot]?.allowedBlocks ?? o.authoring.allowedBlocks)?.includes(e.type) !== !1;
	}
	#Ne(e, t) {
		let n = this.#L, r = this.document;
		if (n === void 0 || r === void 0 || !this.#Me(e, t.destination)) return;
		let i;
		if (t.order === void 0) i = {
			...this.#Y(r, n),
			payload: {
				destination: structuredClone(t.destination),
				nodeId: e.id
			},
			type: `studio.command/move-node`
		};
		else {
			let e = { order: [...t.order] };
			t.destination.parentNodeId !== void 0 && t.destination.slot !== void 0 && (e.parentNodeId = t.destination.parentNodeId, e.slot = t.destination.slot), i = {
				...this.#Y(r, n),
				payload: e,
				type: `studio.command/reorder-children`
			};
		}
		this.#Hn(i) && (this.#Un(e.id), this.#C = e.id, this.#H(`studio.shell/announce-moved-to`, {
			destination: t.label,
			label: this.#Fe(e)
		}));
	}
	#Pe(e, t) {
		let n = [...this.shadowRoot?.querySelectorAll(`button.outline-entry`) ?? []], r = n.findIndex((t) => t === e);
		r !== -1 && n[r + t]?.focus();
	}
	#Fe(e) {
		let t = this.#oe(e), n = t === void 0 ? e.type : Q(t.label), r = columnPosition(this.document?.roots ?? [], e.id);
		return r === void 0 ? n : this.#Pr(`studio.shell/outline-column-of`, {
			count: String(r.count),
			label: n,
			position: String(r.position)
		});
	}
	#Ie(e) {
		this.#g?.pointerId === e.pointerId && this.#K();
	}
	#Le(e) {
		let t = this.#g;
		if (t === void 0 || e.pointerId !== t.pointerId) return;
		t.active = !0;
		let n = this.#Rn(e, t);
		n !== void 0 && (t.targetIndex = n), this.requestUpdate();
	}
	#Re(e) {
		let t = this.#g;
		if (t === void 0 || e.pointerId !== t.pointerId || (this.#g = void 0, this.#ut(t), !t.active)) return;
		if (this.requestUpdate(), t.targetIndex === t.sourceIndex) {
			this.#H(`studio.shell/announce-drag-cancelled`, { label: t.label });
			return;
		}
		let n = this.#L, r = this.document, i = r === void 0 ? void 0 : findOutlineLocation(r.roots, t.nodeId)?.node;
		if (n === void 0 || r === void 0 || i === void 0 || !this.#fe(i, `studio.command/reorder-children`)) return;
		let a = [...t.order], [o] = a.splice(t.sourceIndex, 1);
		if (o === void 0) return;
		a.splice(t.targetIndex, 0, o);
		let s = { order: a };
		t.parentNodeId !== void 0 && t.slot !== void 0 && (s.parentNodeId = t.parentNodeId, s.slot = t.slot);
		let c = {
			...this.#Y(r, n),
			payload: s,
			type: `studio.command/reorder-children`
		};
		this.#Hn(c) && (this.#Un(t.nodeId), this.#H(`studio.shell/announce-dropped`, {
			count: String(t.order.length),
			label: t.label,
			position: String(t.targetIndex + 1)
		}));
	}
	#ze(e, t) {
		let n = this.document;
		if (n === void 0 || this.#L === void 0 || !this.#fe(t, `studio.command/reorder-children`) || e.button !== 0 || this.#g !== void 0) return;
		let r = findOutlineLocation(n.roots, t.id);
		if (r === void 0 || r.collection.length < 2) return;
		let i = {
			active: !1,
			label: this.#Fe(t),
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
	#Be(e, t, n, r) {
		let i = e.currentTarget;
		if (i instanceof HTMLInputElement) {
			if (e.key === `Enter`) {
				e.preventDefault();
				let a = this.#at(i.value, n);
				if (a === void 0) return;
				this.#Or(t, n, a.value, r);
				let o = this.#X(t.id) ?? t;
				i.value = this.#Sr(o, n, r);
			} else if (e.key === `Escape`) {
				e.preventDefault(), e.stopPropagation();
				let a = this.#X(t.id) ?? t;
				i.value = this.#Sr(a, n, r), this.#H(`studio.shell/announce-edit-cancelled`, { property: n });
			}
		}
	}
	#Ve(e, t, n) {
		let r = e.currentTarget;
		if (!(r instanceof HTMLSelectElement)) return;
		let i = r.value, a = this.#Ar();
		if (i.length !== 0 && i !== this.#W(t, n, a) && !this.#kr(t, n, i)) {
			let e = this.#X(t.id) ?? t;
			r.value = this.#W(e, n, a) ?? ``;
		}
	}
	#He(e, t, n) {
		let r = e.currentTarget;
		if (!(r instanceof HTMLInputElement)) return;
		let i = this.#Ar();
		if (e.key === `Enter`) {
			e.preventDefault();
			let a = r.value.trim();
			if (!he(a)) {
				this.#H(`studio.shell/announce-size-role-invalid`, { axis: this.#G(n) });
				return;
			}
			this.#kr(t, n, a);
			let o = this.#X(t.id) ?? t;
			r.value = this.#W(o, n, i) ?? ``;
		} else if (e.key === `Escape`) {
			e.preventDefault(), e.stopPropagation();
			let a = this.#X(t.id) ?? t;
			r.value = this.#W(a, n, i) ?? ``, this.#H(`studio.shell/announce-edit-cancelled`, { property: this.#G(n) });
		}
	}
	#Ue(e, t) {
		if (e.key === `ArrowUp` || e.key === `ArrowDown`) {
			e.preventDefault();
			let n = e.key === `ArrowUp` ? -1 : 1;
			e.altKey ? this.#ke(t, n) : this.#Pe(e.currentTarget, n);
			return;
		}
		let n = e.altKey || e.ctrlKey || e.metaKey || e.shiftKey;
		e.key === `ArrowRight` && !n ? (e.preventDefault(), hasListedChildren(t) ? this.#$n(t.id) : this.#An(t.id)) : e.key === `ArrowLeft` && !n ? this.panelScopeId !== void 0 && (e.preventDefault(), this.#er()) : e.key === `Delete` ? (e.preventDefault(), this.#Z(t)) : (e.key === `d` || e.key === `D`) && (e.ctrlKey || e.metaKey) && (e.preventDefault(), this.#te(t));
	}
	#We(e) {
		if (e.key !== `ArrowUp` && e.key !== `ArrowDown`) return;
		e.preventDefault();
		let t = this.#it(), n = t.findIndex((t) => t === e.currentTarget);
		n !== -1 && (e.key === `ArrowDown` ? t[n + 1]?.focus() : n === 0 ? this.shadowRoot?.querySelector(`.command-palette input`)?.focus() : t[n - 1]?.focus());
	}
	#Ge(e) {
		if (e.key === `ArrowDown`) e.preventDefault(), this.#it()[0]?.focus();
		else if (e.key === `Enter`) {
			e.preventDefault();
			let t = this.#re().find((e) => !e.disabled);
			t !== void 0 && this.#Vn(t);
		}
	}
	#Ke(e) {
		if ((e.key === `k` || e.key === `K`) && (e.ctrlKey || e.metaKey)) e.preventDefault(), this.#Fr(e);
		else if (e.key === `Escape`) {
			if (this.#K()) {
				e.preventDefault();
				return;
			}
			if (this.paletteOpen === !0 && (e.preventDefault(), this.#J(!0)), !e.defaultPrevented && this.#qe(e)) {
				e.preventDefault(), this.#Ce();
				return;
			}
			if (e.defaultPrevented || this.inspectorMode === `content` || this.inspectorMode === `model` || this.#or(e) === null) return;
			this.panelView === `details` ? (e.preventDefault(), this.#rr()) : this.panelScopeId !== void 0 && (e.preventDefault(), this.#er());
		}
	}
	#qe(e) {
		if (this.pendingInsertDestination === void 0) return !1;
		let t = e.composedPath()[0];
		return !(t instanceof Element) || this.shadowRoot?.querySelector(`aside.library`)?.contains(t) !== !0 ? !1 : !(t instanceof HTMLInputElement && t.value !== ``);
	}
	#Je() {
		return [...this.viewports ?? this.theme?.viewports ?? []].sort((e, t) => e.order - t.order);
	}
	#Ye() {
		return this.designControls ?? this.theme?.designControls;
	}
	#Xe() {
		let e = this.activeViewport;
		return e === void 0 || e.base ? void 0 : e;
	}
	#Ze(e, t) {
		return e.propertyControls?.find((e) => e.control.endsWith(`/${t.id}`))?.property ?? t.id;
	}
	#Qe(e, t) {
		let n = this.document, r = this.#L, i = this.theme;
		if (n === void 0 || r === void 0 || i === void 0 || !this.#lt(`studio.command/batch`)) return;
		let a;
		try {
			a = recipeSelectionOperations(e, i, t);
		} catch (e) {
			this.#H(`studio.shell/announce-command-failed`, { message: e instanceof Error ? e.message : String(e) });
			return;
		}
		let o = {
			...this.#Y(n, r),
			payload: { operations: a },
			type: `studio.command/batch`
		};
		if (!this.#Hn(o)) return;
		let s = i.recipes.find((e) => e.id === t);
		this.#H(`studio.shell/announce-recipe-applied`, { recipe: s === void 0 ? t : Q(s.label) });
	}
	#$e(e) {
		let t = this.#L, n = this.document, r = this.#tt(e);
		if (t === void 0 || n === void 0 || r === void 0) return;
		let i = {
			...this.#Y(n, t),
			payload: {
				destination: r,
				idMap: this.#et(e),
				nodes: structuredClone(e.roots),
				pattern: {
					id: e.id,
					revision: e.revision,
					version: e.version
				}
			},
			type: `studio.command/apply-pattern`
		};
		if (this.#Hn(i)) {
			this.#Ce();
			let t = i.payload.idMap[e.roots[0]?.id ?? ``];
			t !== void 0 && (this.#Un(t), this.activePane = `canvas`, this.#C = t), this.#H(`studio.shell/announce-pattern-applied`, { pattern: Q(e.label) });
		}
	}
	#et(e) {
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
	#tt(e) {
		if (!this.#lt(`studio.command/apply-pattern`) || e.roots.length === 0) return;
		let t = this.#ie(), n = [...e.roots];
		for (; n.length > 0;) {
			let e = n.pop();
			if (e === void 0 || !t.some((t) => t.type === e.type && t.version === e.version)) return;
			for (let t of Object.values(e.slots)) n.push(...t);
		}
		let r = this.document;
		if (r === void 0) return;
		let i = this.pendingInsertDestination;
		if (i !== void 0) return this.#nt(e, i) ? i : void 0;
		let a = this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(r.roots, this.selectedNodeId)?.node, o = a === void 0 ? void 0 : this.#oe(a);
		if (a !== void 0 && o !== void 0) for (let t of o.slots) {
			let n = a.slots[t.id] ?? [];
			if (e.roots.every((e) => t.accepts.types.includes(e.type)) && n.length + e.roots.length <= t.maximum && (this.#L?.mode !== `hybrid` || this.#De(a, t.id) && e.roots.every((e) => (a.authoring.slots?.[t.id]?.allowedBlocks ?? a.authoring.allowedBlocks)?.includes(e.type) !== !1))) return {
				parentNodeId: a.id,
				position: n.length,
				slot: t.id
			};
		}
		return this.#L?.mode === `hybrid` ? void 0 : { position: r.roots.length };
	}
	#nt(e, t) {
		let n = this.#ie(), r = this.#he(t);
		return e.roots.every((e) => {
			let r = n.find((t) => t.type === e.type && t.version === e.version);
			return r !== void 0 && this.#me(r, t);
		}) && (t.parentNodeId === void 0 || r !== void 0 && (r.parent.slots[r.slot.id]?.length ?? 0) + e.roots.length <= r.slot.maximum);
	}
	#rt() {
		let e = this.#L, t = this.document, n = this.#ue(), r = [], i = t === void 0 || this.selectedNodeId === void 0 ? void 0 : findOutlineLocation(t.roots, this.selectedNodeId);
		if (i !== void 0) {
			let e = i.node, t = i.index === 0, n = i.index === i.collection.length - 1;
			r.push({
				disabled: !this.#fe(e, `studio.command/reorder-children`) || t,
				id: `move-up`,
				label: this.#Pr(`studio.shell/move-up`),
				run: () => {
					this.#ke(e, -1);
				}
			}, {
				disabled: !this.#fe(e, `studio.command/reorder-children`) || n,
				id: `move-down`,
				label: this.#Pr(`studio.shell/move-down`),
				run: () => {
					this.#ke(e, 1);
				}
			}, {
				disabled: !this.#fe(e, `studio.command/duplicate-node`),
				id: `duplicate`,
				label: this.#Pr(`studio.shell/duplicate`),
				run: () => {
					this.#te(e);
				}
			}, {
				disabled: !this.#fe(e, `studio.command/remove-node`),
				id: `delete`,
				label: this.#Pr(`studio.shell/delete`),
				run: () => {
					this.#Z(e);
				}
			});
			for (let t of this.#Ae(e)) r.push({
				disabled: !1,
				id: `move-to-${t.id}`,
				label: this.#Pr(`studio.shell/command-move-to`, { destination: t.label }),
				run: () => {
					this.#Ne(e, t);
				}
			});
		}
		r.push({
			disabled: n || !this.#lt(`studio.command/restore-node`) || this.#$() === void 0,
			id: `restore-last-deleted`,
			label: this.#Pr(`studio.shell/restore-last-deleted`),
			run: () => {
				this.#Q();
			}
		}, {
			disabled: n || e?.canUndo !== !0,
			id: `undo`,
			label: this.#Pr(`studio.shell/undo`),
			run: () => {
				this.undo();
			}
		}, {
			disabled: n || e?.canRedo !== !0,
			id: `redo`,
			label: this.#Pr(`studio.shell/redo`),
			run: () => {
				this.redo();
			}
		}, {
			disabled: i === void 0,
			id: `clear-selection`,
			label: this.#Pr(`studio.shell/command-clear-selection`),
			run: () => {
				this.#L?.clearSelection(), this.selectedNodeId = void 0, this.#A?.selectNode(void 0), this.#H(`studio.shell/announce-selection-cleared`);
			}
		});
		for (let e of this.#ie()) r.push({
			disabled: !this.#de(e),
			id: `insert-${e.type}@${e.version}`,
			label: this.#Pr(`studio.shell/command-insert`, { label: Q(e.label) }),
			run: () => {
				this.#ce(e);
			}
		});
		let a = this.#In()?.columns, o = a === void 0 || !this.#de(a);
		for (let e of a === void 0 ? [] : $) r.push({
			disabled: o,
			id: `insert-columns-${e}`,
			label: this.#Pr(`studio.shell/command-insert`, { label: this.#Pr(`studio.shell/add-columns`, { count: String(e) }) }),
			run: () => {
				this.#Ln(e);
			}
		});
		for (let e of this.#ae()) r.push({
			disabled: this.#tt(e) === void 0,
			id: `apply-pattern-${e.id}`,
			label: this.#Pr(`studio.shell/command-apply-pattern`, { pattern: Q(e.label) }),
			run: () => {
				this.#$e(e);
			}
		});
		return r;
	}
	#it() {
		return [...this.shadowRoot?.querySelectorAll(`button.command-entry`) ?? []].filter((e) => !e.disabled);
	}
	#at(e, t) {
		try {
			return { value: JSON.parse(e) };
		} catch {
			this.#H(`studio.shell/announce-invalid-value`, { label: t });
			return;
		}
	}
	#ot(e, t) {
		this.#u && this.isUpdatePending ? this.#D.push(messageText(e, this.messages, t)) : this.#H(e, t);
	}
	#st() {
		let e = new BlockRegistry();
		for (let t of this.#ie()) try {
			e.register(t);
		} catch {}
		this.#F = e;
	}
	#ct() {
		this.hoveredNodeId = void 0, this.focusedEntryNodeId = void 0, this.pendingInsertDestination = void 0;
		let e = this.panelView, t = this.#Zn();
		this.panelScopeId = void 0, this.#b = void 0, this.panelView = this.inspectorMode === `content` || this.inspectorMode === `model` ? `details` : `structure`, e === `details` && this.panelView === `structure` && (t && this.updateComplete.then(() => {
			this.panelView === `structure` && this.#Qn() === null && this.shadowRoot?.querySelector(`aside.outline`)?.focus();
		}), this.#ir(`structure`, void 0));
		let n = (this.document?.roots.length ?? 0) === 0;
		if ((n || !this.#Yn()) && (this.libraryOpen = n), this.commandSession !== void 0) this.#L = this.commandSession, this.#R = this.configuration?.session.sessionGeneration ?? this.document?.revision ?? ``;
		else if (this.document === void 0) this.#L = void 0, this.#R = ``;
		else {
			let e = this.configuration?.session.sessionGeneration ?? this.document.revision, t = {
				document: this.document,
				sessionGeneration: e,
				sessionState: this.configuration?.session.sessionState ?? `editable`
			};
			this.configuration !== void 0 && (t.mode = resolveSessionMode(this.configuration.session));
			let n = this.configuration?.session.limits.maxHistoryEntries;
			n !== void 0 && (t.maximumHistoryEntries = n), this.#L = new StudioSession(t), this.#R = e;
		}
		this.#g = void 0, this.selectedNodeId = void 0, this.#A?.selectNode(void 0), this.#Nr();
	}
	#lt(e) {
		let t = this.#L;
		return t !== void 0 && permittedCommandTypes(t.mode).has(e);
	}
	#ut(e) {
		try {
			e.capture?.releasePointerCapture(e.pointerId);
		} catch {}
	}
	#dt(e, t) {
		let n = this.#L, r = this.document;
		if (n === void 0 || r === void 0 || !this.#lt(`studio.command/remove-binding`)) return;
		let i = {
			...this.#Y(r, n),
			payload: {
				nodeId: e.id,
				port: t
			},
			type: `studio.command/remove-binding`
		};
		this.#Hn(i) && this.#H(`studio.shell/announce-binding-removed`, { port: t });
	}
	#ft(e, t) {
		let n = this.#L, r = this.document;
		if (n === void 0 || r === void 0 || !this.#lt(`studio.command/reset-inherited-property`) || Object.keys(e.responsive?.[t] ?? {}).length === 0) return;
		let i = {
			...this.#Y(r, n),
			payload: {
				nodeId: e.id,
				property: t
			},
			type: `studio.command/reset-inherited-property`
		};
		this.#Hn(i) && this.#H(`studio.shell/announce-inheritance-reset`, { property: t });
	}
	#pt() {
		let e = this.document?.roots;
		if (e === void 0 || this.selectedNodeId === void 0) return A$9;
		let n = findAncestry(e, this.selectedNodeId);
		return n.length === 0 ? A$9 : b$14`
      <nav class="breadcrumb" aria-label=${this.#Pr(`studio.shell/breadcrumb-label`)}>
        <ol>
          ${n.map((e, r) => r === n.length - 1 ? b$14`<li>
                  <span class="breadcrumb-current" aria-current="true">
                    ${this.#Fe(e)}
                  </span>
                </li>` : b$14`<li>
                  <button
                    type="button"
                    class="breadcrumb-entry"
                    data-node-id=${e.id}
                    @click=${() => {
			this.#Un(e.id);
		}}
                  >
                    ${this.#Fe(e)}
                  </button>
                </li>`)}
        </ol>
      </nav>
    `;
	}
	#mt(e) {
		let n = this.#oe(e), r = Object.entries(e.slots);
		return b$14`
      <li>
        <button
          type="button"
          class="canvas-chip"
          data-node-id=${e.id}
          aria-pressed=${this.selectedNodeId === e.id ? `true` : `false`}
          @click=${() => {
			this.#Un(e.id);
		}}
          @pointerdown=${(t) => {
			this.#ze(t, e);
		}}
        >
          ${n === void 0 ? e.type : Q(n.label)}
        </button>
        ${r.map(([e, n]) => b$14`
            <section class="node-children" aria-label=${e}>
              <ul class="tree">
                ${n.map((e) => this.#mt(e))}
              </ul>
            </section>
          `)}
      </li>
    `;
	}
	#ht() {
		if (this.paletteOpen !== !0) return A$9;
		let e = this.#re();
		return b$14`
      <section
        class="command-palette"
        aria-label=${this.#Pr(`studio.shell/command-palette-label`)}
      >
        <input
          type="text"
          aria-label=${this.#Pr(`studio.shell/command-palette-input-label`)}
          .value=${this.paletteFilter ?? ``}
          @input=${(e) => {
			let t = e.currentTarget;
			t instanceof HTMLInputElement && (this.paletteFilter = t.value);
		}}
          @keydown=${(e) => {
			this.#Ge(e);
		}}
        />
        <p class="hint">${this.#Pr(`studio.shell/command-palette-hint`)}</p>
        ${e.length === 0 ? b$14`<p class="command-empty">${this.#Pr(`studio.shell/command-palette-empty`)}</p>` : b$14`
                <ul
                  class="command-results"
                  aria-label=${this.#Pr(`studio.shell/command-palette-results-label`)}
                >
                  ${e.map((e) => b$14`
                      <li>
                        <button
                          type="button"
                          class="command-entry"
                          data-command-id=${e.id}
                          ?disabled=${e.disabled}
                          @click=${() => {
			this.#Vn(e);
		}}
                          @keydown=${(e) => {
			this.#We(e);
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
	#gt(e) {
		let n = b$14`<span class="diagnostic-severity">
      ${this.#Pr(fe[e.severity])}
    </span>`, r = X(e), i = e.location?.nodeId;
		return b$14`
      <li data-diagnostic-code=${e.code}>
        ${i === void 0 ? b$14`<span class="diagnostic-text">${n} ${r}</span>` : b$14`
                <button
                  type="button"
                  class="diagnostic-entry"
                  data-node-id=${i}
                  @click=${() => {
			this.#Bn(i);
		}}
                >
                  ${n} ${r}
                </button>
              `}
      </li>
    `;
	}
	#_t() {
		let e = this.#g;
		return e?.active === !0 ? b$14`
      <p class="drop-indicator">
        ${this.#Pr(`studio.shell/drag-drop-position`, {
			count: String(e.order.length),
			label: e.label,
			position: String(e.targetIndex + 1)
		})}
      </p>
    ` : A$9;
	}
	#vt(e) {
		let n = this.#ue();
		return b$14`
      <h3 class="inspector-selection">${this.#Fe(e)}</h3>
      ${n ? b$14`<p class="hint inspector-read-only">${this.#Pr(`studio.shell/inspector-read-only`)}</p>` : A$9}
      ${this.#bt(e, n)}
      ${this.#St(e, n)}
      ${this.#yt(e, !this.#lt(`studio.command/set-property`))}
      ${this.#Rt(e, !this.#lt(`studio.command/batch`))}
      ${this.#zt(e, !this.#lt(`studio.command/set-property`))}
      ${this.#Wt(e, !this.#lt(`studio.command/set-size-role`))}
      ${this.#jt(e, !this.#lt(`studio.command/set-binding`))}
      <details class="inspector-advanced">
        <summary>${this.#Pr(`studio.shell/inspector-advanced`)}</summary>
        <p class="hint">${this.#Pr(`studio.shell/inspector-hint`)}</p>
        <dl>
          <div>
            <dt>${this.#Pr(`studio.shell/inspector-identifier`)}</dt>
            <dd>${e.id}</dd>
          </div>
          <div>
            <dt>${this.#Pr(`studio.shell/inspector-type`)}</dt>
            <dd>${e.type}@${e.version}</dd>
          </div>
        </dl>
        ${this.#Kt(e, !this.#lt(`studio.command/set-property`))}
        ${this.#Bt(e, !this.#lt(`studio.command/set-binding`))}
        ${this.#Gt(e, !this.#lt(`studio.command/set-property`))}
      </details>
    `;
	}
	#yt(e, n) {
		let i = this.#oe(e), a = i?.propertySchema.properties, o = this.authoringControlRegistry ?? this.#l, s = typeof a == `object` && a && !Array.isArray(a) ? a : {};
		return b$14`<section class="scalar-properties">
      ${(i?.propertyControls ?? []).filter((e) => !o.supports(e.control)).map((t) => {
			let i = s[t.property];
			if (!isScalarControlSchema(i)) return A$9;
			let a = this.#Xe(), o = a === void 0 ? e.properties[t.property] : e.responsive?.[t.property]?.[a.id] ?? e.properties[t.property];
			return renderScalarControl({
				key: `property:` + t.property,
				label: t.label === void 0 ? t.property.replaceAll(`-`, ` `) : Q(t.label),
				schema: i,
				value: o,
				readOnly: n,
				onChange: (n) => {
					this.#Or(e, t.property, n, a);
				}
			});
		})}
    </section>`;
	}
	#bt(e, n) {
		return b$14`<section class="scalar-ports">
      ${(this.#oe(e)?.ports ?? []).map((t) => {
			let i = t.authoring?.control;
			if (t.multiple || ![
				`studio.control/single-line-text`,
				`studio.control/multi-line-text`,
				`studio.control/switch`,
				`studio.control/number`,
				`studio.control/integer`
			].includes(i ?? ``)) return A$9;
			let a = e.bindings[t.id], o = a?.source.kind === `entry-field` ? a.source : void 0, s = o !== void 0 && this.#xt(o.fieldPath), c = o ? this.entryValues?.read(o.fieldPath) : a?.source.kind === `static-value` ? a.source.value : void 0, l = { type: t.valueType === `boolean` ? `boolean` : t.valueType === `integer` ? `integer` : t.valueType === `number` ? `number` : `string` };
			return renderScalarControl({
				key: `port:` + t.id,
				label: Q(t.label),
				schema: l,
				value: c,
				multiline: i === `studio.control/multi-line-text`,
				readOnly: n || t.authoring?.readOnly === !0 || a !== void 0 && a.source.kind !== `static-value` && !s || !o && !this.#lt(`studio.command/set-binding`),
				onChange: (n) => {
					this.#Et(e, t.id, n);
				}
			});
		})}
    </section>`;
	}
	#xt(e) {
		if (this.entryValues === void 0 || this.#ue()) return !1;
		let t = this.contentModel?.fields, n;
		for (let r of e) {
			if (n = t?.find((e) => e.id === r), n === void 0 || n.authoring?.readOnly === !0 || n.authoring?.hidden === !0) return !1;
			t = n.fields;
		}
		return n !== void 0;
	}
	#St(e, n) {
		let i = this.#Ct(e, n);
		return i.length === 0 ? A$9 : b$14`
      <section class="inspector-section inspector-authoring" aria-label="Studio authoring controls">
        <h3>Authoring</h3>
        <ul class="inspector-rows">
          ${i.map((e) => b$14`
              <li
                class="inspector-authoring-row"
                data-authoring-kind=${e.kind}
                data-authoring-name=${e.name}
              >
                <span class="inspector-name">${e.label}</span>
                <div
                  class="inspector-authoring-control"
                  data-authoring-key=${e.key}
                  data-authoring-control=${e.control}
                ></div>
              </li>
            `)}
        </ul>
      </section>
    `;
	}
	#Ct(e, t) {
		let n = this.#oe(e);
		if (n === void 0) return [];
		let r = this.authoringControlRegistry ?? this.#l, i = [];
		for (let a of n.propertyControls ?? []) {
			if (!r.supports(a.control)) continue;
			let n = a.control === STUDIO_AUTHORING_CONTROL_IDS.scopedCss ? K(a.control) : e.properties[a.property] ?? (G(a.control) ? K(a.control) : void 0);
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
			let o = e.bindings[a.id], s = o?.source.kind === `entry-field` && this.entryValues !== void 0 ? this.entryValues.read(o.source.fieldPath) : o?.source.kind === `static-value` ? o.source.value : G(n.control) ? K(n.control) : void 0;
			i.push({
				...o === void 0 ? {} : { binding: o },
				control: n.control,
				key: `${e.id}:port:${a.id}`,
				kind: `port`,
				label: Q(a.label) || a.id,
				name: a.id,
				nodeId: e.id,
				...n.profile === void 0 ? {} : { profile: n.profile },
				readOnly: t || n.readOnly === !0 || o !== void 0 && o.source.kind !== `static-value` && !(o.source.kind === `entry-field` && this.#xt(o.source.fieldPath)),
				value: s
			});
		}
		return i;
	}
	async #wt() {
		if (!this.isConnected || this.shadowRoot === null) {
			this.#At();
			return;
		}
		let e = this.document === void 0 || this.selectedNodeId === void 0 ? void 0 : this.#X(this.selectedNodeId), t = e === void 0 ? [] : this.#Ct(e, this.#ue()), n = /* @__PURE__ */ new Map();
		for (let e of this.shadowRoot.querySelectorAll(`[data-authoring-key]`)) {
			let t = e.dataset.authoringKey;
			t !== void 0 && n.set(t, e);
		}
		let r = new Set(t.map((e) => e.key));
		for (let [e, t] of this.#o) r.has(e) && n.get(e) === t.holder || this.#kt(e, t);
		for (let e of [...this.#c.keys()]) r.has(e) || this.#c.delete(e);
		let i = this.authoringControlRegistry ?? this.#l;
		for (let e of t) {
			let t = n.get(e.key);
			if (t === void 0) continue;
			let r = q(e), a = this.#o.get(e.key);
			if (a?.holder === t && a.signature === r) continue;
			let o = a !== void 0 && this.shadowRoot.activeElement !== null && a.holder.contains(this.shadowRoot.activeElement);
			a !== void 0 && this.#kt(e.key, a), t.replaceChildren();
			try {
				let n = {
					...e.binding === void 0 ? {} : { binding: e.binding },
					holder: t,
					onChange: (t) => {
						this.#Tt(e, t);
					},
					...e.profile === void 0 ? {} : { profile: e.profile },
					readOnly: e.readOnly,
					usage: `studio.media/content`,
					value: structuredClone(e.value)
				}, a = await i.mount(e.control, n), s = this.#X(e.nodeId), c = s ? this.#Ct(s, this.#ue()).find((t) => t.key === e.key) : void 0;
				if (!t.isConnected || c === void 0 || q(c) !== r) {
					a.destroy();
					continue;
				}
				this.#o.set(e.key, {
					handle: a,
					holder: t,
					signature: r
				}), this.#Ot(e.key, void 0), o && a.focus();
			} catch (n) {
				t.replaceChildren(document.createTextNode(n instanceof Error ? `Control unavailable: ${n.message}` : `Control unavailable.`)), this.#Ot(e.key, {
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
	#Tt(e, t) {
		let n = this.#X(e.nodeId);
		if (n === void 0 || e.readOnly) return;
		if (!t.valid) {
			this.#Ot(e.key, {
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
		let r;
		if (e.kind === `property`) {
			let i = Y(t.value);
			if (i === void 0) {
				this.#Dt(e, n.id);
				return;
			}
			e.control === STUDIO_AUTHORING_CONTROL_IDS.scopedCss ? (this.dispatchEvent(new CustomEvent(`studio-scoped-style-change`, {
				bubbles: !0,
				composed: !0,
				detail: {
					nodeId: n.id,
					value: i
				}
			})), r = !0) : r = this.#Or(n, e.name, i, void 0);
		} else r = this.#Et(n, e.name, t.value);
		if (!r) return;
		this.#Ot(e.key, void 0);
		let i = this.#X(n.id), a = i ? this.#Ct(i, this.#ue()).find((t) => t.key === e.key) : void 0, o = this.#o.get(e.key);
		o !== void 0 && a !== void 0 && (o.signature = q(a));
	}
	#Et(e, t, n) {
		let r = e.bindings[t];
		if (r?.source.kind === `entry-field`) {
			let e = Y(n);
			if (e === void 0 || !this.#xt(r.source.fieldPath)) return !1;
			try {
				return this.entryValues?.write(r.source.fieldPath, e), !0;
			} catch (e) {
				return this.#H(`studio.shell/announce-command-failed`, { message: e instanceof Error ? e.message : String(e) }), !1;
			}
		}
		if (r !== void 0 && r.source.kind !== `static-value`) return !1;
		if (n === void 0) return r === void 0 || (this.#dt(e, t), this.#X(e.id)?.bindings[t] === void 0);
		let i = Y(n);
		if (i === void 0) return !1;
		let a = this.#L, o = this.document;
		if (a === void 0 || o === void 0 || !this.#lt(`studio.command/set-binding`)) return !1;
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
			...this.#Y(o, a),
			payload: {
				binding: s,
				nodeId: e.id,
				port: t
			},
			type: `studio.command/set-binding`
		};
		return this.#Hn(c) ? (this.#H(`studio.shell/announce-binding-set`, { port: t }), !0) : !1;
	}
	#Dt(e, t) {
		this.#Ot(e.key, {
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
	#Ot(e, t) {
		let n = this.#c.get(e);
		if (t === void 0) {
			if (n === void 0) return;
			this.#c.delete(e), this.requestUpdate();
		} else (n?.code !== t.code || n.message.defaultMessage !== t.message.defaultMessage) && (this.#c.set(e, t), this.requestUpdate());
	}
	#kt(e, t) {
		try {
			t.handle.destroy();
		} catch {}
		this.#o.delete(e);
	}
	#At() {
		for (let [e, t] of this.#o) this.#kt(e, t);
		this.#c.clear();
	}
	#jt(e, n) {
		let i = this.#Mt(e, n);
		if (i.length === 0) return A$9;
		let a = this.resourceSearchService !== void 0 && this.#Tr();
		return b$14`
      <section class="inspector-section inspector-resource-bindings" aria-label="Resource bindings">
        <h3>Resources</h3>
        <ul class="inspector-rows">
          ${i.map((e) => b$14`
              <li class="inspector-row" data-resource-port=${e.port}>
                <span class="inspector-name">${e.label}</span>
                ${a ? b$14`<div
                        class="inspector-resource-control"
                        data-resource-authoring-key=${e.key}
                      ></div>` : b$14`<p class="inspector-binding-status resource-browser-unavailable">
                        Resource browsing is unavailable in this
                        session.${e.binding === void 0 ? `` : ` The stored ${e.binding.source.kind} binding remains unchanged.`}
                      </p>`}
              </li>
            `)}
        </ul>
      </section>
    `;
	}
	#Mt(e, t) {
		let n = this.#oe(e);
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
	#Nt() {
		let e = this.resourceSearchService;
		if (!this.isConnected || this.shadowRoot === null || e === void 0 || !this.#Tr()) {
			this.#Lt();
			return;
		}
		let t = this.document === void 0 || this.selectedNodeId === void 0 ? void 0 : this.#X(this.selectedNodeId), n = t === void 0 ? [] : this.#Mt(t, this.#ue()), r = /* @__PURE__ */ new Map();
		for (let e of this.shadowRoot.querySelectorAll(`[data-resource-authoring-key]`)) {
			let t = e.dataset.resourceAuthoringKey;
			t !== void 0 && r.set(t, e);
		}
		let i = new Set(n.map((e) => e.key));
		for (let [e, t] of this.#I) i.has(e) && r.get(e) === t.holder || this.#It(e, t);
		let a = !1;
		for (let e of [...this.#c.keys()]) e.startsWith(`resource:`) && !i.has(e) && (this.#c.delete(e), a = !0);
		a && this.requestUpdate();
		for (let t of n) {
			let n = r.get(t.key);
			if (n === void 0) continue;
			let i = J(t), a = this.#I.get(t.key);
			if (a?.holder === n && a.signature === i) continue;
			let o = a !== void 0 && this.shadowRoot.activeElement !== null && a.holder.contains(this.shadowRoot.activeElement);
			a !== void 0 && this.#It(t.key, a), n.replaceChildren();
			try {
				let r = mountStudioResourceBindingControl({
					...t.binding === void 0 ? {} : { binding: t.binding },
					holder: n,
					label: t.label,
					multiple: t.multiple,
					onChange: (e) => this.#Pt(t, e),
					readOnly: t.readOnly,
					service: e
				}), a = this.#X(t.nodeId), s = a ? this.#Mt(a, this.#ue()).find((e) => e.key === t.key) : void 0;
				if (!n.isConnected || s === void 0 || J(s) !== i) {
					r.destroy();
					continue;
				}
				this.#I.set(t.key, {
					handle: r,
					holder: n,
					signature: i
				}), this.#Ot(t.key, void 0), o && r.focus();
			} catch {
				n.replaceChildren(document.createTextNode(`Resource browser is unavailable.`)), this.#Ot(t.key, {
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
	#Pt(e, t) {
		let n = this.#X(e.nodeId);
		if (n === void 0 || e.readOnly) return;
		let r = this.#Mt(n, this.#ue()).find((t) => t.key === e.key);
		if (r === void 0 || r.readOnly) return;
		let i;
		if (t.source === void 0) {
			if (n.bindings[e.port] === void 0) return;
			this.#dt(n, e.port), i = this.#X(n.id)?.bindings[e.port] === void 0;
		} else i = this.#Ft(n, e.port, t.source);
		if (!i) return;
		this.#Ot(e.key, void 0);
		let a = this.#X(n.id), o = a ? this.#Mt(a, this.#ue()).find((t) => t.key === e.key) : void 0, s = this.#I.get(e.key);
		s !== void 0 && o !== void 0 && (s.signature = J(o));
	}
	#Ft(e, t, n) {
		if (!isStudioResourceReference(n)) return !1;
		let r = e.bindings[t];
		if (r !== void 0 && r.source.kind !== `resource-reference`) return !1;
		let i = this.#L, a = this.document;
		if (i === void 0 || a === void 0 || !this.#lt(`studio.command/set-binding`)) return !1;
		let o = {
			onError: `error`,
			onNull: `empty`,
			source: structuredClone(n),
			transforms: []
		}, s = {
			...this.#Y(a, i),
			payload: {
				binding: o,
				nodeId: e.id,
				port: t
			},
			type: `studio.command/set-binding`
		};
		return this.#Hn(s) ? (this.#H(`studio.shell/announce-binding-set`, { port: t }), !0) : !1;
	}
	#It(e, t) {
		try {
			t.handle.destroy();
		} catch {}
		this.#I.delete(e);
	}
	#Lt() {
		for (let [e, t] of this.#I) this.#It(e, t);
		let e = !1;
		for (let t of [...this.#c.keys()]) t.startsWith(`resource:`) && (this.#c.delete(t), e = !0);
		e && this.isConnected && this.requestUpdate();
	}
	#Rt(e, n) {
		let i = this.theme;
		if (i === void 0) return A$9;
		let a = i.recipes.filter((t) => t.blockType === e.type);
		if (a.length === 0) return A$9;
		let o = e.properties[RECIPE_MARKER_PROPERTY];
		return b$14`
      <section
        class="inspector-section inspector-recipes"
        aria-label=${this.#Pr(`studio.shell/inspector-recipes-heading`)}
      >
        <h3>${this.#Pr(`studio.shell/inspector-recipes-heading`)}</h3>
        <label class="inspector-row">
          <span class="inspector-name">${this.#Pr(`studio.shell/inspector-recipe-label`)}</span>
          <select
            class="inspector-recipe-select"
            data-current-value=${typeof o == `string` ? o : ``}
            ?disabled=${n}
            @change=${(t) => {
			let n = t.currentTarget;
			n instanceof HTMLSelectElement && n.value !== `` && this.#Qe(e, n.value);
		}}
          >
            <option value="" disabled .selected=${typeof o != `string`}>
              ${this.#Pr(`studio.shell/inspector-recipe-placeholder`)}
            </option>
            ${a.map((e) => b$14`
                <option value=${e.id} .selected=${o === e.id}>
                  ${Q(e.label)}
                </option>
              `)}
          </select>
        </label>
      </section>
    `;
	}
	#zt(e, n) {
		let i = this.#oe(e), a = this.#Ye();
		if (i === void 0 || a === void 0) return A$9;
		let o = i.themeControls.map((e) => a.find((t) => t.id === e)).filter((e) => e !== void 0);
		if (o.length === 0) return A$9;
		let s = this.#Xe();
		return b$14`
      <section
        class="inspector-section inspector-design"
        aria-label=${this.#Pr(`studio.shell/inspector-design-heading`)}
      >
        <h3>${this.#Pr(`studio.shell/inspector-design-heading`)}</h3>
        <ul class="inspector-rows">
          ${o.map((r) => {
			let a = this.#Ze(i, r), o = e.properties[a], c = s === void 0 ? void 0 : e.responsive?.[a]?.[s.id], l = c ?? o;
			return b$14`
              <li class="inspector-row" data-control=${r.id}>
                <label class="inspector-name" for=${`design-${e.id}-${r.id}`}>
                  ${Q(r.label)}
                </label>
                <span class="inspector-provenance">
                  ${s === void 0 ? this.#Pr(`studio.shell/inspector-provenance-base`) : c === void 0 ? this.#Pr(`studio.shell/inspector-provenance-inherited`, { value: JSON.stringify(o) }) : this.#Pr(`studio.shell/inspector-provenance-overridden`, {
				value: JSON.stringify(c),
				viewport: Q(s.label)
			})}
                </span>
                <select
                  id=${`design-${e.id}-${r.id}`}
                  class="inspector-design-select"
                  data-current-value=${typeof l == `string` ? l : ``}
                  data-property=${a}
                  ?disabled=${n}
                  @change=${(t) => {
				let n = t.currentTarget;
				n instanceof HTMLSelectElement && n.value !== `` && this.#Or(e, a, n.value, s);
			}}
                >
                  <option value="" disabled .selected=${typeof l != `string`}>
                    ${this.#Pr(`studio.shell/inspector-design-placeholder`)}
                  </option>
                  ${r.choices.map((e) => b$14`
                      <option value=${e.id} .selected=${l === e.id}>
                        ${Q(e.label)}
                      </option>
                    `)}
                </select>
                <button
                  type="button"
                  class="inspector-design-unset"
                  data-property=${a}
                  ?disabled=${n || (s === void 0 ? o : c) === void 0}
                  @click=${() => {
				this.#Ir(e, a, s);
			}}
                >
                  ${this.#Pr(`studio.shell/inspector-design-unset`)}
                </button>
              </li>
            `;
		})}
        </ul>
      </section>
    `;
	}
	#Bt(e, n) {
		let r = this.#f?.nodes.find((t) => t.nodeId === e.id);
		if (r === void 0) return this.#wr() ? b$14`
          <section
            class="inspector-section inspector-bindings"
            aria-label=${this.#Pr(`studio.shell/inspector-bindings-heading`)}
          >
            <h3>${this.#Pr(`studio.shell/inspector-bindings-heading`)}</h3>
            <p class="inspector-empty inspector-binding-model-unavailable">
              ${this.#Pr(`studio.shell/inspector-binding-model-unavailable`)}
            </p>
          </section>
        ` : this.#Ut(e, n);
		let i = !this.#f?.diagnostics.some((e) => e.code.startsWith(`studio.binding/model-`)), a = new Set((this.#oe(e)?.ports ?? []).filter((e) => e.valueType === `resource`).map((e) => e.id)), o = r.ports.filter((e) => !a.has(e.port));
		return b$14`
      <section
        class="inspector-section inspector-bindings"
        aria-label=${this.#Pr(`studio.shell/inspector-bindings-heading`)}
      >
        <h3>${this.#Pr(`studio.shell/inspector-bindings-heading`)}</h3>
        <p class="hint inspector-binding-model">
          ${this.#Pr(`studio.shell/inspector-binding-model`, { model: `${this.contentModel?.id ?? ``}@${this.contentModel?.version ?? ``}#${this.contentModel?.revision ?? ``}` })}
        </p>
        ${i ? o.length === 0 ? b$14`<p class="inspector-empty">
                  ${this.#Pr(`studio.shell/inspector-bindings-empty`)}
                </p>` : b$14`<ul class="inspector-rows">
                  ${o.map((t) => this.#Vt(e, t, n))}
                </ul>` : b$14`<p class="inspector-empty inspector-binding-model-mismatch">
                ${this.#Pr(`studio.shell/inspector-binding-model-mismatch`)}
              </p>`}
      </section>
    `;
	}
	#Vt(e, n, i) {
		let a = this.#oe(e)?.ports.find((e) => e.id === n.port), o = n.boundFieldPath, s = o === void 0 ? `` : JSON.stringify(o), c = n.candidates.find((e) => JSON.stringify(e.fieldPath) === s), l = a === void 0 ? n.port : Q(a.label);
		return b$14`
      <li class="inspector-row inspector-binding-model" data-port=${n.port}>
        <label class="inspector-name" for=${`binding-${e.id}-${n.port}`}>
          ${l}
          ${n.required === !0 ? this.#Pr(`studio.shell/inspector-binding-required`) : A$9}
        </label>
        ${n.valueType === void 0 ? A$9 : b$14`<span class="inspector-binding-status">
                ${this.#Pr(`studio.shell/inspector-binding-accepts`, {
			cardinality: n.multiple === !0 ? `many` : `one`,
			"value-type": n.valueType
		})}
              </span>`}
        ${n.status === `non-field-source` ? b$14`<span class="inspector-binding-status">
                ${this.#Pr(`studio.shell/inspector-binding-non-field-source`)}
              </span>` : n.status === `invalid` ? b$14`<span class="inspector-binding-status">
                  ${this.#Pr(`studio.shell/inspector-binding-invalid`)}
                </span>` : A$9}
        <select
          id=${`binding-${e.id}-${n.port}`}
          class="inspector-binding-field"
          data-port=${n.port}
          data-current-value=${s}
          data-authoring-control=${c?.control ?? A$9}
          ?disabled=${i || n.valueType === void 0 || n.candidates.length === 0}
          @change=${(t) => {
			let r = t.currentTarget;
			if (!(r instanceof HTMLSelectElement) || r.value === ``) return;
			let i = n.candidates.find((e) => JSON.stringify(e.fieldPath) === r.value);
			i !== void 0 && this.#Er(e, n.port, i);
		}}
        >
          <option value="" .selected=${c === void 0}>
            ${n.candidates.length === 0 ? this.#Pr(`studio.shell/inspector-binding-no-compatible-fields`) : this.#Pr(`studio.shell/inspector-binding-field-placeholder`)}
          </option>
          ${n.candidates.map((e) => b$14`
              <option
                value=${JSON.stringify(e.fieldPath)}
                data-authoring-control=${e.control ?? A$9}
                .selected=${JSON.stringify(e.fieldPath) === s}
              >
                ${Q(e.label)} (${e.fieldPath.join(`.`)})
              </option>
            `)}
        </select>
        ${o === void 0 ? A$9 : b$14`<code class="inspector-binding-path">${o.join(`.`)}</code>`}
        ${c === void 0 ? A$9 : this.#Ht(c)}
        ${n.binding === void 0 ? A$9 : b$14`<button
                type="button"
                class="inspector-binding-remove"
                data-port=${n.port}
                aria-label=${this.#Pr(`studio.shell/inspector-remove-binding-label`, { port: n.port })}
                ?disabled=${i}
                @click=${() => {
			this.#dt(e, n.port);
		}}
              >
                ${this.#Pr(`studio.shell/inspector-remove-binding`)}
              </button>`}
      </li>
    `;
	}
	#Ht(e) {
		let n = this.#Cr(e.fieldPath), i = e.control;
		if (n === void 0 || i === void 0) return b$14`<div class="inspector-binding-control">
        <span class="inspector-binding-status">
          ${this.#Pr(`studio.shell/inspector-binding-control-undeclared`)}
        </span>
      </div>`;
		let a = Q(n.label), o = this.#Pr(`studio.shell/inspector-binding-control-label`, {
			control: i,
			field: a
		}), s;
		switch (i) {
			case `studio.control/date`:
				s = b$14`<input type="date" aria-label=${o} disabled />`;
				break;
			case `studio.control/date-time`:
				s = b$14`<input type="datetime-local" aria-label=${o} disabled />`;
				break;
			case `studio.control/number`:
				s = b$14`<input type="number" aria-label=${o} disabled />`;
				break;
			case `studio.control/select`:
				s = b$14`<select aria-label=${o} disabled>
          <option>${this.#Pr(`studio.shell/inspector-binding-control-preview`)}</option>
          ${(n.enumValues ?? []).map((e) => b$14`<option value=${e.value}>${Q(e.label)}</option>`)}
        </select>`;
				break;
			case `studio.control/switch`:
				s = b$14`<input type="checkbox" aria-label=${o} disabled />`;
				break;
			case `studio.control/multi-line-text`:
				s = b$14`<textarea aria-label=${o} disabled></textarea>`;
				break;
			case `studio.control/single-line-text`:
				s = b$14`<input
          type="text"
          aria-label=${o}
          placeholder=${n.authoring?.placeholder === void 0 ? A$9 : Q(n.authoring.placeholder)}
          disabled
        />`;
				break;
			default: s = b$14`<span class="inspector-binding-status">
          ${this.#Pr(`studio.shell/inspector-binding-control-unavailable`, { control: i })}
        </span>`;
		}
		return b$14`<div
      class="inspector-binding-control"
      data-authoring-control=${i}
      aria-label=${o}
    >
      <span class="inspector-binding-status">${i}</span>
      ${s}
    </div>`;
	}
	#Ut(e, n) {
		let i = this.#oe(e)?.ports ?? [], a = new Set(i.filter((e) => e.valueType === `resource`).map((e) => e.id)), o = Object.entries(e.bindings).filter(([e]) => !a.has(e)), s = i.length === 0 || i.some((e) => e.valueType !== `resource`);
		return b$14`
      <section
        class="inspector-section inspector-bindings"
        aria-label=${this.#Pr(`studio.shell/inspector-bindings-heading`)}
      >
        <h3>${this.#Pr(`studio.shell/inspector-bindings-heading`)}</h3>
        ${o.length === 0 ? b$14`<p class="inspector-empty">
                ${this.#Pr(`studio.shell/inspector-bindings-empty`)}
              </p>` : b$14`
                <ul class="inspector-rows">
                  ${o.map(([r, i]) => b$14`
                      <li class="inspector-row">
                        <span class="inspector-name">${r}</span>
                        <code class="inspector-binding-value">${JSON.stringify(i)}</code>
                        <button
                          type="button"
                          class="inspector-binding-remove"
                          data-port=${r}
                          aria-label=${this.#Pr(`studio.shell/inspector-remove-binding-label`, { port: r })}
                          ?disabled=${n}
                          @click=${() => {
			this.#dt(e, r);
		}}
                        >
                          ${this.#Pr(`studio.shell/inspector-remove-binding`)}
                        </button>
                      </li>
                    `)}
                </ul>
              `}
        ${s ? b$14`<div class="inspector-row inspector-set-binding-form">
                <input
                  type="text"
                  class="inspector-binding-port"
                  aria-label=${this.#Pr(`studio.shell/inspector-binding-port-label`)}
                  ?disabled=${n}
                />
                <input
                  type="text"
                  class="inspector-binding-value-input"
                  aria-label=${this.#Pr(`studio.shell/inspector-binding-value-label`)}
                  ?disabled=${n}
                />
                <button
                  type="button"
                  class="inspector-binding-set"
                  ?disabled=${n}
                  @click=${() => {
			this.#Dr(e);
		}}
                >
                  ${this.#Pr(`studio.shell/inspector-set-binding`)}
                </button>
              </div>` : A$9}
      </section>
    `;
	}
	#Wt(e, n) {
		let i = this.#jr();
		return b$14`
      <section
        class="inspector-section inspector-layout"
        aria-label=${this.#Pr(`studio.shell/inspector-layout-heading`)}
      >
        <h3>${this.#Pr(`studio.shell/inspector-layout-heading`)}</h3>
        ${i?.length === 0 ? b$14`<p class="inspector-empty layout-no-roles">
                ${this.#Pr(`studio.shell/inspector-layout-no-roles`)}
              </p>` : b$14`
                ${i === void 0 ? b$14`<p class="hint layout-fallback-hint">
                        ${this.#Pr(`studio.shell/inspector-layout-fallback-hint`)}
                      </p>` : A$9}
                <ul class="inspector-rows">
                  ${U.map((t) => this.#qt(e, t, i, n))}
                </ul>
              `}
      </section>
    `;
	}
	#Gt(e, n) {
		let i = this.activeViewport;
		if (i === void 0) return A$9;
		let a = Q(i.label), o = [];
		for (let [t, n] of Object.entries(e.properties)) o.push({
			base: n,
			override: e.responsive?.[t]?.[i.id],
			property: t
		});
		for (let [t, n] of Object.entries(e.responsive ?? {})) {
			if (Object.hasOwn(e.properties, t)) continue;
			let r = n[i.id];
			r !== void 0 && o.push({
				base: void 0,
				override: r,
				property: t
			});
		}
		return b$14`
      <section
        class="inspector-section inspector-overrides"
        aria-label=${this.#Pr(`studio.shell/inspector-overrides-heading`, { viewport: a })}
      >
        <h3>
          ${this.#Pr(`studio.shell/inspector-overrides-heading`, { viewport: a })}
        </h3>
        ${o.length === 0 ? b$14`<p class="inspector-empty">
                ${this.#Pr(`studio.shell/inspector-overrides-empty`, { viewport: a })}
              </p>` : b$14`
                <ul class="inspector-rows">
                  ${o.map(({ base: r, override: o, property: s }) => o === void 0 ? b$14`
                          <li class="inspector-row inspector-inherited" data-property=${s}>
                            <span class="inspector-name">${s}</span>
                            <span class="inspector-provenance">
                              ${this.#Pr(`studio.shell/inspector-provenance-inherited`, { value: JSON.stringify(r) })}
                            </span>
                            <button
                              type="button"
                              class="inspector-inheritance-reset"
                              data-property=${s}
                              ?disabled=${n || !this.#lt(`studio.command/reset-inherited-property`) || Object.keys(e.responsive?.[s] ?? {}).length === 0}
                              @click=${() => {
			this.#ft(e, s);
		}}
                            >
                              ${this.#Pr(`studio.shell/inspector-reset-inheritance`)}
                            </button>
                          </li>
                        ` : b$14`
                          <li class="inspector-row">
                            <span class="inspector-name">${s}</span>
                            <span class="inspector-provenance">
                              ${this.#Pr(`studio.shell/inspector-provenance-overridden`, {
			value: JSON.stringify(o),
			viewport: a
		})}
                            </span>
                            <input
                              type="text"
                              class="inspector-override-input"
                              data-property=${s}
                              aria-label=${this.#Pr(`studio.shell/inspector-override-value-label`, {
			property: s,
			viewport: a
		})}
                              .value=${JSON.stringify(o)}
                              ?disabled=${n}
                              @keydown=${(t) => {
			this.#Be(t, e, s, i);
		}}
                            />
                            <button
                              type="button"
                              class="inspector-override-remove"
                              data-property=${s}
                              aria-label=${this.#Pr(`studio.shell/inspector-remove-override-label`, {
			property: s,
			viewport: a
		})}
                              ?disabled=${n}
                              @click=${() => {
			this.#Ir(e, s, i);
		}}
                            >
                              ${this.#Pr(`studio.shell/inspector-remove-override`)}
                            </button>
                            <button
                              type="button"
                              class="inspector-inheritance-reset"
                              data-property=${s}
                              ?disabled=${n || !this.#lt(`studio.command/reset-inherited-property`)}
                              @click=${() => {
			this.#ft(e, s);
		}}
                            >
                              ${this.#Pr(`studio.shell/inspector-reset-inheritance`)}
                            </button>
                          </li>
                        `)}
                </ul>
              `}
        <div class="inspector-row inspector-add-override-form">
          <input
            type="text"
            class="inspector-add-override-name"
            aria-label=${this.#Pr(`studio.shell/inspector-add-override-name-label`)}
            ?disabled=${n}
          />
          <input
            type="text"
            class="inspector-add-override-value"
            aria-label=${this.#Pr(`studio.shell/inspector-add-override-value-label`)}
            ?disabled=${n}
          />
          <button
            type="button"
            class="inspector-add-override-submit"
            ?disabled=${n}
            @click=${() => {
			this.#B(e, i);
		}}
          >
            ${this.#Pr(`studio.shell/inspector-add-override`)}
          </button>
        </div>
      </section>
    `;
	}
	#Kt(e, n) {
		let r = this.authoringControlRegistry ?? this.#l, i = new Set((this.#oe(e)?.propertyControls ?? []).filter((e) => r.supports(e.control)).map((e) => e.property)), a = Object.entries(e.properties).filter(([e]) => !i.has(e));
		return b$14`
      <section
        class="inspector-section inspector-properties"
        aria-label=${this.#Pr(`studio.shell/inspector-properties`)}
      >
        <h3>${this.#Pr(`studio.shell/inspector-properties`)}</h3>
        ${a.length === 0 ? b$14`<p class="inspector-empty">
                ${this.#Pr(`studio.shell/inspector-properties-empty`)}
              </p>` : b$14`
                <ul class="inspector-rows">
                  ${a.map(([r, i]) => b$14`
                      <li class="inspector-row">
                        <span class="inspector-name">${r}</span>
                        <span class="inspector-provenance">
                          ${this.#Pr(`studio.shell/inspector-provenance-base`)}
                        </span>
                        <input
                          type="text"
                          class="inspector-property-input"
                          data-property=${r}
                          aria-label=${this.#Pr(`studio.shell/inspector-property-value-label`, { property: r })}
                          .value=${JSON.stringify(i)}
                          ?disabled=${n}
                          @keydown=${(t) => {
			this.#Be(t, e, r, void 0);
		}}
                        />
                        <button
                          type="button"
                          class="inspector-property-unset"
                          data-property=${r}
                          aria-label=${this.#Pr(`studio.shell/inspector-unset-label`, { property: r })}
                          ?disabled=${n}
                          @click=${() => {
			this.#Ir(e, r, void 0);
		}}
                        >
                          ${this.#Pr(`studio.shell/inspector-unset`)}
                        </button>
                      </li>
                    `)}
                </ul>
              `}
        <div class="inspector-row inspector-add-property-form">
          <input
            type="text"
            class="inspector-add-property-name"
            aria-label=${this.#Pr(`studio.shell/inspector-add-property-name-label`)}
            ?disabled=${n}
          />
          <input
            type="text"
            class="inspector-add-property-value"
            aria-label=${this.#Pr(`studio.shell/inspector-add-property-value-label`)}
            ?disabled=${n}
          />
          <button
            type="button"
            class="inspector-add-property-submit"
            ?disabled=${n}
            @click=${() => {
			this.#V(e);
		}}
          >
            ${this.#Pr(`studio.shell/inspector-add-property`)}
          </button>
        </div>
      </section>
    `;
	}
	#qt(e, n, i, a) {
		let o = this.#G(n), s = e.sizeRoles?.[n], c = this.#Ar(), l = this.#W(e, n, c), u = c === void 0 ? void 0 : Q(c.label), d = u === void 0 ? this.#Pr(`studio.shell/inspector-layout-role-label-base`, { axis: o }) : this.#Pr(`studio.shell/inspector-layout-role-label-viewport`, {
			axis: o,
			viewport: u
		}), f = u === void 0 ? this.#Pr(`studio.shell/inspector-layout-unset-label-base`, { axis: o }) : this.#Pr(`studio.shell/inspector-layout-unset-label-viewport`, {
			axis: o,
			viewport: u
		});
		return b$14`
      <li class="inspector-row layout-axis" data-axis=${n}>
        <span class="inspector-name">${o}</span>
        <span class="inspector-provenance layout-base-state" data-axis=${n}>
          ${s === void 0 ? this.#Pr(`studio.shell/inspector-layout-base-none`) : this.#Pr(`studio.shell/inspector-layout-base-role`, { role: s })}
        </span>
        ${u === void 0 ? A$9 : b$14`
                <span class="inspector-provenance layout-viewport-state" data-axis=${n}>
                  ${l === void 0 ? s === void 0 ? this.#Pr(`studio.shell/inspector-provenance-inherited-none`) : this.#Pr(`studio.shell/inspector-provenance-inherited`, { value: s }) : this.#Pr(`studio.shell/inspector-provenance-overridden`, {
			value: l,
			viewport: u
		})}
                </span>
              `}
        ${i === void 0 ? b$14`
                <input
                  type="text"
                  class="layout-role-input"
                  data-axis=${n}
                  aria-label=${d}
                  .value=${l ?? ``}
                  ?disabled=${a}
                  @keydown=${(t) => {
			this.#He(t, e, n);
		}}
                />
              ` : b$14`
                <select
                  class="layout-role-select"
                  data-axis=${n}
                  data-role=${l ?? ``}
                  aria-label=${d}
                  ?disabled=${a}
                  @change=${(t) => {
			this.#Ve(t, e, n);
		}}
                >
                  <option value="" disabled ?selected=${l === void 0}>
                    ${this.#Pr(`studio.shell/inspector-layout-role-placeholder`)}
                  </option>
                  ${i.map((e) => b$14`
                      <option value=${e.id} ?selected=${l === e.id}>
                        ${Q(e.label)}
                      </option>
                    `)}
                </select>
              `}
        <button
          type="button"
          class="layout-role-unset"
          data-axis=${n}
          aria-label=${f}
          ?disabled=${a || l === void 0}
          @click=${() => {
			this.#Lr(e, n);
		}}
        >
          ${this.#Pr(`studio.shell/inspector-layout-unset`)}
        </button>
      </li>
    `;
	}
	#Jt(e) {
		let n = this.document?.roots ?? [], i = findOutlineLocation(n, e.id), a = !this.#fe(e, `studio.command/reorder-children`), o = i === void 0 || i.index === 0, s = i === void 0 || i.index === i.collection.length - 1, c = this.#Ae(e);
		return b$14`
      <div
        class="outline-controls"
        role="group"
        aria-label=${this.#Pr(`studio.shell/block-actions`)}
      >
        <button
          type="button"
          class="outline-move-up"
          ?disabled=${a || o}
          @click=${() => {
			this.#ke(e, -1);
		}}
        >
          ${this.#Pr(`studio.shell/move-up`)}
        </button>
        <button
          type="button"
          class="outline-move-down"
          ?disabled=${a || s}
          @click=${() => {
			this.#ke(e, 1);
		}}
        >
          ${this.#Pr(`studio.shell/move-down`)}
        </button>
        <button
          type="button"
          class="outline-duplicate"
          ?disabled=${!this.#fe(e, `studio.command/duplicate-node`)}
          @click=${() => {
			this.#te(e);
		}}
        >
          ${this.#Pr(`studio.shell/duplicate`)}
        </button>
        <button
          type="button"
          class="outline-delete"
          ?disabled=${!this.#fe(e, `studio.command/remove-node`)}
          @click=${() => {
			this.#Z(e);
		}}
        >
          ${this.#Pr(`studio.shell/delete`)}
        </button>
        <button
          type="button"
          class="outline-edit"
          @click=${() => {
			this.#An(e.id);
		}}
        >
          ${this.#Pr(`studio.shell/outline-edit`)}
        </button>
        ${hasListedChildren(e) ? b$14`<button
                type="button"
                class="outline-open"
                @click=${() => {
			this.#$n(e.id);
		}}
              >
                ${this.#Pr(`studio.shell/outline-open`)}
              </button>` : A$9}
        ${this.#Xt(`outline-add-before`, this.#Pr(`studio.shell/add-block-before`), this.#ve(beforeDestination(n, e.id)))}
        ${this.#Xt(`outline-add-after`, this.#Pr(`studio.shell/add-block-after`), this.#ve(afterDestination(n, e.id)))}
        ${(this.#oe(e)?.slots ?? []).map((t) => this.#Xt(`outline-add-into`, this.#Pr(`studio.shell/add-block-into`, { slot: Q(t.label) }), this.#be(e, t.id), t.id))}
        <label class="outline-move-destination-label">
          <span>${this.#Pr(`studio.shell/move-destination-label`)}</span>
          <select
            class="outline-move-destination"
            ?disabled=${c.length === 0}
            @change=${(t) => {
			let n = t.currentTarget;
			if (!(n instanceof HTMLSelectElement)) return;
			let r = c.find((e) => e.id === n.value);
			r !== void 0 && this.#Ne(e, r), n.value = ``;
		}}
          >
            <option value="" selected disabled>
              ${this.#Pr(`studio.shell/move-destination-placeholder`)}
            </option>
            ${c.map((e) => b$14`
                <option value=${e.id}>${e.label}</option>
              `)}
          </select>
        </label>
      </div>
    `;
	}
	#Yt(e) {
		let n = this.panelScopeId, r = this.hoveredNodeId;
		this.#x = r === void 0 || n === void 0 ? r : listedAncestorOf(e, n, r);
		let i = b$14`<p class="empty">${this.#Pr(`studio.shell/outline-empty`)}</p>`;
		if (n === void 0) {
			let n = b$14`<div class="outline-level-add">
        ${this.#Xt(`outline-add-page`, this.#Pr(`studio.shell/add-to-page`), this.#ye())}
      </div>`;
			return e.length === 0 ? b$14`${i}${n}` : b$14`<ul class="tree">
              ${e.map((e) => this.#en(e, { nested: !0 }))}
            </ul>
            ${n}`;
		}
		let a = findOutlineLocation(e, n)?.node;
		return a === void 0 || scopeChildren(e, n).length === 0 ? i : b$14`${levelSlots(a, this.#oe(a)).map(({ slot: e, children: t }) => this.#$t(a, e, t, !1, { add: !0 }))}`;
	}
	#Xt(e, n, i, a, o) {
		return b$14`<button
      type="button"
      class=${e}
      data-parent-id=${o ?? A$9}
      data-slot=${a ?? A$9}
      ?disabled=${i === void 0}
      @click=${() => {
			i !== void 0 && this.#fr(i);
		}}
    >
      <span class="add-glyph" aria-hidden="true">+</span>${n}
    </button>`;
	}
	#Zt(e) {
		return this.#x !== void 0 && this.#x === e.id;
	}
	#Qt(e) {
		if (e === `details`) {
			let e = this.inspectorMode === void 0 || this.inspectorMode === `blueprint`;
			return b$14`
        <div class="panel-header">
          ${e ? b$14`<button
                  type="button"
                  class="panel-back"
                  @click=${() => {
				this.#rr();
			}}
                >
                  <span class="panel-back-glyph" aria-hidden="true">&lsaquo;</span>
                  ${this.#Pr(`studio.shell/panel-back`)}
                </button>` : A$9}
          <h2>${this.#Pr(`studio.shell/inspector-heading`)}</h2>
        </div>
      `;
		}
		let n = this.document?.roots ?? [], i = this.panelScopeId === void 0 ? void 0 : findOutlineLocation(n, this.panelScopeId)?.node, a = b$14`<button
      type="button"
      class="add-blocks-toggle"
      aria-expanded=${this.libraryOpen ? `true` : `false`}
      aria-controls="library"
      @click=${() => {
			this.#dr();
		}}
    >
      ${this.#Pr(`studio.shell/add-blocks-toggle`)}
    </button>`;
		if (i === void 0) return b$14`
        <div class="panel-header">
          <h2>${this.#Pr(`studio.shell/outline-heading`)}</h2>
          ${a}
        </div>
      `;
		let o = parentScopeOf(n, i.id), s = o === void 0 ? void 0 : findOutlineLocation(n, o)?.node, c = s === void 0 ? this.#Pr(`studio.shell/panel-page`) : this.#Fe(s);
		return b$14`
      <div class="panel-header" data-scope=${i.id}>
        <button
          type="button"
          class="panel-back"
          @click=${() => {
			this.#er();
		}}
        >
          <span class="panel-back-glyph" aria-hidden="true">&lsaquo;</span>
          ${this.#Pr(`studio.shell/panel-back-to`, { label: c })}
        </button>
        ${a}
        <h2 class="outline-scope-heading">${this.#Fe(i)}</h2>
        <button
          type="button"
          class="outline-whole-tree"
          @click=${() => {
			this.#tr();
		}}
        >
          ${this.#Pr(`studio.shell/outline-whole-tree`)}
        </button>
      </div>
    `;
	}
	#$t(e, n, i, a, o = {}) {
		let s = this.#Mr(e, n);
		return b$14`
      <section class="node-children" aria-label=${s}>
        <span class="outline-slot-label">${s}</span>
        ${i.length === 0 ? A$9 : b$14`<ul class="tree">
                ${i.map((e) => this.#en(e, { nested: a }))}
              </ul>`}
        ${o.add === !0 ? b$14`<div class="outline-level-add">
                ${this.#Xt(`outline-add-into`, this.#Pr(`studio.shell/add-block-into`, { slot: this.#Ee(e, n) }), this.#be(e, n), n)}
              </div>` : A$9}
      </section>
    `;
	}
	#en(e, n) {
		let i = this.#oe(e), a = this.selectedNodeId === e.id, o = n.nested ? Object.entries(e.slots) : [];
		return b$14`
      <li>
        <button
          type="button"
          class="outline-entry"
          data-node-id=${e.id}
          data-hovered=${this.#Zt(e) ? `true` : `false`}
          aria-pressed=${a ? `true` : `false`}
          @click=${() => {
			this.#Un(e.id);
		}}
          @keydown=${(t) => {
			this.#Ue(t, e);
		}}
          @pointerenter=${() => {
			this.hoveredNodeId = e.id;
		}}
          @pointerleave=${() => {
			this.hoveredNodeId === e.id && (this.hoveredNodeId = void 0);
		}}
          @focus=${() => {
			this.focusedEntryNodeId = e.id;
		}}
          @blur=${() => {
			this.focusedEntryNodeId === e.id && (this.focusedEntryNodeId = void 0);
		}}
        >
          ${i === void 0 ? b$14`${e.type}
                  <span class="unresolved">${this.#Pr(`studio.shell/unresolved-block`)}</span>` : this.#Fe(e)}
        </button>
        ${a ? this.#Jt(e) : A$9}
        ${o.map(([t, n]) => n.length === 0 ? A$9 : this.#$t(e, t, n, !0))}
      </li>
    `;
	}
	#tn() {
		if (this.#hr()) return A$9;
		let e = this.#yr() && this.previewBinding !== void 0, n = e ? this.previewState ?? `connecting` : `unavailable`;
		return !e || n !== `current` || this.canvasGeometry === void 0 ? A$9 : b$14`
      <button
        type="button"
        class="canvas-edit-toggle"
        aria-pressed=${this.canvasDirectManipulation === !0 ? `true` : `false`}
        @click=${() => {
			this.canvasDirectManipulation = this.canvasDirectManipulation !== !0, !this.canvasDirectManipulation && this.#j !== void 0 && this.#K(), this.#H(`studio.shell/announce-canvas-mode`, { state: this.#Pr(this.canvasDirectManipulation ? `studio.shell/canvas-mode-editing` : `studio.shell/canvas-mode-interacting`) });
		}}
      >
        ${this.#Pr(`studio.shell/canvas-edit-toggle`)}
      </button>
    `;
	}
	#nn() {
		if (this.#hr()) return this.#gr();
		let e = this.#yr() && this.previewBinding !== void 0, n = e ? this.previewState ?? `connecting` : `unavailable`, i = n === `closed` ? `studio.shell/preview-closed` : n === `connecting` ? `studio.shell/preview-connecting` : n === `current` ? `studio.shell/preview-current` : n === `rendering` ? `studio.shell/preview-rendering` : n === `stale` ? `studio.shell/preview-stale` : `studio.shell/preview-unavailable`;
		return b$14`
      <section
        class="preview-region"
        data-preview-state=${n}
        aria-label=${this.#Pr(`studio.shell/preview-label`)}
      >
        <h2 class="assistive">${this.#Pr(`studio.shell/preview-heading`)}</h2>
        <p class="preview-status">${this.#Pr(i)}</p>
        ${e && n !== `closed` ? b$14`
                <div
                  class="preview-stage"
                  role="group"
                  aria-label=${this.#Pr(`studio.shell/preview-label`)}
                  tabindex="0"
                  @keydown=${(e) => {
			this.#jn(e);
		}}
                  @pointermove=${(e) => {
			this.#qn(e);
		}}
                  @pointerleave=${() => {
			this.#Jn();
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
                  ${this.#rn()}
                </div>
                ${this.#ln()}
              ` : A$9}
      </section>
    `;
	}
	#rn() {
		let e = this.canvasGeometry;
		if (e === void 0 || e.viewport.width <= 0 || e.viewport.height <= 0) return A$9;
		let n = this.#j?.active === !0 ? this.#j.target?.indicator : this.#M?.active === !0 && !this.#M.cancelled ? this.#M.target?.indicator : void 0, a = Object.entries(e.measurements).sort(([e], [t]) => {
			let n = this.document?.roots ?? [];
			return findAncestry(n, e).length - findAncestry(n, t).length;
		});
		return b$14`
      <svg
        class="preview-canvas-overlay"
        data-interactive=${this.canvasDirectManipulation === !0 ? `true` : `false`}
        width=${String(e.viewport.width)}
        height=${String(e.viewport.height)}
        viewBox=${`0 0 ${e.viewport.width} ${e.viewport.height}`}
        preserveAspectRatio="xMinYMin meet"
        aria-hidden="true"
        @pointermove=${(e) => {
			this.#dn(e);
		}}
        @pointerup=${(e) => {
			this.#fn(e);
		}}
        @pointercancel=${(e) => {
			this.#pn(e);
		}}
      >
        ${a.flatMap(([e, t]) => t.map((t, n) => w$13`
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
			this.#un(t, e);
		}}
                @dblclick=${(t) => {
			t.preventDefault(), this.#An(e);
		}}
              ></rect>
            `))}
        ${this.#in(e)}
        ${n === void 0 ? A$9 : w$13`
                <rect
                  class="preview-canvas-drop-indicator"
                  x=${String(n.x)}
                  y=${String(n.y)}
                  width=${String(n.width)}
                  height=${String(n.height)}
                ></rect>
              `}
      </svg>
    `;
	}
	#in(e) {
		return !this.#hr() && this.canvasDirectManipulation !== !0 ? A$9 : this.#xe().flatMap(({ destination: t, node: n, slot: r }) => {
			let a = Z(e.measurements[n.id] ?? []), o = this.#oe(n), s = o?.ports.length === 0 ? o.slots : [], c = s.findIndex((e) => e.id === r);
			if (a === void 0 || c < 0) return [];
			let { height: l, width: u, x: d, y: f } = emptySlotBand(a, c, s.length), p = () => {
				this.hoveredNodeId = n.id;
			}, m = () => {
				this.hoveredNodeId === n.id && (this.hoveredNodeId = void 0);
			}, h = (e) => {
				e.button === 0 && this.#j?.active !== !0 && this.#M?.active !== !0 && this.#fr(t);
			}, g = String(d + u / 2), _ = String(f + l / 2);
			return [w$13`<g class="preview-canvas-add-zone" data-parent-id=${n.id} data-slot=${r}><rect x=${String(d)} y=${String(f)} width=${String(u)} height=${String(l)}></rect><circle cx=${g} cy=${_} r="16" @pointerenter=${p} @pointerleave=${m} @pointerup=${h}></circle><text x=${g} y=${_}>+</text></g>`];
		});
	}
	#an() {
		let e = this.#xe(), n = this.#Pr(`studio.shell/canvas-add-zones`);
		return e.length === 0 ? A$9 : b$14`<div class="canvas-add-zones" role="group" aria-label=${n}>
          <span>${n}</span>${e.map(({ destination: e, node: t, slot: n }) => this.#Xt(`canvas-add-into`, this.#Pr(`studio.shell/canvas-add-into`, {
			parent: `${this.#Fe(t)} (${t.id})`,
			slot: this.#Ee(t, n)
		}), e, n, t.id))}
        </div>`;
	}
	#on() {
		return b$14`<div class="canvas-add-zone">
      <p>${this.#Pr(`studio.shell/canvas-empty`)}</p>
      ${this.#Xt(`canvas-add-page`, this.#Pr(`studio.shell/add-to-page`), this.#ye())}
    </div>`;
	}
	#sn() {
		let e = this.pendingInsertDestination, n = e === void 0 ? void 0 : this.#Te(e);
		return n === void 0 ? A$9 : b$14`<p class="library-destination" id="library-destination">
          ${this.#Pr(`studio.shell/add-destination`, { destination: n })}
        </p>`;
	}
	#cn() {
		let e = this.#In();
		if (e === void 0) return A$9;
		let n = !this.#de(e.columns);
		return $.flatMap((e) => {
			let r = this.#Pr(`studio.shell/add-columns`, { count: String(e) });
			return this.#z(r) ? [b$14`<li>
              <button
                type="button"
                class="palette-columns"
                data-columns=${String(e)}
                ?disabled=${n}
                @click=${() => {
				this.#Ln(e);
			}}
              >
                <span class="block-symbol" aria-hidden="true">${String(e)}</span>${r}
              </button>
            </li>`] : [];
		});
	}
	#ln() {
		let e = this.#j;
		if (e?.active === !0 && e.target !== void 0) return b$14`
        <p class="preview-canvas-status">
          ${this.#Pr(`studio.shell/visual-drop-target`, {
			destination: e.target.label,
			label: e.label
		})}
        </p>
      `;
		let n = this.#M;
		return n?.active !== !0 || n.cancelled || n.target === void 0 ? A$9 : b$14`
      <p class="preview-canvas-status">
        ${this.#Pr(`studio.shell/visual-insert-target`, {
			destination: n.target.label,
			label: n.label
		})}
      </p>
    `;
	}
	#un(e, t) {
		if (this.canvasDirectManipulation !== !0 || e.button !== 0 || this.#j !== void 0) return;
		let n = this.document, r = n === void 0 ? void 0 : findOutlineLocation(n.roots, t)?.node;
		if (r === void 0) return;
		if (this.#Ae(r).length === 0) {
			this.#Wn(t);
			return;
		}
		this.#Un(t, { revealOnCanvas: !1 });
		let i = {
			active: !1,
			label: this.#Fe(r),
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
	#dn(e) {
		let t = this.#j;
		if (t?.pointerId !== e.pointerId || !t.active && Math.hypot(e.clientX - t.originX, e.clientY - t.originY) < 4) return;
		t.active = !0;
		let n = this.#hn(e), r = this.document, i = r === void 0 ? void 0 : findOutlineLocation(r.roots, t.nodeId)?.node;
		if (n !== void 0 && i !== void 0) {
			let e = this.#gn(i, n.x, n.y);
			e === void 0 ? delete t.target : t.target = e;
		}
		this.requestUpdate();
	}
	#fn(e) {
		let t = this.#j;
		if (t?.pointerId !== e.pointerId) return;
		if (this.#j = void 0, this.#mn(t), this.requestUpdate(), !t.active) {
			this.#Wn(t.nodeId);
			return;
		}
		let n = this.document, r = n === void 0 ? void 0 : findOutlineLocation(n.roots, t.nodeId)?.node;
		r === void 0 || t.target === void 0 ? this.#H(`studio.shell/announce-drag-cancelled`, { label: t.label }) : this.#Ne(r, t.target);
	}
	#pn(e) {
		this.#j?.pointerId === e.pointerId && this.#K();
	}
	#mn(e) {
		try {
			e.capture?.hasPointerCapture(e.pointerId) === !0 && e.capture.releasePointerCapture(e.pointerId);
		} catch {}
	}
	#hn(e) {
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
	#gn(e, t, n) {
		return this.#_n(this.#vn(e), t, n);
	}
	#_n(e, t, n) {
		let r, i = 1 / 0;
		for (let a of e) {
			let e = Math.hypot(a.distanceX - t, a.distanceY - n);
			(e < i || e === i && (r === void 0 || a.specificity > r.specificity)) && (r = a, i = e);
		}
		return r;
	}
	#vn(e) {
		return this.#Sn(this.#Ae(e), this.#je(e), e.type, e.id);
	}
	#yn(e) {
		let t = this.document;
		if (t === void 0 || !this.#lt(`studio.command/insert-node`)) return [];
		let n = this.#L?.mode === `hybrid`, r = [];
		n || r.push({
			collection: t.roots,
			label: this.#Pr(`studio.shell/document-roots`),
			specificity: 0
		});
		let i = t.roots.map((e) => ({
			node: e,
			specificity: 1
		}));
		for (; i.length > 0;) {
			let t = i.shift();
			if (t === void 0) break;
			let { node: n, specificity: a } = t, o = this.#oe(n);
			for (let e of Object.values(n.slots)) i.push(...e.map((e) => ({
				node: e,
				specificity: a + 1
			})));
			for (let t of o?.slots ?? []) this.#ge(n, t, e) && r.push({
				collection: n.slots[t.id] ?? [],
				label: this.#Pr(`studio.shell/move-slot-collection`, {
					parent: `${this.#Fe(n)} (${n.id})`,
					slot: Q(t.label)
				}),
				parentNodeId: n.id,
				slot: t.id,
				specificity: a
			});
		}
		return r;
	}
	#bn(e) {
		let t = [];
		for (let n of this.#yn(e)) for (let e = 0; e <= n.collection.length; e += 1) {
			let r = { position: e };
			n.parentNodeId !== void 0 && n.slot !== void 0 && (r.parentNodeId = n.parentNodeId, r.slot = n.slot), t.push({
				destination: r,
				id: `${n.parentNodeId ?? `document`}--${n.slot ?? `roots`}--${e}`,
				label: this.#Pr(`studio.shell/move-destination-option`, {
					collection: n.label,
					count: String(n.collection.length + 1),
					position: String(e + 1)
				})
			});
		}
		return t;
	}
	#xn(e) {
		return this.#Sn(this.#bn(e), this.#yn(e), e.type, void 0);
	}
	#Sn(e, t, n, r) {
		let i = this.canvasGeometry, a = this.document;
		if (i === void 0 || a === void 0) return [];
		let o = [];
		for (let s of e) {
			let e = t.find((e) => e.parentNodeId === s.destination.parentNodeId && e.slot === s.destination.slot);
			if (e === void 0) continue;
			let c = e.collection.filter((e) => e.id !== r), l = c.map((e) => Z(i.measurements[e.id] ?? []));
			if (l.every((e) => e !== void 0) && l.length > 0) {
				let t = me(l, s.destination.position);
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
			let f = this.#oe(d)?.slots.filter((e) => (d.slots[e.id] ?? []).length === 0 && e.accepts.types.includes(n)) ?? [], m = emptySlotBand(u, Math.max(0, f.findIndex((t) => t.id === e.slot)), f.length);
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
	#Cn(e, t) {
		if (e.button !== 0 || this.#j !== void 0 || this.#M !== void 0 && !this.#M.cancelled || this.canvasGeometry === void 0 || !this.#lt(`studio.command/insert-node`)) return;
		let n = {
			active: !1,
			cancelled: !1,
			definition: t,
			label: Q(t.label),
			originX: e.clientX,
			originY: e.clientY,
			pointerId: e.pointerId
		}, r = e.currentTarget;
		if (r instanceof Element) try {
			r.setPointerCapture(e.pointerId), n.capture = r;
		} catch {}
		this.#M = n;
	}
	#wn(e) {
		let t = this.#M;
		if (t?.pointerId !== e.pointerId || t.cancelled || !t.active && Math.hypot(e.clientX - t.originX, e.clientY - t.originY) < 4) return;
		t.active = !0;
		let n = this.#kn(e), r = n === void 0 ? void 0 : this.#_n(this.#xn(t.definition), n.x, n.y);
		r === void 0 ? delete t.target : t.target = r, this.requestUpdate();
	}
	#Tn(e) {
		let t = this.#M;
		t?.pointerId === e.pointerId && (this.#M = void 0, this.#On(t), this.requestUpdate(), (t.active || t.cancelled) && (this.#Dn(), t.cancelled || (t.target === void 0 ? this.#H(`studio.shell/announce-drag-cancelled`, { label: t.label }) : this.#ce(t.definition, t.target.destination))));
	}
	#En(e) {
		this.#M?.pointerId === e.pointerId && this.#K();
	}
	#Dn() {
		this.#N = !0, this.ownerDocument.defaultView?.setTimeout(() => {
			this.#N = !1;
		}, 0);
	}
	#On(e) {
		try {
			e.capture?.hasPointerCapture(e.pointerId) === !0 && e.capture.releasePointerCapture(e.pointerId);
		} catch {}
	}
	#kn(e) {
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
	#An(e) {
		this.document !== void 0 && findOutlineLocation(this.document.roots, e) !== void 0 && (this.#Un(e), this.activePane = `inspector`, this.#nr(e, { focus: `control` }));
	}
	#jn(e) {
		(e.key === `Enter` || e.key === `F2`) && e.currentTarget === e.target && this.selectedNodeId !== void 0 && (e.preventDefault(), this.#An(this.selectedNodeId));
	}
	#Mn() {
		let e = this.#Je();
		if (e.length === 0) return A$9;
		let n = this.activeViewport;
		return b$14`
      <section class="viewport-switcher" aria-label=${this.#Pr(`studio.shell/viewport-label`)}>
        ${e.map((e) => b$14`
            <button
              type="button"
              class="viewport-option"
              data-viewport-id=${e.id}
              aria-pressed=${n?.id === e.id ? `true` : `false`}
              @click=${() => {
			this.#mr(e);
		}}
            >
              ${Q(e.label)}
            </button>
          `)}
      </section>
    `;
	}
	#Nn(e) {
		if (this.#N) {
			this.#N = !1;
			return;
		}
		let t = this.#_e(e);
		t !== void 0 && (this.#Fn(this.#Pn(e, t), Q(e.label)) && this.#ce(e, t), this.#Ce());
	}
	#Pn(e, t) {
		let n = {
			definition: e,
			parentId: t.parentNodeId ?? null,
			position: t.position
		};
		return t.slot !== void 0 && (n.slot = t.slot), n;
	}
	#Fn(e, t) {
		let n = this.#L, r = n?.stateVersion, i = collectDocumentIds(this.document?.roots ?? []), a = new CustomEvent(`studio-insert-request`, {
			bubbles: !0,
			cancelable: !0,
			composed: !0,
			detail: e
		});
		if (this.dispatchEvent(a), this.#L === n && n?.stateVersion !== r) {
			this.activePane = `canvas`;
			let e = a.defaultPrevented ? [] : insertedRootIds(i, this.document?.roots ?? []), [n] = e;
			e.length === 1 && n !== void 0 && this.#le(n, t);
		}
		return !a.defaultPrevented && this.#L === n && n?.stateVersion === r;
	}
	#In() {
		let e = this.#ie(), t = e.find((e) => e.type === CORE_LAYOUT_BLOCK_TYPES.columns), n = e.find((e) => e.type === CORE_LAYOUT_BLOCK_TYPES.stack);
		if (t !== void 0 && n !== void 0 && t.slots.find((e) => e.id === `items`)?.accepts.types.includes(n.type) === !0) return {
			columns: t,
			stack: n
		};
	}
	#Ln(e) {
		let t = this.#In(), n = this.#L, r = this.document, i = t === void 0 ? void 0 : this.#_e(t.columns);
		if (t === void 0 || i === void 0 || n === void 0 || r === void 0) return;
		let a = collectDocumentIds(r.roots), o = planColumnsInsertion({
			allocateId: (e) => this.#Se(e, a),
			count: e,
			destination: i,
			stackVersion: t.stack.version,
			version: t.columns.version
		}), s = {
			...this.#Pn(t.columns, i),
			operations: structuredClone(o.command.payload.operations)
		}, c = this.#Pr(`studio.shell/add-columns`, { count: String(e) });
		if (this.#Fn(s, c)) {
			let e = {
				...this.#Y(r, n),
				...o.command
			};
			this.#Hn(e) && this.#le(o.columnsNodeId, c);
		}
		this.#Ce();
	}
	#Rn(e, t) {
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
	#zn() {
		if (this.document === void 0) {
			this.#h = [], this.#f = void 0;
			return;
		}
		let e = this.#F ?? new BlockRegistry(), t = validateBlueprint(this.document, e);
		this.#f = this.contentModel === void 0 ? void 0 : projectBlueprintFieldBindings(this.document, this.contentModel, this.#ie()), this.#h = [...t.diagnostics, ...this.#f?.diagnostics ?? []].sort((e, t) => W[e.severity] - W[t.severity]);
	}
	#Bn(e) {
		this.#Un(e), this.#C = e, this.requestUpdate();
	}
	#Vn(e) {
		if (e.disabled) return;
		let t = this.#S;
		this.#J(!1), e.run(), this.#C === void 0 && t?.isConnected === !0 && t.focus();
	}
	#Hn(e) {
		try {
			return this.execute(e), this.hoveredNodeId = void 0, !0;
		} catch {
			return !1;
		}
	}
	#Un(e, t = {}) {
		let { notifyPreview: n = !0, revealOnCanvas: r = !0, revealEntry: i = !1 } = t, a = this.#L;
		if (a !== void 0) {
			try {
				a.select([e]);
			} catch {
				return;
			}
			e !== this.selectedNodeId && this.#Ce(), this.selectedNodeId = e, n && this.#A?.selectNode(e), r && this.#t?.reveal(e), i && this.updateComplete.then(() => {
				this.#Gn(e);
			});
		}
	}
	#Wn(e, t = {}) {
		this.#Un(e, {
			notifyPreview: t.notifyPreview ?? !0,
			revealOnCanvas: !1,
			revealEntry: !0
		}), this.#nr(e, { focus: `none` });
	}
	#Gn(e) {
		let t = this.shadowRoot?.querySelectorAll(`button.outline-entry`);
		if (t !== void 0) {
			for (let n of t) if (n.dataset.nodeId === e) {
				n.scrollIntoView?.({ block: `nearest` });
				return;
			}
		}
	}
	#Kn(e, t) {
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
	#qn(e) {
		if (this.canvasDirectManipulation === !0) return;
		let t = this.#Kn(e.clientX, e.clientY);
		t !== this.hoveredNodeId && (this.hoveredNodeId = t);
	}
	#Jn() {
		this.canvasDirectManipulation !== !0 && (this.hoveredNodeId = void 0);
	}
	#Yn() {
		let e = this.#Qn();
		return e !== null && this.shadowRoot?.querySelector(`aside.library`)?.contains(e) === !0;
	}
	#Xn() {
		let e = this.#Qn();
		return e !== null && this.shadowRoot?.querySelector(`aside.outline`)?.contains(e) === !0;
	}
	#Zn() {
		let e = this.#Qn();
		return e !== null && this.shadowRoot?.querySelector(`aside.inspector`)?.contains(e) === !0;
	}
	#Qn() {
		let e = this.shadowRoot;
		if (e === null || !this.isConnected) return null;
		try {
			return e.activeElement;
		} catch {
			return null;
		}
	}
	#$n(e) {
		let t = this.document?.roots;
		if (t === void 0) return;
		let n = findOutlineLocation(t, e)?.node;
		n !== void 0 && hasListedChildren(n) && (this.panelScopeId = e, this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`), this.updateComplete.then(() => {
			if (this.panelScopeId !== e || this.panelView !== `structure`) return;
			let t = this.shadowRoot?.querySelector(`aside.outline`);
			(t?.querySelector(`button.outline-entry`) ?? t?.querySelector(`button.panel-back`) ?? null)?.focus();
		}), this.#ir(`structure`, e));
	}
	#er() {
		let e = this.panelScopeId, t = this.document?.roots;
		if (e === void 0 || t === void 0) return;
		let n = parentScopeOf(t, e);
		this.panelScopeId = n, this.#C = e, this.#ir(`structure`, n);
	}
	#tr() {
		let e = this.panelScopeId;
		this.panelScopeId = void 0, this.#C = e, this.#ir(`structure`, void 0);
	}
	#nr(e, t) {
		this.selectedNodeId !== e && this.#Un(e);
		let n = this.#lr();
		this.panelView = `details`, this.activePane === `outline` && (this.activePane = `inspector`), this.updateComplete.then(() => {
			if (this.panelView === `details`) {
				if (t.focus === `control`) {
					if (this.selectedNodeId !== e) return;
					let t = this.#sr();
					t?.focus(), t !== null && this.#cr(t) || this.#ur();
				} else n && this.#ur();
			}
		}), this.#ir(`details`, e);
	}
	#rr() {
		if (this.inspectorMode === `content` || this.inspectorMode === `model`) return;
		let e = this.document?.roots ?? [], t = this.#Qn(), n = t !== null && this.shadowRoot?.querySelector(`aside.inspector`)?.contains(t) === !0;
		this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`);
		let r = this.selectedNodeId;
		r !== void 0 && findOutlineLocation(e, r) !== void 0 ? (isNodeListed(e, this.panelScopeId, r) || (this.panelScopeId = listingScopeFor(e, r)), this.#C = r) : n && this.updateComplete.then(() => {
			this.panelView === `structure` && this.shadowRoot?.querySelector(`aside.outline`)?.focus();
		}), this.#ir(`structure`, this.panelScopeId);
	}
	#ir(e, t) {
		let n = `${e}:${t ?? ``}`;
		if (n === this.#b) return;
		this.#b = n;
		let r = t === void 0 || this.document === void 0 ? void 0 : findOutlineLocation(this.document.roots, t)?.node;
		this.#H(`studio.shell/announce-panel-layer`, {
			label: r === void 0 ? this.#Pr(`studio.shell/panel-page`) : this.#Fe(r),
			layer: this.#Pr(e === `structure` ? `studio.shell/outline-heading` : `studio.shell/inspector-heading`)
		});
	}
	#ar() {
		let e = this.document?.roots;
		if (e === void 0) return;
		let t = this.panelScopeId;
		if (t !== void 0 && findOutlineLocation(e, t) === void 0) this.panelScopeId = void 0, this.#b = void 0;
		else if (t !== void 0 && scopeChildren(e, t).length === 0) {
			this.panelScopeId = parentScopeOf(e, t), this.#b = void 0;
			let n = this.#C;
			(n === void 0 || findOutlineLocation(e, n) === void 0) && this.#Xn() && (this.#C = t);
		}
		let n = this.#C;
		n !== void 0 && findOutlineLocation(e, n) !== void 0 && (isNodeListed(e, this.panelScopeId, n) || (this.panelScopeId = listingScopeFor(e, n), this.#b = void 0), this.inspectorMode !== `content` && this.inspectorMode !== `model` && this.panelView !== `structure` && (this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`), this.#b = void 0));
	}
	#or(e) {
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
	#sr() {
		let e = `:is(input, select, textarea):not(:disabled)`, t = this.shadowRoot?.querySelector(`.inspector-default`);
		return (t?.hasAttribute(`hidden`) === !1 ? t.querySelector(`.scalar-control ${e}`) : null) ?? this.querySelector(`[slot="contextual-inspector"] ${e}`) ?? this.shadowRoot?.querySelector(`.inspector-default:not([hidden]) ${e}`) ?? null;
	}
	#cr(e) {
		let t = e.getRootNode();
		return (t instanceof Document || t instanceof ShadowRoot ? t.activeElement : null) === e;
	}
	#lr() {
		let e = this.#Qn();
		if (e === null) return !1;
		let t = this.shadowRoot;
		return t?.querySelector(`aside.outline`)?.contains(e) === !0 || t?.querySelector(`aside.library`)?.contains(e) === !0;
	}
	#ur() {
		let e = this.shadowRoot?.querySelector(`aside.inspector`);
		(e?.querySelector(`button.panel-back`) ?? e)?.focus();
	}
	#dr() {
		this.libraryOpen && this.activePane !== `library` && this.#pr() ? this.activePane = `library` : (this.libraryOpen && this.#Yn() && this.shadowRoot?.querySelector(`button.add-blocks-toggle`)?.focus(), this.libraryOpen = !this.libraryOpen, this.libraryOpen ? this.activePane = `library` : (this.#Ce(), this.activePane === `library` && (this.activePane = `outline`)));
	}
	#fr(e) {
		this.pendingInsertDestination = e, this.#w = destinationEntries(this.document?.roots ?? [], e), this.panelView !== `structure` && (this.panelView = `structure`, this.activePane === `inspector` && (this.activePane = `outline`), this.#ir(`structure`, this.panelScopeId)), (!this.libraryOpen || this.#pr() && this.activePane !== `library`) && this.#dr(), this.updateComplete.then(() => {
			this.pendingInsertDestination === e && this.shadowRoot?.querySelector(`aside.library input`)?.focus();
		});
	}
	#pr() {
		let e = this.shadowRoot?.querySelector(`nav.pane-switcher`);
		return e != null && e.getBoundingClientRect().height > 0;
	}
	#mr(e) {
		this.activeViewport?.id !== e.id && (this.#i = e.id, this.dispatchEvent(new CustomEvent(`studio-viewport-change`, {
			bubbles: !0,
			composed: !0,
			detail: { viewport: e }
		})), this.#H(`studio.shell/announce-viewport-changed`, { label: Q(e.label) }), this.#br(), this.requestUpdate());
	}
	#hr() {
		return this.localCanvasContext !== void 0 && this.previewBinding === void 0 && this.configuration?.session.preview.enabled !== !0;
	}
	#gr() {
		let e = this.localCanvasState ?? `rendering`;
		return b$14`
      <section
        class="preview-region local-canvas-region"
        data-local-canvas-state=${e}
        aria-label=${this.#Pr(`studio.shell/local-canvas-label`)}
      >
        <h2 class="assistive">${this.#Pr(`studio.shell/local-canvas-label`)}</h2>
        <p class="preview-status">
          ${this.#Pr(e === `unavailable` ? `studio.shell/local-canvas-unavailable` : `studio.shell/local-canvas-description`)}
        </p>
        <div
          class="preview-stage"
          role="group"
          aria-label=${this.#Pr(`studio.shell/local-canvas-label`)}
          tabindex="0"
          @keydown=${(e) => {
			this.#jn(e);
		}}
        >
          <div class="local-canvas-host"></div>
          ${this.#rn()}
        </div>
        ${this.#ln()}
      </section>
    `;
	}
	#_r(e) {
		let t = this.#hr() ? this.shadowRoot?.querySelector(`.local-canvas-host`) : void 0, n = this.document, r = this.localCanvasContext;
		if (t == null || n === void 0 || r === void 0) {
			this.#vr();
			return;
		}
		let i = !1;
		(this.#n !== t || this.#t === void 0) && (this.#vr(), this.#n = t, this.#t = new StudioLocalCanvas(t, {
			onActivated: (e) => {
				this.#Wn(e, { notifyPreview: !1 });
			},
			onGeometry: (e) => {
				this.canvasGeometry = e, e === void 0 && (this.hoveredNodeId = void 0, this.#K());
			},
			onState: (e) => {
				this.localCanvasState = e;
			}
		}), this.canvasDirectManipulation = !0, i = !0);
		let a = this.activeViewport;
		(i || e.has(`document`) || e.has(`localCanvasContext`) || this.#r !== a?.id) && (this.#r = a?.id, this.#t.update(n, r, a?.previewWidth ?? 1440));
	}
	#vr() {
		this.#t?.dispose(), this.#t = void 0, this.#n = void 0, this.#r = void 0;
	}
	#yr() {
		let e = this.configuration?.session;
		return e?.preview.enabled === !0 && e.hostCapabilities.ports.some((e) => e.id === `studio.port/preview` && e.operations.includes(`studio.operation/preview.render`) && e.operations.includes(`studio.operation/preview.cancel`));
	}
	#br() {
		let e = this.#A, t = this.document;
		e !== void 0 && t !== void 0 && e.update(t, this.activeViewport?.id ?? this.configuration?.session.preview.initialViewport);
	}
	#xr() {
		let e = this.previewBinding, t = this.configuration?.session.sessionGeneration;
		!this.#yr() || e === void 0 || t === void 0 ? (this.#A !== void 0 && this.#A.teardown(`studio.preview/capability-revoked`), this.#A = void 0, this.#O = void 0, this.#k = void 0, this.previewState = `unavailable`, this.canvasGeometry = void 0) : (this.#A === void 0 || this.#O !== e || this.#k !== t) && (this.#A?.teardown(`studio.preview/session-replaced`), this.#O = e, this.#k = t, this.#A = new StudioPreviewSurface(e, {
			onActivated: (e) => {
				this.#Wn(e, { notifyPreview: !1 });
			},
			onGeometry: (e) => {
				this.canvasGeometry = e, e === void 0 && (this.hoveredNodeId = void 0, this.#j !== void 0 && this.#K());
			},
			onMessage: (e) => {
				this.notifyPreviewMessage(e);
			},
			onState: (e) => {
				this.previewState = e;
			}
		}));
	}
	#Sr(e, t, n) {
		let r = n === void 0 ? e.properties[t] : e.responsive?.[t]?.[n.id];
		return r === void 0 ? `` : JSON.stringify(r);
	}
	#Cr(e) {
		let t = this.contentModel?.fields, n;
		for (let r of e) {
			if (n = t?.find((e) => e.id === r), n === void 0) return;
			t = n.fields;
		}
		return n;
	}
	#wr() {
		return this.configuration?.session.hostCapabilities.ports.some((e) => e.id === `studio.port/model`) ?? !1;
	}
	#Tr() {
		return this.configuration?.session.hostCapabilities.ports.some((e) => e.id === `studio.port/resource` && e.operations.includes(`studio.operation/resource.search`)) ?? !1;
	}
	#Er(e, t, n) {
		let r = this.#L, i = this.document;
		if (r === void 0 || i === void 0 || !this.#lt(`studio.command/set-binding`)) return;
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
			...this.#Y(i, r),
			payload: {
				binding: o,
				nodeId: e.id,
				port: t
			},
			type: `studio.command/set-binding`
		};
		this.#Hn(s) && this.#H(`studio.shell/announce-field-bound`, {
			field: n.fieldPath.join(`.`),
			port: t
		});
	}
	#Dr(e) {
		let t = this.#L, n = this.document, r = this.shadowRoot?.querySelector(`input.inspector-binding-port`) ?? null, i = this.shadowRoot?.querySelector(`input.inspector-binding-value-input`) ?? null;
		if (t === void 0 || n === void 0 || !this.#lt(`studio.command/set-binding`) || r === null || i === null) return;
		let a = r.value.trim();
		if (a.length === 0) {
			this.#H(`studio.shell/announce-name-required`);
			return;
		}
		if (this.#oe(e)?.ports.some((e) => e.id === a && e.valueType === `resource`)) {
			this.#H(`studio.shell/announce-invalid-value`, { label: a });
			return;
		}
		let o = this.#at(i.value, a);
		if (o === void 0) return;
		let s = o.value;
		if (typeof s != `object` || !s || Array.isArray(s)) {
			this.#H(`studio.shell/announce-invalid-value`, { label: a });
			return;
		}
		let c = {
			...this.#Y(n, t),
			payload: {
				binding: s,
				nodeId: e.id,
				port: a
			},
			type: `studio.command/set-binding`
		};
		this.#Hn(c) && (r.value = ``, i.value = ``, this.#H(`studio.shell/announce-binding-set`, { port: a }));
	}
	#Or(e, t, n, r) {
		let i = this.#L, a = this.document;
		if (i === void 0 || a === void 0 || !this.#lt(`studio.command/set-property`)) return !1;
		let o = {
			nodeId: e.id,
			property: t,
			value: n
		};
		r !== void 0 && (o.viewport = r.id);
		let s = {
			...this.#Y(a, i),
			payload: o,
			type: `studio.command/set-property`
		};
		return this.#Hn(s) ? (r === void 0 ? this.#H(`studio.shell/announce-property-set`, { property: t }) : this.#H(`studio.shell/announce-override-set`, {
			property: t,
			viewport: Q(r.label)
		}), !0) : !1;
	}
	#kr(e, t, n) {
		let r = this.#L, i = this.document;
		if (r === void 0 || i === void 0 || !this.#lt(`studio.command/set-size-role`)) return !1;
		let a = this.#Ar(), o = {
			axis: t,
			nodeId: e.id,
			role: n
		};
		a !== void 0 && (o.viewport = a.id);
		let s = {
			...this.#Y(i, r),
			payload: o,
			type: `studio.command/set-size-role`
		};
		return this.#Hn(s) ? (a === void 0 ? this.#H(`studio.shell/announce-size-role-set`, {
			axis: this.#G(t),
			role: n
		}) : this.#H(`studio.shell/announce-size-role-set-viewport`, {
			axis: this.#G(t),
			role: n,
			viewport: Q(a.label)
		}), !0) : !1;
	}
	#Ar() {
		let e = this.activeViewport;
		return e === void 0 || e.base ? void 0 : e;
	}
	#jr() {
		let e = this.#Ye();
		if (e === void 0) return;
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of e) if (r.kind === `size-role`) for (let e of r.choices) n.has(e.id) || (n.add(e.id), t.push(e));
		return t;
	}
	#Mr(e, t) {
		let n = this.#oe(e)?.slots.find((e) => e.id === t);
		return this.#Pr(`studio.shell/outline-slot`, { slot: n === void 0 ? t : Q(n.label) });
	}
	#Nr() {
		let e = this.#L?.dirty ?? !1;
		e !== this.#v && (this.#v = e, this.dispatchEvent(new CustomEvent(`studio-dirty-changed`, {
			bubbles: !0,
			composed: !0,
			detail: { dirty: e }
		})));
	}
	#Pr(e, t) {
		return messageText(e, this.messages, t);
	}
	#Fr(e) {
		if (this.paletteOpen === !0) {
			this.#J(!0);
			return;
		}
		let t = e?.composedPath()[0];
		this.#S = t instanceof HTMLElement ? t : void 0, this.paletteOpen = !0, this.paletteFilter = ``, this.#T = !0;
	}
	#Ir(e, t, n) {
		let r = this.#L, i = this.document;
		if (r === void 0 || i === void 0 || !this.#lt(`studio.command/unset-property`)) return;
		let a = {
			nodeId: e.id,
			property: t
		};
		n !== void 0 && (a.viewport = n.id);
		let o = {
			...this.#Y(i, r),
			payload: a,
			type: `studio.command/unset-property`
		};
		this.#Hn(o) && (n === void 0 ? this.#H(`studio.shell/announce-property-unset`, { property: t }) : this.#H(`studio.shell/announce-override-removed`, {
			property: t,
			viewport: Q(n.label)
		}));
	}
	#Lr(e, t) {
		let n = this.#L, r = this.document;
		if (n === void 0 || r === void 0 || !this.#lt(`studio.command/unset-size-role`)) return;
		let i = this.#Ar(), a = {
			axis: t,
			nodeId: e.id
		};
		i !== void 0 && (a.viewport = i.id);
		let o = {
			...this.#Y(r, n),
			payload: a,
			type: `studio.command/unset-size-role`
		};
		this.#Hn(o) && (i === void 0 ? this.#H(`studio.shell/announce-size-role-removed`, { axis: this.#G(t) }) : this.#H(`studio.shell/announce-size-role-removed-viewport`, {
			axis: this.#G(t),
			viewport: Q(i.label)
		}));
	}
};
var V = /* @__PURE__ */ new Set([
	`read-only-session`,
	`stale-generation`,
	`stale-state`
]);
var H = {
	block: `studio.shell/inspector-layout-axis-block`,
	inline: `studio.shell/inspector-layout-axis-inline`
};
var U = [`inline`, `block`];
var ue = /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/;
var de = /* @__PURE__ */ new Set([
	`__proto__`,
	`constructor`,
	`prototype`
]);
var fe = {
	blocking: `studio.shell/severity-blocking`,
	error: `studio.shell/severity-error`,
	information: `studio.shell/severity-information`,
	warning: `studio.shell/severity-warning`
};
var W = {
	blocking: 0,
	error: 1,
	information: 3,
	warning: 2
};
var pe = new Set(Object.values(STUDIO_AUTHORING_CONTROL_IDS));
function G(e) {
	return pe.has(e);
}
function K(e) {
	switch (e) {
		case `studio.control/rich-text`: return {
			content: [],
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
function q(e) {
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
function J(e) {
	return JSON.stringify({
		binding: e.binding,
		multiple: e.multiple,
		readOnly: e.readOnly
	});
}
function Y(e, t = 0) {
	if (t > 32) return;
	if (e === null || typeof e == `boolean`) return e;
	if (typeof e == `number`) return Number.isFinite(e) ? e : void 0;
	if (typeof e == `string`) return e.length <= 1e6 ? e : void 0;
	if (Array.isArray(e)) {
		if (e.length > 1e4) return;
		let n = [];
		for (let r of e) {
			let e = Y(r, t + 1);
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
		let r = Y(n, t + 1);
		if (r === void 0) return;
		i[e] = r;
	}
	return i;
}
function X(e) {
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
function me(e, t) {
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
function he(e) {
	return e.length > 0 && e.length <= 100 && ue.test(e) && !de.has(e);
}
function Q(e) {
	return e.defaultMessage ?? e.key;
}
var $ = [
	2,
	3,
	4
];
var ge = {
	canvas: `studio.shell/canvas-pane`,
	library: `studio.shell/palette-heading`,
	outline: `studio.shell/outline-heading`,
	inspector: `studio.shell/inspector-heading`
};
// node_modules/@kumwe/studio/dist/index.js
function defineKumweStudio(t = `kumwe-studio`) {
	customElements.get(t) === void 0 && customElements.define(t, KumweStudioElement);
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
		if (boot.release !== "0.1.0-beta.13") throw new Error("Studio release binding mismatch.");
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
