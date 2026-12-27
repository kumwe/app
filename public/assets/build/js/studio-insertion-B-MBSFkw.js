// node_modules/@kumwe/studio-core/dist/canonical.js
function canonicalStringify(t, n = {}) {
	let r = n.maximumDepth ?? 64;
	if (!Number.isInteger(r) || r < 1) throw RangeError(`Canonical serialization depth must be a positive integer.`);
	return e$1(t, r, 0);
}
function canonicalUtf8Bytes(e, t = {}) {
	let n = canonicalStringify(e, t), r = [];
	for (let e of n) {
		let t = e.codePointAt(0);
		if (t === void 0) break;
		t <= 127 ? r.push(t) : t <= 2047 ? r.push(192 | t >> 6, 128 | t & 63) : t <= 65535 ? r.push(224 | t >> 12, 128 | t >> 6 & 63, 128 | t & 63) : r.push(240 | t >> 18, 128 | t >> 12 & 63, 128 | t >> 6 & 63, 128 | t & 63);
	}
	return Uint8Array.from(r);
}
function utf8ByteLength(e) {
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
function e$1(n, r, i) {
	if (n === null) return `null`;
	switch (typeof n) {
		case `boolean`: return n ? `true` : `false`;
		case `number`:
			if (!Number.isFinite(n)) throw TypeError(`Canonical JSON cannot represent a non-finite number.`);
			return JSON.stringify(Object.is(n, -0) ? 0 : n);
		case `string`: return JSON.stringify(n);
		case `object`: break;
		default: throw TypeError(`Canonical JSON cannot represent a ${typeof n} value.`);
	}
	if (i >= r) throw RangeError(`Canonical serialization exceeds the depth limit of ${r}.`);
	if (Array.isArray(n)) return `[${n.map((t) => {
		if (t === void 0) throw TypeError(`Canonical JSON arrays cannot contain undefined entries.`);
		return e$1(t, r, i + 1);
	}).join(`,`)}]`;
	let a = Object.getPrototypeOf(n);
	if (a !== Object.prototype && a !== null) throw TypeError(`Canonical JSON only serializes plain objects and arrays.`);
	let o = Object.keys(n).sort(t$3), s = [];
	for (let t of o) {
		if (t === `__proto__` || t === `prototype` || t === `constructor`) throw TypeError(`Canonical JSON forbids the object member name ${t}.`);
		let a = n[t];
		a !== void 0 && s.push(`${JSON.stringify(t)}:${e$1(a, r, i + 1)}`);
	}
	return `{${s.join(`,`)}}`;
}
function t$3(e, t) {
	return e < t ? -1 : +(e > t);
}
// node_modules/@kumwe/studio-core/dist/clone.js
function cloneContractValue(e) {
	return JSON.parse(JSON.stringify(e));
}
// node_modules/@kumwe/studio-core/dist/binding-projection.js
function projectBlueprintFieldBindings(r, i, a) {
	let o = cloneContractValue(r), c = cloneContractValue(i), l = cloneContractValue(a), u = [], f = cloneContractValue(o.model), m = t$2(o, c, u), h = /* @__PURE__ */ new Map();
	for (let e of l) h.set(p$9(e.type, e.version), e);
	let g = {
		blueprintId: o.id,
		definitions: h,
		diagnostics: u,
		fields: m ? s$7(c.fields) : [],
		modelCompatible: m,
		modelReference: f
	}, _ = [];
	return d$9(o.roots, (e) => {
		_.push(n$6(e, g));
	}), cloneContractValue({
		diagnostics: u,
		model: f,
		nodes: _
	});
}
function t$2(e, t, n) {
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
	]) i.actual !== i.expected && (r = !1, n.push(f$9(i.code, `The projected model ${i.member} {actual} does not match the Blueprint lock {expected}.`, `error`, {
		actual: i.actual,
		expected: i.expected,
		member: i.member
	}, { artifactId: e.id })));
	return r;
}
function n$6(e, t) {
	let n = t.definitions.get(p$9(e.type, e.version))?.ports ?? [], a = new Set(n.map((e) => e.id)), o = Object.keys(e.bindings).filter((e) => !a.has(e)).sort(m$8), s = [...n.map((n) => r$7(e, n, t)), ...o.map((n) => i$7(e, n, t))];
	return {
		nodeId: e.id,
		ports: s
	};
}
function r$7(t, n, r) {
	let i = r.modelCompatible ? r.fields.filter((e) => e.field.authoring?.hidden !== !0 && function(e, t) {
		return c$8(e) === t.multiple && l$8(e, t.valueType);
	}(e.field, n)).map(({ field: e, fieldPath: t }) => o$6(e, t)) : [], s = t.bindings[n.id];
	if (s === void 0) return n.required && r.diagnostics.push(f$9(`studio.binding/required-port-unbound`, `Required block port {port} is not bound to a source.`, `warning`, { port: n.id }, {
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
	let d = [...s.source.fieldPath];
	if (!r.modelCompatible) return a$6(n, s, d, i);
	let p = function(e, t) {
		return e.find((e) => function(e, t) {
			return e.length === t.length && e.every((e, n) => e === t[n]);
		}(e.fieldPath, t));
	}(r.fields, d);
	return p === void 0 ? (r.diagnostics.push(f$9(`studio.binding/field-missing`, `Binding port {port} addresses field path {fieldPath}, which the locked model no longer declares.`, `error`, {
		fieldPath: d.join(`.`),
		port: n.id
	}, {
		artifactId: r.blueprintId,
		fieldPath: d,
		nodeId: t.id
	})), a$6(n, s, d, i)) : c$8(p.field) === n.multiple ? l$8(p.field, n.valueType) ? {
		binding: cloneContractValue(s),
		boundFieldPath: d,
		candidates: i,
		multiple: n.multiple,
		port: n.id,
		required: n.required,
		status: `resolved`,
		valueType: n.valueType
	} : (r.diagnostics.push(f$9(`studio.binding/field-kind-incompatible`, `Binding port {port} expects {valueType}, but field {fieldPath} now projects as {fieldKind}.`, `error`, {
		fieldKind: u$8(p.field),
		fieldPath: d.join(`.`),
		port: n.id,
		valueType: n.valueType
	}, {
		artifactId: r.blueprintId,
		fieldPath: d,
		nodeId: t.id
	})), a$6(n, s, d, i)) : (r.diagnostics.push(f$9(`studio.binding/field-cardinality-incompatible`, `Binding port {port} and field {fieldPath} no longer have compatible cardinality.`, `error`, {
		fieldPath: d.join(`.`),
		port: n.id
	}, {
		artifactId: r.blueprintId,
		fieldPath: d,
		nodeId: t.id
	})), a$6(n, s, d, i));
}
function i$7(t, n, r) {
	let i = t.bindings[n];
	return i === void 0 ? {
		candidates: [],
		port: n,
		status: `invalid`
	} : (r.diagnostics.push(f$9(`studio.binding/port-missing`, `Binding port {port} is not declared by the locked block definition.`, `error`, { port: n }, {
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
function a$6(t, n, r, i) {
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
function o$6(t, n) {
	return {
		cardinality: t.cardinality,
		...t.authoring?.control === void 0 ? {} : { control: t.authoring.control },
		fieldPath: [...n],
		...t.itemKind === void 0 ? {} : { itemKind: t.itemKind },
		kind: t.kind,
		label: cloneContractValue(t.label)
	};
}
function s$7(e) {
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
function c$8(e) {
	return e.cardinality === `many`;
}
function l$8(e, t) {
	let n = u$8(e);
	return n === t ? !0 : t === `text` ? n === `string` || n === `enum` : t === `number` ? n === `decimal` || n === `integer` : !1;
}
function u$8(e) {
	return e.kind === `collection` ? e.itemKind ?? `object` : e.kind;
}
function d$9(e, t) {
	for (let n of e) {
		t(n);
		for (let e of Object.keys(n.slots).sort(m$8)) d$9(n.slots[e] ?? [], t);
	}
}
function f$9(e, t, n, r, i) {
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
function p$9(e, t) {
	return `${e}@${t}`;
}
function m$8(e, t) {
	return e < t ? -1 : +(e > t);
}
// node_modules/@kumwe/studio-protocol/dist/types.js
var STUDIO_CONTRACT_VERSION = `0.1-draft`;
var STUDIO_WIRE_PROTOCOL_VERSION = `0.1.0-draft.2`;
var STUDIO_STALE_SESSION_GENERATION_DIAGNOSTIC_CODE = `studio.host/stale-session-generation`;
// node_modules/@kumwe/studio-protocol/dist/guards.js
var n$5 = /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u;
var r$6 = /^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/u;
var i$6 = /^[a-f0-9]{64}$/u;
var a$5 = /^studio\.preview\/node\/([a-f0-9]{64})\/(0|[1-9][0-9]{0,4})$/u;
var o$5 = /* @__PURE__ */ new Set([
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
	return E$6(t) && T$6(t, [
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
	]) && t.contractVersion === "0.1-draft" && t.kind === `host-error` && typeof t.category == `string` && o$5.has(t.category) && w$6(t.message) && typeof t.retryable == `boolean` && (t.correlationId === void 0 || N$3(t.correlationId)) && (t.revision === void 0 || t.category === `conflict` && P$2(t.revision)) && (t.retryAfterMilliseconds === void 0 || (t.category === `rate-limited` || t.category === `unavailable`) && t.retryable && D$6(t.retryAfterMilliseconds) && t.retryAfterMilliseconds <= 864e5) && (t.diagnostics === void 0 || I$1(t.diagnostics, S$6, 1e3));
}
function isPreviewMessage(t) {
	if (!E$6(t) || !T$6(t, [
		`contractVersion`,
		`kind`,
		`channelId`,
		`sessionGeneration`,
		`sequence`,
		`type`,
		`payload`
	]) || t.contractVersion !== "0.1-draft" || t.kind !== `preview-message` || !N$3(t.channelId) || !P$2(t.sessionGeneration) || !D$6(t.sequence) || typeof t.type != `string` || !E$6(t.payload)) return !1;
	switch (t.type) {
		case `studio.preview/ready`: return f$8(t.payload);
		case `studio.preview/render`: return p$8(t.payload);
		case `studio.preview/rendered`: return isPreviewRenderedPayload(t.payload);
		case `studio.preview/select`: return b$6(t.payload);
		case `studio.preview/measure`: return h$7(t.payload);
		case `studio.preview/measurements`: return g$7(t.payload);
		case `studio.preview/error`: return x$6(t.payload);
		case `studio.preview/reload`:
		case `studio.preview/teardown`: return d$8(t.payload);
		case `studio.preview/activated`: return s$6(t.payload);
		case `studio.preview/viewport`: return c$7(t.payload);
		case `studio.preview/dispose`: return u$7(t.payload);
		default: return !1;
	}
}
function s$6(e) {
	return T$6(e, [`interaction`, `marker`]) && isPreviewMarker(e.marker) && (e.interaction === `activate` || e.interaction === `context-menu` || e.interaction === `focus`);
}
function c$7(e) {
	let t = Object.keys(e);
	if (t.length === 0 || t.some((e) => ![
		`height`,
		`viewport`,
		`width`
	].includes(e))) return !1;
	let n = Object.hasOwn(e, `viewport`), r = Object.hasOwn(e, `width`), i = Object.hasOwn(e, `height`);
	return n === (r || i) ? !1 : n ? M$3(e.viewport) : (!r || l$7(e.width)) && (!i || l$7(e.height));
}
function l$7(e) {
	return typeof e == `number` && Number.isSafeInteger(e) && e >= 240 && e <= 1e4;
}
function u$7(e) {
	return !j$4(e.reason) || Object.keys(e).some((e) => e !== `draftDigest` && e !== `reason`) ? !1 : e.draftDigest === void 0 || typeof e.draftDigest == `string` && i$6.test(e.draftDigest);
}
function d$8(e) {
	return T$6(e, [`reason`]) && j$4(e.reason);
}
function f$8(e) {
	return T$6(e, [
		`protocolVersion`,
		`renderer`,
		`viewports`
	]) && e.protocolVersion === "0.1.0-draft.2" && j$4(e.renderer) && F$1(e.viewports, M$3, 20);
}
function p$8(e) {
	return T$6(e, [
		`artifactId`,
		`draftDigest`,
		`draftRevision`,
		`requestId`,
		`viewport`
	]) && N$3(e.artifactId) && typeof e.draftDigest == `string` && i$6.test(e.draftDigest) && P$2(e.draftRevision) && N$3(e.requestId) && M$3(e.viewport);
}
function isPreviewRenderedPayload(e) {
	if (!E$6(e) || !T$6(e, [
		`requestId`,
		`draftDigest`,
		`markers`,
		`markerMap`,
		`diagnostics`
	]) || !N$3(e.requestId) || typeof e.draftDigest != `string` || !i$6.test(e.draftDigest) || !F$1(e.markers, isPreviewMarker, 1e5) || new Set(e.markers).size !== e.markers.length || !I$1(e.diagnostics, S$6, 1e4) || !m$7(e.markerMap)) return !1;
	let t = e.markerMap;
	if (Object.keys(t).length !== e.markers.length) return !1;
	let n = Object.values(t);
	return new Set(n).size === n.length && e.markers.every((n, r) => {
		let i = a$5.exec(n);
		return i !== null && i[1] === e.draftDigest && Number(i[2]) === r && Object.hasOwn(t, n);
	});
}
function m$7(e) {
	if (!E$6(e)) return !1;
	let t = Object.entries(e);
	return t.length <= 1e5 && t.every(([e, t]) => isPreviewMarker(e) && N$3(t));
}
function h$7(e) {
	return T$6(e, [`requestId`, `markers`]) && N$3(e.requestId) && F$1(e.markers, isPreviewMarker, 1e3) && e.markers.length >= 1 && new Set(e.markers).size === e.markers.length;
}
function g$7(e) {
	if (!T$6(e, [
		`requestId`,
		`draftDigest`,
		`measurements`,
		`unknown`,
		`viewport`
	]) || !N$3(e.requestId) || typeof e.draftDigest != `string` || !i$6.test(e.draftDigest) || !_$6(e.measurements) || !F$1(e.unknown, isPreviewMarker, 1e3) || new Set(e.unknown).size !== e.unknown.length || !y$6(e.viewport)) return !1;
	let t = [...Object.keys(e.measurements), ...e.unknown];
	return new Set(t).size === t.length && t.every((t) => a$5.exec(t)?.[1] === e.draftDigest);
}
function _$6(e) {
	if (!E$6(e)) return !1;
	let t = Object.entries(e);
	return t.length <= 1e3 && t.every(([e, t]) => isPreviewMarker(e) && I$1(t, v$6, 1e3) && t.length >= 1);
}
function v$6(e) {
	return E$6(e) && T$6(e, [
		`x`,
		`y`,
		`width`,
		`height`
	]) && k$6(e.x) && k$6(e.y) && A$6(e.width) && A$6(e.height);
}
function y$6(e) {
	return E$6(e) && T$6(e, [
		`width`,
		`height`,
		`scrollX`,
		`scrollY`,
		`devicePixelRatio`
	]) && A$6(e.width) && A$6(e.height) && k$6(e.scrollX) && k$6(e.scrollY) && typeof e.devicePixelRatio == `number` && Number.isFinite(e.devicePixelRatio) && e.devicePixelRatio > 0 && e.devicePixelRatio <= 100;
}
function b$6(e) {
	return T$6(e, [`nodeId`], [`reveal`]) && N$3(e.nodeId) && (e.reveal === void 0 || typeof e.reveal == `boolean`);
}
function x$6(e) {
	return T$6(e, [
		`code`,
		`message`,
		`retryable`
	], [`correlationId`]) && j$4(e.code) && w$6(e.message) && typeof e.retryable == `boolean` && (e.correlationId === void 0 || N$3(e.correlationId));
}
function S$6(e) {
	return !E$6(e) || !T$6(e, [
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
	].includes(e.severity) || !w$6(e.message) || e.location !== void 0 && !C$6(e.location) || e.parameters !== void 0 && (!E$6(e.parameters) || Object.keys(e.parameters).length > 20 || !Object.keys(e.parameters).every((e) => R$1(e)) || !Object.values(e.parameters).every((e) => e === null || typeof e == `boolean` || typeof e == `string` || typeof e == `number` && Number.isFinite(e))) ? !1 : e.remediations === void 0 || F$1(e.remediations, j$4, 10);
}
function C$6(e) {
	return !E$6(e) || !T$6(e, [], [
		`artifactId`,
		`nodeId`,
		`fieldPath`,
		`jsonPointer`
	]) ? !1 : (e.artifactId === void 0 || N$3(e.artifactId)) && (e.nodeId === void 0 || N$3(e.nodeId)) && (e.fieldPath === void 0 || F$1(e.fieldPath, M$3, 32)) && (e.jsonPointer === void 0 || typeof e.jsonPointer == `string` && e.jsonPointer.length <= 1e3);
}
function w$6(e) {
	return E$6(e) && T$6(e, [`key`], [`defaultMessage`]) && j$4(e.key) && (e.defaultMessage === void 0 || typeof e.defaultMessage == `string` && e.defaultMessage.length > 0 && e.defaultMessage.length <= 500);
}
function T$6(e, t, n = []) {
	let r = /* @__PURE__ */ new Set([...t, ...n]);
	return t.every((t) => Object.hasOwn(e, t)) && Object.keys(e).every((e) => r.has(e));
}
function E$6(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function D$6(e) {
	return typeof e == `number` && Number.isSafeInteger(e) && e >= 0;
}
var O$6 = 1e8;
function k$6(e) {
	return typeof e == `number` && Number.isFinite(e) && Math.abs(e) <= O$6;
}
function A$6(e) {
	return typeof e == `number` && Number.isFinite(e) && e >= 0 && e <= O$6;
}
function j$4(e) {
	return typeof e == `string` && e.length <= 160 && n$5.test(e);
}
function M$3(e) {
	return typeof e == `string` && e.length <= 100 && !z$1(e) && r$6.test(e);
}
function N$3(e) {
	return typeof e == `string` && e.length <= 240 && !z$1(e) && /^[A-Za-z0-9][A-Za-z0-9._:/-]*$/u.test(e);
}
function isPreviewMarker(e, t) {
	if (typeof e != `string`) return !1;
	let n = a$5.exec(e);
	return n !== null && (t === void 0 || n[1] === t);
}
function P$2(e) {
	return typeof e == `string` && e.length >= 1 && e.length <= 200;
}
function F$1(e, t, n) {
	return I$1(e, t, n);
}
function I$1(e, t, n) {
	if (!Array.isArray(e) || e.length > n || !L$1(e)) return !1;
	for (let n of e) if (!t(n)) return !1;
	return !0;
}
function L$1(e) {
	if (Object.getPrototypeOf(e) !== Array.prototype || Object.getOwnPropertySymbols(e).length) return !1;
	let t = Object.getOwnPropertyNames(e);
	return t.length === e.length + 1 && t[e.length] === `length` && t.slice(0, -1).every((e, t) => e === String(t));
}
function R$1(e) {
	if (e.length === 0 || e.length > 200 || z$1(e)) return !1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !1;
	}
	return !0;
}
function z$1(e) {
	return e === `__proto__` || e === `prototype` || e === `constructor`;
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
				"includeProductionContent": {
					"description": "Also accept ordinary production layout children. The session must still lock each available block.",
					"type": "boolean"
				},
				"includeProductionPresentation": {
					"description": "Include the production design schema and presentation control before deriving the hosted layout revisions.",
					"type": "boolean"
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
		"typography": { "$ref": "#/$defs/typography" },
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
		"textStyle": {
			"type": "object",
			"additionalProperties": false,
			"maxProperties": 5,
			"properties": {
				"color": {
					"type": "string",
					"pattern": "^(?:#[0-9A-Fa-f]{6}|default|secondary|tertiary)$",
					"maxLength": 9
				},
				"decoration": { "enum": [
					"none",
					"underline",
					"line-through",
					"overline",
					"line",
					"bullet",
					"default",
					"secondary",
					"tertiary"
				] },
				"font": { "enum": [
					"system",
					"sans",
					"serif",
					"classic",
					"mono",
					"inter",
					"urbanist",
					"roboto",
					"lato",
					"montserrat",
					"opensans",
					"poppins",
					"raleway",
					"merriweather",
					"nunito",
					"verdana",
					"trebuchet",
					"tahoma",
					"garamond",
					"default",
					"secondary",
					"tertiary"
				] },
				"style": { "enum": ["normal", "italic"] },
				"weight": { "enum": [
					"regular",
					"medium",
					"bold"
				] }
			}
		},
		"typography": {
			"type": "object",
			"additionalProperties": false,
			"maxProperties": 2,
			"properties": {
				"heading": { "$ref": "#/$defs/textStyle" },
				"body": { "$ref": "#/$defs/textStyle" }
			}
		},
		"motion": {
			"type": "object",
			"additionalProperties": false,
			"maxProperties": 6,
			"properties": {
				"delay": {
					"type": "integer",
					"minimum": 0,
					"maximum": 5e3
				},
				"direction": { "enum": [
					"up",
					"down",
					"left",
					"right"
				] },
				"distance": {
					"type": "integer",
					"minimum": 1,
					"maximum": 150
				},
				"duration": {
					"type": "integer",
					"minimum": 100,
					"maximum": 5e3
				},
				"easing": { "enum": [
					"linear",
					"ease",
					"ease-in",
					"ease-out",
					"ease-in-out"
				] },
				"parallax": { "$ref": "#/$defs/parallax" }
			}
		},
		"trackPlan": {
			"type": "object",
			"additionalProperties": false,
			"required": ["widths"],
			"properties": {
				"widths": {
					"type": "array",
					"minItems": 1,
					"maxItems": 12,
					"items": { "anyOf": [{
						"type": "integer",
						"minimum": 1,
						"maximum": 100
					}, {
						"type": "integer",
						"minimum": -960,
						"maximum": -64
					}] }
				},
				"reverse": { "type": "boolean" }
			}
		},
		"tracks": {
			"type": "object",
			"additionalProperties": false,
			"minProperties": 1,
			"properties": {
				"compact": { "$ref": "#/$defs/trackPlan" },
				"medium": { "$ref": "#/$defs/trackPlan" },
				"expanded": { "$ref": "#/$defs/trackPlan" }
			}
		},
		"node": {
			"type": "object",
			"if": {
				"required": ["tracks"],
				"properties": { "tracks": {} }
			},
			"then": { "properties": { "type": { "const": "studio.core/columns" } } },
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
				"typography": { "$ref": "#/$defs/typography" },
				"tracks": { "$ref": "#/$defs/tracks" },
				"motion": { "$ref": "#/$defs/motion" },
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
		},
		"scrollOffset": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"px": {
					"type": "integer",
					"minimum": -4096,
					"maximum": 4096
				},
				"vh": {
					"type": "integer",
					"minimum": -200,
					"maximum": 200
				},
				"percent": {
					"type": "integer",
					"minimum": -200,
					"maximum": 200
				}
			}
		},
		"translation": {
			"type": "array",
			"minItems": 2,
			"maxItems": 12,
			"items": {
				"type": "object",
				"additionalProperties": false,
				"properties": {
					"position": {
						"type": "integer",
						"minimum": 0,
						"maximum": 100
					},
					"value": {
						"type": "integer",
						"minimum": -4096,
						"maximum": 4096
					},
					"unit": { "enum": [
						"px",
						"%",
						"vw",
						"vh"
					] }
				},
				"required": ["position", "value"]
			}
		},
		"parallax": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"x": { "$ref": "#/$defs/translation" },
				"y": { "$ref": "#/$defs/translation" },
				"scale": {
					"type": "array",
					"minItems": 2,
					"maxItems": 12,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"properties": {
							"position": {
								"type": "integer",
								"minimum": 0,
								"maximum": 100
							},
							"value": {
								"type": "integer",
								"minimum": 0,
								"maximum": 1e3
							}
						},
						"required": ["position", "value"]
					}
				},
				"rotate": {
					"type": "array",
					"minItems": 2,
					"maxItems": 12,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"properties": {
							"position": {
								"type": "integer",
								"minimum": 0,
								"maximum": 100
							},
							"value": {
								"type": "integer",
								"minimum": -3600,
								"maximum": 3600
							}
						},
						"required": ["position", "value"]
					}
				},
				"opacity": {
					"type": "array",
					"minItems": 2,
					"maxItems": 12,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"properties": {
							"position": {
								"type": "integer",
								"minimum": 0,
								"maximum": 100
							},
							"value": {
								"type": "integer",
								"minimum": 0,
								"maximum": 100
							}
						},
						"required": ["position", "value"]
					}
				},
				"blur": {
					"type": "array",
					"minItems": 2,
					"maxItems": 12,
					"items": {
						"type": "object",
						"additionalProperties": false,
						"properties": {
							"position": {
								"type": "integer",
								"minimum": 0,
								"maximum": 100
							},
							"value": {
								"type": "integer",
								"minimum": 0,
								"maximum": 100
							}
						},
						"required": ["position", "value"]
					}
				},
				"origin": { "enum": [
					"top left",
					"top center",
					"top right",
					"center left",
					"center center",
					"center right",
					"bottom left",
					"bottom center",
					"bottom right"
				] },
				"easing": {
					"type": "integer",
					"minimum": -100,
					"maximum": 100
				},
				"target": { "enum": ["element", "parent"] },
				"start": { "$ref": "#/$defs/scrollOffset" },
				"end": { "$ref": "#/$defs/scrollOffset" },
				"zIndex": { "type": "boolean" },
				"breakpoint": {
					"type": "integer",
					"minimum": 0,
					"maximum": 4096
				}
			},
			"anyOf": [
				{
					"required": ["x"],
					"properties": { "x": true }
				},
				{
					"required": ["y"],
					"properties": { "y": true }
				},
				{
					"required": ["scale"],
					"properties": { "scale": true }
				},
				{
					"required": ["rotate"],
					"properties": { "rotate": true }
				},
				{
					"required": ["opacity"],
					"properties": { "opacity": true }
				},
				{
					"required": ["blur"],
					"properties": { "blur": true }
				}
			]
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
			"if": { "properties": { "type": { "const": "studio.command/set-motion" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setMotion" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-tracks" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setTracks" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-page-typography" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setPageTypography" } } }
		},
		{
			"if": { "properties": { "type": { "const": "studio.command/set-typography" } } },
			"then": { "properties": { "payload": { "$ref": "#/$defs/setTypography" } } }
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
		"setMotion": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"motion": { "$ref": "blueprint.schema.json#/$defs/motion" }
			}
		},
		"setTracks": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"tracks": { "$ref": "blueprint.schema.json#/$defs/tracks" }
			}
		},
		"setPageTypography": {
			"type": "object",
			"additionalProperties": false,
			"properties": { "typography": { "$ref": "blueprint.schema.json#/$defs/typography" } }
		},
		"setTypography": {
			"type": "object",
			"additionalProperties": false,
			"required": ["nodeId"],
			"properties": {
				"nodeId": { "$ref": "common.schema.json#/$defs/stableId" },
				"typography": { "$ref": "blueprint.schema.json#/$defs/typography" }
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
					"if": { "properties": { "type": { "const": "studio.command/set-motion" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setMotion" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-tracks" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setTracks" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-page-typography" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setPageTypography" } } }
				},
				{
					"if": { "properties": { "type": { "const": "studio.command/set-typography" } } },
					"then": { "properties": { "payload": { "$ref": "#/$defs/setTypography" } } }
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
			"maximum": 0x10000000000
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
					"maximum": 0x40000000
				},
				"maximumBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 0x10000000000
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
					"maximum": 0x10000000000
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
					"maximum": 0x10000000000
				},
				"totalBytes": {
					"type": "integer",
					"minimum": 0,
					"maximum": 0x10000000000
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
					"maximum": 0x10000000000
				},
				"chunkBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 0x40000000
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
					"maximum": 0x40000000
				},
				"maximumBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 0x10000000000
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
					"maximum": 0x10000000000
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
					"maximum": 0x10000000000
				},
				"chunkBytes": {
					"type": "integer",
					"minimum": 1024,
					"maximum": 0x40000000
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
						"parallax",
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
						"parallax",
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
					"maximum": 0xa00000
				},
				"maxExtensionBytes": {
					"type": "integer",
					"minimum": 0,
					"maximum": 0xa00000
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
					"maximum": 0xa00000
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
					"maximum": 0x10000000000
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
					"maximum": 0x6400000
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
					"minItems": 9,
					"maxItems": 9,
					"uniqueItems": true,
					"prefixItems": [
						{ "const": "countdown" },
						{ "const": "dialog" },
						{ "const": "lightbox" },
						{ "const": "navigation" },
						{ "const": "notice" },
						{ "const": "parallax" },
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
					"maximum": 0x40000000
				},
				"budgetBytes": {
					"type": "integer",
					"minimum": 1,
					"maximum": 0x40000000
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
							"minimum": -1e15,
							"maximum": 1e15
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
		"extensions": { "$ref": "common.schema.json#/$defs/extensions" },
		"siteStyle": { "$ref": "#/$defs/siteStyle" }
	},
	$defs: {
		"siteColor": {
			"type": "string",
			"minLength": 7,
			"maxLength": 7,
			"pattern": "^#[0-9A-Fa-f]{6}$"
		},
		"siteRole": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"font": { "enum": [
					"system",
					"sans",
					"serif",
					"classic",
					"mono",
					"inter",
					"urbanist",
					"roboto",
					"lato",
					"montserrat",
					"opensans",
					"poppins",
					"raleway",
					"merriweather",
					"nunito",
					"verdana",
					"trebuchet",
					"tahoma",
					"garamond"
				] },
				"color": { "$ref": "#/$defs/siteColor" },
				"decoration": { "enum": [
					"none",
					"underline",
					"line-through",
					"overline",
					"line",
					"bullet"
				] }
			}
		},
		"siteTextStyle": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"default": { "$ref": "#/$defs/siteRole" },
				"secondary": { "$ref": "#/$defs/siteRole" },
				"tertiary": { "$ref": "#/$defs/siteRole" },
				"size": {
					"type": "integer",
					"minimum": 8,
					"maximum": 256
				},
				"mobileSize": {
					"type": "integer",
					"minimum": 8,
					"maximum": 256
				},
				"tabletSize": {
					"type": "integer",
					"minimum": 8,
					"maximum": 256
				},
				"weight": { "enum": [
					"regular",
					"medium",
					"bold"
				] },
				"style": { "enum": ["normal", "italic"] },
				"lineHeight": {
					"type": "number",
					"minimum": .8,
					"maximum": 4
				},
				"letterSpacing": {
					"type": "number",
					"minimum": -5,
					"maximum": 30
				},
				"ruleColor": { "$ref": "#/$defs/siteColor" },
				"ruleWidth": {
					"type": "integer",
					"minimum": 1,
					"maximum": 16
				},
				"ruleGap": {
					"type": "integer",
					"minimum": 0,
					"maximum": 100
				},
				"ruleLength": {
					"type": "integer",
					"minimum": 1,
					"maximum": 100
				}
			}
		},
		"siteSurface": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"color": { "$ref": "#/$defs/siteColor" },
				"background": { "$ref": "#/$defs/siteColor" },
				"radius": {
					"type": "integer",
					"minimum": 0,
					"maximum": 100
				},
				"borderColor": { "$ref": "#/$defs/siteColor" },
				"borderWidth": {
					"type": "integer",
					"minimum": 0,
					"maximum": 12
				},
				"borderStyle": { "enum": [
					"solid",
					"dashed",
					"dotted"
				] },
				"transform": { "enum": [
					"none",
					"uppercase",
					"lowercase",
					"capitalize"
				] },
				"align": { "enum": [
					"start",
					"center",
					"end"
				] },
				"letterSpacing": {
					"type": "number",
					"minimum": -5,
					"maximum": 30
				},
				"shadow": { "enum": [
					"none",
					"soft",
					"strong"
				] },
				"padding": {
					"type": "integer",
					"minimum": 0,
					"maximum": 128
				}
			}
		},
		"siteLabel": {
			"type": "string",
			"minLength": 1,
			"maxLength": 120,
			"pattern": "^[^\\x00-\\x1f\\x7f<>]*$"
		},
		"siteUrl": {
			"type": "string",
			"maxLength": 2048,
			"pattern": "^(?:https://[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]{1,5})?(?:[/?#]|$)|/(?!/)|#)[^\\s\\\\<>\"'\\x00-\\x1f\\x7f]*$"
		},
		"sitePosition": { "enum": [
			"header",
			"footer",
			"both"
		] },
		"menuItem": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"label": { "$ref": "#/$defs/siteLabel" },
				"url": { "$ref": "#/$defs/siteUrl" }
			},
			"required": ["label", "url"]
		},
		"siteModule": { "oneOf": [
			{
				"type": "object",
				"additionalProperties": false,
				"properties": {
					"kind": { "const": "divider" },
					"position": { "$ref": "#/$defs/sitePosition" }
				},
				"required": ["kind", "position"]
			},
			{
				"type": "object",
				"additionalProperties": false,
				"properties": {
					"kind": { "enum": ["text", "heading"] },
					"position": { "$ref": "#/$defs/sitePosition" },
					"label": { "$ref": "#/$defs/siteLabel" }
				},
				"required": [
					"kind",
					"position",
					"label"
				]
			},
			{
				"type": "object",
				"additionalProperties": false,
				"properties": {
					"kind": { "enum": ["link", "button"] },
					"position": { "$ref": "#/$defs/sitePosition" },
					"label": { "$ref": "#/$defs/siteLabel" },
					"url": { "$ref": "#/$defs/siteUrl" }
				},
				"required": [
					"kind",
					"position",
					"label",
					"url"
				]
			}
		] },
		"siteRegion": {
			"type": "array",
			"maxItems": 5e3,
			"items": { "$ref": "blueprint.schema.json#/$defs/node" }
		},
		"siteStyle": {
			"type": "object",
			"additionalProperties": false,
			"properties": {
				"typography": {
					"type": "object",
					"additionalProperties": false,
					"properties": {
						"body": { "$ref": "#/$defs/siteTextStyle" },
						"h1": { "$ref": "#/$defs/siteTextStyle" },
						"h2": { "$ref": "#/$defs/siteTextStyle" },
						"h3": { "$ref": "#/$defs/siteTextStyle" },
						"h4": { "$ref": "#/$defs/siteTextStyle" },
						"h5": { "$ref": "#/$defs/siteTextStyle" },
						"h6": { "$ref": "#/$defs/siteTextStyle" }
					}
				},
				"background": { "$ref": "#/$defs/siteColor" },
				"link": { "$ref": "#/$defs/siteColor" },
				"button": { "$ref": "#/$defs/siteSurface" },
				"card": { "$ref": "#/$defs/siteSurface" },
				"form": { "$ref": "#/$defs/siteSurface" },
				"navigation": { "$ref": "#/$defs/siteSurface" },
				"spacing": {
					"type": "integer",
					"minimum": 0,
					"maximum": 128
				},
				"motion": { "$ref": "blueprint.schema.json#/$defs/motion" },
				"header": {
					"type": "string",
					"minLength": 0,
					"maxLength": 500,
					"pattern": "^[^\\x00-\\x1f\\x7f<>]*$"
				},
				"footer": {
					"type": "string",
					"minLength": 0,
					"maxLength": 500,
					"pattern": "^[^\\x00-\\x1f\\x7f<>]*$"
				},
				"menu": {
					"type": "array",
					"maxItems": 32,
					"items": { "$ref": "#/$defs/menuItem" }
				},
				"menuPosition": { "$ref": "#/$defs/sitePosition" },
				"modules": {
					"type": "array",
					"maxItems": 32,
					"items": { "$ref": "#/$defs/siteModule" }
				},
				"headerBlocks": { "$ref": "#/$defs/siteRegion" },
				"footerBlocks": { "$ref": "#/$defs/siteRegion" },
				"headerStyle": { "$ref": "#/$defs/siteSurface" },
				"footerStyle": { "$ref": "#/$defs/siteSurface" },
				"mobileMenu": { "enum": ["collapse", "wrap"] },
				"contentWidth": {
					"type": "integer",
					"minimum": 320,
					"maximum": 2560
				}
			}
		}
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
// node_modules/@kumwe/studio-core/dist/bounded-values.js
function exactRecord(e, t, n) {
	if (typeof e != `object` || !e || Array.isArray(e) || Object.getPrototypeOf(e) !== Object.prototype) throw TypeError(`${n} must be a plain JSON object.`);
	let r = e, i = new Set(t), a = Object.keys(r).find((e) => !i.has(e));
	if (a !== void 0) throw TypeError(`${n} contains unknown member ${a}.`);
	return r;
}
function integer(e, t, n, r) {
	if (typeof e != `number` || !Number.isInteger(e) || e < t || e > n) throw RangeError(`${r} must be an integer from ${t} through ${n}.`);
	return e;
}
function optionalEnum(e, t, n) {
	if (e !== void 0) {
		if (typeof e != `string` || !t.some((t) => t === e)) throw TypeError(`${n} is not an allowed presentation value.`);
		return e;
	}
}
// node_modules/@kumwe/studio-core/dist/motion.js
function r$5(r) {
	let i = {
		x: [-4096, 4096],
		y: [-4096, 4096],
		rotate: [-3600, 3600],
		scale: [0, 1e3],
		opacity: [0, 100],
		blur: [0, 100]
	}, a = Object.keys(i), o = exactRecord(r, [
		...a,
		`origin`,
		`easing`,
		`target`,
		`start`,
		`end`,
		`zIndex`,
		`breakpoint`
	], `Parallax`), s = {};
	for (let r of a) {
		let a = o[r];
		if (a === void 0) continue;
		if (!Array.isArray(a) || a.length < 2 || a.length > 12) throw RangeError(`Each parallax effect needs two to twelve stops.`);
		let [c, l] = i[r], u = -1;
		s[r] = Array.from(a, (i) => {
			let a = exactRecord(i, r === `x` || r === `y` ? [
				`position`,
				`value`,
				`unit`
			] : [`position`, `value`], `Scroll stop`), o = integer(a.position, u + 1, 100, `Scroll position`);
			u = o;
			let s = integer(a.value, c, l, `Scroll value`), d = optionalEnum(a.unit, [
				`px`,
				`%`,
				`vw`,
				`vh`
			], `Translation unit`);
			return d === void 0 ? {
				position: o,
				value: s
			} : {
				position: o,
				value: s,
				unit: d
			};
		});
	}
	if (Object.keys(s).length === 0) throw TypeError(`Parallax needs at least one effect.`);
	let c = optionalEnum(o.origin, [
		`top left`,
		`top center`,
		`top right`,
		`center left`,
		`center center`,
		`center right`,
		`bottom left`,
		`bottom center`,
		`bottom right`
	], `Transform origin`), l = optionalEnum(o.target, [`element`, `parent`], `Scroll target`);
	if (c !== void 0 && (s.origin = c), l !== void 0 && (s.target = l), o.easing !== void 0 && (s.easing = integer(o.easing, -100, 100, `Scroll easing`)), o.breakpoint !== void 0 && (s.breakpoint = integer(o.breakpoint, 0, 4096, `Scroll breakpoint`)), o.zIndex !== void 0) {
		if (typeof o.zIndex != `boolean`) throw TypeError(`zIndex must be a boolean.`);
		s.zIndex = o.zIndex;
	}
	for (let n of [`start`, `end`]) {
		if (o[n] === void 0) continue;
		let r = [
			`px`,
			`vh`,
			`percent`
		], i = exactRecord(o[n], r, `Scroll offset`), a = {};
		for (let e of r) {
			let n = e === `px` ? 4096 : 200;
			i[e] !== void 0 && (a[e] = integer(i[e], -n, n, `Scroll offset`));
		}
		s[n] = a;
	}
	return s;
}
function parseStudioMotion(i) {
	let a = exactRecord(i, [
		`delay`,
		`direction`,
		`distance`,
		`duration`,
		`easing`,
		`parallax`
	], `Motion`), o = optionalEnum(a.direction, [
		`down`,
		`left`,
		`right`,
		`up`
	], `direction`), s = optionalEnum(a.easing, [
		`linear`,
		`ease`,
		`ease-in`,
		`ease-out`,
		`ease-in-out`
	], `easing`);
	return {
		...a.delay === void 0 ? {} : { delay: integer(a.delay, 0, 5e3, `Delay`) },
		...o === void 0 ? {} : { direction: o },
		...a.distance === void 0 ? {} : { distance: integer(a.distance, 1, 150, `Distance`) },
		...a.duration === void 0 ? {} : { duration: integer(a.duration, 100, 5e3, `Duration`) },
		...s === void 0 ? {} : { easing: s },
		...a.parallax === void 0 ? {} : { parallax: r$5(a.parallax) }
	};
}
// node_modules/@kumwe/studio-core/dist/profile-validator.js
var e = /* @__PURE__ */ new Set([
	`array`,
	`boolean`,
	`integer`,
	`null`,
	`number`,
	`object`,
	`string`
]);
var t$1 = new Set(`$defs.$id.$ref.$schema.additionalProperties.allOf.anyOf.const.contains.default.dependentRequired.description.else.enum.examples.exclusiveMaximum.exclusiveMinimum.if.items.maxItems.maxContains.maxLength.maxProperties.maximum.minItems.minContains.minLength.minProperties.minimum.multipleOf.not.oneOf.pattern.prefixItems.properties.propertyNames.readOnly.required.then.title.type.uniqueItems.writeOnly`.split(`.`));
var CompiledSchemaValidator = class {
	errors = null;
	#e;
	constructor(e) {
		this.#e = e;
	}
	validate(e) {
		let t = [], n = c$6(this.#e.root, e, ``, t, this.#e, /* @__PURE__ */ new Set(), /* @__PURE__ */ new WeakMap()), r = _$5(t);
		if (n === r.length > 0) throw TypeError(`Schema validation verdict and diagnostics disagree.`);
		return this.errors = r.length > 0 ? r : null, n;
	}
};
function compileProfileSchema(e, t = {}) {
	if (!C$5(e)) throw TypeError(`Schema root must be a plain JSON Schema object.`);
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
		if (!C$5(e)) throw TypeError(`Registry schema documents must be plain JSON Schema objects.`);
		a(e, !0);
	}
	let s = /* @__PURE__ */ new WeakMap(), c = /* @__PURE__ */ new WeakMap(), l = [];
	for (let e of r) n$4(e, s, l);
	for (let e of l) c.set(e.node, o$4(e, i));
	return new CompiledSchemaValidator({
		patterns: s,
		references: c,
		root: e
	});
}
function n$4(e, n, o) {
	let s = /* @__PURE__ */ new WeakSet(), c = (c, f) => {
		let p = A$5(e, f);
		if (!C$5(c)) throw TypeError(`${p} must be a plain JSON Schema object.`);
		if (s.has(c)) throw TypeError(`${p} reuses or cycles a schema object.`);
		s.add(c), e.schemaPointers.add(f);
		for (let [s, p] of T$5(c)) {
			let m = A$5(e, O$5(f, s));
			if (!t$1.has(s)) throw TypeError(`${m} uses keyword ${JSON.stringify(s)}, which the Studio schema interpreter does not support.`);
			switch (s) {
				case `$id`:
					if (f !== ``) throw TypeError(`${m} may only appear at the document root.`);
					break;
				case `$schema`:
					if (p !== `https://json-schema.org/draft/2020-12/schema`) throw TypeError(`${m} must declare JSON Schema Draft 2020-12.`);
					break;
				case `$ref`:
					if (typeof p != `string` || x$5(p) > 500) throw TypeError(`${m} must be a string of at most 500 characters.`);
					o.push({
						document: e,
						node: c,
						pointer: f,
						reference: p
					});
					break;
				case `$defs`:
				case `properties`:
					u(p, O$5(f, s));
					break;
				case `additionalProperties`:
				case `contains`:
				case `else`:
				case `if`:
				case `items`:
				case `not`:
				case `propertyNames`:
				case `then`:
					l(p, O$5(f, s));
					break;
				case `allOf`:
				case `anyOf`:
				case `oneOf`:
				case `prefixItems`:
					d(p, O$5(f, s));
					break;
				case `type`:
					i$5(p, m);
					break;
				case `enum`:
					if (!w$5(p) || p.length === 0) throw TypeError(`${m} must be a dense, non-empty JSON array.`);
					for (let e = 0; e < p.length; e += 1) if (p.slice(0, e).some((t) => b$5(t, p[e]))) throw TypeError(`${m} must contain unique JSON values.`);
					break;
				case `examples`:
					if (!w$5(p)) throw TypeError(`${m} must be a dense JSON array.`);
					break;
				case `const`:
				case `default`: break;
				case `required`:
					a$4(p, m);
					break;
				case `dependentRequired`:
					if (!C$5(p)) throw TypeError(`${m} must be an object of property-name arrays.`);
					for (let [e, t] of T$5(p)) a$4(t, `${m}.${e}`);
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
					n.set(c, r$4(p, m));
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
		if (!C$5(t)) throw TypeError(`${A$5(e, n)} must be an object of schemas.`);
		for (let [e, r] of T$5(t)) l(r, O$5(n, e));
	}, d = (t, n) => {
		if (!w$5(t) || t.length === 0) throw TypeError(`${A$5(e, n)} must be a dense, non-empty array of schemas.`);
		for (let [e, r] of t.entries()) l(r, O$5(n, String(e)));
	};
	c(e.root, ``);
}
function r$4(e, t) {
	if (typeof e != `string` || x$5(e) > 500) throw TypeError(`${t} must be a lexical pattern of at most 500 characters.`);
	try {
		return new RegExp(e, `u`);
	} catch (e) {
		throw TypeError(`${t} is not a valid Unicode regular expression.`, { cause: e });
	}
}
function i$5(t, n) {
	if (typeof t == `string`) {
		if (!e.has(t)) throw TypeError(`${n} names an unknown JSON Schema type.`);
		return;
	}
	if (!w$5(t) || t.length === 0) throw TypeError(`${n} must be a type name or a dense, non-empty array of them.`);
	let r = /* @__PURE__ */ new Set();
	for (let i of t) {
		if (typeof i != `string` || !e.has(i) || r.has(i)) throw TypeError(`${n} must list unique, known JSON Schema type names.`);
		r.add(i);
	}
}
function a$4(e, t) {
	if (!w$5(e)) throw TypeError(`${t} must be a dense array of property names.`);
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (typeof r != `string` || n.has(r)) throw TypeError(`${t} must list unique property-name strings.`);
		n.add(r);
	}
}
function o$4(e, t) {
	let n = `${A$5(e.document, e.pointer)}/$ref`, r = e.reference.indexOf(`#`), i = r === -1 ? e.reference : e.reference.slice(0, r), a = r === -1 ? `` : e.reference.slice(r + 1), o;
	if (i === ``) o = e.document;
	else {
		let r = s$5(e.document.baseUri, i, n), a = t.get(r);
		if (a === void 0) throw TypeError(`${n} references ${r}, which is not in the registry.`);
		o = a;
	}
	if (a !== `` && !a.startsWith(`/`)) throw TypeError(`${n} must use a JSON Pointer fragment.`);
	let c = a === `` ? [] : a.slice(1).split(`/`).map((e) => function(e, t) {
		if (/(?:~[^01]|~$)/u.test(e)) throw TypeError(`${t} is not a valid JSON Pointer reference.`);
		return e.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`);
	}(e, n)), l = c.map((e) => `/${k$5(e)}`).join(``);
	if (l !== `` && !o.schemaPointers.has(l)) throw TypeError(`${n} does not reference a schema position.`);
	let u = o.root;
	for (let e of c) if (Array.isArray(u)) {
		let t = Number(e);
		if (!Number.isInteger(t) || t < 0 || t >= u.length) throw TypeError(`${n} does not resolve to a schema.`);
		u = u[t];
	} else if (C$5(u) && Object.hasOwn(u, e)) u = u[e];
	else throw TypeError(`${n} does not resolve to a schema.`);
	if (typeof u == `boolean` || C$5(u)) return u;
	throw TypeError(`${n} does not resolve to a schema.`);
}
function s$5(e, t, n) {
	if (/^[A-Za-z][A-Za-z0-9+.-]*:/u.test(t)) return t;
	if (e === void 0) throw TypeError(`${n} uses a relative reference without a document base URI.`);
	if (t.startsWith(`/`) || t.split(`/`).some((e) => e === `..` || e === `.`)) throw TypeError(`${n} must stay within the schema registry root.`);
	return e.slice(0, e.lastIndexOf(`/`) + 1) + t;
}
function c$6(e, t, n, r, i, a, o) {
	if (typeof e == `boolean`) return e || r.push({
		instancePath: n,
		keyword: `false`,
		message: `boolean schema is false`
	}), e;
	let s = function(e, t, n, r) {
		return (e.get(t)?.get(n))?.get(r);
	}(o, e, n, t);
	if (s !== void 0) {
		for (let e of s.diagnostics) r.push({ ...e });
		return s.valid;
	}
	if (a.has(e)) throw RangeError(`Schema evaluation cycled without consuming instance input.`);
	a.add(e);
	let c = r.length, u;
	try {
		u = l$6(e, t, n, r, i, a, o);
	} finally {
		a.delete(e);
	}
	let d = _$5(r.slice(c));
	if (u === d.length > 0) throw TypeError(`Subschema validation verdict and diagnostics disagree.`);
	return g$6(o, e, n, t, {
		diagnostics: d,
		valid: u
	}), u;
}
function l$6(e, t, n, r, i, a, o) {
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
		c$6(l, t, n, r, i, a, o) || (s = !1);
	}
	let p = e.type;
	return typeof p == `string` ? v$5(p, t) || l(`type`, `must be ${p}`) : Array.isArray(p) && (p.some((e) => typeof e == `string` && v$5(e, t)) || l(`type`, `must be ${p.join(`,`)}`)), e.enum !== void 0 && Array.isArray(e.enum) && (e.enum.some((e) => b$5(e, t)) || l(`enum`, `must be equal to one of the allowed values`)), Object.hasOwn(e, `const`) && !b$5(e.const, t) && l(`const`, `must be equal to constant`), u$6(e, t, n, r, i, a, o, l), typeof t == `string` ? d$7(e, t, l, i) : typeof t == `number` && Number.isFinite(t) ? f$7(e, t, l) : Array.isArray(t) ? m$6(e, t, n, r, i, o, l) || (s = !1) : S$5(t) && (h$6(e, t, n, r, i, o, l) || (s = !1)), s;
}
function u$6(e, t, n, r, i, a, o, s) {
	let l = (e) => c$6(e, t, n, [], i, a, o);
	if (Array.isArray(e.allOf)) for (let l of e.allOf) c$6(l, t, n, r, i, a, o) || s(`allOf`, `must match all schemas in allOf`);
	if (Array.isArray(e.anyOf) && (e.anyOf.some((e) => l(e)) || s(`anyOf`, `must match a schema in anyOf`)), Array.isArray(e.oneOf)) {
		let t = 0;
		for (let n of e.oneOf) if (l(n) && (t += 1) > 1) break;
		t !== 1 && s(`oneOf`, `must match exactly one schema in oneOf`);
	}
	if (e.not !== void 0 && l(e.not) && s(`not`, `must NOT be valid`), e.if !== void 0) {
		let u = l(e.if) ? e.then : e.else;
		u !== void 0 && !c$6(u, t, n, r, i, a, o) && s(`if`, `must match the conditional schema`);
	}
}
function d$7(e, t, n, r) {
	let i = e.minLength, a = e.maxLength;
	if (typeof i == `number` || typeof a == `number`) {
		let e = x$5(t);
		typeof i == `number` && e < i && n(`minLength`, `must NOT have fewer than ${i} characters`), typeof a == `number` && e > a && n(`maxLength`, `must NOT have more than ${a} characters`);
	}
	if (typeof e.pattern == `string`) {
		let i = r.patterns.get(e);
		if (i === void 0) throw TypeError(`Schema pattern was not compiled.`);
		i.test(t) || n(`pattern`, `must match pattern "${e.pattern}"`);
	}
}
function f$7(e, t, n) {
	typeof e.minimum == `number` && t < e.minimum && n(`minimum`, `must be >= ${e.minimum}`), typeof e.maximum == `number` && t > e.maximum && n(`maximum`, `must be <= ${e.maximum}`), typeof e.exclusiveMinimum == `number` && t <= e.exclusiveMinimum && n(`exclusiveMinimum`, `must be > ${e.exclusiveMinimum}`), typeof e.exclusiveMaximum == `number` && t >= e.exclusiveMaximum && n(`exclusiveMaximum`, `must be < ${e.exclusiveMaximum}`), typeof e.multipleOf == `number` && (function(e, t) {
		let n = p$7(e), r = p$7(t), i = n.exponent - r.exponent;
		return i >= 0 ? n.coefficient * 10n ** BigInt(i) % r.coefficient == 0n : n.coefficient % (r.coefficient * 10n ** BigInt(-i)) == 0n;
	}(t, e.multipleOf) || n(`multipleOf`, `must be multiple of ${e.multipleOf}`));
}
function p$7(e) {
	let t = JSON.stringify(Object.is(e, -0) ? 0 : e), n = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/u.exec(t);
	if (n === null) throw TypeError(`Canonical decimal conversion requires a finite number.`);
	let r = n[3] ?? ``, i = BigInt(`${n[1] ?? ``}${n[2]}${r}`), a = Number(n[4] ?? 0) - r.length;
	for (; i !== 0n && i % 10n == 0n;) i /= 10n, a += 1;
	return {
		coefficient: i,
		exponent: a
	};
}
function m$6(e, t, n, r, i, a, o) {
	let s = !0, l = (e, o) => {
		c$6(e, t[o], `${n}/${o}`, r, i, /* @__PURE__ */ new Set(), a) || (s = !1);
	}, u = Array.isArray(e.prefixItems) ? e.prefixItems : void 0, d = u?.length ?? 0;
	if (u !== void 0) for (let e = 0; e < Math.min(d, t.length); e += 1) l(u[e], e);
	let f = e.items;
	if (f !== void 0 && t.length > d) {
		if (f === !1) o(`items`, `must NOT have more than ${d} items`);
		else if (f !== !0) for (let e = d; e < t.length; e += 1) l(f, e);
	}
	if (typeof e.minItems == `number` && t.length < e.minItems && o(`minItems`, `must NOT have fewer than ${e.minItems} items`), typeof e.maxItems == `number` && t.length > e.maxItems && o(`maxItems`, `must NOT have more than ${e.maxItems} items`), e.uniqueItems === !0) {
		let e = y$5(t);
		e !== void 0 && o(`uniqueItems`, `must NOT have duplicate items (items ## ${e[0]} and ${e[1]} are identical)`);
	}
	if (e.contains !== void 0) {
		let r = typeof e.minContains == `number` ? e.minContains : 1, s = typeof e.maxContains == `number` ? e.maxContains : 1 / 0, l = 0;
		for (let r = 0; r < t.length; r += 1) c$6(e.contains, t[r], `${n}/${r}`, [], i, /* @__PURE__ */ new Set(), a) && (l += 1);
		(l < r || l > s) && o(`contains`, `must contain ${Number.isFinite(s) ? `between ${r} and ${s}` : `at least ${r}`} matching items`);
	}
	return s;
}
function h$6(e, t, n, r, i, a, o) {
	let s = !0, l = Object.keys(t).filter((e) => t[e] !== void 0).sort(D$5), u = (e) => Object.hasOwn(t, e) && t[e] !== void 0, d = C$5(e.properties) ? e.properties : void 0;
	if (d !== void 0) for (let [e, o] of T$5(d)) u(e) && !c$6(o, t[e], `${n}/${k$5(e)}`, r, i, /* @__PURE__ */ new Set(), a) && (s = !1);
	if (Array.isArray(e.required)) for (let t of E$5(e.required)) u(t) || o(`required`, `must have required property '${t}'`);
	let f = e.additionalProperties;
	if (f !== void 0) for (let e of l) d !== void 0 && Object.hasOwn(d, e) || (f === !1 ? o(`additionalProperties`, `must NOT have additional properties`) : f !== !0 && !c$6(f, t[e], `${n}/${k$5(e)}`, r, i, /* @__PURE__ */ new Set(), a) && (s = !1));
	let p = e.propertyNames;
	if (p !== void 0) for (let e of l) c$6(p, e, n, [], i, /* @__PURE__ */ new Set(), a) || o(`propertyNames`, `property name '${e}' is invalid`);
	let m = e.dependentRequired;
	if (C$5(m)) {
		for (let [e, t] of T$5(m)) if (u(e) && Array.isArray(t)) for (let n of E$5(t)) u(n) || o(`dependentRequired`, `must have property ${n} when property ${e} is present`);
	}
	return typeof e.minProperties == `number` && l.length < e.minProperties && o(`minProperties`, `must NOT have fewer than ${e.minProperties} properties`), typeof e.maxProperties == `number` && l.length > e.maxProperties && o(`maxProperties`, `must NOT have more than ${e.maxProperties} properties`), s;
}
function g$6(e, t, n, r, i) {
	let a = e.get(t);
	a === void 0 && (a = /* @__PURE__ */ new Map(), e.set(t, a));
	let o = a.get(n);
	o === void 0 && (o = /* @__PURE__ */ new Map(), a.set(n, o)), o.set(r, i);
}
function _$5(e) {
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
function v$5(e, t) {
	switch (e) {
		case `array`: return Array.isArray(t);
		case `boolean`: return typeof t == `boolean`;
		case `integer`: return typeof t == `number` && Number.isFinite(t) && t % 1 == 0;
		case `null`: return t === null;
		case `number`: return typeof t == `number` && Number.isFinite(t);
		case `object`: return S$5(t);
		case `string`: return typeof t == `string`;
		default: return !1;
	}
}
function y$5(e) {
	for (let t = 1; t < e.length; t += 1) for (let n = 0; n < t; n += 1) if (b$5(e[t], e[n])) return [n, t];
}
function b$5(e, t) {
	if (e === t) return !0;
	if (Array.isArray(e) && Array.isArray(t)) {
		if (e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n += 1) if (!b$5(e[n], t[n])) return !1;
		return !0;
	}
	if (typeof e == `object` && typeof t == `object` && e !== null && t !== null && !Array.isArray(e) && !Array.isArray(t)) {
		let n = Object.keys(e), r = t;
		if (n.length !== Object.keys(t).length) return !1;
		for (let i of n) if (!Object.hasOwn(t, i) || !b$5(e[i], r[i])) return !1;
		return !0;
	}
	return !1;
}
function x$5(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		t += 1;
		let r = e.charCodeAt(n);
		r >= 55296 && r <= 56319 && n + 1 < e.length && (e.charCodeAt(n + 1) & 64512) == 56320 && (n += 1);
	}
	return t;
}
function S$5(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function C$5(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function w$5(e) {
	if (!Array.isArray(e)) return !1;
	let t = Object.keys(e);
	return t.length === e.length && t.every((e, t) => e === String(t));
}
function T$5(e) {
	return Object.entries(e).sort(([e], [t]) => D$5(e, t));
}
function E$5(e) {
	let t = [];
	for (let n of e) typeof n == `string` && t.push(n);
	return t.sort(D$5);
}
function D$5(e, t) {
	return e < t ? -1 : +(e > t);
}
function O$5(e, t) {
	return `${e}/${k$5(t)}`;
}
function k$5(e) {
	return e.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`);
}
function A$5(e, t) {
	return `${e.baseUri ?? `schema`}#${t}`;
}
// node_modules/@kumwe/studio-core/dist/schema-profile.js
var n$3 = 1e4;
var r$3 = 1024;
var i$4 = 1e4;
var a$3 = 1e3;
var o$3 = 262144;
var s$4 = 1024;
var c$5 = 1e3;
Object.freeze({
	maxAlternatives: 64,
	maxDescriptionLength: n$3,
	maxEnumMembers: r$3,
	maxExamples: 100,
	maxJsonDepth: 64,
	maxJsonItems: i$4,
	maxJsonProperties: a$3,
	maxObjectKeyLength: 200,
	maxPropertyNames: 512,
	maxReferenceLength: 500,
	maxReferences: 128,
	maxSchemaBytes: o$3,
	maxSchemaDepth: 32,
	maxSchemaMapProperties: 512,
	maxSchemaNodes: s$4,
	maxTitleLength: c$5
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
var l$5 = new Set(`$defs.$ref.$schema.additionalProperties.allOf.anyOf.const.default.dependentRequired.description.else.enum.examples.exclusiveMaximum.exclusiveMinimum.if.items.maxItems.maxLength.maxProperties.maximum.minItems.minLength.minProperties.minimum.multipleOf.not.oneOf.prefixItems.properties.propertyNames.readOnly.required.then.title.type.uniqueItems.writeOnly`.split(`.`));
var u$5 = /* @__PURE__ */ new Set([
	`array`,
	`boolean`,
	`integer`,
	`null`,
	`number`,
	`object`,
	`string`
]);
var d$6 = class extends RangeError {};
var f$6 = class extends TypeError {};
function compileStudioPropertySchema(e) {
	J(e) || I(`invalid-root`, ``, `Studio property schema root must be a JSON Schema object.`);
	try {
		H(e);
	} catch (e) {
		e instanceof d$6 && I(`limit-exceeded`, ``, `Studio property schema exceeds ${o$3} canonical UTF-8 bytes.`), e instanceof f$6 || I(`invalid-root`, ``, `Studio property schema must be a bounded canonical JSON document.`, e);
	}
	let n = {
		references: 0,
		schemaNodes: 0,
		seen: /* @__PURE__ */ new WeakSet()
	}, r = [];
	O$4(() => p$6(e, ``, 1, n), r), O$4(() => N$2(e), r), O$4(() => function(e) {
		e.additionalProperties !== !1 && I(`invalid-root`, `/additionalProperties`, `Studio property schema root must declare additionalProperties: false.`), e.type !== `object` && I(`invalid-root`, `/type`, `Studio property schema root must declare exactly type "object".`);
	}(e), r);
	let i = k$4(e, r);
	if (i !== void 0) throw i;
	try {
		return compileProfileSchema(e);
	} catch (e) {
		I(`invalid-keyword-value`, ``, `Studio property schema does not compile under the strict profile.`, e);
	}
}
function assertStudioPropertySchema(e) {
	compileStudioPropertySchema(e);
}
function p$6(e, t, r, i) {
	J(e) || I(`invalid-keyword-value`, t, `${R(t)} must be a JSON Schema object.`), q(e, t, i), _$4(t, r, i);
	for (let [a, o] of W(e)) {
		let e = L(t, a);
		switch (M$2(a, t), l$5.has(a) || I(`unsupported-keyword`, e, `${R(e)} uses keyword ${JSON.stringify(a)}, which is not allowed by the Studio Schema Profile.`), a) {
			case `$defs`:
			case `properties`:
				m$5(o, e, r + 1, i);
				break;
			case `additionalProperties`:
			case `else`:
			case `if`:
			case `items`:
			case `not`:
			case `propertyNames`:
			case `then`:
				g$5(o, e, r + 1, i);
				break;
			case `allOf`:
			case `anyOf`:
			case `oneOf`:
			case `prefixItems`:
				h$5(o, e, r + 1, i);
				break;
			case `$ref`:
				v$4(o, e, i);
				break;
			case `$schema`:
				o !== `https://json-schema.org/draft/2020-12/schema` && I(`invalid-keyword-value`, e, `${R(e)} must declare JSON Schema Draft 2020-12.`);
				break;
			case `enum`:
				y$4(o, e, 1, i);
				break;
			case `examples`:
				b$4(o, e, 1, i);
				break;
			case `dependentRequired`:
				x$4(o, e, i);
				break;
			case `required`:
				S$4(o, e, 512, i);
				break;
			case `type`:
				C$4(o, e, i);
				break;
			case `description`:
				w$4(o, e, n$3);
				break;
			case `title`:
				w$4(o, e, c$5);
				break;
			case `maxItems`:
			case `maxLength`:
			case `maxProperties`:
			case `minItems`:
			case `minLength`:
			case `minProperties`:
				T$4(o, e);
				break;
			case `exclusiveMaximum`:
			case `exclusiveMinimum`:
			case `maximum`:
			case `minimum`:
				E$4(o, e);
				break;
			case `multipleOf`:
				E$4(o, e), o <= 0 && I(`invalid-keyword-value`, e, `${R(e)} must be greater than zero.`);
				break;
			case `readOnly`:
			case `uniqueItems`:
			case `writeOnly`:
				typeof o != `boolean` && I(`invalid-keyword-value`, e, `${R(e)} must be a boolean.`);
				break;
			case `const`:
			case `default`: D$4(o, e, 1, i);
		}
	}
}
function m$5(e, t, n, r) {
	J(e) || I(`invalid-keyword-value`, t, `${R(t)} must be an object of schemas.`), q(e, t, r);
	let i = Object.keys(e);
	i.length > 512 && I(`limit-exceeded`, t, `${R(t)} exceeds 512 schema entries.`);
	for (let a of i.sort(K)) M$2(a, t), p$6(e[a], L(t, a), n, r);
}
function h$5(e, t, n, r) {
	Array.isArray(e) && G(e) || I(`invalid-keyword-value`, t, `${R(t)} must be a dense JSON array of schemas.`), e.length === 0 && I(`invalid-keyword-value`, t, `${R(t)} must contain at least one schema.`), e.length > 64 && I(`limit-exceeded`, t, `${R(t)} must contain at most 64 schemas.`), q(e, t, r);
	for (let [i, a] of e.entries()) g$5(a, L(t, String(i)), n, r);
}
function g$5(e, t, n, r) {
	typeof e == `boolean` ? _$4(t, n, r) : p$6(e, t, n, r);
}
function _$4(e, t, n) {
	t > 32 && I(`limit-exceeded`, e, `${R(e)} exceeds the Studio Schema Profile depth limit.`), n.schemaNodes += 1, n.schemaNodes > s$4 && I(`limit-exceeded`, e, `Studio property schema exceeds ${s$4} schema nodes.`);
}
function v$4(e, t, n) {
	B(e) || I(`invalid-reference`, t, `${R(t)} must be a bounded local JSON Pointer reference.`), n.references += 1, n.references > 128 && I(`limit-exceeded`, t, `Studio property schema exceeds 128 references.`);
}
function y$4(t, n, i, a) {
	Array.isArray(t) && G(t) || I(`invalid-keyword-value`, n, `${R(n)} must be a dense JSON array.`), t.length === 0 && I(`invalid-keyword-value`, n, `${R(n)} must contain at least one value.`), t.length > r$3 && I(`limit-exceeded`, n, `${R(n)} exceeds ${r$3} members.`), q(t, n, a);
	let o = /* @__PURE__ */ new Set();
	for (let [r, s] of t.entries()) {
		D$4(s, L(n, String(r)), i, a);
		let t = canonicalStringify(s, { maximumDepth: 65 });
		o.has(t) && I(`invalid-keyword-value`, L(n, String(r)), `${R(n)} must contain unique JSON values.`), o.add(t);
	}
}
function b$4(e, t, n, r) {
	Array.isArray(e) && G(e) || I(`invalid-keyword-value`, t, `${R(t)} must be a dense JSON array.`), e.length > 100 && I(`limit-exceeded`, t, `${R(t)} exceeds 100 examples.`), q(e, t, r);
	for (let [i, a] of e.entries()) D$4(a, L(t, String(i)), n, r);
}
function x$4(e, t, n) {
	J(e) || I(`invalid-keyword-value`, t, `${R(t)} must be an object of property-name arrays.`), q(e, t, n);
	let r = Object.keys(e);
	r.length > 512 && I(`limit-exceeded`, t, `${R(t)} exceeds 512 dependency entries.`);
	for (let i of r.sort(K)) M$2(i, t), S$4(e[i], L(t, i), 512, n);
}
function S$4(e, t, n, r) {
	Array.isArray(e) && G(e) || I(`invalid-keyword-value`, t, `${R(t)} must be a dense array of property names.`), e.length > n && I(`limit-exceeded`, t, `${R(t)} exceeds ${n} property names.`), q(e, t, r);
	let i = /* @__PURE__ */ new Set();
	for (let [n, r] of e.entries()) typeof r != `string` && I(`invalid-keyword-value`, L(t, String(n)), `${R(t)} must contain only property-name strings.`), M$2(r, t, L(t, String(n))), i.has(r) && I(`invalid-keyword-value`, L(t, String(n)), `${R(t)} must list unique property names.`), i.add(r);
}
function C$4(e, t, n) {
	if (typeof e == `string`) {
		u$5.has(e) || I(`invalid-keyword-value`, t, `${R(t)} names an unknown JSON Schema type.`);
		return;
	}
	(!Array.isArray(e) || !G(e) || e.length === 0 || e.length > 7) && I(`invalid-keyword-value`, t, `${R(t)} must be a type name or a non-empty array of at most seven names.`), q(e, t, n);
	let r = /* @__PURE__ */ new Set();
	for (let [n, i] of e.entries()) (typeof i != `string` || !u$5.has(i) || r.has(i)) && I(`invalid-keyword-value`, L(t, String(n)), `${R(t)} must list unique, known JSON Schema type names.`), r.add(i);
}
function w$4(e, t, n) {
	typeof e != `string` && I(`invalid-keyword-value`, t, `${R(t)} must be a string.`), V(e) > n && I(`limit-exceeded`, t, `${R(t)} exceeds ${n} characters.`);
}
function T$4(e, t) {
	(typeof e != `number` || !Number.isInteger(e) || e < 0) && I(`invalid-keyword-value`, t, `${R(t)} must be a non-negative integer.`);
}
function E$4(e, t) {
	typeof e == `number` && Number.isFinite(e) || I(`invalid-keyword-value`, t, `${R(t)} must be a finite number.`);
}
function D$4(e, t, n, r) {
	if (!(e === null || typeof e == `boolean` || typeof e == `string` || typeof e == `number` && Number.isFinite(e))) {
		if (n > 64 && I(`limit-exceeded`, t, `${R(t)} exceeds the Studio Schema Profile JSON depth limit.`), Array.isArray(e)) {
			G(e) || I(`invalid-keyword-value`, t, `${R(t)} must be a dense JSON array.`), q(e, t, r), e.length > i$4 && I(`limit-exceeded`, t, `${R(t)} exceeds ${i$4} JSON items.`);
			for (let [i, a] of e.entries()) D$4(a, L(t, String(i)), n + 1, r);
		} else if (J(e)) {
			q(e, t, r);
			let i = Object.keys(e);
			i.length > a$3 && I(`limit-exceeded`, t, `${R(t)} exceeds ${a$3} JSON properties.`);
			for (let a of i.sort(K)) M$2(a, t), D$4(e[a], L(t, a), n + 1, r);
		} else I(`invalid-keyword-value`, t, `${R(t)} is not JSON-compatible.`);
	}
}
function O$4(e, t) {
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
function k$4(e, t) {
	let n;
	for (let r of t) (n === void 0 || A$4(e, r.schemaPath, n.schemaPath) < 0) && (n = r);
	return n;
}
function A$4(e, t, n) {
	let r = j$3(t), i = j$3(n), a = e, o = Math.min(r.length, i.length);
	for (let e = 0; e < o; e += 1) {
		let t = r[e], n = i[e];
		if (t === void 0 || n === void 0) break;
		if (t !== n) {
			if (Array.isArray(a)) {
				let e = Number(t), r = Number(n);
				if (Number.isSafeInteger(e) && Number.isSafeInteger(r)) return e - r;
			}
			return K(t, n);
		}
		a = (J(a) || Array.isArray(a)) && Object.hasOwn(a, t) ? a[t] : void 0;
	}
	return r.length - i.length;
}
function j$3(e) {
	return e === `` ? [] : e.slice(1).split(`/`).map((e) => e.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`));
}
function M$2(e, t, n = L(t, e)) {
	V(e) > 200 && I(`limit-exceeded`, n, `${R(t)} contains an object member name longer than 200 characters.`), (e.length === 0 || e === `__proto__` || e === `constructor` || e === `prototype` || z(e)) && I(`unsafe-member`, n, `${R(t)} contains forbidden object member name ${JSON.stringify(e)}.`);
}
function N$2(e) {
	let t = [], n = /* @__PURE__ */ new Map(), r = [], i = [], a = [], o = /* @__PURE__ */ new WeakSet(), s = 0, c = (e, t) => ({
		parent: e,
		token: t
	}), l = (e) => {
		let t = [], n = e;
		for (; n !== void 0;) t.push(n.token), n = n.parent;
		let r = ``;
		for (let e = t.length - 1; e >= 0; --e) {
			let n = t[e];
			n !== void 0 && (r = L(r, n));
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
			if (!J(e)) return;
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
		for (let [i, o] of W(n.node)) {
			let f = c(n.path, i);
			switch (i) {
				case `$defs`:
				case `properties`:
					if (J(o)) {
						let e = Object.keys(o), t = e.length <= 512;
						t && e.sort(K);
						for (let r of e) p(o[r], c(f, r), n.diagnosticsEligible && t);
					}
					break;
				case `$ref`:
					if (B(o)) {
						let i = n.diagnosticsEligible && (s += 1) <= 128, c = i ? l(f) : ``;
						try {
							let n = F(e, o, c);
							if (!n.schemaPosition) i && t.push(new StudioSchemaProfileError(`invalid-reference`, c, `Local schema reference ${o} does not resolve to a schema position.`));
							else if (J(n.value)) {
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
					let e = o.length > 0 && o.length <= 64 && G(o);
					for (let t = 0; t < o.length; t += 1) Object.hasOwn(o, t) && p(o[t], c(f, String(t)), n.diagnosticsEligible && e);
				}
			}
		}
		for (let e = i.length - 1; e >= 0; --e) {
			let t = i[e];
			t !== void 0 && f.push(t);
		}
	}
	let p = P$1(r, i);
	for (let e of a) p[e.source] === p[e.target] && t.push(new StudioSchemaProfileError(`recursive-schema`, e.path, `Recursive contributed schemas are not admitted by the alpha profile.`));
	let m = k$4(e, t);
	if (m !== void 0) throw m;
}
function P$1(e, t) {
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
function F(e, t, n) {
	if (t === `#`) return {
		schemaPosition: !0,
		value: e
	};
	let r = e, i = `schema`;
	for (let e of t.slice(2).split(`/`)) {
		let a = e.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`), o = `other`;
		if (i === `schema` && J(r)) switch (a) {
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
		else (i === `schema-map` && J(r) || i === `schema-array` && Array.isArray(r)) && (o = `schema`);
		!J(r) && !Array.isArray(r) && I(`invalid-reference`, n, `Local schema reference ${t} does not resolve to a schema.`), Object.hasOwn(r, a) || I(`invalid-reference`, n, `Local schema reference ${t} does not resolve to a schema.`), r = r[a], i = o;
	}
	return typeof r != `boolean` && !J(r) && I(`invalid-reference`, n, `Local schema reference ${t} does not resolve to a schema.`), {
		schemaPosition: i === `schema`,
		value: r
	};
}
function I(e, t, n, r) {
	throw new StudioSchemaProfileError(e, t, n, r === void 0 ? void 0 : { cause: r });
}
function L(e, t) {
	return `${e}/${t.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`)}`;
}
function R(e) {
	return e === `` ? `schema root` : e;
}
function z(e) {
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !0;
	}
	return !1;
}
function B(e) {
	return typeof e == `string` && V(e) <= 500 && !z(e) && /^#(?:\/(?:[A-Za-z0-9._!$&'()*+,;=:@-]|~[01])*)*$/u.test(e);
}
function V(e) {
	let t = 0;
	for (let n = 0; n < e.length; n += 1) {
		t += 1;
		let r = e.charCodeAt(n);
		r >= 55296 && r <= 56319 && n + 1 < e.length && (e.charCodeAt(n + 1) & 64512) == 56320 && (n += 1);
	}
	return t;
}
function H(e) {
	let t = [e], n = /* @__PURE__ */ new WeakSet(), r = 0, i = (e) => {
		if ((r += e) > o$3) throw new d$6();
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
				if (!Number.isFinite(e)) throw new f$6();
				i(JSON.stringify(Object.is(e, -0) ? 0 : e).length);
				continue;
			case `string`:
				U(e, i);
				continue;
			case `object`: break;
			default: throw new f$6();
		}
		if (n.has(e)) throw new f$6();
		if (n.add(e), Array.isArray(e)) {
			let n = e;
			if (i(2 + Math.max(0, n.length - 1)), !G(n)) throw new f$6();
			for (let e = n.length - 1; e >= 0; --e) {
				let r = n[e];
				if (r === void 0) throw new f$6();
				t.push(r);
			}
			continue;
		}
		if (!J(e)) throw new f$6();
		let r = Object.keys(e);
		i(2 + Math.max(0, r.length - 1));
		for (let n = r.length - 1; n >= 0; --n) {
			let a = r[n];
			if (a === void 0) continue;
			let o = e[a];
			if (o === void 0) throw new f$6();
			U(a, i), i(1), t.push(o);
		}
	}
}
function U(e, t) {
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
function W(e) {
	let t = Object.keys(e);
	if (t.length <= l$5.size) return t.sort(K).map((t) => [t, e[t]]);
	let n = [], r;
	for (let e of t) l$5.has(e) ? n.push(e) : (r === void 0 || K(e, r) < 0) && (r = e);
	return r !== void 0 && n.push(r), n.sort(K).map((t) => [t, e[t]]);
}
function G(e) {
	let t = Object.keys(e);
	return t.length === e.length && t.every((e, t) => e === String(t));
}
function K(e, t) {
	return e < t ? -1 : +(e > t);
}
function q(e, t, n) {
	n.seen.has(e) && I(`invalid-root`, t, `${R(t)} reuses or cycles a JSON object.`), n.seen.add(e);
}
function J(e) {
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
		if (assertStudioPropertySchema(r.propertySchema), i.verifiedIntegrity !== void 0 && !n$2(i.verifiedIntegrity)) throw TypeError(`Host-verified block integrity must be a canonical SRI sha256/384/512 value.`);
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
function n$2(e) {
	return /^(?:sha256-[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=|sha384-[A-Za-z0-9+/]{64}|sha512-[A-Za-z0-9+/]{85}[AQgw]==)(?![\s\S])/u.test(e);
}
// node_modules/@kumwe/studio-core/dist/fnv.js
function fnv1a64Hex(e) {
	let t = 14695981039346656037n;
	for (let n of e) t = BigInt.asUintN(64, (t ^ BigInt(n)) * 1099511628211n);
	return t.toString(16).padStart(16, `0`);
}
// node_modules/@kumwe/studio-core/dist/layout.js
var CORE_LAYOUT_BLOCK_TYPES = Object.freeze({
	columns: `studio.core/columns`,
	grid: `studio.core/grid`,
	section: `studio.core/section`,
	stack: `studio.core/stack`
});
var CORE_LAYOUT_THEME_CONTROLS = Object.freeze({
	alignment: `layout-alignment`,
	collapse: `layout-collapse`,
	direction: `layout-direction`,
	spacing: `layout-spacing`,
	visibility: `layout-visibility`
});
var i$3 = Object.freeze([{
	capability: `studio.renderer/layout`,
	surface: `preview`,
	versions: `^1.0.0`
}, {
	capability: `studio.renderer/layout`,
	surface: `web`,
	versions: `^1.0.0`
}]);
var a$2 = [
	`section`,
	`stack`,
	`grid`,
	`columns`
];
var o$2 = [
	`center`,
	`end`,
	`start`,
	`stretch`
];
var s$3 = [
	`preserve`,
	`stack`,
	`wrap`
];
var c$4 = [`block`, `inline`];
var l$4 = [
	`comfortable`,
	`compact`,
	`none`,
	`spacious`
];
var u$4 = [`hidden`, `visible`];
function isCoreLayoutBlockType(e) {
	return Object.values(CORE_LAYOUT_BLOCK_TYPES).includes(e);
}
function deriveCoreLayoutBlockDefinitions(e, n, a) {
	let o = buildCoreLayoutFamily([...m$4(e.acceptedChildTypes ?? []), ...n], e.rendererRequirements ?? i$3, (e) => `layout-${e}`), s = e.includeProductionPresentation === !0 ? o.map(a) : o, l = fnv1a64Hex(canonicalUtf8Bytes(s.map((e) => {
		let t = { ...e };
		return delete t.revision, t;
	})));
	for (let e of s) e.revision = `${e.revision}-h${l}`;
	return s;
}
function buildCoreLayoutFamily(e, t, n) {
	let r = g$4([...Object.values(CORE_LAYOUT_BLOCK_TYPES), ...e]);
	if (t.length === 0) throw RangeError(`Core layout blocks require at least one trusted renderer capability.`);
	return a$2.map((e) => d$5(e, r, t, n(e)));
}
function coreLayoutInitialProperties(e) {
	switch (e) {
		case CORE_LAYOUT_BLOCK_TYPES.section: return {};
		case CORE_LAYOUT_BLOCK_TYPES.stack: return { direction: `block` };
		case CORE_LAYOUT_BLOCK_TYPES.grid:
		case CORE_LAYOUT_BLOCK_TYPES.columns: return {
			collapse: `stack`,
			columns: 1
		};
	}
}
function d$5(t, r, i, a) {
	let o = CORE_LAYOUT_BLOCK_TYPES[t], s = `${t.charAt(0).toUpperCase()}${t.slice(1)}`, c = [
		CORE_LAYOUT_THEME_CONTROLS.alignment,
		CORE_LAYOUT_THEME_CONTROLS.spacing,
		CORE_LAYOUT_THEME_CONTROLS.visibility
	];
	return t === `stack` && c.push(CORE_LAYOUT_THEME_CONTROLS.direction), (t === `grid` || t === `columns`) && c.push(CORE_LAYOUT_THEME_CONTROLS.collapse), {
		accessibility: {
			accessibleName: t === `section` ? `derived` : `not-applicable`,
			category: t === `section` ? `landmark` : `structural`,
			keyboard: {
				defaultMessage: `Use the outline commands to insert, move, and reorder layout children.`,
				key: `studio.blocks/layout-keyboard`
			},
			outputChecks: [`studio.check/reading-order`, `studio.check/reflow`],
			reducedMotion: `not-applicable`
		},
		category: `studio.category/layout`,
		contractVersion: STUDIO_CONTRACT_VERSION,
		editingModes: [`blueprint`, `content`],
		icon: {
			kind: `symbol`,
			value: t
		},
		kind: `block-definition`,
		label: {
			defaultMessage: s,
			key: `studio.blocks/${t}`
		},
		owner: {
			id: `studio.core/blocks`,
			version: `1.0.0`
		},
		ports: [],
		propertyControls: c.map((e) => ({
			control: `studio.control/${e}`,
			property: p$5(e)
		})),
		propertySchema: f$5(t),
		rendererRequirements: cloneContractValue([...i]),
		revision: a,
		slots: [function(e, t) {
			let r = e === `section` ? `content` : `items`;
			return {
				accepts: { types: cloneContractValue(t) },
				id: r,
				label: {
					defaultMessage: e === `section` ? `Content` : `Items`,
					key: e === `section` ? `studio.blocks/section-content` : `studio.blocks/layout-items`
				},
				maximum: 100,
				minimum: 0,
				ordered: !0
			};
		}(t, r)],
		themeControls: c,
		type: o,
		version: `1.0.0`
	};
}
function f$5(e) {
	let t = {
		alignment: { enum: [...o$2] },
		spacing: { enum: [...l$4] },
		visibility: { enum: [...u$4] }
	};
	return e === `stack` && (t.direction = { enum: [...c$4] }), (e === `grid` || e === `columns`) && (t.collapse = { enum: [...s$3] }, t.columns = {
		maximum: 12,
		minimum: 1,
		type: `integer`
	}), {
		additionalProperties: !1,
		properties: t,
		type: `object`
	};
}
function p$5(e) {
	switch (e) {
		case CORE_LAYOUT_THEME_CONTROLS.alignment: return `alignment`;
		case CORE_LAYOUT_THEME_CONTROLS.collapse: return `collapse`;
		case CORE_LAYOUT_THEME_CONTROLS.direction: return `direction`;
		case CORE_LAYOUT_THEME_CONTROLS.spacing: return `spacing`;
		case CORE_LAYOUT_THEME_CONTROLS.visibility: return `visibility`;
		default: throw RangeError(`Unknown core layout control ${e}.`);
	}
}
function m$4(e) {
	if (e.length > 64) throw RangeError(`A core layout family lists at most 64 child types, layout types included.`);
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		if (t.has(n)) throw RangeError(`Core layout child type ${n} is listed more than once.`);
		if (t.add(n), n.startsWith(`studio.`) && !isCoreLayoutBlockType(n)) throw RangeError(`Core layout slots cannot admit the reserved Studio type ${n}.`);
	}
	return [...t].filter((e) => !isCoreLayoutBlockType(e)).sort(h$4);
}
function h$4(e, t) {
	return e < t ? -1 : +(e > t);
}
function g$4(e) {
	let t = [...new Set(e)];
	if (t.sort(h$4), t.length === 0) throw RangeError(`A core layout slot requires at least one accepted block type.`);
	return t;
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
var c$3 = `1.0.0`;
var l$3 = Object.freeze({
	id: `studio.core/blocks`,
	version: c$3
});
var u$3 = Object.freeze([{
	capability: `studio.renderer/semantic-web`,
	surface: `preview`,
	versions: `^1.0.0`
}, {
	capability: `studio.renderer/semantic-web`,
	surface: `web`,
	versions: `^1.0.0`
}]);
var d$4 = Object.freeze(Object.values(CORE_PRODUCTION_BLOCK_TYPES));
var f$4 = Object.freeze(d$4.filter((e) => e !== CORE_PRODUCTION_BLOCK_TYPES.accordionItem && e !== CORE_PRODUCTION_BLOCK_TYPES.descriptionItem && e !== CORE_PRODUCTION_BLOCK_TYPES.navigationItem && e !== CORE_PRODUCTION_BLOCK_TYPES.tab));
var p$4 = (e, t = !1) => ({
	authoring: { control: `studio.control/single-line-text` },
	id: e,
	label: M$1(`port-${e}`, N$1(e)),
	multiple: !1,
	required: t,
	valueType: `text`
});
var m$3 = (e, t = !1) => ({
	authoring: { control: `studio.control/integer` },
	id: e,
	label: M$1(`port-${e}`, N$1(e)),
	multiple: !1,
	required: t,
	valueType: `integer`
});
var h$3 = (e = `content`) => ({
	authoring: {
		control: CORE_PRODUCTION_CONTROL_IDS.richText,
		profile: `studio.rich-text/marketing`
	},
	id: e,
	label: M$1(`port-${e}`, N$1(e)),
	multiple: !1,
	required: !1,
	valueType: `rich-text`
});
var g$3 = (e, t = !1) => ({
	authoring: { control: t ? CORE_PRODUCTION_CONTROL_IDS.mediaCollection : CORE_PRODUCTION_CONTROL_IDS.mediaReference },
	id: e,
	label: M$1(`port-${e}`, N$1(e)),
	multiple: t,
	required: !1,
	valueType: `media`
});
var _$3 = (e) => ({
	authoring: {
		control: CORE_PRODUCTION_CONTROL_IDS.source,
		profile: e
	},
	id: `source`,
	label: M$1(`port-source`, `Source`),
	multiple: !1,
	required: !0,
	valueType: `text`
});
var v$3 = (e, t) => ({
	authoring: { readOnly: !0 },
	id: e,
	label: M$1(`port-${e}`, N$1(e)),
	multiple: t,
	required: !0,
	valueType: `resource`
});
var y$3 = (e = 2e4) => ({
	maxLength: e,
	type: `string`
});
var b$3 = () => ({ type: `boolean` });
var x$3 = (...e) => ({ enum: e });
var S$3 = (e, t) => ({
	maximum: t,
	minimum: e,
	type: `integer`
});
var C$3 = function() {
	let e = cloneContractValue(studioPresentationSchema);
	return delete e.$id, delete e.$schema, delete e.title, e;
}();
var w$3 = Object.freeze({
	accordion: {
		accessibility: `composite`,
		controls: { "allow-multiple": `studio.control/switch` },
		defaults: { "allow-multiple": !1 },
		properties: { "allow-multiple": b$3() },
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
		ports: [p$4(`title`, !0)],
		properties: { expanded: b$3() },
		slots: [{
			accepts: f$4,
			id: `content`,
			maximum: 100
		}]
	},
	article: {
		accessibility: `landmark`,
		defaults: {},
		ports: [p$4(`title`)],
		slots: [{
			accepts: f$4,
			id: `content`,
			maximum: 200
		}]
	},
	attachment: {
		accessibility: `media`,
		controls: { download: `studio.control/switch` },
		defaults: { download: !0 },
		ports: [g$3(`asset`), p$4(`label`)],
		properties: { download: b$3() }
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
		ports: [g$3(`asset`), p$4(`transcript`)],
		properties: {
			autoplay: b$3(),
			controls: b$3()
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
		ports: [p$4(`label`, !0)],
		properties: {
			appearance: x$3(`outline`, `soft`, `solid`),
			tone: x$3(`error`, `information`, `neutral`, `success`, `warning`)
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
		ports: [p$4(`label`, !0)],
		properties: {
			appearance: x$3(`primary`, `secondary`, `link`),
			href: y$3(2048)
		}
	},
	callout: {
		accessibility: `composite`,
		controls: { tone: `studio.control/select` },
		defaults: { tone: `information` },
		ports: [p$4(`title`), h$3()],
		properties: { tone: x$3(`information`, `success`, `warning`, `danger`) }
	},
	card: {
		accessibility: `composite`,
		controls: { appearance: `studio.control/select` },
		defaults: { appearance: `plain` },
		ports: [
			g$3(`media`),
			p$4(`title`),
			h$3(`summary`)
		],
		properties: { appearance: x$3(`plain`, `bordered`, `elevated`) },
		slots: [{
			accepts: f$4,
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
			label: M$1(`port-chart`, `Chart`),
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
		ports: [_$3(`studio.source/code`)],
		properties: {
			language: y$3(100),
			"show-line-numbers": b$3()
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
		ports: [v$3(`items`, !0)],
		properties: {
			limit: S$3(1, 100),
			presentation: x$3(`cards`, `grid`, `list`, `slideshow`)
		}
	},
	contentReference: {
		accessibility: `data-display`,
		controls: { presentation: `studio.control/select` },
		defaults: { presentation: `summary` },
		ports: [v$3(`item`, !1)],
		properties: { presentation: x$3(`full`, `summary`, `title`) }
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
		ports: [p$4(`target`, !0), p$4(`completion-message`)],
		properties: {
			display: x$3(`compact`, `detailed`),
			"expired-behavior": x$3(`hide`, `message`, `zero`)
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
		ports: [g$3(`background`)],
		properties: {
			alignment: x$3(`center`, `end`, `start`),
			overlay: x$3(`light`, `medium`, `none`, `strong`)
		},
		slots: [{
			accepts: f$4,
			id: `content`,
			maximum: 100
		}]
	},
	descriptionItem: {
		accessibility: `text`,
		defaults: {},
		ports: [p$4(`term`, !0), h$3(`description`)]
	},
	descriptionList: {
		accessibility: `data-display`,
		defaults: {},
		ports: [p$4(`title`)],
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
		ports: [_$3(`studio.source/mermaid`)],
		properties: { theme: x$3(`dark`, `forest`, `neutral`) }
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
		ports: [p$4(`trigger-label`, !0), p$4(`title`, !0)],
		properties: {
			modal: b$3(),
			presentation: x$3(`modal`, `offcanvas`, `overlay`)
		},
		slots: [{
			accepts: f$4,
			id: `content`,
			maximum: 100
		}]
	},
	divider: {
		accessibility: `structural`,
		controls: { style: `studio.control/select` },
		defaults: { style: `solid` },
		ports: [p$4(`label`)],
		properties: { style: x$3(`dashed`, `dotted`, `solid`) }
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
			label: M$1(`port-drawing`, `Drawing`),
			multiple: !1,
			required: !0,
			valueType: `studio.value/drawing`
		}]
	},
	embed: {
		accessibility: `media`,
		controls: { "aspect-ratio": `studio.control/select` },
		defaults: { "aspect-ratio": `16:9` },
		ports: [v$3(`resource`, !1)],
		properties: { "aspect-ratio": x$3(`1:1`, `4:3`, `16:9`, `21:9`) }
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
		ports: [g$3(`items`, !0)],
		properties: {
			autoplay: b$3(),
			columns: S$3(1, 12),
			lightbox: b$3(),
			presentation: x$3(`grid`, `slideshow`)
		}
	},
	heading: {
		accessibility: `text`,
		controls: { level: `studio.control/select` },
		defaults: { level: 2 },
		ports: [p$4(`text`, !0)],
		properties: { level: S$3(1, 6) }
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
		ports: [p$4(`alternative-text`)],
		properties: {
			decorative: b$3(),
			name: y$3(200)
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
		ports: [g$3(`asset`)],
		properties: {
			fit: x$3(`contain`, `cover`, `fill`, `scale-down`),
			loading: x$3(`eager`, `lazy`)
		}
	},
	label: {
		accessibility: `text`,
		controls: { tone: `studio.control/select` },
		defaults: { tone: `neutral` },
		ports: [p$4(`text`, !0)],
		properties: { tone: x$3(`error`, `information`, `neutral`, `success`, `warning`) }
	},
	math: {
		accessibility: `text`,
		controls: { "display-mode": `studio.control/switch` },
		defaults: { "display-mode": !0 },
		ports: [_$3(`studio.source/latex`)],
		properties: { "display-mode": b$3() }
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
			label: M$1(`port-amount`, `Amount`),
			multiple: !1,
			required: !0,
			valueType: `money`
		}]
	},
	navigation: {
		accessibility: `landmark`,
		controls: { presentation: `studio.control/select` },
		defaults: { presentation: `nav` },
		ports: [p$4(`label`)],
		properties: { presentation: x$3(`breadcrumbs`, `dotnav`, `dropnav`, `navbar`, `nav`, `pagination`, `subnav`, `thumbnav`) },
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
		ports: [p$4(`label`, !0)],
		properties: {
			current: b$3(),
			href: y$3(2048)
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
		ports: [p$4(`title`), h$3()],
		properties: {
			dismissible: b$3(),
			tone: x$3(`comment`, `error`, `information`, `success`, `warning`)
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
		ports: [p$4(`trigger-label`, !0), p$4(`title`)],
		properties: {
			"dismiss-on-blur": b$3(),
			placement: x$3(`auto`, `bottom`, `left`, `right`, `top`),
			presentation: x$3(`dropbar`, `dropdown`, `popover`, `tooltip`)
		},
		slots: [{
			accepts: f$4,
			id: `content`,
			maximum: 100
		}]
	},
	progress: {
		accessibility: `data-display`,
		controls: { maximum: `studio.control/integer` },
		defaults: { maximum: 100 },
		ports: [p$4(`label`), m$3(`value`, !0)],
		properties: { maximum: S$3(1, 1e6) }
	},
	richText: {
		accessibility: `text`,
		defaults: {},
		ports: [h$3()]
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
		ports: [p$4(`label`), p$4(`placeholder`)],
		properties: {
			action: y$3(2048),
			"query-parameter": y$3(100)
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
		ports: [p$4(`label`)],
		properties: {
			active: b$3(),
			size: x$3(`large`, `medium`, `small`)
		}
	},
	tab: {
		accessibility: `composite`,
		defaults: {},
		ports: [p$4(`title`, !0)],
		slots: [{
			accepts: f$4,
			id: `content`,
			maximum: 100
		}]
	},
	tabs: {
		accessibility: `composite`,
		controls: { activation: `studio.control/select` },
		defaults: { activation: `automatic` },
		properties: { activation: x$3(`automatic`, `manual`) },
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
			label: M$1(`port-table`, `Table`),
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
			g$3(`asset`),
			g$3(`poster`),
			p$4(`captions`)
		],
		properties: {
			autoplay: b$3(),
			controls: b$3(),
			muted: b$3()
		}
	}
});
function createCoreLayoutBlockDefinitions(e = {}) {
	return deriveCoreLayoutBlockDefinitions(e, e.includeProductionContent === !0 ? f$4 : [], E$3);
}
function createCoreProductionBlockDefinitions() {
	let e = buildCoreLayoutFamily(f$4, u$3, (e) => `layout-${e}-r1`).map(E$3), t = Object.keys(w$3).map((e) => T$3(e, w$3[e]));
	return [...e, ...t];
}
function coreProductionInitialProperties(e) {
	if (isCoreLayoutBlockType(e)) return coreLayoutInitialProperties(e);
	return cloneContractValue(w$3[j$2(e)].defaults);
}
function isCoreProductionBlockType(e) {
	return d$4.includes(e);
}
function createCoreProductionPatterns(e = {}) {
	let t = e.includeProductionContent === !0 ? createCoreLayoutBlockDefinitions(e) : [], n = new Map([...createCoreProductionBlockDefinitions(), ...t].map((e) => [e.type, e])), r = t[0]?.revision.split(`-`).at(-1), i = (e, t) => D$3(e, t, n, r);
	return [
		i(`article`, [O$3(`article`, `stack`, {}, [O$3(`article-title`, `heading`, { text: `Article title` }), O$3(`article-body`, `richText`, { content: A$3(`Start writing…`) })])]),
		i(`collection-index`, [O$3(`collection-index`, `section`, {}, [O$3(`collection-heading`, `heading`, { text: `Latest content` }), O$3(`collection`, `contentCollection`, {}, void 0, { items: {
			kind: `query-reference`,
			parameters: {},
			query: `studio.query/content`,
			version: c$3
		} })])]),
		i(`document-header`, [O$3(`document-header`, `columns`, {}, [O$3(`document-logo`, `image`), O$3(`document-title`, `heading`, { text: `Document title` })])]),
		i(`faq`, [O$3(`faq`, `accordion`, {}, [O$3(`faq-item`, `accordionItem`, { title: `Question` }, [O$3(`faq-answer`, `richText`, { content: A$3(`Answer`) })])])]),
		i(`feature-grid`, [O$3(`features`, `grid`, {}, [
			O$3(`feature-one`, `card`, { title: `Feature one` }),
			O$3(`feature-two`, `card`, { title: `Feature two` }),
			O$3(`feature-three`, `card`, { title: `Feature three` })
		])]),
		i(`hero`, [O$3(`hero`, `section`, {}, [O$3(`hero-stack`, `stack`, {}, [
			O$3(`hero-title`, `heading`, { text: `Build something meaningful` }),
			O$3(`hero-copy`, `richText`, { content: A$3(`A portable Studio page.`) }),
			O$3(`hero-action`, `callToAction`, { label: `Get started` })
		])])]),
		i(`media-gallery`, [O$3(`media-gallery`, `gallery`)]),
		i(`pricing`, [O$3(`pricing`, `card`, { title: `Plan` }, [O$3(`price`, `money`, { amount: {
			amount: `0.00`,
			currency: `USD`
		} }), O$3(`price-action`, `callToAction`, { label: `Choose plan` })])]),
		i(`product`, [O$3(`product`, `columns`, {}, [O$3(`product-media`, `gallery`), O$3(`product-copy`, `stack`, {}, [
			O$3(`product-title`, `heading`, { text: `Product` }),
			O$3(`product-description`, `richText`, { content: A$3(`Product description`) }),
			O$3(`product-price`, `money`, {}, void 0, { amount: {
				id: `catalog/product-price`,
				kind: `resource-reference`,
				resourceType: `studio.resource/money`
			} })
		])])]),
		i(`tabbed-content`, [O$3(`tabbed-content`, `tabs`, {}, [O$3(`tab-one`, `tab`, { title: `First` }, [O$3(`tab-one-copy`, `richText`, { content: A$3(`First panel`) })]), O$3(`tab-two`, `tab`, { title: `Second` }, [O$3(`tab-two-copy`, `richText`, { content: A$3(`Second panel`) })])])])
	];
}
function T$3(t, r) {
	var i;
	let a = CORE_PRODUCTION_BLOCK_TYPES[t];
	return {
		accessibility: {
			accessibleName: r.accessibility === `decorative` || r.accessibility === `structural` ? `not-applicable` : `derived`,
			category: r.accessibility,
			keyboard: M$1(`block-keyboard`, `Use Studio controls to edit and reorder this block.`),
			outputChecks: [`studio.check/accessible-name`, `studio.check/reflow`],
			reducedMotion: [
				`audio`,
				`gallery`,
				`video`
			].includes(t) ? `disable-motion` : `not-applicable`
		},
		category: `studio.category/${(i = r.accessibility) === `structural` || i === `landmark` ? `layout` : i}`,
		contractVersion: STUDIO_CONTRACT_VERSION,
		editingModes: [`blueprint`, `content`],
		icon: {
			kind: `symbol`,
			value: P(t)
		},
		kind: `block-definition`,
		label: M$1(`block-${P(t)}`, N$1(t)),
		owner: l$3,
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
				design: C$3
			}),
			...r.required === void 0 ? {} : { required: [...r.required] },
			type: `object`
		},
		rendererRequirements: cloneContractValue([...u$3]),
		revision: `production-${P(t)}-r1`,
		slots: (r.slots ?? []).map((e) => ({
			accepts: { types: cloneContractValue([...e.accepts]) },
			id: e.id,
			label: M$1(`slot-${e.id}`, N$1(e.id)),
			maximum: e.maximum ?? 100,
			minimum: e.minimum ?? 0,
			ordered: !0
		})),
		themeControls: [],
		type: a,
		version: c$3
	};
}
function E$3(e) {
	let t = e.propertySchema.properties;
	if (typeof t != `object` || !t || Array.isArray(t)) throw TypeError(`${e.type} property schema must declare an object property map.`);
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
				design: C$3
			})
		}
	};
}
function D$3(t, n, r, i) {
	let a = /* @__PURE__ */ new Set(), o = (e) => {
		a.add(e.type), Object.values(e.slots).flat().forEach(o);
	};
	n.forEach(o);
	let u = i !== void 0 && [...a].some(isCoreLayoutBlockType);
	return {
		blockDependencies: [...a].sort().map((e) => {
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
		label: M$1(`pattern-${t}`, N$1(t)),
		owner: l$3,
		revision: `production-pattern-${t}-r1${u ? `-${i}` : ``}`,
		roots: n,
		version: u ? `${c$3}-layout.${i}` : c$3
	};
}
function O$3(e, t, n = {}, r, i = {}) {
	let a = CORE_PRODUCTION_BLOCK_TYPES[t], o = t === `section` || t === `accordionItem` || t === `dialog` || t === `popover` || t === `tab` ? `content` : t === `card` ? `actions` : `items`, l = {};
	for (let [e, t] of Object.entries(n)) l[e] = k$3({
		kind: `static-value`,
		value: t
	});
	for (let [e, t] of Object.entries(i)) l[e] = k$3(t);
	let u = {
		authoring: { mode: isCoreLayoutBlockType(a) || r !== void 0 ? `structural` : `content` },
		bindings: l,
		id: e,
		properties: coreProductionInitialProperties(a),
		slots: r === void 0 ? {} : { [o]: r },
		type: a,
		version: c$3
	};
	return t === `grid` && (u.responsive = { columns: {
		expanded: 4,
		medium: 2
	} }), u;
}
function k$3(e) {
	return {
		onError: `error`,
		onNull: `empty`,
		source: e,
		transforms: []
	};
}
function A$3(e) {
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
function j$2(e) {
	let t = Object.entries(CORE_PRODUCTION_BLOCK_TYPES).find(([, t]) => t === e);
	if (t === void 0 || isCoreLayoutBlockType(e)) throw TypeError(`Unsupported production block ${e}.`);
	return t[0];
}
function M$1(e, t) {
	return {
		defaultMessage: t,
		key: `studio.blocks/${e}`
	};
}
function N$1(e) {
	return e.replace(/([a-z])([A-Z])/gu, `$1 $2`).replaceAll(`-`, ` `).replace(/^./u, (e) => e.toUpperCase());
}
function P(e) {
	return e.replace(/([a-z])([A-Z])/gu, `$1-$2`).toLowerCase();
}
// node_modules/@kumwe/studio-core/dist/validation.js
var s$2 = compileProfileSchema(blueprintSchema, { schemas: [commonSchema] });
var c$2 = /* @__PURE__ */ new WeakMap();
var l$2 = 16777216;
var u$2 = 1e6;
var d$3 = 1e4;
function validateBlueprint(e, t, n = {}) {
	let r = [], i = x$2(n.maximumDepth, 32, `maximumDepth`), a = x$2(n.maximumNodes, 5e3, `maximumNodes`), o = h$2(e, i, a);
	if (o.length > 0) return {
		diagnostics: o,
		valid: !1
	};
	let c = g$2(e);
	if (c !== void 0) return {
		diagnostics: [c],
		valid: !1
	};
	if (!s$2.validate(e)) return r.push(...C$2(s$2.errors)), {
		diagnostics: r,
		valid: !1
	};
	let l = e, u = /* @__PURE__ */ new Set(), d = D$2(l.dependencyLock.blocks, r), f = 0, p = l.roots.map((e) => ({
		depth: 1,
		node: e
	})).reverse();
	for (; p.length > 0;) {
		let e = p.pop();
		if (e === void 0) break;
		let { depth: o, node: s } = e;
		if ((f += 1) > a) break;
		if (o > i) {
			r.push(M(`maximum-depth`, `Node depth exceeds the configured limit of ${i}.`, s.id));
			continue;
		}
		u.has(s.id) && r.push(M(`duplicate-node-id`, `Node identifier ${s.id} is not unique.`, s.id)), u.add(s.id);
		let c = t.resolveRegistration(s.type, s.version);
		c === void 0 ? r.push(M(`block-unavailable`, `Block ${s.type}@${s.version} is not registered.`, s.id)) : (O$2(s, c.definition, c.verifiedIntegrity, d.get(k$2(s.type, s.version)), r), w$2(s, c.definition, t, r), A$2(s, c.definition, r)), j$1(s, n.fieldPaths, r);
		let l = Object.values(s.slots);
		for (let e = l.length - 1; e >= 0; --e) {
			let t = l[e];
			if (t !== void 0) for (let e = t.length - 1; e >= 0; --e) {
				let n = t[e];
				n !== void 0 && p.push({
					depth: o + 1,
					node: n
				});
			}
		}
	}
	return f > a && r.push(M(`maximum-nodes`, `Blueprint contains more than the configured limit of ${a} nodes.`)), {
		diagnostics: r,
		valid: r.every((e) => e.severity !== `blocking` && e.severity !== `error`)
	};
}
var f$3;
var p$3;
var m$2;
function parseSiteBlocks(s) {
	let c = { roots: s };
	if (!Array.isArray(s) || h$2(c, 32, 5e3).length || g$2(c)) throw TypeError(`Invalid shared block tree.`);
	if (!(p$3 ??= compileProfileSchema({
		type: `array`,
		items: { $ref: `https://schemas.kumwe.org/studio/v1/blueprint.schema.json#/$defs/node` }
	}, { schemas: [blueprintSchema, commonSchema] })).validate(s)) throw TypeError(`Invalid shared block.`);
	f$3 ??= new BlockRegistry(createCoreProductionBlockDefinitions());
	let l = s, u = /* @__PURE__ */ new Set(), d = [...l], _ = [];
	for (let e of d) {
		if (u.has(e.id)) throw TypeError(`Repeated shared block ID.`);
		u.add(e.id);
		let t = f$3.resolve(e.type, e.version);
		if (!t) throw TypeError(`Unsupported shared block.`);
		if (w$2(e, t, f$3, _), A$2(e, t, _), _.length) throw TypeError(_[0]?.message.defaultMessage);
		if (Object.keys(e.bindings).some((e) => !t.ports.some((t) => t.id === e))) throw TypeError(`Unknown shared block binding.`);
		if (e.extensions && Object.keys(e.extensions).length) {
			let t = e.extensions[`studio.pattern/source`];
			if (m$2 ??= createCoreProductionPatterns(), Object.keys(e.extensions).length !== 1 || !S$2(t) || Object.keys(t).length !== 3 || !m$2.some((n) => n.id === t.id && n.version === t.version && n.revision === t.revision && n.roots.some((t) => t.type === e.type && t.version === e.version))) throw TypeError(`Invalid shared block pattern source.`);
		}
		let n = Object.values(e.slots);
		if (n.length > 20 || n.some((e) => e.length > 1e3)) throw RangeError(`Shared slot limit exceeded.`);
		for (let e of n) d.push(...e);
	}
	return cloneContractValue(l);
}
function h$2(e, t, n) {
	if (!S$2(e) || !Array.isArray(e.roots)) return [];
	let r = e.roots;
	if (r.length > n) return [M(`maximum-nodes`, `Blueprint contains more than the configured limit of ${n} nodes.`)];
	let i = /* @__PURE__ */ new WeakSet(), a = r.length, o = r.map((e) => ({
		depth: 1,
		value: e
	})).reverse();
	for (; o.length > 0;) {
		let e = o.pop();
		if (e !== void 0 && S$2(e.value)) {
			if (i.has(e.value)) return [M(`cyclic-blueprint`, `Blueprint nodes must form an acyclic JSON tree.`)];
			if (i.add(e.value), e.depth > t) return [M(`maximum-depth`, `Node depth exceeds the configured limit of ${t}.`, typeof e.value.id == `string` ? e.value.id : void 0)];
			if (S$2(e.value.slots)) {
				for (let t of Object.values(e.value.slots)) if (Array.isArray(t)) {
					if ((a += t.length) > n) return [M(`maximum-nodes`, `Blueprint contains more than the configured limit of ${n} nodes.`)];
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
function g$2(e) {
	let t = /* @__PURE__ */ new WeakSet(), n = [{
		depth: 0,
		value: e
	}], r = 0, i = 0;
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		if ((i += 1) > u$2) return M(`maximum-json-values`, `Blueprint exceeds the fixed alpha limit of ${u$2} JSON values.`);
		if (e.depth > 64) return M(`maximum-value-depth`, `Blueprint JSON value depth exceeds the fixed alpha limit of 64.`);
		let { value: a } = e;
		if (a === null) r += 4;
		else if (typeof a == `boolean`) r += a ? 4 : 5;
		else if (typeof a == `number` && Number.isFinite(a)) r += String(a).length;
		else if (typeof a == `string`) r += b$2(a);
		else if (Array.isArray(a)) {
			if (!_$2(a)) return M(`non-json-value`, `Blueprint arrays must be dense JSON arrays.`);
			if (a.length > d$3) return M(`maximum-array-items`, `Blueprint arrays cannot exceed ${d$3} items.`);
			if (t.has(a)) return M(`cyclic-blueprint`, `Blueprint must be an acyclic JSON document.`);
			t.add(a), r += a.length + 2;
			for (let t = a.length - 1; t >= 0; --t) n.push({
				depth: e.depth + 1,
				value: a[t]
			});
		} else if (v$2(a)) {
			if (t.has(a)) return M(`cyclic-blueprint`, `Blueprint must be an acyclic JSON document.`);
			t.add(a);
			let i = Object.entries(a);
			if (i.length > d$3) return M(`maximum-object-properties`, `Blueprint objects cannot exceed ${d$3} properties.`);
			r += i.length + 2;
			for (let t = i.length - 1; t >= 0; --t) {
				let a = i[t];
				if (a === void 0) continue;
				let [o, s] = a;
				if (!y$2(o)) return M(`unsafe-json-member`, `Blueprint contains an unsafe JSON object member name.`);
				r += b$2(o) + 1, n.push({
					depth: e.depth + 1,
					value: s
				});
			}
		} else return M(`non-json-value`, `Blueprint must contain only JSON-compatible values.`);
		if (r > l$2) return M(`maximum-json-bytes`, `Blueprint exceeds the fixed alpha limit of ${l$2} encoded bytes.`);
	}
}
function _$2(e) {
	if (Object.getPrototypeOf(e) !== Array.prototype || Object.getOwnPropertySymbols(e).length) return !1;
	let t = Object.getOwnPropertyNames(e);
	return t.length === e.length + 1 && t[e.length] === `length` && t.slice(0, -1).every((e, t) => e === String(t));
}
function v$2(e) {
	if (!S$2(e) || Object.getOwnPropertySymbols(e).length > 0) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== Object.prototype && t !== null ? !1 : Object.getOwnPropertyNames(e).length === Object.keys(e).length;
}
function y$2(e) {
	if (e.length === 0 || e.length > 200 || e === `__proto__` || e === `prototype` || e === `constructor`) return !1;
	for (let t = 0; t < e.length; t += 1) {
		let n = e.charCodeAt(t);
		if (n <= 31 || n === 127) return !1;
	}
	return !0;
}
function b$2(e) {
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
function x$2(e, t, n) {
	let r = e ?? t;
	if (!Number.isInteger(r) || r < 1) throw RangeError(`${n} must be a positive integer.`);
	return r;
}
function S$2(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function C$2(e) {
	return (e ?? []).map((e) => M(`schema-${e.keyword}`, e.message, void 0, e.instancePath));
}
function w$2(e, t, r, i) {
	let a = `${t.type}@${t.version}`, o = c$2.get(r);
	o === void 0 && (o = /* @__PURE__ */ new Map(), c$2.set(r, o));
	let s = o.get(a);
	if (s === void 0) {
		let e = compileProfileSchema(t.propertySchema);
		o.set(a, e), s = e;
	}
	T$2(e, s, e.properties, void 0, i);
	let l = /* @__PURE__ */ new Map();
	for (let t of Object.keys(e.responsive ?? {}).sort(N)) {
		let n = e.responsive?.[t];
		if (n !== void 0) for (let r of Object.keys(n).sort(N)) {
			let i = n[r];
			if (i === void 0) continue;
			let a = l.get(r) ?? { ...e.properties };
			a[t] = i, l.set(r, a);
		}
	}
	for (let t of [...l.keys()].sort(N)) {
		let n = l.get(t);
		n !== void 0 && T$2(e, s, n, t, i);
	}
}
function T$2(e, t, n, r, i) {
	t.validate(n) || i.push(...C$2(t.errors).map((t) => ({
		...t,
		code: `studio.validation/block-properties-${t.code.split(`/`).at(-1) ?? `invalid`}`,
		location: {
			...t.location,
			nodeId: e.id,
			...r === void 0 ? {} : { jsonPointer: function(e, t) {
				let n = e?.split(`/`).slice(1) ?? [], r = n.shift();
				return r === void 0 ? `/responsive/${E$2(t)}` : [
					``,
					`responsive`,
					r,
					E$2(t),
					...n
				].join(`/`);
			}(t.location?.jsonPointer, r) }
		}
	})));
}
function E$2(e) {
	return e.replaceAll(`~`, `~0`).replaceAll(`/`, `~1`);
}
function D$2(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = k$2(r.type, r.version);
		n.has(e) ? t.push(M(`block-lock-duplicate`, `Blueprint dependency lock repeats block ${r.type}@${r.version}.`)) : n.set(e, r);
	}
	return n;
}
function O$2(e, t, n, r, i) {
	r === void 0 ? i.push(M(`block-lock-missing`, `Block ${e.type}@${e.version} is absent from the Blueprint dependency lock.`, e.id)) : (r.revision !== t.revision && i.push(M(`block-lock-revision-mismatch`, `Block ${e.type}@${e.version} resolves to revision ${t.revision}, not locked revision ${r.revision}.`, e.id)), r.integrity !== void 0 && n === void 0 ? i.push(M(`block-lock-integrity-unverified`, `Block ${e.type}@${e.version} has a locked integrity value that the registry cannot verify.`, e.id)) : r.integrity !== void 0 && r.integrity !== n && i.push(M(`block-lock-integrity-mismatch`, `Block ${e.type}@${e.version} does not match its locked integrity value.`, e.id)));
}
function k$2(e, t) {
	return `${e}@${t}`;
}
function A$2(e, t, n) {
	let r = new Map(t.slots.map((e) => [e.id, e]));
	for (let [t, i] of Object.entries(e.slots)) {
		let a = r.get(t);
		if (a === void 0) n.push(M(`slot-unknown`, `Slot ${t} is not declared by ${e.type}.`, e.id));
		else {
			i.length > a.maximum && n.push(M(`slot-maximum`, `Slot ${t} accepts at most ${a.maximum} children.`, e.id));
			for (let e of i) a.accepts.types !== void 0 && !a.accepts.types.includes(e.type) && n.push(M(`slot-rejects-type`, `Slot ${t} does not accept ${e.type}.`, e.id));
		}
	}
	for (let t of r.values()) (Object.hasOwn(e.slots, t.id) ? e.slots[t.id]?.length ?? 0 : 0) < t.minimum && n.push(M(`slot-minimum`, `Slot ${t.id} requires at least ${t.minimum} children.`, e.id));
}
function j$1(e, t, n) {
	if (t !== void 0) for (let r of Object.values(e.bindings)) {
		if (r.source.kind !== `entry-field`) continue;
		let i = r.source.fieldPath.join(`.`);
		t.has(i) || n.push(M(`field-unavailable`, `Field ${i} is not available to this Studio configuration.`, e.id));
	}
}
function M(e, t, n, r) {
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
function N(e, t) {
	return e < t ? -1 : +(e > t);
}
// node_modules/@kumwe/studio-core/dist/production-values.js
var STUDIO_SITE_STYLE_MAX_BYTES = 524288;
var s$1 = /* @__PURE__ */ new Set([
	`bar`,
	`doughnut`,
	`line`,
	`pie`
]);
var c$1 = /^-?(?:0|[1-9][0-9]{0,17})(?:\.[0-9]{1,6})?$/u;
var l$1 = /^[A-Z]{3}$/u;
var u$1 = /^(?:#[0-9A-Fa-f]{6}|[a-z][a-z0-9-]{0,62}\/[a-z][a-z0-9-]{0,62})$/u;
function parseStudioChartSpec(e) {
	let t = exactRecord(e, [
		`datasets`,
		`labels`,
		`title`,
		`type`
	], `Chart`);
	if (typeof t.type != `string` || !s$1.has(t.type)) throw TypeError(`Chart type must be bar, doughnut, line, or pie.`);
	let r = h$1(t.labels, 200, 500, `Chart labels`);
	if (!Array.isArray(t.datasets) || t.datasets.length < 1 || t.datasets.length > 20) throw RangeError(`Chart datasets must contain between 1 and 20 datasets.`);
	let i = {
		datasets: t.datasets.map((e, t) => {
			let i = exactRecord(e, [`label`, `values`], `Chart dataset ${t}`);
			if (typeof i.label != `string` || i.label.length > 500) throw TypeError(`Chart dataset ${t} label must be a bounded string.`);
			if (!Array.isArray(i.values) || i.values.length > 200) throw RangeError(`Chart dataset ${t} values exceed the 200-value limit.`);
			let a = i.values.map((e) => {
				if (typeof e != `number` || !Number.isFinite(e) || Math.abs(e) > 1e15) throw TypeError(`Chart dataset ${t} contains an invalid finite number.`);
				return e;
			});
			if (a.length !== r.length) throw RangeError(`Chart dataset ${t} must have one value per label.`);
			return {
				label: i.label,
				values: a
			};
		}),
		labels: r,
		type: t.type
	};
	if (t.title !== void 0) {
		if (typeof t.title != `string` || t.title.length > 500) throw TypeError(`Chart title must be a bounded string.`);
		i.title = t.title;
	}
	return i;
}
function parseStudioDrawingDocument(e) {
	let t = exactRecord(e, [
		`alt`,
		`height`,
		`strokes`,
		`width`
	], `Drawing`), i = integer(t.width, 1, 4096, `Drawing width`), a = integer(t.height, 1, 4096, `Drawing height`);
	if (typeof t.alt != `string` || t.alt.length < 1 || t.alt.length > 5e3) throw TypeError(`Drawing alternative text must contain between 1 and 5000 characters.`);
	if (!Array.isArray(t.strokes) || t.strokes.length > 5e3) throw RangeError(`Drawing strokes exceed the 5000-stroke limit.`);
	let o = t.strokes.map((e, t) => {
		let r = exactRecord(e, [
			`color`,
			`points`,
			`width`
		], `Drawing stroke ${t}`);
		if (typeof r.color != `string` || !u$1.test(r.color)) throw TypeError(`Drawing stroke ${t} uses an invalid color token.`);
		if (typeof r.width != `number` || !Number.isFinite(r.width) || r.width < .25 || r.width > 64) throw RangeError(`Drawing stroke ${t} width is outside 0.25 through 64.`);
		if (!Array.isArray(r.points) || r.points.length < 1 || r.points.length > 1e4) throw RangeError(`Drawing stroke ${t} must contain 1 through 10000 points.`);
		let o = r.points.map((e, t) => {
			let r = exactRecord(e, [`x`, `y`], `Drawing point ${t}`);
			return {
				x: g$1(r.x, i, `Drawing point ${t} x`),
				y: g$1(r.y, a, `Drawing point ${t} y`)
			};
		});
		return {
			color: r.color,
			points: o,
			width: r.width
		};
	});
	return {
		alt: t.alt,
		height: a,
		strokes: o,
		width: i
	};
}
function parseStudioMoneyValue(e) {
	let t = exactRecord(e, [`amount`, `currency`], `Money`);
	if (typeof t.amount != `string` || !c$1.test(t.amount)) throw TypeError(`Money amount must be a canonical decimal string with at most six places.`);
	if (typeof t.currency != `string` || !l$1.test(t.currency)) throw TypeError(`Money currency must be an uppercase ISO-style three-letter code.`);
	return {
		amount: t.amount,
		currency: t.currency
	};
}
var STUDIO_FONTS = Object.freeze([
	`system`,
	`sans`,
	`serif`,
	`classic`,
	`mono`,
	`inter`,
	`urbanist`,
	`roboto`,
	`lato`,
	`montserrat`,
	`opensans`,
	`poppins`,
	`raleway`,
	`merriweather`,
	`nunito`,
	`verdana`,
	`trebuchet`,
	`tahoma`,
	`garamond`
]);
var d$2 = [
	`none`,
	`underline`,
	`line-through`,
	`overline`,
	`line`,
	`bullet`
];
var f$2 = [
	`default`,
	`secondary`,
	`tertiary`
];
var p$2 = /^#[0-9A-Fa-f]{6}$/u;
function parseStudioTypography(e) {
	let t = exactRecord(e, [`body`, `heading`], `Typography`), r = {};
	return t.body !== void 0 && (r.body = m$1(t.body)), t.heading !== void 0 && (r.heading = m$1(t.heading)), r;
}
function m$1(e) {
	let t = exactRecord(e, [
		`color`,
		`decoration`,
		`font`,
		`style`,
		`weight`
	], `Text style`), { color: r } = t;
	if (r !== void 0 && (typeof r != `string` || !(p$2.test(r) || f$2.some((e) => e === r)))) throw TypeError(`Expected an RGB color or a named site role.`);
	let a = optionalEnum(t.decoration, [...d$2, ...f$2], `decoration`), o = optionalEnum(t.font, [...STUDIO_FONTS, ...f$2], `font`), s = optionalEnum(t.style, [`normal`, `italic`], `style`), c = optionalEnum(t.weight, [
		`regular`,
		`medium`,
		`bold`
	], `weight`);
	return {
		...r === void 0 ? {} : { color: r },
		...a === void 0 ? {} : { decoration: a },
		...o === void 0 ? {} : { font: o },
		...s === void 0 ? {} : { style: s },
		...c === void 0 ? {} : { weight: c }
	};
}
function parseStudioTracks(e) {
	let t = [
		`compact`,
		`medium`,
		`expanded`
	], i = exactRecord(e, t, `Tracks`), a = {};
	for (let e of t) {
		if (!Object.hasOwn(i, e)) continue;
		let { widths: t, reverse: o } = exactRecord(i[e], [`widths`, `reverse`], `Track plan`);
		if (!Array.isArray(t) || !t.length || t.length > 12) throw RangeError(`A row requires 1–12 tracks.`);
		if (o !== void 0 && typeof o != `boolean`) throw TypeError(`Track reversal must be boolean.`);
		a[e] = {
			widths: Array.from(t, (e) => typeof e == `number` && e < 0 ? integer(e, -960, -64, `Fixed width`) : integer(e, 1, 100, `Share`)),
			...o === void 0 ? {} : { reverse: o }
		};
	}
	if (!Object.keys(a).length) throw RangeError(`Tracks require a viewport.`);
	return a;
}
function parseStudioPresentationIntent(e) {
	let t = exactRecord(e, [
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
	], `Presentation intent`), r = optionalEnum(t.align, [
		`center`,
		`end`,
		`start`,
		`stretch`
	], `align`), a = optionalEnum(t.animation, [
		`fade`,
		`none`,
		`parallax`,
		`scale`,
		`slide`
	], `animation`), o = optionalEnum(t.height, [
		`auto`,
		`content`,
		`full`,
		`viewport`
	], `height`), s;
	if (t.inverse !== void 0) {
		if (typeof t.inverse != `boolean`) throw TypeError(`inverse must be a boolean.`);
		s = t.inverse;
	}
	let c = optionalEnum(t.margin, [
		`comfortable`,
		`compact`,
		`none`,
		`spacious`
	], `margin`), l = optionalEnum(t.marker, [
		`check`,
		`decimal`,
		`disc`,
		`none`
	], `marker`), u = optionalEnum(t.padding, [
		`comfortable`,
		`compact`,
		`none`,
		`spacious`
	], `padding`), d = optionalEnum(t.position, [
		`flow`,
		`relative`,
		`sticky`
	], `position`), f = optionalEnum(t.print, [
		`hide`,
		`only`,
		`show`
	], `print`), p = optionalEnum(t.scrolling, [
		`auto`,
		`clip`,
		`snap`,
		`visible`
	], `scrolling`), m = optionalEnum(t.width, [
		`auto`,
		`content`,
		`full`
	], `width`), h;
	if (t.visibility !== void 0) {
		let e = exactRecord(t.visibility, [
			`compact`,
			`expanded`,
			`medium`
		], `Presentation visibility`), r = optionalEnum(e.compact, [`hidden`, `visible`], `compact visibility`), a = optionalEnum(e.expanded, [`hidden`, `visible`], `expanded visibility`), o = optionalEnum(e.medium, [`hidden`, `visible`], `medium visibility`);
		h = {
			...r === void 0 ? {} : { compact: r },
			...a === void 0 ? {} : { expanded: a },
			...o === void 0 ? {} : { medium: o }
		};
	}
	return {
		...r === void 0 ? {} : { align: r },
		...a === void 0 ? {} : { animation: a },
		...o === void 0 ? {} : { height: o },
		...s === void 0 ? {} : { inverse: s },
		...c === void 0 ? {} : { margin: c },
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
	let t = exactRecord(e, [
		`caption`,
		`columns`,
		`rows`
	], `Table`), r = h$1(t.columns, 50, 500, `Table columns`);
	if (r.length === 0) throw RangeError(`Table must declare at least one column.`);
	if (!Array.isArray(t.rows) || t.rows.length > 1e3) throw RangeError(`Table rows exceed the 1000-row limit.`);
	let i = t.rows.map((e, t) => {
		let n = h$1(e, 50, 5e3, `Table row ${t}`);
		if (n.length !== r.length) throw RangeError(`Table row ${t} must contain one cell per column.`);
		return n;
	}), a;
	if (t.caption !== void 0) {
		if (typeof t.caption != `string` || t.caption.length > 500) throw TypeError(`Table caption must be a bounded string.`);
		a = t.caption;
	}
	return {
		...a === void 0 ? {} : { caption: a },
		columns: r,
		rows: i
	};
}
function h$1(e, t, n, r) {
	if (!Array.isArray(e) || e.length > t) throw RangeError(`${r} exceed their item limit.`);
	return e.map((e) => {
		if (typeof e != `string` || e.length > n) throw TypeError(`${r} must be bounded strings.`);
		return e;
	});
}
function g$1(e, t, n) {
	if (typeof e != `number` || !Number.isFinite(e) || e < 0 || e > t) throw RangeError(`${n} must be a finite coordinate inside the drawing bounds.`);
	return e;
}
function _$1(e) {
	let t = Object.keys(e);
	return (r) => {
		let i = exactRecord(r, t, `Site style`), a = {};
		for (let t of Object.keys(i)) a[t] = e[t](i[t]);
		return a;
	};
}
function v$1(e, t, n = !1) {
	return (i) => {
		if (!n) return integer(i, e, t, `Site style`);
		if (typeof i != `number` || !Number.isFinite(i) || i < e || i > t) throw RangeError(`Site value must be between ${e} and ${t}.`);
		return i;
	};
}
function y$1(e) {
	return (t) => {
		let n = optionalEnum(t, e, `Site style`);
		if (n === void 0) throw TypeError(`Missing site choice.`);
		return n;
	};
}
function b$1(e) {
	if (typeof e != `string` || !p$2.test(e)) throw TypeError(`Invalid RGB color.`);
	return e;
}
var x$1 = _$1({
	color: b$1,
	font: y$1(STUDIO_FONTS),
	decoration: y$1(d$2)
});
var S$1 = v$1(8, 256);
var C$1 = _$1({
	default: x$1,
	secondary: x$1,
	tertiary: x$1,
	size: S$1,
	mobileSize: S$1,
	tabletSize: S$1,
	weight: y$1([
		`regular`,
		`medium`,
		`bold`
	]),
	style: y$1([`italic`, `normal`]),
	lineHeight: v$1(.8, 4, !0),
	letterSpacing: v$1(-5, 30, !0),
	ruleColor: b$1,
	ruleWidth: v$1(1, 16),
	ruleGap: v$1(0, 100),
	ruleLength: v$1(1, 100)
});
var w$1 = _$1({
	color: b$1,
	background: b$1,
	radius: v$1(0, 100),
	borderColor: b$1,
	borderWidth: v$1(0, 12),
	borderStyle: y$1([
		`solid`,
		`dashed`,
		`dotted`
	]),
	transform: y$1([
		`none`,
		`uppercase`,
		`lowercase`,
		`capitalize`
	]),
	align: y$1([
		`start`,
		`center`,
		`end`
	]),
	letterSpacing: v$1(-5, 30, !0),
	shadow: y$1([
		`none`,
		`soft`,
		`strong`
	]),
	padding: v$1(0, 128)
});
function T$1(e, t = !1) {
	if (typeof e != `string` || t && !e || e.length > 1e3 || Array.from(e).length > (t ? 120 : 500) || /[^ -~\u0080-\u{10ffff}]|[<>]/u.test(e)) throw TypeError(`Expected a bounded plain text label.`);
	return e;
}
var E$1 = /^(?:https:\/\/[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]{1,5})?(?:[/?#]|$)|\/(?!\/)|#)[^\s\\<>"']*$/u;
function D$1(e) {
	if (typeof e != `string` || e.length > 4096 || Array.from(e).length > 2048 || /[^ -~\u0080-\u{10ffff}]/u.test(e) || !E$1.test(e)) throw TypeError(`Expected a secure address, site path or fragment.`);
	return e;
}
var O$1 = y$1([
	`header`,
	`footer`,
	`both`
]);
var k$1 = y$1([
	`heading`,
	`text`,
	`link`,
	`button`,
	`divider`
]);
var A$1 = _$1({
	typography: _$1({
		body: C$1,
		h1: C$1,
		h2: C$1,
		h3: C$1,
		h4: C$1,
		h5: C$1,
		h6: C$1
	}),
	background: b$1,
	link: b$1,
	button: w$1,
	card: w$1,
	form: w$1,
	navigation: w$1,
	spacing: v$1(0, 128),
	motion: parseStudioMotion,
	header: T$1,
	footer: T$1,
	headerBlocks: parseSiteBlocks,
	footerBlocks: parseSiteBlocks,
	menu: function(e) {
		if (!Array.isArray(e) || e.length > 32) throw RangeError(`A menu can contain at most 32 links.`);
		return Array.from(e, (e) => {
			let { label: t, url: r } = exactRecord(e, [`label`, `url`], `Menu link`);
			return {
				label: T$1(t, !0),
				url: D$1(r)
			};
		});
	},
	menuPosition: O$1,
	headerStyle: w$1,
	footerStyle: w$1,
	modules: function(e) {
		if (!Array.isArray(e) || e.length > 32) throw RangeError(`A site can contain at most 32 modules.`);
		return Array.from(e, (e) => {
			let t = exactRecord(e, [
				`kind`,
				`position`,
				`label`,
				`url`
			], `Site module`), r = k$1(t.kind), i = O$1(t.position);
			if (r === `link` || r === `button`) return {
				kind: r,
				position: i,
				label: T$1(t.label, !0),
				url: D$1(t.url)
			};
			if (Object.hasOwn(t, `url`)) throw TypeError(`Only links and buttons take a URL.`);
			if (r === `divider`) {
				if (Object.hasOwn(t, `label`)) throw TypeError(`A divider has no label.`);
				return {
					kind: r,
					position: i
				};
			}
			return {
				kind: r,
				position: i,
				label: T$1(t.label, !0)
			};
		});
	},
	mobileMenu: y$1([`collapse`, `wrap`]),
	contentWidth: v$1(320, 2560)
});
function parseStudioSiteStyle(n) {
	let r = A$1(n);
	if ((r.headerBlocks || r.footerBlocks) && utf8ByteLength(canonicalStringify(r, { maximumDepth: 64 })) > 524288) throw RangeError(`Website design exceeds 512 KiB.`);
	return r;
}
// node_modules/@kumwe/studio-core/dist/commands.js
var StudioCommandError = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.name = `StudioCommandError`, this.code = e;
	}
};
function applyCommand(t, n) {
	if (n.artifactId !== t.id) throw new StudioCommandError(`node-not-found`, `Command targets ${n.artifactId}, not Blueprint ${t.id}.`);
	let r = cloneContractValue(t);
	if (n.type === `studio.command/batch`) for (let e of i$2(n.payload.operations)) applyOperation(r, e);
	else n.type === `studio.command/apply-pattern` ? g(r, n.payload) : n.type === `studio.command/reset-inherited-property` ? function(e, t) {
		let { node: n, responsive: r } = _(e, t);
		T(r, t.property), Object.keys(r).length === 0 && delete n.responsive;
	}(r, n.payload) : applyOperation(r, n);
	return r;
}
function i$2(e) {
	if (e.length === 0 || e.length > 100) throw new StudioCommandError(`invalid-batch`, `A batch must contain between 1 and 100 operations, not ${e.length}.`);
	for (let t of e) {
		let e = t.type;
		if (e === `studio.command/batch` || e === `studio.command/apply-pattern` || e === `studio.command/reset-inherited-property`) throw new StudioCommandError(`invalid-batch`, `A batch cannot contain a ${e.slice(e.indexOf(`/`) + 1)} operation.`);
	}
	return e;
}
function applyOperation(i, a) {
	switch (a.type) {
		case `studio.command/insert-node`:
		case `studio.command/restore-node`:
			m(i, a.payload.node), E(S(i, a.payload.destination), a.payload.destination.position, cloneContractValue(a.payload.node));
			break;
		case `studio.command/remove-node`: {
			let e = D(i.roots, a.payload.nodeId);
			if (e === void 0) throw O(a.payload.nodeId);
			e.collection.splice(e.index, 1), v(i, e);
			break;
		}
		case `studio.command/move-node`: {
			let e = D(i.roots, a.payload.nodeId);
			if (e === void 0) throw O(a.payload.nodeId);
			let t = a.payload.destination.parentNodeId;
			if (t === a.payload.nodeId || t !== void 0 && D([e.node], t) !== void 0) throw new StudioCommandError(`illegal-move`, `A node cannot be moved into itself.`);
			let [n] = e.collection.splice(e.index, 1);
			if (n === void 0) throw O(a.payload.nodeId);
			v(i, e), E(S(i, a.payload.destination), a.payload.destination.position, n);
			break;
		}
		case `studio.command/duplicate-node`: {
			let t = D(i.roots, a.payload.nodeId);
			if (t === void 0) throw O(a.payload.nodeId);
			let n = d$1(i, t.node, a.payload.idMap), r = h(cloneContractValue(t.node), n);
			a.payload.destination === void 0 ? E(t.collection, t.index + 1, r) : E(S(i, a.payload.destination), a.payload.destination.position, r);
			break;
		}
		case `studio.command/reorder-children`: {
			let e = b(i, a.payload.parentNodeId, a.payload.slot);
			if (!y(e.map((e) => e.id), a.payload.order)) throw new StudioCommandError(`invalid-order`, `The requested order is not a permutation of the current children.`);
			let t = new Map(e.map((e) => [e.id, e])), n = a.payload.order.map((e) => {
				let n = t.get(e);
				if (n === void 0) throw new StudioCommandError(`invalid-order`, `The requested order is not a permutation of the current children.`);
				return n;
			});
			e.splice(0, e.length, ...n);
			break;
		}
		case `studio.command/set-property`: {
			let t = D(i.roots, a.payload.nodeId);
			if (t === void 0) throw O(a.payload.nodeId);
			if (a.payload.viewport === void 0) w(t.node.properties, a.payload.property, cloneContractValue(a.payload.value));
			else {
				let n = t.node.responsive ??= {}, r = C(n, a.payload.property);
				r === void 0 && (r = {}, w(n, a.payload.property, r)), w(r, a.payload.viewport, cloneContractValue(a.payload.value));
			}
			break;
		}
		case `studio.command/unset-property`: {
			let e = D(i.roots, a.payload.nodeId);
			if (e === void 0) throw O(a.payload.nodeId);
			if (a.payload.viewport === void 0) {
				if (C(e.node.properties, a.payload.property) === void 0) throw k(a.payload.nodeId, a.payload.property);
				T(e.node.properties, a.payload.property);
			} else {
				let t = e.node.responsive, n = t === void 0 ? void 0 : C(t, a.payload.property);
				if (t === void 0 || n === void 0 || C(n, a.payload.viewport) === void 0) throw k(a.payload.nodeId, a.payload.property, a.payload.viewport);
				T(n, a.payload.viewport), Object.keys(n).length === 0 && T(t, a.payload.property), Object.keys(t).length === 0 && delete e.node.responsive;
			}
			break;
		}
		case `studio.command/set-motion`: {
			let { nodeId: e, motion: t } = a.payload, r = D(i.roots, e);
			if (r === void 0) throw O(e);
			t === void 0 ? delete r.node.motion : r.node.motion = parseStudioMotion(t);
			break;
		}
		case `studio.command/set-tracks`: {
			let { nodeId: e, tracks: n } = a.payload, r = D(i.roots, e);
			if (r === void 0) throw O(e);
			if (r.node.type !== `studio.core/columns`) throw new StudioCommandError(`unsupported-command`, `Tracks require a Columns block.`);
			n === void 0 ? delete r.node.tracks : r.node.tracks = parseStudioTracks(n);
			break;
		}
		case `studio.command/set-page-typography`: {
			let { typography: e } = a.payload;
			e === void 0 ? delete i.typography : i.typography = parseStudioTypography(e);
			break;
		}
		case `studio.command/set-typography`: {
			let { nodeId: e, typography: t } = a.payload, n = D(i.roots, e);
			if (n === void 0) throw O(e);
			t === void 0 ? delete n.node.typography : n.node.typography = parseStudioTypography(t);
			break;
		}
		case `studio.command/set-size-role`: {
			let e = D(i.roots, a.payload.nodeId);
			if (e === void 0) throw O(a.payload.nodeId);
			if (a.payload.viewport === void 0) w(e.node.sizeRoles ??= {}, a.payload.axis, a.payload.role);
			else {
				let t = e.node.responsiveSizeRoles ??= {}, n = C(t, a.payload.axis);
				n === void 0 && (n = {}, w(t, a.payload.axis, n)), w(n, a.payload.viewport, a.payload.role);
			}
			break;
		}
		case `studio.command/unset-size-role`: {
			let e = D(i.roots, a.payload.nodeId);
			if (e === void 0) throw O(a.payload.nodeId);
			if (a.payload.viewport === void 0) {
				let t = e.node.sizeRoles;
				if (t === void 0 || C(t, a.payload.axis) === void 0) throw A(a.payload.nodeId, a.payload.axis);
				T(t, a.payload.axis), Object.keys(t).length === 0 && delete e.node.sizeRoles;
			} else {
				let t = e.node.responsiveSizeRoles, n = t === void 0 ? void 0 : C(t, a.payload.axis);
				if (t === void 0 || n === void 0 || C(n, a.payload.viewport) === void 0) throw A(a.payload.nodeId, a.payload.axis, a.payload.viewport);
				T(n, a.payload.viewport), Object.keys(n).length === 0 && T(t, a.payload.axis), Object.keys(t).length === 0 && delete e.node.responsiveSizeRoles;
			}
			break;
		}
		case `studio.command/set-binding`: {
			let t = D(i.roots, a.payload.nodeId);
			if (t === void 0) throw O(a.payload.nodeId);
			w(t.node.bindings, a.payload.port, cloneContractValue(a.payload.binding));
			break;
		}
		case `studio.command/remove-binding`: {
			let e = D(i.roots, a.payload.nodeId);
			if (e === void 0) throw O(a.payload.nodeId);
			if (C(e.node.bindings, a.payload.port) === void 0) throw j(a.payload.nodeId, a.payload.port);
			T(e.node.bindings, a.payload.port);
			break;
		}
		default: x(a);
	}
}
function d$1(e, t, n) {
	let r = p$1(t), i = /* @__PURE__ */ new Map();
	for (let [e, t] of Object.entries(n)) i.set(e, t);
	if (i.size !== r.size) throw f$1();
	let a = /* @__PURE__ */ new Set();
	for (let t of r) {
		let n = i.get(t);
		if (n === void 0) throw f$1();
		if (a.has(n)) throw new StudioCommandError(`invalid-id-map`, `The identifier map assigns ${n} more than once.`);
		if (a.add(n), D(e.roots, n) !== void 0) throw new StudioCommandError(`duplicate-node`, `Node identifier ${n} is already present.`);
	}
	return i;
}
function f$1() {
	return new StudioCommandError(`invalid-id-map`, `The identifier map must remap every node of the duplicated subtree exactly once.`);
}
function p$1(e) {
	let t = /* @__PURE__ */ new Set(), n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		t.add(e.id);
		for (let t of Object.values(e.slots)) n.push(...t);
	}
	return t;
}
function m(e, t) {
	for (let n of p$1(t)) if (D(e.roots, n) !== void 0) throw new StudioCommandError(`duplicate-node`, `Node identifier ${n} is already present.`);
}
function h(e, t) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		let r = t.get(e.id);
		if (r === void 0) throw f$1();
		e.id = r;
		for (let t of Object.values(e.slots)) n.push(...t);
	}
	return e;
}
function g(t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let e of n.nodes) for (let t of p$1(e)) r.add(t);
	let i = /* @__PURE__ */ new Map();
	for (let [e, t] of Object.entries(n.idMap)) i.set(e, t);
	if (i.size !== r.size) throw f$1();
	let a = /* @__PURE__ */ new Set();
	for (let e of r) {
		let n = i.get(e);
		if (n === void 0) throw f$1();
		if (a.has(n)) throw new StudioCommandError(`invalid-id-map`, `The identifier map assigns ${n} more than once.`);
		if (a.add(n), D(t.roots, n) !== void 0) throw new StudioCommandError(`duplicate-node`, `Node identifier ${n} is already present.`);
	}
	let o = S(t, n.destination);
	for (let [t, r] of n.nodes.entries()) {
		let a = h(cloneContractValue(r), i);
		w(a.extensions ??= {}, `studio.pattern/source`, {
			id: n.pattern.id,
			revision: n.pattern.revision,
			version: n.pattern.version
		}), E(o, n.destination.position + t, a);
	}
}
function _(e, t) {
	let n = D(e.roots, t.nodeId);
	if (n === void 0) throw O(t.nodeId);
	let r = n.node.responsive, i = r === void 0 ? void 0 : C(r, t.property);
	if (r === void 0 || i === void 0 || Object.keys(i).length === 0) throw new StudioCommandError(`property-not-found`, `Property ${t.property} has no responsive overrides on node ${t.nodeId}.`);
	return {
		node: n.node,
		responsive: r,
		values: i
	};
}
function v(e, t) {
	if (t.collection.length > 0 || t.parentNodeId === void 0 || t.slot === void 0) return;
	let n = D(e.roots, t.parentNodeId)?.node;
	n !== void 0 && C(n.slots, t.slot) === t.collection && T(n.slots, t.slot);
}
function y(e, t) {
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
function b(e, t, n) {
	if (t === void 0) return e.roots;
	if (n === void 0) throw new StudioCommandError(`parent-not-found`, `A parent destination requires a named slot.`);
	let r = D(e.roots, t)?.node;
	if (r === void 0) throw new StudioCommandError(`parent-not-found`, `Parent node ${t} was not found.`);
	let i = C(r.slots, n);
	if (i === void 0) throw new StudioCommandError(`invalid-order`, `Slot ${n} on node ${t} has no children to reorder.`);
	return i;
}
function x(e) {
	throw new StudioCommandError(`unsupported-command`, `Unsupported Blueprint command type: ${typeof e == `object` && e && `type` in e && typeof e.type == `string` && e.type.length <= 160 && /^[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*\/[a-z][a-z0-9]*(?:[.-][a-z0-9]+)*$/u.test(e.type) ? e.type : `unknown`}.`);
}
function S(e, t) {
	if (t.parentNodeId === void 0) return e.roots;
	if (t.slot === void 0) throw new StudioCommandError(`parent-not-found`, `A parent destination requires a named slot.`);
	let n = D(e.roots, t.parentNodeId)?.node;
	if (n === void 0) throw new StudioCommandError(`parent-not-found`, `Parent node ${t.parentNodeId} was not found.`);
	let r = C(n.slots, t.slot);
	return r === void 0 && (r = [], w(n.slots, t.slot, r)), r;
}
function C(e, t) {
	return Object.hasOwn(e, t) ? e[t] : void 0;
}
function w(e, t, n) {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !0,
		value: n,
		writable: !0
	});
}
function T(e, t) {
	Object.hasOwn(e, t) && delete e[t];
}
function E(e, t, n) {
	if (!Number.isInteger(t) || t < 0 || t > e.length) throw new StudioCommandError(`invalid-index`, `Insertion index ${t} is outside the slot.`);
	e.splice(t, 0, n);
}
function D(e, t, n, r) {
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
			let r = D(n, t, a.id, e);
			if (r !== void 0) return r;
		}
	}
}
function O(e) {
	return new StudioCommandError(`node-not-found`, `Node ${e} was not found.`);
}
function k(e, t, n) {
	return new StudioCommandError(`property-not-found`, `Property ${n === void 0 ? t : `${t} for viewport ${n}`} is not set on node ${e}.`);
}
function A(e, t, n) {
	return new StudioCommandError(`property-not-found`, `No size role is set on node ${e} for ${n === void 0 ? `axis ${t}` : `axis ${t} for viewport ${n}`}.`);
}
function j(e, t) {
	return new StudioCommandError(`binding-not-found`, `Binding ${t} is not present on node ${e}.`);
}
Object.freeze([
	`blueprint`,
	`content`,
	`hybrid`,
	`model`,
	`read-only`
]);
var n$1 = [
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
	`studio.command/set-motion`,
	`studio.command/set-page-typography`,
	`studio.command/set-property`,
	`studio.command/set-size-role`,
	`studio.command/set-tracks`,
	`studio.command/set-typography`,
	`studio.command/unset-property`,
	`studio.command/unset-size-role`
];
var r$2 = [
	`studio.command/duplicate-node`,
	`studio.command/insert-node`,
	`studio.command/move-node`,
	`studio.command/remove-node`,
	`studio.command/reorder-children`,
	`studio.command/restore-node`
];
var i$1 = Object.freeze({
	blueprint: p(n$1),
	content: p([`studio.command/set-field-value`]),
	hybrid: p([
		`studio.command/batch`,
		...r$2,
		`studio.command/set-field-value`
	]),
	model: p([`studio.command/add-model-field`]),
	"read-only": p([])
});
var a$1 = p(r$2);
function permittedCommandTypes(e) {
	return i$1[e];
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
	if (!i$1[e].has(n)) throw new StudioCommandError(`mode-forbidden`, `Command type ${n} is not permitted in ${e} mode.`);
}
function assertHybridCommandInBounds(n, r) {
	switch (r.type) {
		case `studio.command/batch`:
			for (let i of r.payload.operations) {
				let r = i.type;
				if (r === `studio.command/batch` || r === `studio.command/apply-pattern` || r === `studio.command/reset-inherited-property`) return;
				if (!a$1.has(i.type)) throw new StudioCommandError(`mode-forbidden`, `Batch operation type ${i.type} is not permitted in hybrid mode.`);
				o$1(n, i);
				try {
					applyOperation(n, i);
				} catch {
					return;
				}
			}
			return;
		case `studio.command/apply-pattern`:
		case `studio.command/reset-inherited-property`: throw new StudioCommandError(`mode-forbidden`, `Command type ${r.type} is not permitted in hybrid mode.`);
		default: o$1(n, r);
	}
}
function o$1(e, n) {
	switch (n.type) {
		case `studio.command/insert-node`:
		case `studio.command/restore-node`:
			d(n.payload.node), c(e, n.payload.destination, n.payload.node);
			return;
		case `studio.command/remove-node`: {
			let t = s(e.roots, n.payload.nodeId);
			if (t === void 0) return;
			d(t.node), l(t.parent, t.slot);
			return;
		}
		case `studio.command/move-node`: {
			let t = s(e.roots, n.payload.nodeId);
			if (t === void 0) return;
			d(t.node), l(t.parent, t.slot), c(e, n.payload.destination, t.node);
			return;
		}
		case `studio.command/duplicate-node`: {
			let t = s(e.roots, n.payload.nodeId);
			if (t === void 0) return;
			d(t.node), n.payload.destination === void 0 ? (l(t.parent, t.slot), t.parent !== void 0 && u(t.parent, t.slot, t.node)) : c(e, n.payload.destination, t.node);
			return;
		}
		case `studio.command/reorder-children`:
			if (n.payload.parentNodeId === void 0) throw f();
			l(s(e.roots, n.payload.parentNodeId)?.node, n.payload.slot);
			return;
		default: throw new StudioCommandError(`mode-forbidden`, `Batch operation type ${n.type} is not permitted in hybrid mode.`);
	}
}
function s(e, t, n, r) {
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
			let r = s(n, t, i, e);
			if (r !== void 0) return r;
		}
	}
}
function c(e, t, n) {
	if (t.parentNodeId === void 0) throw f();
	let r = s(e.roots, t.parentNodeId)?.node;
	r !== void 0 && (l(r, t.slot), u(r, t.slot, n));
}
function l(e, n) {
	if (e === void 0) throw f();
	if (e.authoring.mode !== `structural` && (n === void 0 || e.authoring.slots?.[n]?.composable !== !0)) throw new StudioCommandError(`mode-forbidden`, `Hybrid composition is bounded to structural slots; node ${e.id} declares neither structural authoring nor a composable marker for the affected slot.`);
}
function u(e, n, r) {
	let i = (n === void 0 ? void 0 : e.authoring.slots?.[n])?.allowedBlocks ?? e.authoring.allowedBlocks;
	if (i !== void 0 && !i.includes(r.type)) throw new StudioCommandError(`mode-forbidden`, `Block type ${r.type} is not an allowed block inside the composable region of node ${e.id}.`);
}
function d(e) {
	let n = [e];
	for (; n.length > 0;) {
		let e = n.pop();
		if (e === void 0) break;
		if (e.authoring.mode === `locked`) throw new StudioCommandError(`mode-forbidden`, `Node ${e.id} is locked and never changes through hybrid composition.`);
		for (let t of Object.values(e.slots)) n.push(...t);
	}
}
function f() {
	return new StudioCommandError(`mode-forbidden`, `Hybrid composition is bounded to structural slots; the document roots are out of bounds.`);
}
function p(e) {
	let t = new Set(e), n = () => {
		throw TypeError(`The permitted command-type table is immutable.`);
	};
	return Object.freeze(Object.assign(t, {
		add: n,
		clear: n,
		delete: n
	}));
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
// node_modules/@kumwe/studio-preview/dist/preview-client.js
var PreviewChannelError = class extends Error {
	code;
	retryable;
	constructor(e, t, n = !1) {
		super(t), this.name = `PreviewChannelError`, this.code = e, this.retryable = n;
	}
};
function r$1(e) {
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
			i = r$1(e);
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
			a = r$1(t);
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
			this.#O(i, o());
			return;
		}
		Promise.resolve(s).then((e) => {
			try {
				this.#A(i, a, e);
			} catch {
				this.#O(i, o());
			}
		}, () => {
			this.#O(i, o());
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
		isPreviewMessage(c) ? (this.#h = void 0, this.#E(c)) : this.#O(e, o());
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
function o() {
	return {
		code: `studio.preview/measure-failed`,
		defaultMessage: `Preview measurement failed.`,
		retryable: !0
	};
}
// node_modules/@kumwe/studio-preview/dist/preview-identity.js
function canonicalPreviewDraftBytes(t, n = {}) {
	return canonicalUtf8Bytes(t, n);
}
async function computePreviewDraftDigest(e, t = {}) {
	let n = t.subtle ?? globalThis.crypto.subtle, r = t.maximumDepth === void 0 ? {} : { maximumDepth: t.maximumDepth }, i = Uint8Array.from(canonicalPreviewDraftBytes(e, r)), a = await n.digest(`SHA-256`, i);
	return [...new Uint8Array(a)].map((e) => e.toString(16).padStart(2, `0`)).join(``);
}
// node_modules/@kumwe/studio-renderer-web/dist/parallax.js
function resolveStudioParallax(e) {
	if (e.parallax) return e.parallax;
	let { direction: t = `up`, distance: n = 24 } = e, r = t === `down` || t === `right` ? -n : n, i = [{
		position: 0,
		value: r
	}, {
		position: 100,
		value: -r
	}];
	return t === `down` || t === `up` ? { y: i } : { x: i };
}
function t(e, t, n) {
	return (e?.px ?? 0) + ((e?.vh ?? 0) * n + (e?.percent ?? 0) * t) / 100;
}
function n(e, n, r) {
	let { top: i, height: a, scale: o = 1 } = r, s = n.height / o, c = t(e.start, s, a), l = a + s - c - t(e.end, s, a), u = a - (n.top - i) / o - c, d = l <= 0 ? Number(u >= 0) : Math.min(1, Math.max(0, u / l)), f = e.easing ?? 0;
	return 100 * (f < 0 ? 1 - (1 - d) ** (1 - f / 25) : d ** (1 + f / 25));
}
function r(e, t, n, r = 0) {
	let i = ({ value: e, unit: t }) => t === `vw` ? e * n.width / 100 : t === `vh` ? e * n.height / 100 : t === `%` ? e * r / 100 : e, a = e[0];
	if (!a) return 0;
	if (t <= a.position) return i(a);
	for (let n of e.slice(1)) {
		if (t <= n.position) {
			let e = i(a);
			return e + (i(n) - e) * (t - a.position) / (n.position - a.position);
		}
		a = n;
	}
	return i(a);
}
function i(t) {
	let n = t.dataset.studioParallax, r;
	if (!n || n.length > 8192 || !t.dataset.studioScope || !(t.dataset.studioNode || t.dataset.studioRegionNode)) return;
	try {
		r = resolveStudioParallax(parseStudioMotion(JSON.parse(n)));
	} catch {
		return;
	}
	let { style: i } = t, a = [
		`transform`,
		`transformOrigin`,
		`filter`,
		`opacity`,
		`zIndex`,
		`position`,
		`animation`,
		`transition`
	].map((e) => [e, i[e]]), o = r.zIndex === !0 && t.ownerDocument.defaultView?.getComputedStyle(t).position === `static`;
	return {
		element: t,
		effect: r,
		raise: o,
		target: r.target === `parent` ? t.parentElement ?? t : t,
		restore: () => {
			for (let [e, t] of a) i[e] !== t && (i[e] = t);
		}
	};
}
function a({ element: e, effect: t, raise: n }, i, a, o) {
	let { style: s } = e, { x: c, y: l, scale: u, rotate: d, opacity: f, blur: p, origin: m, zIndex: h } = t, g = [], _ = a.scale ?? 1;
	c && g.push(`translateX(${r(c, i, a, o.width / _)}px)`), l && g.push(`translateY(${r(l, i, a, o.height / _)}px)`), d && g.push(`rotate(${r(d, i, a)}deg)`), u && g.push(`scale(${r(u, i, a) / 100})`), g.length && (s.transform = g.join(` `)), m && (s.transformOrigin = m), f && (s.opacity = String(r(f, i, a) / 100)), p && (s.filter = `blur(${r(p, i, a)}px)`), h && (n && (s.position = `relative`), s.zIndex = `100`);
}
function createStudioParallax(e) {
	let t = [];
	for (let n of e.querySelectorAll(`[data-studio-animation="parallax"][data-studio-parallax]`)) {
		let e = i(n);
		e && t.push(e);
	}
	let r = t[0]?.element.ownerDocument.defaultView, o = r?.matchMedia?.(`(prefers-reduced-motion: reduce)`), s = r?.matchMedia?.(`print`), c = /* @__PURE__ */ new Set(), l = () => {
		for (let e of c) e.restore();
		c.clear();
	};
	return {
		update(e) {
			if (!t.length) return;
			if (o?.matches || s?.matches || e.width <= 0 || e.height <= 0 || (e.scale ?? 1) <= 0) {
				l();
				return;
			}
			for (let n of t) {
				if (e.width < (n.effect.breakpoint ?? 0)) {
					c.delete(n) && n.restore();
					continue;
				}
				let t = n.element.style;
				c.add(n), t.animation = `none`, t.transition = `none`, t.transform = `none`;
			}
			let r = Array.from(c, (t) => {
				let r = t.element.getBoundingClientRect(), i = t.target === t.element ? r : t.target.getBoundingClientRect();
				return {
					item: t,
					rect: r,
					at: n(t.effect, i, e)
				};
			});
			for (let { item: t, at: n, rect: i } of r) a(t, n, e, i);
		},
		dispose() {
			l(), t.length = 0;
		}
	};
}
function observeParallax(e) {
	let t = e.querySelector(`[data-studio-parallax]`)?.ownerDocument.defaultView;
	if (!t) return () => void 0;
	let n = createStudioParallax(e), r, i = () => {
		r = void 0, n.update({
			top: 0,
			width: t.innerWidth,
			height: t.innerHeight
		});
	}, a = () => {
		r ??= t.requestAnimationFrame(i);
	}, o = t.matchMedia?.(`(prefers-reduced-motion: reduce)`), s = t.matchMedia?.(`print`);
	o?.addEventListener?.(`change`, a), s?.addEventListener?.(`change`, a), t.addEventListener(`scroll`, a, !0), t.addEventListener(`resize`, a), t.addEventListener(`load`, a, !0);
	let c = typeof ResizeObserver == `function` ? new ResizeObserver(a) : void 0;
	if (c) for (let t of e.querySelectorAll(`[data-studio-parallax]`)) c.observe(t), t.parentElement && c.observe(t.parentElement);
	return i(), () => {
		o?.removeEventListener?.(`change`, a), s?.removeEventListener?.(`change`, a), t.removeEventListener(`scroll`, a, !0), t.removeEventListener(`resize`, a), t.removeEventListener(`load`, a, !0), c?.disconnect(), r !== void 0 && t.cancelAnimationFrame(r), n.dispose();
	};
}
// assets/administrator/components/studio-preview-frame.ts
/** Build a hidden frame without copying a single-use document URL or sharing its referrer policy. */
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
/** Accept only the complete single-use document and its approved inventory before swapping frames. */
async function loadPreviewFrame(frame, url, rendered, signal, canvas = false) {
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
				if (document === null || location === void 0 || location.origin !== window.location.origin || location.pathname !== url.pathname || new URLSearchParams(location.search).get("render") !== rendered.requestId || document.contentType !== "text/html" || document.querySelector(canvas ? "main .studio-page" : "[data-kis-surface=\"core.administrator.content-editor\"]") === null) throw new Error("The Studio preview document did not load its same-origin HTML contract.");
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
		if (definition.type !== CORE_LAYOUT_BLOCK_TYPES.columns || root?.type !== "studio.command/insert-node" || root.payload.node.type !== definition.type || first?.type !== "studio.command/insert-node" || stacks.some((child, index) => child.type !== "studio.command/insert-node" || child.payload.node.type !== CORE_LAYOUT_BLOCK_TYPES.stack || child.payload.node.version !== first.payload.node.version || child.payload.destination.slot !== "items" || child.payload.destination.position !== index || child.payload.destination.parentNodeId !== root.payload.node.id)) throw new Error("Unsupported Studio composite insertion.");
		const plan = planColumnsInsertion({
			allocateId,
			count: stacks.length,
			destination,
			stackVersion: first.payload.node.version,
			version: definition.version
		});
		const inserted = plan.command.payload.operations[0];
		if (inserted?.type !== "studio.command/insert-node") throw new Error("Missing columns root.");
		const source = root.payload.node;
		const target = inserted.payload.node;
		const columns = source.responsive?.columns;
		const viewport = columns?.expanded !== void 0 ? "expanded" : columns?.medium !== void 0 ? "medium" : "compact";
		if (viewport !== "compact") {
			if (source.properties.columns !== 1 || columns?.[viewport] !== stacks.length) throw new Error("Inconsistent responsive column count.");
			target.properties.columns = 1;
			target.responsive = { columns: viewport === "expanded" ? {
				expanded: stacks.length,
				medium: Math.min(2, stacks.length)
			} : { medium: stacks.length } };
		} else if (source.properties.columns !== stacks.length) throw new Error("Inconsistent column count.");
		if (source.tracks !== void 0) {
			const tracks = parseStudioTracks(source.tracks);
			if (Object.keys(tracks).length !== 1 || tracks[viewport]?.widths.length !== stacks.length) throw new Error("Inconsistent column widths.");
			target.tracks = tracks;
		}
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
export { designVocabularySchema as $, parseStudioSiteStyle as A, isCoreProductionBlockType as B, applyOperation as C, parseStudioDrawingDocument as D, parseStudioChartSpec as E, CORE_PRODUCTION_BLOCK_TYPES as F, assertStudioPropertySchema as G, CORE_LAYOUT_THEME_CONTROLS as H, CORE_PRODUCTION_CONTROL_IDS as I, authoringTargetSchema as J, compileProfileSchema as K, coreProductionInitialProperties as L, parseStudioTracks as M, parseStudioTypography as N, parseStudioMoneyValue as O, validateBlueprint as P, contentModelSchema as Q, createCoreProductionBlockDefinitions as R, applyCommand as S, STUDIO_SITE_STYLE_MAX_BYTES as T, coreLayoutInitialProperties as U, CORE_LAYOUT_BLOCK_TYPES as V, BlockRegistry as W, blueprintSchema as X, blockDefinitionSchema as Y, commonSchema as Z, assertHybridCommandInBounds as _, loadPreviewFrame as a, STUDIO_CONTRACT_VERSION as at, resolveSessionMode as b, previewMarkerElement as c, projectBlueprintFieldBindings as ct, observeParallax as d, utf8ByteLength as dt, fieldAdapterSchema as et, resolveStudioParallax as f, planColumnsInsertion as g, PreviewClient as h, createStagingPreviewFrame as i, isHostPortError as it, parseStudioTableDocument as j, parseStudioPresentationIntent as k, throwIfAborted as l, cloneContractValue as lt, PreviewHost as m, insertStudioBlock as n, migrationSchema as nt, localPreviewBridge as o, STUDIO_STALE_SESSION_GENERATION_DIAGNOSTIC_CODE as ot, computePreviewDraftDigest as p, parseStudioMotion as q, abortError as r, patternSchema as rt, measurePreviewFrame as s, STUDIO_WIRE_PROTOCOL_VERSION as st, findNode as t, inspectorSchema as tt, createStudioParallax as u, canonicalStringify as ut, assertModePermitsCommandType as v, STUDIO_FONTS as w, StudioCommandError as x, permittedCommandTypes as y, createCoreProductionPatterns as z };
