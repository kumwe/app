import type { StudioExtensionAuthoringControl } from '@kumwe/studio';
import type { QualifiedName, StudioHostedDeploymentConfiguration } from '@kumwe/studio-protocol';

const MULTILINE = 'kumwe.app/multiline';

/** PHP selects the target's signed declarations. Studio narrows these controls again at session start. */
export function studioFieldControls(configuration: StudioHostedDeploymentConfiguration): StudioExtensionAuthoringControl[] {
  const grants = configuration.session.hostCapabilities.capabilities;
  if (!grants.some(({ id, version }) => id === MULTILINE && version === '1.0.0')) return [];

  const controls = new Set<QualifiedName>();
  for (const document of configuration.contributions?.payloads ?? []) {
    if (document.kind === 'field-adapter' && document.requiredCapability === MULTILINE
      && document.fieldKinds.length === 1 && document.fieldKinds[0] === 'studio.field/string') {
      controls.add(document.control);
    }
  }
  return [...controls].map((control) => ({ control, mount: mountMultiline }));
}

/** Preserve the exact Entry string. Mounting or focusing an untouched field must never write a default. */
const mountMultiline: StudioExtensionAuthoringControl['mount'] = ({ holder, value, usage, readOnly, onChange }) => {
  // Studio places the resolved field label immediately before its control holder.
  const label = holder.previousElementSibling?.textContent?.trim();
  if (usage !== 'studio.entry/value' || typeof value !== 'string' || !label) {
    throw new TypeError('A multiline Content control requires a labelled string field.');
  }
  const input = holder.ownerDocument.createElement('textarea');
  input.setAttribute('aria-label', label);
  input.rows = 4;
  input.style.inlineSize = '100%';
  input.style.boxSizing = 'border-box';
  input.style.resize = 'vertical';
  input.readOnly = readOnly === true;
  input.value = value;
  // A multiline paste can dispatch several input events with the same final buffer.
  let previous = { valid: input.validity.valid, value: input.value };
  const changed = (): void => {
    if (input.readOnly || (input.value === previous.value && input.validity.valid === previous.valid)) return;
    previous = { valid: input.validity.valid, value: input.value };
    onChange?.(previous);
  };
  input.addEventListener('input', changed);
  holder.append(input);
  return {
    readOnly: input.readOnly,
    focus: () => input.focus(),
    value: () => input.value,
    destroy: () => {
      input.removeEventListener('input', changed);
      input.remove();
    },
  };
};
