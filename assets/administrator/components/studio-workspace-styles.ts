import { css, type CSSResult } from 'lit';

export const workspaceStyles: CSSResult = css`
:host([data-item-builder]) :is(.contextual-mode-tabs, .dirty-summary small, .content-panel .model-fields,
  .field-values > .field-help, #studio-contextual-values-heading),
:host([data-item-builder]:not([data-type-version])) .contextual-save-button:not([data-outcome='save-item']),
:host([data-item-builder][data-type-version]) .contextual-save-button:not([data-outcome='save-new-type-version']),
:host(:not([data-item-builder])) :is([data-dynamic-tools], [data-dynamic-sources], [data-item-eyebrow]),
.entry-field-control:has(> [data-optional-media]) > .field-help,
:host([data-app-source]) .inspector-content .inspector-dynamic,
:host([data-item-builder]) .entry-field-list:has([data-current-value-editor])
  > :not([data-current-value-editor], [data-current-value-editor] + [data-item-eyebrow]),
[data-dynamic-sources][hidden] {
  display: none;
}
:host([data-item-builder]) .content-panel:not([hidden]) {
  display: block;
  min-inline-size: 0;
  padding: .35rem .6rem;
}
:host([data-item-builder]) .field-values { padding: 0; border: 0; }
:host([data-item-builder]) .entry-field-list { grid-template-columns: minmax(0, 1fr); }
[data-dynamic-tools] { display: contents; }
[data-dynamic-tools] button { color: var(--studio-primary); }
[data-dynamic-sources] {
  display: grid;
  gap: .65rem;
  padding: .8rem .85rem;
  border-block-end: 1px solid var(--studio-border);
  background: var(--studio-panel);
  font-size: .875rem;
}
.dynamic-port label, .dynamic-port form {
  display: grid;
  min-inline-size: 0;
  gap: .4rem;
}
.dynamic-port form {
  grid-template-columns: 1fr 1fr;
  margin-block-start: .65rem;
}
.dynamic-port form :is(label, small) { grid-column: 1 / -1; }
.dynamic-port select, .dynamic-port input {
  inline-size: 100%;
  min-block-size: 2.25rem;
  padding: .35rem;
  border: 1px solid var(--studio-border);
  border-radius: .25rem;
  font: inherit;
}
.dynamic-port .model-field-add { background: var(--studio-primary); color: white; }
.dynamic-port small, [data-item-eyebrow] { line-height: 1.45; color: var(--studio-muted); }
.dynamic-port [data-edit-value] { padding-inline: 0; color: var(--studio-primary); border: 0; }
@container studio-frame (width >= 39rem) {
  :host([data-item-builder]) .contextual-header {
    grid-template-columns: minmax(6rem, 1fr) auto;
    column-gap: .5rem;
  }
}

/* Adapted from kumwe/studio-playground public/workspace.css (f3fd9e6) for hosted Studio. */
/* The host supplies typography and frame controls. Studio owns the outline,
   library, inspector and responsive panel widths in every builder. */
:host {
  --studio-border: #e0e2e6;
  --studio-panel: #fff;
  --studio-primary: #0967bd;
  --studio-muted: #59626b;
  color: #30363c;
  color-scheme: light;
  font:
    400 0.875rem/1.45 Inter,
    ui-sans-serif,
    system-ui,
    sans-serif;
  accent-color: var(--studio-primary);
  scrollbar-color: #b6bbc1 transparent;
}

:host([presentation='fullscreen']),
.contextual-workspace,
.statusbar,
.canvas-toolbar,
.pane-switcher,
.preview-canvas-status {
  background: var(--studio-panel);
  border-color: var(--studio-border);
}

.contextual-workspace:not([data-presentation='fullscreen']) {
  border-radius: 0.2rem;
}

.contextual-header {
  align-items: center;
  border-radius: inherit;
  background: var(--studio-panel);
  padding: 0.55rem 0.85rem;
  gap: 0.5rem;
  grid-template-columns: minmax(8rem, 1fr) minmax(0, 56rem);
}

.contextual-identity h1 {
  font-size: 0.9375rem;
  font-weight: 550;
  overflow-wrap: anywhere;
}

/* Keep the long machine coordinates available to assistive technology. */
.contextual-identity p {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  clip-path: inset(50%);
  overflow: hidden;
}

.contextual-actions {
  justify-content: end;
}

.contextual-mode-tabs,
.pane-switcher {
  padding: 0.45rem 0.7rem;
  gap: 0.375rem;
}

.contextual-mode-tabs button {
  min-inline-size: 0;
  padding-inline: 1.1rem;
}

.contextual-status {
  align-items: center;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 0.35rem;
  padding: 0.55rem 0.85rem;
}

:where(.contextual-workspace) :is(button, input[type='file']) {
  box-sizing: border-box;
  min-block-size: 2.15rem;
  max-inline-size: 100%;
  background: white;
  color: inherit;
  border: 1px solid var(--studio-border);
  border-radius: 0.1875rem;
  padding: 0.36rem 0.62rem;
  font-size: 0.815rem;
  font-weight: 450;
  overflow-wrap: anywhere;
}

:where(.contextual-workspace) button:enabled:hover {
  color: var(--studio-primary);
  background: #f2f6fa;
}

.contextual-mode-tabs button,
.contextual-presentations button,
.pane-switcher button {
  background: transparent;
  border-color: transparent;
  border-radius: 0;
  border-block-end-width: 2px;
}

.contextual-mode-tabs button[aria-selected='true'],
.contextual-presentations button[aria-pressed='true'],
.pane-switcher button[aria-pressed='true'],
.canvas-toolbar button[aria-pressed='true'] {
  color: var(--studio-primary);
  border-color: transparent;
  border-block-end: 2px solid currentColor;
  box-shadow: none;
}

.model-field-add {
  color: white;
  background: var(--studio-primary);
  border-color: transparent;
  font-weight: 550;
}

.model-field-add:enabled:hover {
  background: #07579e;
  color: white;
}

:where(.contextual-workspace)
  :is(input:not([type='file']), select, textarea, [contenteditable='true']) {
  background: white;
  color: inherit;
  border-color: #adb3bb;
  box-sizing: border-box;
  min-inline-size: 0;
  max-inline-size: 100%;
}

::placeholder {
  color: var(--studio-muted);
}

:is(button, input, select, textarea, summary, [contenteditable]):focus-visible {
  outline: 0.16rem solid var(--studio-primary);
  outline-offset: 0.1rem;
}

.model-panel,
.content-panel {
  grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr));
  padding: 0.875rem;
  gap: 0.875rem;
}

.entry-field-list,
.model-field-form {
  gap: 0.9rem;
  margin-block-start: 1rem;
}

.model-field-list li {
  min-inline-size: 0;
  overflow-wrap: anywhere;
  padding: 0.65rem 0.1rem;
  gap: 0.3rem;
}

.contextual-status p {
  margin: 0;
}

.contextual-status,
.model-field-list,
.entry-field-control,
.form-control,
.checkbox-control {
  font-size: 0.86rem;
}

.canvas-toolbar button {
  border-radius: 0;
  border-block-end-width: 2px;
}

.canvas-toolbar {
  gap: 0.4rem;
  padding: 0.4rem 0.65rem;
}

.contextual-presentations {
  gap: 0.1rem;
}

.entry-advanced-holder :is(button, select) {
  font-size: 0.78rem;
  min-block-size: 1.95rem;
  margin-block-end: 0.25rem;
  margin-inline-end: 0.25rem;
}

@media (max-width: 54rem) {
  .contextual-actions {
    justify-content: start;
  }
  .contextual-actions button,
  .pane-switcher button,
  .contextual-mode-tabs button,
  .canvas-toolbar button {
    font-size: 0.78rem;
    padding: 0.4rem 0.48rem;
  }
  .contextual-mode-tabs button {
    flex: 1 1 auto;
  }
  .contextual-status {
    grid-template-columns: minmax(0, 1fr);
  }
  .model-panel,
  .content-panel,
  .field-builder,
  .field-values,
  .model-fields {
    padding: 0.6rem;
  }
}

/* On a wide workspace, share the first grid row between the title, mode
   switcher and presentation controls. Keep the tablist and keyboard order intact. */
.contextual-workspace {
  container: studio-frame / inline-size;
}
@container studio-frame (width >= 71rem) {
  .contextual-header {
    grid-area: 1 / 1;
    grid-template-columns: minmax(7rem, 1fr) minmax(0, 4fr);
    column-gap: 19rem;
    border-radius: 0.2rem 0.2rem 0 0;
  }
  .contextual-body:not([hidden]) {
    display: contents;
  }
  .contextual-mode-tabs {
    grid-area: 1 / 1;
    place-self: center start;
    margin-inline-start: calc((100% - 19rem) / 5 + 0.8rem);
    max-inline-size: 19rem;
    box-sizing: border-box;
    border: 0;
    padding: 0;
    z-index: 1;
  }
  .contextual-mode-tabs button {
    padding-inline: 0.85rem;
  }
  .contextual-body > .contextual-panel {
    grid-area: 2 / 1;
  }
  .contextual-status {
    grid-area: 3 / 1;
  }
}

/* On phones, group Return with the title and give the save actions their own row. */
@container studio-frame (width < 39rem) {
  .contextual-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    align-items: center;
    min-inline-size: 0;
    gap: 0.2rem 0.4rem;
    padding: 0.28rem 0.45rem;
  }
  .contextual-actions {
    display: contents;
  }
  .contextual-presentations {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-content: space-evenly;
    gap: 0;
  }
  .contextual-presentations button,
  .pane-switcher button {
    flex: 1 1 auto;
  }
  .contextual-save-actions {
    grid-row: 3;
    grid-column: 1 / -1;
    justify-content: center;
  }
  .contextual-identity h1 {
    font-size: 0.85rem;
  }
  .contextual-actions button,
  .contextual-mode-tabs button {
    min-block-size: 2rem;
    padding: 0.28rem 0.2rem;
  }
  .contextual-save-actions button {
    padding-inline: 0.45rem;
  }
  .contextual-mode-tabs {
    padding: 0.32rem 0.55rem;
  }
}
@container studio-workspace (width < 29rem) {
  .pane-switcher,
  .canvas-toolbar {
    flex: none;
    flex-wrap: nowrap;
    gap: 0.27rem;
    padding: 0.32rem 0.45rem;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  .canvas-toolbar button,
  .pane-switcher button {
    min-block-size: 2rem;
    padding: 0.26rem 0.42rem;
    font-size: 0.75rem;
    white-space: nowrap;
  }
  .canvas-toolbar {
    flex-wrap: wrap;
    padding-inline: 0.25rem;
  }
  .canvas-toolbar button {
    padding-inline: 0.26rem;
  }
  .canvas-toolbar .toolbar,
  .canvas-toolbar .viewport-switcher,
  .canvas-toolbar .command-palette-toggle {
    flex: none;
    flex-wrap: nowrap;
    gap: 0.25rem;
  }
  .preview-status {
    font-size: 0.6875rem;
    padding-block: 0.2rem;
  }
}
@container studio-workspace (width < 22rem) {
  .canvas-toolbar .viewport-switcher {
    flex-basis: 100%;
  }
  .canvas-toolbar .viewport-switcher button {
    flex: 1 1 auto;
  }
}
`;

/** Studio owns type lookup, selection and starting the session. Give the chooser the same frame. */
export const chooserStyles: CSSResult = css`
  :host {
    color-scheme: light;
    color: #13233a;
    font: 400 .9375rem/1.45 Inter, ui-sans-serif, system-ui, sans-serif;
    accent-color: #0967bd;
  }
  .start-surface { border: 0; gap: 1.25rem; padding: clamp(.75rem, 2vw, 1.5rem); }
  .start-surface h1 { font-size: 1.2rem; }
  .start-surface header p, .choice:not(:has(input[value="blank"])) small, .choices legend {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .type-search { align-items: center; }
  button, input[type="search"] {
    box-sizing: border-box;
    max-inline-size: 100%;
    background: #fff;
    border: 1px solid #a1b2c5;
    border-radius: .4rem;
    padding-inline: .85rem;
    color: inherit;
  }
  .choices {
    min-inline-size: 0;
    grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
    gap: .75rem;
  }
  .choice {
    align-content: center;
    align-items: center;
    min-inline-size: 0;
    grid-template-columns: auto minmax(0, 1fr);
    padding: 1rem;
    border-radius: .5rem;
    min-block-size: 3.25rem;
    overflow-wrap: anywhere;
  }
  .choice input { min-block-size: 1.15rem; inline-size: 1.15rem; margin: 0; margin-inline-end: .25rem; }
  .choice strong { font-weight: 600; }
  .choice:hover, .choice:has(:checked) { background: #f1f8ff; border-color: #0967bd; }
  .choice:has(:checked) { box-shadow: inset 0 0 0 1px #0967bd; }
  .primary { background: #0967bd; border-color: #0967bd; color: #fff; font-weight: 600; }
  .primary:enabled:hover { background: #07579e; }
  .choice:focus-within, button:focus-visible, input[type="search"]:focus-visible {
    outline: .15rem solid #0967bd;
    outline-offset: .15rem;
  }
`;
