import { connectEntryControls } from './studio-entry-controls';
import type { KumweStudioContextualElement, KumweStudioElement } from '@kumwe/studio';
import {
  permittedCommandTypes, projectBlueprintFieldBindings, type FieldBindingPortProjection,
} from '@kumwe/studio-core';
import type { FieldBinding, FieldDefinition } from '@kumwe/studio-protocol';
import { html, nothing, render } from 'lit';
import { suggestAlias } from './content-slug';

type Port = FieldBindingPortProjection;

// Only offer new fields with an exact, reversible representation in a Content type.
const fieldKinds = new Map<string, FieldDefinition['kind']>([
  ['text', 'string'], ['string', 'string'], ['rich-text', 'rich-text'], ['media', 'media'],
  ['integer', 'integer'], ['decimal', 'decimal'], ['boolean', 'boolean'], ['date', 'date'], ['date-time', 'date-time'],
]);

function newField(label: string, kind: FieldDefinition['kind'], fields: readonly FieldDefinition[]): FieldDefinition {
  const taken = new Set(['title', 'slug', 'constructor', 'prototype']);
  for (const field of fields) {
    taken.add(field.id);
    const source = field.extensions?.['kumwe.app/source-field'];
    if (source && typeof source === 'object' && !Array.isArray(source) && typeof source.key === 'string') {
      taken.add(source.key);
    }
  }
  const stem = suggestAlias(label).replaceAll('-', '_').slice(0, 50).replace(/_$/u, '');
  const base = /^[a-z]/u.test(stem) ? stem : 'field_' + (stem || 'value');
  let id = base;
  for (let i = 2; taken.has(id); i++) id = base + '_' + String(i);
  return {
    id, label: { key: `studio.field/${id.replaceAll('_', '-')}`, defaultMessage: label }, kind,
    cardinality: 'one', required: false, localized: true,
    ...(kind === 'rich-text' ? { authoring: { control: 'studio.control/rich-text' } } : {}),
    ...(kind === 'media' ? { authoring: { control: 'studio.control/media-reference' } } : {}),
  };
}

function pathLabel(fields: readonly FieldDefinition[], path: readonly string[]): string {
  return path.map((id) => {
    const field = fields.find((candidate) => candidate.id === id);
    fields = field?.fields ?? [];
    return field?.label.defaultMessage ?? id;
  }).join(' › ');
}

// Use the same command session as the native inspector so undo, preview and save see the same binding.
function bind(canvas: KumweStudioElement, generation: string, nodeId: string, port: Port, path?: string[]): void {
  const page = canvas.document;
  if (!page || canvas.selection[0] !== nodeId) return;
  const envelope = {
    artifactId: page.id, baseStateVersion: canvas.stateVersion, contractVersion: page.contractVersion,
    id: 'commands/bind-' + crypto.randomUUID(), kind: 'command', sessionGeneration: generation,
  } as const;
  const target = { nodeId, port: port.port };
  const defaults: Omit<FieldBinding, 'source'> = { onError: 'error', onNull: 'empty', transforms: [] };
  let binding: FieldBinding;
  if (path) {
    binding = {
      ...(port.binding?.source.kind === 'entry-field' ? port.binding : defaults),
      source: { kind: 'entry-field', fieldPath: path },
    };
  } else {
    // Detaching a value leaves both the item field and the visible block intact.
    const value = port.boundFieldPath && canvas.entryValues?.read(port.boundFieldPath);
    if (value === undefined) {
      canvas.execute({ ...envelope, type: 'studio.command/remove-binding', payload: target });
      return;
    }
    binding = { ...defaults, source: { kind: 'static-value', value } };
  }
  canvas.execute({ ...envelope, type: 'studio.command/set-binding', payload: { ...target, binding } });
}

/** Attach App controls to Studio's inspector slot. All value controls remain Studio's own. */
export function connectDynamicContent(
  shell: KumweStudioContextualElement,
  labels: DOMStringMap,
  saveTemplate: () => void,
): void {
  connectEntryControls(shell);
  const toolbar = document.createElement('div');
  toolbar.dataset.dynamicTools = '';
  const panel = document.createElement('div');
  panel.slot = 'contextual-inspector';
  panel.dataset.dynamicSources = '';
  const help = document.createElement('small');
  help.id = 'dynamic-eyebrow-help';
  help.dataset.itemEyebrow = '';
  help.textContent = labels.eyebrow ?? '';
  let connected: KumweStudioElement | undefined;
  let adding: string | undefined;
  let selection: string | undefined;
  let cached: {
    document: KumweStudioElement['document'];
    model: KumweStudioElement['contentModel'];
    configuration: KumweStudioElement['configuration'];
    projection: ReturnType<typeof projectBlueprintFieldBindings>;
  } | undefined;

  async function editValues(path?: readonly string[]): Promise<void> {
    shell.setMode('content');
    await shell.updateComplete;
    const canvas = shell.blueprintElement;
    await canvas?.updateComplete;
    await shell.authoringReady;
    if (shell.currentMode !== 'content' || !shell.hasAttribute('data-item-builder')) return;
    canvas?.revealInspector();
    const list = shell.shadowRoot?.querySelector('.entry-field-list');
    const field = path ? list?.querySelector('[data-field-path="' + CSS.escape(path.join('.')) + '"]') : list;
    // A block's Edit value action isolates its own editor, including for nested paths.
    // The toolbar shortcut exposes all values, including those without a block.
    list?.querySelector('[data-current-value-editor]')?.removeAttribute('data-current-value-editor');
    if (path) field?.setAttribute('data-current-value-editor', '');
    const input = field?.querySelector<HTMLElement>(
      'input:enabled, textarea:enabled, select:enabled, [contenteditable=true], button:enabled',
    );
    (input ?? toolbar.querySelector('button'))?.focus({ preventScroll: true });
    (path ? field : list)?.scrollIntoView({ block: 'nearest' });
  }

  function draw(): void {
    const canvas = shell.blueprintElement;
    const session = shell.session;
    const model = canvas?.contentModel;
    const page = canvas?.document;
    const nodeId = canvas?.selection[0];
    const config = canvas?.configuration;
    const enabled = shell.hasAttribute('data-item-builder') && shell.currentMode === 'blueprint'
      && canvas?.sessionMode && permittedCommandTypes(canvas.sessionMode).has('studio.command/set-binding')
      && config?.session.sessionState !== 'read-only' && !canvas.shadowRoot?.querySelector('[data-site-panel]');
    if (!enabled || !canvas || !page || !config || !nodeId || !model || !session) {
      panel.hidden = true;
      canvas?.removeAttribute('data-app-source');
      adding = selection = undefined;
      return;
    }
    if (selection !== nodeId) adding = undefined;
    selection = nodeId;
    // Studio replaces the document/model on command. Hover, pane and value changes reuse them.
    if (cached?.document !== page || cached.model !== model || cached.configuration !== config) {
      cached = {
        document: page, model, configuration: config,
        projection: projectBlueprintFieldBindings(page, model, config.blockDefinitions ?? []),
      };
    }
    const ports = cached.projection.nodes.find((node) => node.nodeId === nodeId)?.ports ?? [];
    const create = model.status === 'draft' && session.capabilities.modes.includes('model')
      && (session.capabilities.saveOutcomes.includes('save-new-type-version')
        || (!session.type && session.capabilities.saveOutcomes.includes('save-as-new-type')));
    const controls = ports.map((port) => {
      const kind = create && !port.multiple ? fieldKinds.get(port.valueType ?? '') : undefined;
      const source = port.binding?.source;
      // Legacy media fields store URLs. Image blocks expect Studio MediaReference objects.
      const candidates = port.candidates.filter(({ control }) => control !== 'kumwe.app/media-reference');
      if ((source && source.kind !== 'static-value' && source.kind !== 'entry-field')
        || (!candidates.length && !kind) || port.status === 'invalid') return nothing;
      const selected = port.boundFieldPath ? JSON.stringify(port.boundFieldPath) : '';
      if (selected && !candidates.some(({ fieldPath }) => JSON.stringify(fieldPath) === selected)) return nothing;
      const choose = (event: Event): void => {
        const select = event.currentTarget as HTMLSelectElement;
        const next = select.value;
        if (next === 'new') {
          select.value = selected;
          adding = port.port;
          draw();
          panel.querySelector('input')?.focus();
          return;
        }
        const field = candidates.find(({ fieldPath }) => JSON.stringify(fieldPath) === next);
        if (next && !field) return;
        adding = undefined;
        bind(canvas, session.sessionGeneration, nodeId, port, field ? [...field.fieldPath] : undefined);
      };
      const add = (event: SubmitEvent): void => {
        event.preventDefault();
        const input = (event.currentTarget as HTMLFormElement).querySelector('input');
        if (!input || !kind || canvas.selection[0] !== nodeId) return;
        const label = input.value.trim();
        if (!label) {
          input.value = '';
          input.reportValidity();
          return;
        }
        const field = newField(label, kind, model.fields);
        shell.addField(field);
        if (source?.kind === 'static-value' && source.value !== null) {
          shell.setEntryValue([field.id], source.value);
        }
        adding = undefined;
        bind(canvas, session.sessionGeneration, nodeId, port, [field.id]);
        void canvas.updateComplete.then(() => panel.querySelector('select')?.focus());
      };
      return html`
        <div class="dynamic-port" data-port=${port.port}>
          <label>${labels.source}${ports.length > 1 ? ' · ' + port.port : nothing}
            <select data-dynamic-source @change=${choose}>
              <option value="" .selected=${!selected}>${labels.direct}</option>
              ${candidates.map(({ fieldPath }) => html`
                <option value=${JSON.stringify(fieldPath)} .selected=${selected === JSON.stringify(fieldPath)}>
                  ${pathLabel(model.fields, fieldPath)}
                </option>`)}
              ${kind ? html`<option value="new">＋ ${labels.add}</option>` : nothing}
            </select>
          </label>
          ${adding === port.port ? html`
            <form @submit=${add}>
              <label>${labels.name}<input type="text" required maxlength="200"></label>
              <small>${labels.help}</small>
              <button type="submit" class="model-field-add">${labels.add}</button>
              <button type="button" @click=${() => {
                adding = undefined;
                draw();
                panel.querySelector('select')?.focus();
              }}>${labels.cancel}</button>
            </form>` : port.boundFieldPath ? html`
            <button type="button" data-edit-value @click=${() => editValues(port.boundFieldPath)}>${labels.edit}</button>
          ` : nothing}
        </div>`;
    });
    panel.hidden = controls.every((item) => item === nothing);
    canvas.toggleAttribute('data-app-source', !panel.hidden);
    render(controls, panel);
  }

  function refresh(): void {
    const canvas = shell.blueprintElement;
    const actions = shell.shadowRoot?.querySelector('.contextual-save-actions');
    if (!canvas || !actions || !shell.session?.capabilities.modes.includes('content')) return;
    if (toolbar.parentElement !== actions) actions.prepend(toolbar);
    if (connected !== canvas) {
      connected = canvas;
      canvas.prepend(panel);
      canvas.addController({ hostUpdated: draw });
    }
    const content = shell.currentMode === 'content';
    const version = shell.dirtyState.model && shell.session.type !== undefined
      && shell.session.capabilities.saveOutcomes.includes('save-new-type-version');
    shell.toggleAttribute('data-type-version', version);
    const eyebrow = shell.shadowRoot?.querySelector('[data-field-path="data_eyebrow"].entry-field-control');
    if (eyebrow && eyebrow.nextElementSibling !== help) {
      eyebrow.after(help);
      eyebrow.querySelector('input')?.setAttribute('aria-describedby', help.id);
    }
    render(html`
      ${content
        ? html`<button type="button" data-dynamic-back @click=${() => {
            shell.setMode('blueprint');
            void shell.updateComplete.then(() => toolbar.querySelector('button')?.focus());
          }}>${labels.back}</button>`
        : html`<button type="button" data-dynamic-content @click=${() => editValues()}>${labels.dynamic}</button>`}
      ${!shell.session.type && shell.dirtyState.model
        ? html`<button type="button" @click=${saveTemplate}>${labels.template}</button>` : nothing}
    `, toolbar);
    draw();
  }
  shell.addController({ hostUpdated: refresh });
  refresh();
}
