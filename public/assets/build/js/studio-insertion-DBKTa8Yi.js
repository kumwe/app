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
// node_modules/@kumwe/studio-core/dist/clone.js
function cloneContractValue(e) {
	return JSON.parse(JSON.stringify(e));
}
// node_modules/@kumwe/studio-protocol/dist/types.js
var STUDIO_CONTRACT_VERSION = `0.1-draft`;
var STUDIO_WIRE_PROTOCOL_VERSION = `0.1.0-draft.2`;
var STUDIO_STALE_SESSION_GENERATION_DIAGNOSTIC_CODE = `studio.host/stale-session-generation`;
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
Object.freeze([{
	capability: `studio.renderer/layout`,
	surface: `preview`,
	versions: `^1.0.0`
}, {
	capability: `studio.renderer/layout`,
	surface: `web`,
	versions: `^1.0.0`
}]);
var a = [
	`section`,
	`stack`,
	`grid`,
	`columns`
];
var o = [
	`center`,
	`end`,
	`start`,
	`stretch`
];
var s = [
	`preserve`,
	`stack`,
	`wrap`
];
var c = [`block`, `inline`];
var l = [
	`comfortable`,
	`compact`,
	`none`,
	`spacious`
];
var u = [`hidden`, `visible`];
function isCoreLayoutBlockType(e) {
	return Object.values(CORE_LAYOUT_BLOCK_TYPES).includes(e);
}
function buildCoreLayoutFamily(e, t, n) {
	let r = _([...Object.values(CORE_LAYOUT_BLOCK_TYPES), ...e]);
	if (t.length === 0) throw RangeError(`Core layout blocks require at least one trusted renderer capability.`);
	return a.map((e) => d(e, r, t, n(e)));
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
function d(t, r, i, a) {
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
			property: m(e)
		})),
		propertySchema: p(t),
		rendererRequirements: cloneContractValue([...i]),
		revision: a,
		slots: [f(t, r)],
		themeControls: c,
		type: o,
		version: `1.0.0`
	};
}
function f(e, t) {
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
}
function p(e) {
	let t = {
		alignment: { enum: [...o] },
		spacing: { enum: [...l] },
		visibility: { enum: [...u] }
	};
	return e === `stack` && (t.direction = { enum: [...c] }), (e === `grid` || e === `columns`) && (t.collapse = { enum: [...s] }, t.columns = {
		maximum: 12,
		minimum: 1,
		type: `integer`
	}), {
		additionalProperties: !1,
		properties: t,
		type: `object`
	};
}
function m(e) {
	switch (e) {
		case CORE_LAYOUT_THEME_CONTROLS.alignment: return `alignment`;
		case CORE_LAYOUT_THEME_CONTROLS.collapse: return `collapse`;
		case CORE_LAYOUT_THEME_CONTROLS.direction: return `direction`;
		case CORE_LAYOUT_THEME_CONTROLS.spacing: return `spacing`;
		case CORE_LAYOUT_THEME_CONTROLS.visibility: return `visibility`;
		default: throw RangeError(`Unknown core layout control ${e}.`);
	}
}
function g(e, t) {
	return e < t ? -1 : +(e > t);
}
function _(e) {
	let t = [...new Set(e)];
	if (t.sort(g), t.length === 0) throw RangeError(`A core layout slot requires at least one accepted block type.`);
	return t;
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
// node_modules/@kumwe/studio-preview/dist/preview-identity.js
function canonicalPreviewDraftBytes(t, n = {}) {
	return canonicalUtf8Bytes(t, n);
}
async function computePreviewDraftDigest(e, t = {}) {
	let n = t.subtle ?? globalThis.crypto.subtle, r = t.maximumDepth === void 0 ? {} : { maximumDepth: t.maximumDepth }, i = Uint8Array.from(canonicalPreviewDraftBytes(e, r)), a = await n.digest(`SHA-256`, i);
	return [...new Uint8Array(a)].map((e) => e.toString(16).padStart(2, `0`)).join(``);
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
* Both editors use the same host identities and the same insertion destination. Studio's command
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
export { CORE_LAYOUT_THEME_CONTROLS as a, isCoreLayoutBlockType as c, STUDIO_WIRE_PROTOCOL_VERSION as d, cloneContractValue as f, CORE_LAYOUT_BLOCK_TYPES as i, STUDIO_CONTRACT_VERSION as l, computePreviewDraftDigest as n, buildCoreLayoutFamily as o, canonicalStringify as p, planColumnsInsertion as r, coreLayoutInitialProperties as s, insertStudioBlock as t, STUDIO_STALE_SESSION_GENERATION_DIAGNOSTIC_CODE as u };
