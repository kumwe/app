import type { KumweStudioElement, StudioInsertRequestDetail } from '@kumwe/studio';
import {
  CORE_LAYOUT_BLOCK_TYPES,
  coreLayoutInitialProperties,
  isCoreLayoutBlockType,
  planColumnsInsertion,
  parseStudioTracks,
} from '@kumwe/studio-core';
import type { BlueprintNode, CommandDestination } from '@kumwe/studio-protocol';

export function findNode(nodes: readonly BlueprintNode[], id: string): BlueprintNode | undefined {
  for (const node of nodes) {
    if (node.id === id) return node;
    for (const children of Object.values(node.slots)) {
      const found = findNode(children, id);
      if (found !== undefined) return found;
    }
  }
  return undefined;
}

/** A missing index means append. A stale slot must never redirect an insert to the page. */
function destinationFor(roots: readonly BlueprintNode[], detail: StudioInsertRequestDetail): CommandDestination {
  const { parentId, slot, position } = detail;
  const index = (length: number): number => position === undefined || !Number.isFinite(position)
    ? length
    : Math.max(0, Math.min(length, Math.trunc(position)));
  if (parentId === null && slot === undefined) return { position: index(roots.length) };
  const parent = parentId === null ? undefined : findNode(roots, parentId);
  if (parent === undefined || slot === undefined) throw new Error('The Studio insertion destination is unavailable.');
  return { parentNodeId: parent.id, slot, position: index(parent.slots[slot]?.length ?? 0) };
}

function allocateId(): string {
  return `nodes/${crypto.randomUUID()}`;
}

/**
 * The standalone Blueprint administrator supplies its own identities and revision. Studio's command
 * session validates the result and records a single undo step, including for a whole columns preset.
 */
export function insertStudioBlock(
  canvas: KumweStudioElement,
  detail: StudioInsertRequestDetail,
  sessionGeneration: string,
  expectedRevision = canvas.document?.revision,
): void {
  const document = canvas.document;
  if (document === undefined) throw new Error('The Studio document is unavailable.');
  const { definition, operations } = detail;
  const destination = destinationFor(document.roots, detail);
  const envelope = {
    artifactId: document.id,
    baseStateVersion: canvas.stateVersion,
    contractVersion: document.contractVersion,
    expectedRevision,
    id: `commands/insert-${crypto.randomUUID()}`,
    kind: 'command',
    sessionGeneration,
  } as const;

  if (operations !== undefined) {
    // Rebuild the single supported composite with host IDs. Never run arbitrary commands from a DOM event.
    const [root, ...stacks] = operations;
    const first = stacks[0];
    if (definition.type !== CORE_LAYOUT_BLOCK_TYPES.columns
      || root?.type !== 'studio.command/insert-node' || root.payload.node.type !== definition.type
      || first?.type !== 'studio.command/insert-node'
      || stacks.some((child, index) => child.type !== 'studio.command/insert-node'
        || child.payload.node.type !== CORE_LAYOUT_BLOCK_TYPES.stack
        || child.payload.node.version !== first.payload.node.version
        || child.payload.destination.slot !== 'items'
        || child.payload.destination.position !== index
        || child.payload.destination.parentNodeId !== root.payload.node.id)) {
      throw new Error('Unsupported Studio composite insertion.');
    }
    const plan = planColumnsInsertion({
      allocateId,
      count: stacks.length,
      destination,
      stackVersion: first.payload.node.version,
      version: definition.version,
    });
    const inserted = plan.command.payload.operations[0];
    if (inserted?.type !== 'studio.command/insert-node') throw new Error('Missing columns root.');
    const source = root.payload.node;
    const target = inserted.payload.node;
    const columns = source.responsive?.columns;
    const viewport = columns?.expanded !== undefined ? 'expanded' : columns?.medium !== undefined ? 'medium' : 'compact';
    if (viewport !== 'compact') {
      if (source.properties.columns !== 1 || columns?.[viewport] !== stacks.length) {
        throw new Error('Inconsistent responsive column count.');
      }
      target.properties.columns = 1;
      target.responsive = {
        columns: viewport === 'expanded'
          ? { expanded: stacks.length, medium: Math.min(2, stacks.length) }
          : { medium: stacks.length },
      };
    } else if (source.properties.columns !== stacks.length) {
      throw new Error('Inconsistent column count.');
    }
    if (source.tracks !== undefined) {
      const tracks = parseStudioTracks(source.tracks);
      if (Object.keys(tracks).length !== 1 || tracks[viewport]?.widths.length !== stacks.length) {
        throw new Error('Inconsistent column widths.');
      }
      target.tracks = tracks;
    }
    canvas.execute({ ...envelope, ...plan.command });
    canvas.selectNode(plan.columnsNodeId);
    return;
  }

  const nodeId = allocateId();
  canvas.execute({
    ...envelope,
    type: 'studio.command/insert-node',
    payload: {
      destination,
      node: {
        authoring: { mode: isCoreLayoutBlockType(definition.type) ? 'structural' : 'content' },
        bindings: {},
        id: nodeId,
        properties: isCoreLayoutBlockType(definition.type) ? coreLayoutInitialProperties(definition.type) : {},
        slots: Object.fromEntries(definition.slots.map(({ id }) => [id, []])),
        type: definition.type,
        version: definition.version,
      },
    },
  });
  canvas.selectNode(nodeId);
}
