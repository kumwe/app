import type { KumweStudioContextualElement } from '@kumwe/studio';
import type { AuthoringSaveIntent } from '@kumwe/studio-protocol';
import { connectDynamicContent } from './studio-dynamic-content';
import { suggestAlias } from './content-slug';

type Tab = 'content' | 'publishing' | 'options';
type View = Tab | 'builder' | 'advanced';

interface EditorHost {
  region: HTMLElement;
  shell: KumweStudioContextualElement;
  markStale(): void;
  openStructured(): void;
  refresh(path: string, hash: string): void;
}

/**
 * One hosted session owns all entry values and layout commands. The host adds the CMS
 * controls around it. Moving between panels never remounts Studio or serializes a form.
 */
export function connectContentEditor(host: EditorHost) {
  const { region, shell } = host;
  const control = <T extends HTMLElement = HTMLElement>(selector: string): T => {
    const element = region.querySelector<T>(selector);
    if (!element) throw new Error(`Missing Content control ${selector}`);
    return element;
  };
  const desk = control('[data-content-desk]');
  const title = control<HTMLInputElement>('[data-item-title]');
  const alias = control<HTMLInputElement>('[data-item-alias]');
  const start = control<HTMLInputElement>('[data-item-start]');
  const end = control<HTMLInputElement>('[data-item-end]');
  const template = control<HTMLInputElement>('[data-template-name]');
  const save = control<HTMLButtonElement>('[data-item-save]');
  const close = control<HTMLButtonElement>('[data-item-save-close]');
  const preview = control<HTMLDetailsElement>('[data-studio-preview-region]');
  const render = control<HTMLButtonElement>('[data-studio-preview-action]');
  // Each preview owns a fresh browsing context, including the document used for printing.
  const previewFrame = () => control<HTMLIFrameElement>('[data-studio-contextual-preview]');
  const print = control<HTMLButtonElement>('[data-item-print]');
  const tabs = [...desk.querySelectorAll<HTMLButtonElement>('[role=tab]')];
  const workflow = document.getElementById('content-workflow');
  const initial = shell.snapshot;
  if (!initial) throw new Error('No authoring snapshot.');
  const existing = initial.start.kind === 'existing';
  let view: View = 'content';
  let returnTo: Tab = 'content';
  let closeOnSave = false;
  let savedItem: string | undefined;
  let manualAlias = existing;
  let baselineStart = start.value;
  let baselineEnd = end.value;
  let pendingDates: { publish_at: string; unpublish_at: string } | undefined;
  const timingChanged = () => start.value !== baselineStart || end.value !== baselineEnd;
  const dirty = () => Boolean(shell.dirty || shell.siteDesign?.dirty || timingChanged());
  const builder = () => view === 'builder' || view === 'advanced';
  const canSave = () => shell.snapshot?.capabilities.saveOutcomes.includes('save-item') === true
    && shell.snapshot.type !== undefined;

  const labels = control('[data-dynamic-labels]').dataset;
  const pendingVersion = () => shell.dirtyState.model && shell.session?.type !== undefined
    && shell.session?.capabilities.saveOutcomes.includes('save-new-type-version') === true;

  function updateDirty(): void {
    const changed = dirty();
    control('[data-item-changed]').hidden = !changed;
    control('[data-item-save-before]').hidden = !changed && workflow !== null;
    if (workflow) workflow.inert = changed;
    if (changed) print.hidden = true;
  }

  function sync(): void {
    const state = shell.snapshot;
    if (!state) return;
    const { values } = state.state.entry;
    const fields = state.state.model.fields;
    title.value = typeof values.title === 'string' ? values.title : '';
    alias.value = typeof values.slug === 'string' ? values.slug : '';
    for (const [id, field] of [['title', title], ['slug', alias]] as const) {
      const descriptor = fields.find((item) => item.id === id);
      field.disabled = !descriptor || !state.capabilities.modes.includes('content')
        || descriptor.authoring?.readOnly === true;
    }
    const createType = state.type === undefined && state.start.kind === 'blank';
    const templates = state.capabilities.saveOutcomes.includes('save-as-new-type');
    control('[data-item-blank]').hidden = !createType;
    control('[data-item-type]').textContent = state.type?.label.defaultMessage ?? state.state.model.label.defaultMessage ?? '';
    control('[data-item-start-tip]').hidden = state.state.blueprint.roots.length > 0;
    control('[data-template-label]').hidden = !templates;
    control('[data-save-template]').hidden = !templates;
    control('[data-open-advanced]').hidden = !state.capabilities.modes.includes('blueprint');
    control('[data-open-studio]').hidden = !state.capabilities.modes.includes('blueprint');
    save.hidden = !canSave() && !createType;
    control('[data-type-notice]').hidden = !shell.dirtyState.model;
    close.hidden = !canSave() || shell.dirtyState.model;
    save.textContent = pendingVersion() ? labels.saveVersion ?? ''
      : createType ? control('[data-save-template]').textContent : save.dataset.label ?? '';
    control('[data-item-preview]').hidden = render.hidden;
    updateDirty();
  }

  const showTab = (tab: Tab, focus = false): void => {
    view = tab;
    region.dataset.editorView = tab;
    desk.hidden = false;
    shell.removeAttribute('data-item-builder');
    if (shell.currentPresentation === 'fullscreen' || shell.currentPresentation === 'minimized') {
      shell.setPresentation('maximized');
    }
    if (workflow) workflow.hidden = tab !== 'publishing' || savedItem !== undefined;
    for (const button of tabs) {
      const id = button.getAttribute('aria-controls') ?? '';
      const selected = id === `item-${tab}`;
      control('#' + id).hidden = !selected;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    }
    sync();
  };

  function openBuilder(advanced: boolean): void {
    if (!builder()) returnTo = view as Tab;
    view = advanced ? 'advanced' : 'builder';
    region.dataset.editorView = view;
    desk.hidden = true;
    if (workflow) workflow.hidden = true;
    shell.toggleAttribute('data-item-builder', !advanced);
    if (shell.snapshot?.capabilities.modes.includes('blueprint')) shell.setMode('blueprint');
    const preferred = window.matchMedia('(max-width: 50rem)').matches ? 'inline' : 'fullscreen';
    if (shell.snapshot?.capabilities.presentationStates.includes(preferred)) shell.setPresentation(preferred);
    void shell.updateComplete.then(() => {
      if (!builder()) return;
      shell.shadowRoot?.querySelector<HTMLButtonElement>('.contextual-return-button')?.focus({ preventScroll: true });
      if (preferred === 'inline') shell.parentElement?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }

  const navigate = (tab: Tab): void => {
    if (savedItem && !dirty()) {
      host.refresh(savedItem, tab === 'publishing' ? '#content-workflow' : '');
      return;
    }
    showTab(tab, true);
  };

  for (const button of tabs) {
    button.addEventListener('click', () => navigate(button.id.slice('item-tab-'.length) as Tab));
    button.addEventListener('keydown', (event) => {
      const available = tabs.filter((tab) => !tab.hidden);
      const step = getComputedStyle(button).direction === 'rtl' ? -1 : 1;
      const move = event.key === 'ArrowRight' ? step : event.key === 'ArrowLeft' ? -step : 0;
      const index = event.key === 'Home' ? 0 : event.key === 'End' ? available.length - 1
        : move ? (available.indexOf(button) + move + available.length) % available.length : -1;
      if (index < 0) return;
      event.preventDefault();
      available[index]?.click();
    });
  }

  function write(key: 'title' | 'slug', value: string): void {
    if (shell.snapshot?.state.entry.values[key] !== value) shell.setEntryValue([key], value);
  }
  title.addEventListener('input', () => {
    write('title', title.value);
    if (!manualAlias && !alias.disabled) {
      alias.value = suggestAlias(title.value);
      write('slug', alias.value);
    }
  });
  alias.addEventListener('input', () => {
    manualAlias = alias.value.trim() !== '';
    write('slug', alias.value);
  });
  for (const input of [start, end]) input.addEventListener('input', updateDirty);
  shell.addEventListener('studio-contextual-change', () => {
    updateDirty();
    host.markStale();
  });
  control('[data-open-studio]').addEventListener('click', () => openBuilder(false));
  control('[data-open-advanced]').addEventListener('click', () => openBuilder(true));
  control('[data-open-structured]').addEventListener('click', host.openStructured);

  function saveTemplate(): void {
    if (!template.value.trim()) {
      showTab('options');
      template.required = true;
      template.focus();
      template.reportValidity();
      return;
    }
    shell.requestSave('save-as-new-type');
  }
  control('[data-save-template]').addEventListener('click', saveTemplate);
  save.dataset.label = save.textContent ?? '';
  save.addEventListener('click', () => {
    if (pendingVersion()) return shell.requestSave('save-new-type-version');
    if (!canSave()) return saveTemplate();
    closeOnSave = false;
    shell.requestSave('save-item');
  });
  close.addEventListener('click', () => {
    closeOnSave = true;
    shell.requestSave('save-item');
  });

  // Keep the same dates through planning and confirmation, even if inputs change in between.
  shell.addEventListener('studio-contextual-save-request', (event) => {
    const { draft } = (event as CustomEvent<{ intent: AuthoringSaveIntent }>).detail.intent;
    if (draft.outcome === 'save-as-new-type' && template.value.trim()) {
      draft.label.defaultMessage = template.value.trim();
    }
    if (draft.outcome !== 'save-item') return;
    if (builder()) closeOnSave = false;
    if (!builder() && (!title.reportValidity() || !alias.reportValidity())) {
      event.stopImmediatePropagation();
      event.preventDefault();
      return;
    }
    pendingDates = timingChanged() ? { publish_at: start.value, unpublish_at: end.value } : undefined;
  }, true);

  // Studio checks the exact resource-bound draft against its own session before each
  // request. The publication window belongs to Kumwe, so carry it at the host boundary.
  function transport(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    if (pendingDates && typeof init?.body === 'string') {
      const envelope = JSON.parse(init.body) as {
        arguments?: { intent?: AuthoringSaveIntent; request?: Pick<AuthoringSaveIntent, 'draft'> };
      };
      const draft = (envelope.arguments?.intent ?? envelope.arguments?.request)?.draft;
      if (draft?.outcome === 'save-item') {
        draft.entry.extensions = { ...draft.entry.extensions, 'kumwe.app/publication': pendingDates };
        return fetch(input, { ...init, body: JSON.stringify(envelope) });
      }
    }
    return fetch(input, init);
  }

  const showPreview = (): void => {
    showTab('content');
    preview.open = true;
    if (previewFrame().hidden) render.click();
    preview.scrollIntoView({ block: 'nearest' });
  };
  control('[data-item-preview]').addEventListener('click', showPreview);
  render.addEventListener('studio-preview-state', () => {
    const frame = previewFrame();
    print.hidden = frame.hidden || !frame.contentDocument?.body.hasAttribute('data-studio-document') || dirty();
  });
  print.addEventListener('click', () => {
    const frame = previewFrame();
    if (!dirty() && !frame.hidden) frame.contentWindow?.print();
  });

  const fromHash = (): Tab => {
    if (location.hash === '#content-publication' || location.hash === '#content-workflow') return 'publishing';
    return 'content';
  };
  connectDynamicContent(shell, labels, saveTemplate);
  showTab(fromHash());
  if (existing && new URL(location.href).searchParams.get('surface') === 'studio' && !location.hash) {
    openBuilder(false);
  } else if (existing && !render.hidden && view === 'content' && initial.state.blueprint.roots.length > 0) {
    preview.open = true;
    render.click();
  } else if (!existing) {
    title.focus();
  }

  return {
    transport,
    timingChanged,
    returnToContent() {
      if (!builder()) return;
      if (savedItem && !dirty()) {
        host.refresh(savedItem, '');
        return;
      }
      showTab(returnTo);
      control(returnTo === 'options' ? '[data-open-advanced]' : '[data-open-studio]').focus();
    },
    saved(path?: string) {
      if (path && /^\/administrator\/content\/[a-f0-9-]{36}\/edit$/u.test(new URL(path, location.origin).pathname)) {
        savedItem = path;
        if (pendingDates) {
          baselineStart = pendingDates.publish_at;
          baselineEnd = pendingDates.unpublish_at;
          pendingDates = undefined;
        }
        if (!builder() && !dirty()) {
          host.refresh(closeOnSave ? '/administrator/content' : path, view === 'publishing' ? '#content-workflow' : '');
          return;
        }
      }
      sync();
    },
    resume() { showTab('content'); },
  };
}
