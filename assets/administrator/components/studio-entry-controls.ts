import type { KumweStudioContextualElement, KumweStudioElement, StudioAuthoringControlHandle } from '@kumwe/studio';
import type { FieldDefinition, JsonValue } from '@kumwe/studio-protocol';

/** A datetime-local input displays the browser's local clock. Content persists an explicit instant. */
function localClock(instant: string): string {
  const date = new Date(instant);
  if (!Number.isFinite(date.getTime())) return '';
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 19);
}

/**
 * Studio beta.25 sends strings for both controls and mounts its media editor only once a
 * reference exists. Keep the normal Entry commands, adding the missing conversion and picker.
 */
export function connectEntryControls(shell: KumweStudioContextualElement): void {
  const inputs = new Map<Element, { field: FieldDefinition; path: string[] }>();
  let installed: KumweStudioElement['entryValues'];

  // Studio requires the container of a nested write to exist. A new entry only has its
  // identity. Create declared, single-object parents on first edit, never when browsing.
  function ensureParents(path: readonly string[]): void {
    if (path.length < 2) return;
    const canvas = shell.blueprintElement;
    let fields = canvas?.contentModel?.fields;
    for (let i = 0; i < path.length - 1; i++) {
      const parent: FieldDefinition | undefined = fields?.find(({ id }) => id === path[i]);
      if (!parent || parent.kind !== 'object' || parent.cardinality !== 'one'
        || parent.authoring?.hidden || parent.authoring?.readOnly) return;
      const prefix = path.slice(0, i + 1);
      if (canvas?.entryValues?.read(prefix) === undefined) shell.setEntryValue(prefix, {});
      fields = parent.fields;
    }
  }

  const pickers = new Map<HTMLElement, StudioAuthoringControlHandle | undefined>();

  // The generic string handler runs on the input itself. Write exactly one typed command instead.
  shell.shadowRoot?.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement
      || input instanceof HTMLSelectElement) || input.disabled) return;
    const target = inputs.get(input);
    if (!target) return;
    const { field, path } = target;
    ensureParents(path);
    if (!(input instanceof HTMLInputElement) || input.readOnly || !input.value || !input.validity.valid
      || (field.kind !== 'decimal' && field.kind !== 'date-time')) return;
    const value = field.kind === 'decimal'
      ? input.valueAsNumber : new Date(input.value).toISOString().replace('.000Z', 'Z');
    event.stopPropagation();
    shell.setEntryValue(path, value);
  }, true);

  function mountPicker(container: HTMLElement, path: string[]): void {
    const registry = shell.authoringControlRegistry;
    if (!registry || pickers.has(container)) return;
    const holder = document.createElement('div');
    holder.dataset.optionalMedia = '';
    container.append(holder);
    pickers.set(container, undefined);
    void registry.mount('studio.control/media-reference', {
      holder, usage: 'studio.entry/value', value: undefined,
      onChange(change) {
        if (change.valid && change.value && holder.isConnected && pickers.has(container)) {
          ensureParents(path);
          shell.setEntryValue(path, structuredClone(change.value) as JsonValue);
        }
      },
    }).then((handle) => {
      if (holder.isConnected && pickers.has(container)) pickers.set(container, handle);
      else handle.destroy();
    }).catch(() => {
      // A host without media services keeps the native unavailable-value description.
      holder.remove();
    });
  }

  function release(container: HTMLElement): void {
    pickers.get(container)?.destroy();
    pickers.delete(container);
    container.querySelector('[data-optional-media]')?.remove();
  }

  function update(): void {
    inputs.clear();
    const canvas = shell.blueprintElement;
    const adapter = canvas?.entryValues;
    if (canvas && adapter && installed !== adapter) {
      // Block controls use this public adapter, while the value inspector issues Entry commands.
      installed = {
        read: (path) => adapter.read(path),
        write(path, value) {
          ensureParents(path);
          adapter.write(path, value);
        },
      };
      canvas.entryValues = installed;
    }
    const editable = shell.currentMode === 'content' && canvas?.configuration?.session.sessionState !== 'read-only';
    const active = new Set<HTMLElement>();
    function visit(fields: readonly FieldDefinition[], parent: string[]): void {
      for (const field of fields) {
        if (field.cardinality !== 'one' || field.authoring?.readOnly || field.authoring?.hidden) continue;
        const path = [...parent, field.id];
        if (field.kind === 'object' && field.fields?.length) {
          visit(field.fields, path);
          continue;
        }
        if (path.length === 1 && field.kind !== 'decimal' && field.kind !== 'date-time'
          && field.authoring?.control !== 'studio.control/media-reference') continue;
        const selector = '.entry-field-control[data-field-path="' + CSS.escape(path.join('.')) + '"]';
        const container = shell.shadowRoot?.querySelector<HTMLElement>(selector);
        if (!container) continue;
        const current = canvas?.entryValues?.read(path);
        if (field.authoring?.control === 'studio.control/media-reference' && current === undefined) {
          active.add(container);
          mountPicker(container, path);
        }
        const input = container.querySelector(':scope > :is(input, textarea, select)');
        if (!input) continue;
        inputs.set(input, { field, path });
        if (!(input instanceof HTMLInputElement)) continue;
        if (field.kind === 'decimal') {
          input.type = 'number';
          input.step = 'any';
        } else if (field.kind === 'date-time') {
          input.step = '1';
          if (typeof current === 'string' && !input.value) input.value = localClock(current);
        }
      }
    }
    if (editable && canvas?.contentModel) visit(canvas.contentModel.fields, []);
    for (const container of pickers.keys()) if (!active.has(container)) release(container);
  }

  // Re-entering after a canvas edit must load current rich text and media into a fresh control.
  shell.addEventListener('studio-contextual-mode-change', () => {
    if (shell.currentMode !== 'content') shell.requestUpdate('authoringControlRegistry', undefined);
  });
  shell.addController({
    hostUpdated: update,
    hostDisconnected() {
      for (const container of pickers.keys()) release(container);
    },
  });
  update();
}
