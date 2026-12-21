// node_modules/@kumwe/studio-core/dist/canonical.js
function canonicalStringify(t, n = {}) {
	let r = n.maximumDepth ?? 64;
	if (!Number.isInteger(r) || r < 1) throw RangeError(`Canonical serialization depth must be a positive integer.`);
	return e(t, r, 0);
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
function e(n, r, i) {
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
		return e(t, r, i + 1);
	}).join(`,`)}]`;
	let a = Object.getPrototypeOf(n);
	if (a !== Object.prototype && a !== null) throw TypeError(`Canonical JSON only serializes plain objects and arrays.`);
	let o = Object.keys(n).sort(t), s = [];
	for (let t of o) {
		if (t === `__proto__` || t === `prototype` || t === `constructor`) throw TypeError(`Canonical JSON forbids the object member name ${t}.`);
		let a = n[t];
		a !== void 0 && s.push(`${JSON.stringify(t)}:${e(a, r, i + 1)}`);
	}
	return `{${s.join(`,`)}}`;
}
function t(e, t) {
	return e < t ? -1 : +(e > t);
}
// node_modules/@kumwe/studio-preview/dist/preview-identity.js
function canonicalPreviewDraftBytes(t, n = {}) {
	return canonicalUtf8Bytes(t, n);
}
async function computePreviewDraftDigest(e, t = {}) {
	let n = t.subtle ?? globalThis.crypto.subtle, r = t.maximumDepth === void 0 ? {} : { maximumDepth: t.maximumDepth }, i = Uint8Array.from(canonicalPreviewDraftBytes(e, r)), a = await n.digest(`SHA-256`, i);
	return [...new Uint8Array(a)].map((e) => e.toString(16).padStart(2, `0`)).join(``);
}
export { utf8ByteLength as i, canonicalStringify as n, canonicalUtf8Bytes as r, computePreviewDraftDigest as t };
