import { execFileSync } from 'node:child_process';
import AxeBuilder from '@axe-core/playwright';
import type { StudioHostedDeploymentConfiguration } from '@kumwe/studio-protocol';
import { expect, test, type Browser, type Locator, type Page, type Request } from '@playwright/test';
import { expectNoDocumentOverflow } from './support/interface-diagnostics';
import {
  awaitStudioLaunchSettled,
  expectStudioWorkspace,
  openAdvancedStudio,
  openStructuredEditor,
  focusStop,
  publishContentDraft,
  readAcceptedPreview,
  revealContentControls,
  studioHeaderStops,
  tabStops,
  tabUntil,
  type FocusStop,
} from './support/studio-authoring';
import { journeyLocale, localized, studio, text } from './support/studio-journey-text';
import { insertBoundField, insertStudioRoot, openStudioAdvanced, openStudioBlockActions, openStudioPanel } from './support/studio-navigation';

const administratorEmail = process.env.KUMWE_BROWSER_ADMIN_EMAIL ?? 'browser-administrator@kumwe.test';
const administratorPassword = process.env.KUMWE_BROWSER_ADMIN_PASSWORD ?? 'browser administrator password';

/** Sign in through the production server-rendered administrator form. */
async function signInToAdministrator(page: Page): Promise<void> {
  await page.goto('/administrator/login');
  await page.getByLabel('Email address').fill(administratorEmail);
  await page.getByLabel('Password').fill(administratorPassword);
  await page.getByRole('button', { name: 'Sign in to Kumwe' }).click();
  await expect(page).toHaveURL(/\/administrator$/u);
}

/** Require WCAG 2.2 AA automated rules on the surface an editor sees. */
async function expectAccessible(page: Page): Promise<void> {
  const scan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    // The scriptless preview document is a separately rendered public surface; excluding its frame keeps the
    // scan on the Content editor and prevents recursive same-origin analysis of the sandboxed document.
    .exclude('iframe[data-studio-contextual-preview]')
    .analyze();
  expect(scan.violations, JSON.stringify(scan.violations, null, 2)).toEqual([]);
}

/**
 * The Content editor mounts the pinned Studio page builder as its default surface and swaps with the
 * structured form on request. A previous request must never change the next item's editor.
 *
 * The page carries the Producer-emitted deployment as an inert JSON block and a `modulepreload` for
 * the exact browser module; the start module imports that module, mounts the contextual shell into
 * the target, and hides the structured form during launch. Without a network path to the configured
 * package origin the launch reports `failed` and the form stays, which this journey treats as a real
 * failure: the page builder is the deliverable.
 */
test('the Studio page builder mounts on Content New and swaps with the structured form', async ({
  page,
}) => {
  test.slow();
  await signInToAdministrator(page);
  // A stale preference from an older installation must not bypass Studio.
  await page.evaluate(() => window.localStorage.setItem('kumwe.studio.surface', 'form'));

  await page.goto('/administrator/content/new');
  const region = page.locator('[data-studio-authoring-region]');
  await expect(region).toBeVisible();
  const outcome = await awaitStudioLaunchSettled(page);
  expect(outcome, 'The pinned Studio browser module must mount from the configured origin.').toBe('ready');

  const mount = page.locator('#kumwe-studio-content');
  const toggle = page.getByRole('button', { name: 'Use the structured form' });
  // The structured form's own title field; the mounted page builder carries a second "Title" input.
  const title = page.locator('[data-studio-authoring-fallback-form]').getByLabel('Title');
  await expect(page.locator('[data-studio-launch-status]')).toHaveText('The Studio page builder is ready.');
  await expect(region).toHaveAttribute('data-studio-surface', 'studio');
  await expect(mount).toBeVisible();
  await expect(mount.locator('*').first()).toBeAttached();
  await expect(title).toBeHidden();
  await expect(toggle).toBeVisible();
  await expectNoDocumentOverflow(page, { root: '#administrator-content', detectControlOverlaps: false });
  await expectAccessible(page);

  // Studio asks how to start a new item; a blank start opens the contextual editor in the same mount.
  await expect(page.getByRole('heading', { name: 'Choose how to start' })).toBeVisible();
  await page.getByRole('radio', { name: /Blank start/u }).check();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('[data-item-title]')).toBeVisible();
  await expect(mount.locator('kumwe-studio-contextual')).toBeHidden();
  await expectAccessible(page);
  await openAdvancedStudio(page);
  await expect(mount.locator('kumwe-studio-contextual .contextual-workspace')).toHaveAttribute('data-mode', 'blueprint');
  const initial = await expectStudioWorkspace(page);
  await expect(page.locator('[data-studio-form-sections]')).toHaveJSProperty('inert', initial === 'fullscreen');
  await expect(page.locator('[data-content-type-selector]')).toBeHidden();
  // Wait for the real website canvas before scanning it. A pending render would hide focus violations.
  await openStudioPanel(shellOf(page), 'canvas', journeyLocale);
  const canvas = mount.locator('iframe[data-studio-canvas]');
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute('sandbox', 'allow-same-origin');
  await expect(canvas).toHaveJSProperty('tabIndex', 0);
  await expect(page.getByRole('heading', { name: 'Choose how to start' })).toBeHidden();
  await expect(page.locator('[data-studio-launch-status]')).toHaveText('The Studio page builder is ready.');
  await expectNoDocumentOverflow(page, { root: '#administrator-content', detectControlOverlaps: false });
  await expectAccessible(page);

  await openStructuredEditor(page);
  await expect(page.locator('[data-studio-form-sections]')).toHaveJSProperty('inert', false);
  await expect(region).toHaveAttribute('data-studio-surface', 'form');
  await expect(mount).toBeHidden();
  await expect(title).toBeVisible();
  await expect(page.getByRole('button', { name: 'Use the page builder' })).toHaveAttribute('aria-pressed', 'true');
  // Ordinary navigation always opens Studio, even after explicitly inspecting the form.
  await page.reload();
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expect(region).toHaveAttribute('data-studio-surface', 'studio');
  await expect(title).toBeHidden();

  await page.goto('/administrator/content/new?surface=form');
  expect(await awaitStudioLaunchSettled(page)).toBe('deferred');
  await expect(page.locator('[data-studio-launch-status]')).toHaveText('The page builder loads when you switch to it.');
  await expect(region).toHaveAttribute('data-studio-surface', 'form');
  await expect(mount.locator('*')).toHaveCount(0);
  await expect(title).toBeVisible();
  await expectNoDocumentOverflow(page, { root: '#administrator-content', detectControlOverlaps: false });
  await expectAccessible(page);

  await page.getByRole('button', { name: 'Use the page builder' }).click();
  await expect(region).toHaveAttribute('data-studio-surface', 'studio');
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expect(mount).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Choose how to start' })).toBeVisible();
  await expect(title).toBeHidden();
});

/**
 * The STUDIO-PROD-015 contextual Content authoring journey, driven through the real administrator.
 *
 * Every step runs in the Content editor's own New and Edit context: the pinned, compiled Studio browser
 * module mounts from the configured asset origin with its manifest integrity, and every durable effect is
 * an authorized PHP host-port call to this origin. The steps share one item and one reusable type, so they
 * run in order: a blank canvas gains a typed field and becomes a reusable type, the same session saves its
 * item, the item reopens with its exact revisions, a concurrent save is refused without overwriting, a new
 * item starts from the type with empty values, a layout change with an admitted extension block becomes an
 * immutable successor type version, and the accepted item previews through the authenticated channel and
 * renders publicly once published.
 *
 * The interface locale is a parameter (`KUMWE_STUDIO_JOURNEY_LOCALE`, default `en-GB`): labels come from
 * that locale's catalogue by message identifier. App supplies the same catalogue when Studio mounts its
 * create-source chooser, editor and save confirmation. Stable data attributes identify the chooser and
 * confirmation controls across locales.
 */

/** The manifest-six extension block the browser fixture admits for the contextual target. */
const EXTENSION_BLOCK = 'kumwe.contract-manifest-six/grid';
const EXTENSION_PATTERN = 'kumwe.contract-manifest-six/three-column-grid';
const TYPE_ROOTS = ['studio.core/section', 'core/field-text', EXTENSION_BLOCK, EXTENSION_BLOCK];
const DEFAULT_ORDER = ['default/field/title', 'default/field/summary', 'default/field/tickets', 'default/field/verified'];
const MOVED_ORDER = ['default/field/summary', 'default/field/title', 'default/field/tickets', 'default/field/verified'];

interface JourneyState {
  editPath?: string;
  modelId?: string;
  slug?: string;
  summary?: string;
}

const journey: JourneyState = {};

// Only these seven steps share the same type and item. Other Studio sessions must still run if one fails.
test.describe.serial('Reusable Content type and its first item', () => {
  test('blank creation defines a typed field, saves a reusable type and saves its item in one session', createReusableType);
  test('the existing item reopens with its exact revisions, saves, and refuses a stale concurrent save', reopenItemAndVerifyConflict);
  test('a new item from the reusable type receives its fields with empty values', createWithEmptyFields);
  test('an existing item whose type has no layout opens with its blocks in the Outline and its title in the Inspector', editDefaultLayout);
  test('a layout change with an extension block saves an immutable successor type version', composeSuccessor);
  test('the accepted item previews through the authenticated channel and renders publicly once published', previewAndPublish);
  test('an item keeps its own layout through Save item', saveItemOverride);
});

/**
 * Record every request the page makes, so the journey can prove its runtime topology.
 *
 * Production Studio is compiled browser code plus PHP: no request may reach a Node.js development server,
 * a Vite client or an uncompiled source module, and every host operation must be a same-origin POST to the
 * PHP host-port endpoint the deployment configured.
 */
function recordRequests(page: Page): Request[] {
  const requests: Request[] = [];
  page.on('request', (request) => requests.push(request));
  return requests;
}

async function expectPhpOnlyTopology(page: Page, requests: readonly Request[]): Promise<void> {
  const origin = new URL(page.url()).origin;
  const moduleUrl = await page.locator('[data-studio-module-url]').getAttribute('data-studio-module-url');
  expect(moduleUrl, 'The page must name the compiled Studio browser module.').not.toBeNull();
  const assetOrigin = new URL(moduleUrl ?? '', origin).origin;
  const integrity = await page.locator(`link[rel="modulepreload"][href="${moduleUrl ?? ''}"]`).getAttribute('integrity');
  expect(integrity ?? '', 'The compiled module must be loaded with its manifest integrity.').toMatch(/^sha(256|384|512)-/u);
  const hostCalls = requests.filter((request) => request.url().includes('/administrator/studio/ports/'));
  expect(hostCalls.length, 'The journey must exercise the PHP host ports.').toBeGreaterThan(0);
  for (const request of requests) {
    const url = new URL(request.url());
    expect(url.pathname, `No request may reach a development server: ${url.href}`)
      .not.toMatch(/(^\/@vite\/|\/node_modules\/|\.tsx?$)/u);
    expect(url.protocol, `No request may use a live-reload socket: ${url.href}`).toMatch(/^(https?|data|blob):$/u);
    if (url.origin !== origin && url.protocol.startsWith('http')) {
      expect(url.origin, `A cross-origin request may only fetch the pinned Studio assets: ${url.href}`).toBe(assetOrigin);
      expect(request.method()).toBe('GET');
    }
  }
  for (const call of hostCalls) {
    expect(new URL(call.url()).origin).toBe(origin);
    expect(call.method()).toBe('POST');
    expect(call.headers()['x-csrf-token'] ?? '', 'Every host call carries the configured CSRF header.').not.toBe('');
  }
}

/** Open the Content editor at a path and wait until the contextual Studio mount has settled. */
async function openEditor(page: Page, path: string): Promise<void> {
  const errors: string[] = [];
  const collect = (message: import('@playwright/test').ConsoleMessage): void => {
    if (message.type() === 'error') errors.push(message.text());
  };
  page.on('console', collect);
  await page.goto(localized(path));
  const outcome = await awaitStudioLaunchSettled(page);
  page.off('console', collect);
  expect(outcome, `The pinned Studio browser module must mount: ${errors.join(' | ')}`).toBe('ready');
  if (path.includes('/edit') && !path.includes('surface=studio')) await openAdvancedStudio(page);
  await expect(page.locator('.studio-block-issues'), 'The installed fixtures have matching block dependencies.').toHaveCount(0);
}

/** The mounted contextual shell. */
function shellOf(page: Page): Locator {
  return page.locator('#kumwe-studio-content kumwe-studio-contextual');
}

/** Choose a start source on the create-source chooser, by its stable radio value or reference text. */
async function startFrom(page: Page, choice: 'blank' | RegExp): Promise<void> {
  const chooser = page.locator('kumwe-studio-hosted-start');
  await expect(chooser.locator('input[type="radio"]').first()).toBeEnabled();
  if (choice === 'blank') {
    await chooser.locator('input[type="radio"][value="blank"]').check();
  } else {
    await chooser.locator('label.choice', { hasText: choice }).locator('input[type="radio"]').check();
  }
  await chooser.locator('button.primary').click();
  await openAdvancedStudio(page);
  await expect(shellOf(page)).toBeVisible();
}

/** Switch the shell's authoring mode through its tab list. */
async function mode(shell: Locator, name: 'model' | 'blueprint' | 'content'): Promise<void> {
  await shell.getByRole('tab', { name: studio(`mode-${name}`) }).click();
  await expect(shell.getByRole('tab', { name: studio(`mode-${name}`) })).toHaveAttribute('aria-selected', 'true');
}

/** Request one explicit save outcome, confirm the host's consequences when it asks, and await acceptance. */
async function save(
  page: Page,
  outcome: 'save-item' | 'save-as-new-type' | 'save-new-type-version',
  expectedConsequences: readonly string[] = [],
  retainsEntryDraft = false,
): Promise<void> {
  const status = page.locator('[data-studio-launch-status]');
  const accepted = page.waitForResponse((response) => response.url().endsWith(`/administrator/studio/ports/authoring/${outcome}`));
  await shellOf(page).getByRole('button', { name: studio(outcome), exact: true }).click();
  if (expectedConsequences.length > 0) {
    const confirmation = page.locator('[data-studio-save-confirmation]');
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toHaveAttribute('role', 'alertdialog');
    for (const code of expectedConsequences) {
      await expect(confirmation.locator(`[data-studio-save-consequence="${code}"]`)).toBeVisible();
    }
    await expectAccessible(page);
    await confirmation.locator('[data-studio-save-confirmation-action="confirm"]').click();
  }
  expect((await accepted).status(), `The host must accept ${outcome}.`).toBe(200);
  await expect(status).toHaveAttribute('data-studio-launch-state', 'saved', { timeout: 20_000 });
  await expect(shellOf(page).locator('.dirty-summary')).toHaveAttribute('data-dirty', String(retainsEntryDraft));
}

async function inspectDefaultField(shell: Locator, field: string): Promise<void> {
  await openStudioPanel(shell, 'outline', journeyLocale);
  await shell.locator(`button.outline-entry[data-node-id="default/field/${field}"]`).click();
  await openStudioPanel(shell, 'inspector', journeyLocale);
}

/** Insert a two-column preset before the default section, then undo the entire insertion. */
async function inspectColumnsPreset(shell: Locator): Promise<void> {
  await openStudioBlockActions(shell, 'default/section', journeyLocale);
  await shell.locator('button.outline-add-before').click();
  await shell.locator('button.palette-columns[data-columns="2"]').click();
  await expect.poll(() => rootTypes(shell)).toEqual(['studio.core/columns', ...TYPE_ROOTS]);
  const stacks = await slotChildIds(shell, 0, 'items');
  expect(stacks).toHaveLength(2);
  await openStudioPanel(shell, 'outline', journeyLocale);
  for (const id of stacks) {
    await expect(shell.locator(`button.outline-entry[data-node-id="${id}"]`)).toBeVisible();
  }
  await openStudioPanel(shell, 'canvas', journeyLocale);
  await shell.getByRole('button', { name: text('core.studio.shell.undo'), exact: true }).click();
  await expect.poll(() => rootTypes(shell)).toEqual(TYPE_ROOTS);
}

async function rootTypes(shell: Locator): Promise<string[]> {
  return shell.evaluate((element) => {
    const canvas = (element as HTMLElement & { blueprintElement?: { document?: { roots: Array<{ type: string }> } } })
      .blueprintElement;
    return canvas?.document?.roots.map(({ type }) => type) ?? [];
  });
}

/** The node identities of one slot of one root of the Blueprint the session holds, in order. */
async function slotChildIds(shell: Locator, root: number, slot: string): Promise<string[]> {
  return shell.evaluate((element, [rootIndex, slotId]) => {
    const canvas = (element as HTMLElement & { blueprintElement?: { document?: {
      roots: Array<{ slots: Record<string, Array<{ id: string }> | undefined> }>;
    } } }).blueprintElement;
    return canvas?.document?.roots[rootIndex]?.slots[slotId]?.map(({ id }) => id) ?? [];
  }, [root, slot] as const);
}

/** The lifecycle status of the Blueprint the host handed the session; a layout a type save stored is `published`. */
async function blueprintStatus(shell: Locator): Promise<string | undefined> {
  return shell.evaluate((element) => {
    const canvas = (element as HTMLElement & { blueprintElement?: { document?: { status?: string } } })
      .blueprintElement;
    return canvas?.document?.status;
  });
}

/**
 * Blank creation: typed field, reusable type and the item's values in one contextual session.
 *
 * STUDIO-PROD-001, 002, 003, 006, 007, 012 and 013: Content New opens Studio in place; the author starts
 * blank, defines a typed field through the explicit Model control, moves through every declared
 * presentation without losing unsaved work, enters the item's values before saving the design as a new
 * reusable type, then saves the retained item draft, all without leaving the session.
 */
async function createReusableType({ page }: { page: Page }): Promise<void> {
  test.slow();
  test.info().annotations.push({ type: 'locale', description: journeyLocale });
  const requests = recordRequests(page);
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  await startFrom(page, 'blank');
  const shell = shellOf(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'blank');
  await expectNoDocumentOverflow(page, { root: '#administrator-content', detectControlOverlaps: false });
  await expectAccessible(page);

  // Keyboard parity: the mode tabs move with the arrow keys, not only with a pointer.
  await mode(shell, 'model');
  await shell.getByRole('tab', { name: studio('mode-model') }).press('ArrowRight');
  await expect(shell.getByRole('tab', { name: studio('mode-blueprint') })).toBeFocused();
  await expect(shell.getByRole('tab', { name: studio('mode-blueprint') })).toHaveAttribute('aria-selected', 'true');
  await mode(shell, 'model');

  for (const [id, label, type] of [
    ['summary', 'Summary', 'string'],
    ['tickets', 'Tickets', 'integer'],
    ['verified', 'Verified', 'boolean'],
  ] as const) {
    await shell.getByLabel(studio('field-identifier')).fill(id);
    await shell.getByLabel(studio('field-label'), { exact: true }).fill(label);
    await shell.getByLabel(studio('field-type')).selectOption(type);
    await shell.getByRole('button', { name: studio('add-field') }).press('Enter');
    await expect(shell.locator(`li[data-field-path="${id}"]`)).toBeVisible();
  }
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');

  // Presentation continuity: every declared state keeps the resource, the mode and the unsaved field.
  for (const presentation of ['maximized', 'fullscreen', 'minimized', 'inline'] as const) {
    await shell.getByRole('button', { name: studio(`presentation-${presentation}`), exact: true }).click();
    await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', presentation);
    const fullscreen = presentation === 'fullscreen';
    await expect(page.locator('[data-studio-form-sections]')).toHaveJSProperty('inert', fullscreen);
    if (fullscreen) {
      const viewport = await page.evaluate(() => ({ width: window.innerWidth, height: window.innerHeight }));
      expect(await page.locator('[data-studio-fullscreen]').boundingBox()).toEqual({ x: 0, y: 0, ...viewport });
      await shell.locator('.contextual-return-button').click();
      await expect(page.locator('[data-open-advanced]')).toBeVisible();
      await expect(page.locator('[data-studio-form-sections]')).toHaveJSProperty('inert', false);
      await openAdvancedStudio(page);
      await mode(shell, 'model');
      await expect(shell.locator('li[data-field-path="summary"]')).toBeVisible();
    }
    await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
    await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'blank');
  }
  await expect(shell.locator('li[data-field-path="summary"]')).toBeVisible();

  // Reusable types exclude Entry values: the author may already have populated the draft when saving one.
  await mode(shell, 'content');
  journey.slug = `studio-journey-${Date.now().toString(36)}`;
  journey.summary = 'Composed in one contextual session.';
  await shell.getByRole('textbox', { name: 'Title', exact: true }).fill('Studio journey item');
  await shell.getByRole('textbox', { name: 'Slug', exact: true }).fill(journey.slug);
  await shell.getByRole('textbox', { name: 'Summary', exact: true }).fill(journey.summary);
  await shell.getByRole('textbox', { name: 'Summary', exact: true }).press('Tab');
  await shell.getByRole('spinbutton', { name: 'Tickets', exact: true }).fill('7');
  await shell.getByRole('spinbutton', { name: 'Tickets', exact: true }).press('Tab');
  await shell.getByRole('checkbox', { name: 'Verified', exact: true }).check();
  await shell.getByRole('button', { name: studio('presentation-maximized'), exact: true }).click();
  await save(page, 'save-as-new-type', ['kumwe.app/new-content-type'], true);
  const identity = await shell.locator('.contextual-identity p').innerText();
  const modelId = /content-model:([0-9a-f-]{36})@/u.exec(identity)?.[1];
  expect(modelId, 'The session must now name the accepted reusable type.').toBeDefined();
  journey.modelId = modelId;
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'blank');
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', 'maximized');

  // A type save deliberately excluded the entry draft. Cancelling the switch must keep every value.
  const discard = page.waitForEvent('dialog');
  const switching = page.locator('[data-studio-surface-toggle]').click();
  const warning = await discard;
  await warning.dismiss();
  await switching;
  expect(warning.type()).toBe('confirm');
  await expect(shell).toBeVisible();
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');

  await mode(shell, 'content');
  await expect(shell.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('Studio journey item');
  await expect(shell.getByRole('textbox', { name: 'Slug', exact: true })).toHaveValue(journey.slug);
  await expect(shell.getByRole('textbox', { name: 'Summary', exact: true })).toHaveValue(journey.summary);
  await expect(shell.getByRole('spinbutton', { name: 'Tickets', exact: true })).toHaveValue('7');
  await expect(shell.getByRole('checkbox', { name: 'Verified', exact: true })).toBeChecked();
  await save(page, 'save-item');
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', 'maximized');

  // The accepted item's edit context is the return destination; returning needs no confirmation.
  await shell.locator('.contextual-return-button').click();
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u);
  journey.editPath = new URL(page.url()).pathname;
  await expectPhpOnlyTopology(page, requests);
}

/**
 * Existing-item round trip, reopen and stale-revision conflict.
 *
 * STUDIO-PROD-005 and 006: the edit context hydrates the exact accepted type, Model and Entry revisions and
 * the item's own values; an edit saves through PHP and reopens as the accepted revision; a second editor
 * holding the older revision is refused with a conflict and nothing it typed overwrites the accepted value.
 */
async function reopenItemAndVerifyConflict({ page, browser }: { page: Page; browser: Browser }): Promise<void> {
  test.slow();
  const editPath = journey.editPath;
  const modelId = journey.modelId;
  expect(editPath !== undefined && modelId !== undefined, 'The blank-creation step must have accepted its item.').toBe(true);
  await signInToAdministrator(page);
  await openEditor(page, editPath ?? '');
  const shell = shellOf(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'existing');
  await expect(shell.locator('.contextual-identity p')).toContainText(`content-model:${modelId ?? ''}@`);
  await mode(shell, 'content');
  await expect(shell.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('Studio journey item');
  await expect(shell.getByRole('textbox', { name: 'Summary', exact: true })).toHaveValue(journey.summary ?? '');

  // A second editor opens the same revision in its own browser context.
  const other = await browser.newContext();
  const competitor = await other.newPage();
  await signInToAdministrator(competitor);
  await openEditor(competitor, editPath ?? '');
  const competing = shellOf(competitor);
  await mode(competing, 'content');

  await shell.getByRole('textbox', { name: 'Summary', exact: true }).fill('Accepted by the first editor.');
  await shell.getByRole('textbox', { name: 'Summary', exact: true }).press('Tab');
  const version = page.locator('[data-studio-authoring-fallback-form] input[name="version"]');
  const originalVersion = Number(await version.inputValue());
  await save(page, 'save-item');

  await competing.getByRole('textbox', { name: 'Summary', exact: true }).fill('Typed against a stale revision.');
  await competing.getByRole('textbox', { name: 'Summary', exact: true }).press('Tab');
  await competing.getByRole('button', { name: studio('save-item'), exact: true }).click();
  await expect(competitor.locator('[data-studio-launch-status]')).toHaveAttribute('data-studio-launch-state', 'error');
  await expect(competing.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
  await other.close();

  // The Workflow shortcut opens the accepted revision, including its new optimistic-concurrency guard.
  await revealContentControls(page);
  await page.locator('#item-tab-publishing').click();
  await expect(page).toHaveURL((url) => url.pathname === editPath);
  await expect(page.locator('#content-workflow')).toBeVisible();
  await expect(version).toHaveValue(String(originalVersion + 1));
  await expect(page.locator('#content-workflow input[name="version"]').first()).toHaveValue(String(originalVersion + 1));

  // Workflow and Studio share the accepted revision, never the refused one.
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expect(page.locator('[data-studio-authoring-fallback-form]')).toBeHidden();
  await openAdvancedStudio(page);
  await mode(shellOf(page), 'content');
  await expect(shellOf(page).getByRole('textbox', { name: 'Summary', exact: true }))
    .toHaveValue('Accepted by the first editor.');
  await expectAccessible(page);
}

/**
 * Creation from the reusable type with empty values.
 *
 * STUDIO-PROD-002 and 004: the type saved from the blank canvas is offered on Content New, and starting from
 * it hydrates its exact Model with the typed field and no value from any earlier item.
 */
async function createWithEmptyFields({ page }: { page: Page }): Promise<void> {
  test.slow();
  const modelId = journey.modelId;
  expect(modelId !== undefined, 'The blank-creation step must have accepted its item.').toBe(true);
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  await startFrom(page, new RegExp(`content-type:${modelId ?? ''}@`, 'u'));
  const shell = shellOf(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'from-type');
  await mode(shell, 'content');
  await expect(shell.getByRole('textbox', { name: 'Summary', exact: true })).toHaveValue('');
  await expect(shell.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('');
  await expect(shell.getByRole('spinbutton', { name: 'Tickets', exact: true })).toHaveValue('');
  await expect(shell.getByRole('checkbox', { name: 'Verified', exact: true })).not.toBeChecked();
  await expectAccessible(page);
}

/**
 * An existing item whose type has no layout opens with the default composition derived from its model.
 *
 * App ADR 0024 (working assumptions A1 and A3): Studio uses the available width, and the type saved
 * from the blank canvas with an empty layout hands the session one section holding a field block for each of
 * the type's scalar fields. Selecting a field in the Outline exposes its typed Inspector control. The saved
 * text, integer and boolean values must reopen in Content. A type save that leaves the default untouched
 * keeps the successor's layout an empty draft, so the reopened item gets the default derived from the saved model,
 * still a draft. A stored copy of the default would have been published instead. The pinned shell adds a Model
 * field only while the handed Model is a draft, and an existing item's type is published, so this type save
 * changes neither the Model nor the layout; the database journey covers a type save that adds a field. The layout
 * journey that follows therefore starts from an untouched default too.
 */
async function editDefaultLayout({ page }: { page: Page }): Promise<void> {
  test.slow();
  const editPath = journey.editPath;
  expect(editPath !== undefined, 'The blank-creation step must have accepted its item.').toBe(true);
  await signInToAdministrator(page);
  await openEditor(page, editPath ?? '');
  const shell = shellOf(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'existing');
  if (await expectStudioWorkspace(page) === 'fullscreen') {
    await expect(shell.locator('.contextual-return-button')).toBeFocused();
  }

  await expect(shell.getByRole('tab', { name: studio('mode-blueprint') })).toHaveAttribute('aria-selected', 'true');
  const workspace = await shell.locator('.workspace').boundingBox();
  const footer = await shell.locator('.contextual-status').boundingBox();
  if (workspace === null || footer === null) throw new Error('Studio must expose its workspace and status.');
  expect(workspace.y + workspace.height, 'The status area must not cover authoring controls.').toBeLessThanOrEqual(footer.y + 1);
  // Read the rendered page, independently of the Outline labels and Inspector's form controls.
  const fieldOnPage = (field: string) => shell.frameLocator('iframe[data-studio-canvas]').locator(
    `main [data-studio-node="default/field/${field}"] [data-studio-part="value"]`,
  );
  await openStudioPanel(shell, 'canvas', journeyLocale);
  await expect(fieldOnPage('title')).toBeVisible();
  await expect(fieldOnPage('title')).toHaveText('Studio journey item');
  await expect(fieldOnPage('tickets')).toHaveText('7');
  await expect(fieldOnPage('verified')).toHaveText('true');
  await openStudioPanel(shell, 'outline', journeyLocale);
  // Node identities are locale-independent; the summary keeps the field identity authored on the blank canvas.
  for (const node of ['default/section', ...DEFAULT_ORDER]) {
    await expect(shell.locator(`button.outline-entry[data-node-id="${node}"]`)).toBeVisible();
  }

  const port = { name: text('core.administrator.content_form.studio_block_value'), exact: true };
  await inspectDefaultField(shell, 'title');
  const value = shell.getByRole('textbox', port);
  await expect(value).toHaveValue('Studio journey item');
  await expect(value).toBeEditable();
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
  await expectAccessible(page);

  // These are bound Entry edits. They must not cause a layout divergence or require a type save.
  await value.fill('Studio journey item edited');
  await value.press('Tab');
  await inspectDefaultField(shell, 'tickets');
  const tickets = shell.getByRole('spinbutton', port);
  await expect(tickets).toHaveValue('7');
  await tickets.fill('42');
  await tickets.press('Tab');
  await inspectDefaultField(shell, 'verified');
  const verified = shell.getByRole('checkbox', port);
  await expect(verified).toBeChecked();
  await verified.uncheck();
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
  await openStudioPanel(shell, 'canvas', journeyLocale);
  await expect(fieldOnPage('title')).toHaveText('Studio journey item edited');
  await expect(fieldOnPage('tickets')).toHaveText('42');
  await expect(fieldOnPage('verified')).toHaveText('false');
  await save(page, 'save-item');
  await openEditor(page, editPath ?? '');
  await mode(shellOf(page), 'content');
  await expect(shellOf(page).getByRole('textbox', { name: 'Title', exact: true }))
    .toHaveValue('Studio journey item edited');
  await expect(shellOf(page).getByRole('spinbutton', { name: 'Tickets', exact: true })).toHaveValue('42');
  await expect(shellOf(page).getByRole('checkbox', { name: 'Verified', exact: true })).not.toBeChecked();

  // A type save from the untouched default: the successor's layout stays an empty draft, so the reopened item is
  // handed the default derived again, still a draft. A stored copy of the default would reopen published.
  const reopened = shellOf(page);
  const before = await reopened.locator('.contextual-identity p').innerText();
  expect(await blueprintStatus(reopened)).toBe('draft');
  await save(page, 'save-new-type-version', ['kumwe.app/dependent-entries-remain', 'kumwe.app/item-adopts-successor']);
  await expect(reopened.locator('.contextual-identity p')).not.toHaveText(before);
  const adopted = await reopened.locator('.contextual-identity p').innerText();
  expect(await blueprintStatus(reopened)).toBe('draft');

  await openEditor(page, editPath ?? '');
  const successor = shellOf(page);
  await expect(successor.locator('.contextual-identity p')).toHaveText(adopted);
  expect(await blueprintStatus(successor)).toBe('draft');
  await mode(successor, 'blueprint');
  await openStudioPanel(successor, 'outline', journeyLocale);
  for (const node of ['default/section', ...DEFAULT_ORDER]) {
    await expect(successor.locator(`button.outline-entry[data-node-id="${node}"]`)).toBeVisible();
  }
  await expect(successor.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
}

/**
 * A layout change with an admitted extension block becomes an immutable successor type version.
 *
 * STUDIO-PROD-003, 006, 008 and 009: the Blueprint mode offers the admitted manifest-six extension block
 * beside the core blocks; inserting it and a core section changes the reusable design, which only a type
 * outcome may carry, and the host shows the dependent-entry and adoption consequences before it publishes
 * the successor type, Model and Blueprint revisions that the item adopts.
 */
async function composeSuccessor({ page }: { page: Page }): Promise<void> {
  test.slow();
  const editPath = journey.editPath;
  expect(editPath !== undefined, 'The blank-creation step must have accepted its item.').toBe(true);
  await signInToAdministrator(page);
  await openEditor(page, editPath ?? '');
  const shell = shellOf(page);
  const before = await shell.locator('.contextual-identity p').innerText();
  await mode(shell, 'blueprint');
  const inspector = shell.getByRole('complementary', { name: text('core.studio.shell.inspector-heading') });

  // A core field block bound, through the explicit inspector control, to the type's typed field.
  await insertBoundField(shell, 'core/field-text', 'summary', journeyLocale);

  // The admitted manifest-six extension block, configured through the same non-drag inspector control.
  await insertStudioRoot(shell, EXTENSION_BLOCK, journeyLocale);
  await openStudioAdvanced(shell, journeyLocale);
  for (const [name, value] of [['columns', '2'], ['collapse', '"stack"']] as const) {
    await inspector.getByLabel(text('core.studio.shell.inspector-add-property-name-label')).fill(name);
    await inspector.getByLabel(text('core.studio.shell.inspector-add-property-value-label')).fill(value);
    await inspector.getByRole('button', { name: text('core.studio.shell.inspector-add-property') }).click();
  }
  // The signed pattern expands to a separate three-column instance of the same block.
  await openStudioPanel(shell, 'outline', journeyLocale);
  await shell.locator('button.outline-add-page').click();
  await openStudioPanel(shell, 'blocks', journeyLocale);
  const pattern = shell.locator(`button[data-pattern-id="${EXTENSION_PATTERN}"]`);
  await expect(pattern).toBeEnabled();
  await pattern.click();
  await expect.poll(() => rootTypes(shell)).toEqual(TYPE_ROOTS);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
  await save(page, 'save-new-type-version', ['kumwe.app/dependent-entries-remain', 'kumwe.app/item-adopts-successor']);
  const after = await shell.locator('.contextual-identity p').innerText();
  expect(after).not.toBe(before);
  expect(after).toMatch(/@0\.0\.\d+#content-type-v\d+$/u);
  // The saved type retains the field and both grids after the default section.
  expect(await rootTypes(shell)).toEqual(TYPE_ROOTS);

  await openEditor(page, editPath ?? '');
  await expect(shellOf(page).locator('.contextual-identity p')).toHaveText(after);
}

/** Inspect the saved revision in the authenticated PHP preview. */
async function previewAcceptedItem(page: Page) {
  // The accepted-revision preview is a closed disclosure below the shell (App ADR 0024).
  await revealContentControls(page);
  await page.locator('[data-item-preview]').click();
  const preview = page.getByRole('button', { name: text('core.administrator.content_form.preview_this_item') });
  await expect(preview).toBeVisible();
  const status = page.locator('[data-studio-preview-status]');
  await expect(status).toHaveAttribute('data-studio-preview-state', 'ready', { timeout: 20_000 });
  // Existing items have already previewed once. Refreshing must claim a new document
  // from the administrator even when the previous document forbids referrer sharing.
  const frame = page.locator('iframe[data-studio-contextual-preview]');
  const previous = await frame.getAttribute('src');
  expect(previous).toBeTruthy();
  const refreshed = page.waitForResponse((response) => {
    const url = new URL(response.url());
    return url.pathname === '/administrator/studio/preview'
      && url.searchParams.get('render')?.startsWith('requests/preview-') === true;
  });
  await preview.click();
  const document = await refreshed;
  expect(document.status()).toBe(200);
  expect(document.headers()['referrer-policy']).toBe('no-referrer');
  await expect(status).toHaveAttribute('data-studio-preview-state', 'ready', { timeout: 20_000 });
  expect(await frame.getAttribute('src')).not.toBe(previous);
  return readAcceptedPreview(page);
}

/** Publish through the Content workflow and load the resulting public page. */
async function publishAcceptedItem(page: Page, slug: string): Promise<void> {
  // Publication is the Content workflow's own server-rendered action.
  await page.locator('#item-tab-publishing').click();
  await expect(page.locator('#content-workflow')).toBeVisible();
  await publishContentDraft(page, (to) => text('core.administrator.content_form.move_to', { to }));
  const response = await page.goto(`/${slug}`);
  expect(response?.status()).toBe(200);
}

/**
 * Authenticated preview and trusted public rendering of the accepted item.
 *
 * STUDIO-PROD-010 and 011 with S-F: the host-owned preview renders the accepted composition through the
 * authenticated, origin-pinned channel into a same-origin frame; after the workflow publishes the item, the
 * public site renders it through PHP and Twig with no authoring runtime.
 */
async function previewAndPublish({ page }: { page: Page }): Promise<void> {
  test.slow();
  const editPath = journey.editPath;
  const slug = journey.slug;
  expect(editPath !== undefined && slug !== undefined, 'The blank-creation step must have accepted its item.').toBe(true);
  const requests = recordRequests(page);
  await signInToAdministrator(page);
  await openEditor(page, editPath ?? '');

  const shell = shellOf(page);
  const identity = await shell.locator('.contextual-identity p').innerText();
  await mode(shell, 'blueprint');
  expect(await rootTypes(shell)).toEqual(TYPE_ROOTS);

  // The complete preset occupies the chosen position and is one undo step.
  await inspectColumnsPreset(shell);

  // Keep one extra block on this item only. Editing its port updates the same Entry field as the default block.
  await insertBoundField(shell, 'core/field-integer', 'tickets', journeyLocale);
  const tickets = shell.getByRole('spinbutton', {
    name: text('core.administrator.content_form.studio_block_value'),
    exact: true,
  });
  await expect(tickets).toHaveValue('42');
  await tickets.fill('0');
  await tickets.press('Tab');
  await save(page, 'save-item', ['kumwe.app/item-revision-advances', 'kumwe.app/item-layout-kept']);
  await openEditor(page, editPath ?? '');
  await expect(shell.locator('.contextual-identity p')).toHaveText(identity);
  expect(await rootTypes(shell)).toEqual([...TYPE_ROOTS, 'core/field-integer']);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');

  const preview = await previewAcceptedItem(page);
  // Every root and section child renders. Zero and false must survive as values, not empty output.
  expect(preview.markers).toBe(TYPE_ROOTS.length + 1 + DEFAULT_ORDER.length);
  expect(preview.integers).toEqual(['0', '0']);
  expect(preview.booleans).toEqual(['false']);
  // The default summary block and the inserted block both render the accepted summary.
  expect(preview.text.filter((value) => value === 'Accepted by the first editor.')).toHaveLength(2);
  expect(preview.grids).toEqual(expect.arrayContaining([
    expect.stringContaining('Contributed grid: 2 columns'),
    expect.stringContaining('Contributed grid: 3 columns'),
  ]));
  const previewCalls = requests.filter((request) => request.url().includes('/administrator/studio/ports/preview/render'));
  expect(previewCalls.length).toBeGreaterThan(0);
  expect(previewCalls[0]?.headers()['x-kumwe-studio-preview-channel'] ?? '').toMatch(/^channels\/preview-/u);
  await expectAccessible(page);
  await expectPhpOnlyTopology(page, requests);

  await publishAcceptedItem(page, slug ?? '');
  const published = page.locator('.studio-preview-field-text', { hasText: 'Accepted by the first editor.' });
  await expect(published).toHaveCount(2);
  await expect(published.first()).toBeVisible();
  await expect(published.nth(1)).toBeVisible();
  await expect(page.locator('.studio-preview-field-integer')).toHaveText(['0', '0']);
  await expect(page.locator('.studio-preview-field-boolean')).toHaveText('false');
  await expect(page.locator('.studio-preview-extension-grid', { hasText: 'Contributed grid: 2 columns' })).toBeVisible();
  await expect(page.locator('.studio-preview-extension-grid', { hasText: 'Contributed grid: 3 columns' })).toBeVisible();
  expect(await page.locator('script[src*="studio-browser"], link[href*="studio-browser"]').count()).toBe(0);
  expect(await page.locator('[data-studio-preview-marker]').count()).toBe(0);

  // A public page opens the same authorized item, even after using the structured form.
  const editPage = page.locator('[data-site-edit-page]');
  await expect(editPage).toHaveAttribute('href', `${editPath}?surface=studio`);
  await expect(editPage).toBeVisible();
  await editPage.click();
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expectStudioWorkspace(page);
  await expect(shellOf(page).locator('.contextual-workspace')).toHaveAttribute('data-start', 'existing');
  await expect(shellOf(page).locator('.contextual-identity p')).toHaveText(identity);
}

/**
 * An item keeps its own layout through Save item, and another item of the same type is unaffected.
 *
 * App ADR 0025 (working assumptions I1 and I2): every type lets an item keep its own layout. Moving the summary
 * block above the title through the Outline's explicit move control, with no drag, and choosing Save item keeps
 * that layout for this item only. The item is published, so the host discloses that the new layout goes live and
 * asks for confirmation. The reopened item keeps the moved order without a new type version, and its public page
 * renders the summary first. A new item started from the same type still receives the type's order.
 */
async function saveItemOverride({ page }: { page: Page }): Promise<void> {
  test.slow();
  const editPath = journey.editPath;
  const slug = journey.slug;
  const modelId = journey.modelId;
  expect(editPath !== undefined && slug !== undefined && modelId !== undefined, 'The blank-creation step must have accepted its item.')
    .toBe(true);
  await signInToAdministrator(page);
  await openEditor(page, editPath ?? '');
  const shell = shellOf(page);
  const identity = await shell.locator('.contextual-identity p').innerText();
  await mode(shell, 'blueprint');
  expect(await slotChildIds(shell, 0, 'content')).toEqual(DEFAULT_ORDER);

  // The explicit, non-drag move control of the Outline moves the selected block within its section.
  await openStudioBlockActions(shell, 'default/field/summary', journeyLocale);
  const moveUp = shell.locator('aside.outline button.outline-move-up');
  await expect(moveUp).toBeEnabled();
  await moveUp.click();
  await expect.poll(() => slotChildIds(shell, 0, 'content')).toEqual(MOVED_ORDER);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
  await save(page, 'save-item', [
    'kumwe.app/item-revision-advances',
    'kumwe.app/item-layout-kept',
    'kumwe.app/item-layout-live',
  ]);
  await expect(shell.locator('.contextual-identity p')).toHaveText(identity);

  // The reopened item keeps the moved order; the reusable type did not move.
  await openEditor(page, editPath ?? '');
  const reopened = shellOf(page);
  await expect(reopened.locator('.contextual-identity p')).toHaveText(identity);
  expect(await slotChildIds(reopened, 0, 'content')).toEqual(MOVED_ORDER);
  expect(await rootTypes(reopened)).toEqual([...TYPE_ROOTS, 'core/field-integer']);
  await expect(reopened.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
  await expectAccessible(page);

  // The published page renders the item's own layout: the summary now precedes the title.
  const response = await page.goto(`/${slug ?? ''}`);
  expect(response?.status()).toBe(200);
  const fields = page.locator('.studio-preview-field-text');
  await expect(fields.first()).toContainText('Accepted by the first editor.');
  await expect(fields.nth(1)).toContainText('Studio journey item edited');

  // A new item of the same type inherits neither the extra integer block nor the moved order or item value.
  await openEditor(page, '/administrator/content/new');
  await startFrom(page, new RegExp(`content-type:${modelId ?? ''}@`, 'u'));
  const created = shellOf(page);
  await mode(created, 'content');
  await expect(created.getByRole('spinbutton', { name: 'Tickets', exact: true })).toHaveValue('');
  await created.getByRole('textbox', { name: 'Title', exact: true }).fill('Studio sibling item');
  await created.getByRole('textbox', { name: 'Slug', exact: true }).fill(`studio-sibling-${Date.now().toString(36)}`);
  await created.getByRole('textbox', { name: 'Slug', exact: true }).press('Tab');
  await save(page, 'save-item');

  // The structured editor must update the accepted sibling, never submit another create request.
  await openStructuredEditor(page);
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u);
  // Return has already opened the saved sibling. Switching to its form keeps that session mounted.
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expect(page.locator('[data-studio-authoring-region]')).toHaveAttribute('data-studio-surface', 'form');
  const form = page.locator('[data-studio-authoring-fallback-form]');
  await expect(form).toBeVisible();
  await expect(form).toHaveAttribute('action', new URL(page.url()).pathname.replace(/\/edit$/u, ''));
  await expect(form.locator('[data-title-input]')).toHaveValue('Studio sibling item');
  await page.locator('[data-studio-surface-toggle]').click();
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await openAdvancedStudio(page);
  const sibling = shellOf(page);
  expect(await rootTypes(sibling)).toEqual(TYPE_ROOTS);
  expect(await slotChildIds(sibling, 0, 'content')).toEqual(DEFAULT_ORDER);
  await expectAccessible(page);
}

/**
 * Keyboard-only operation, accessible names and focus order of the contextual shell.
 *
 * STUDIO-PROD-013: an editor who never uses a pointer enters the Content editor through its skip link, tabs
 * to the surface toggle and on into Studio's create-source chooser, picks a start with the arrow keys and
 * opens the contextual shell with Enter. Every stop of every walk must be visible, inside the viewport and
 * announced with an accessible name; the chooser and the shell header are reached in reading order; the
 * declared presentations and the mode tabs answer the keyboard; a typed field is defined, and a block and the
 * App's canonical pattern are inserted through explicit controls with no drag, and on a touch device the same
 * controls answer a tap. At 320 CSS pixels, the reflow width WCAG 1.4.10 names, the editor still fits without
 * horizontal scrolling, and the WCAG 2.2 AA scan stays clean throughout.
 */
test('the contextual shell is operable by keyboard alone with named controls in reading order', async ({ page }) => {
  test.slow();
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  const chooser = page.locator('kumwe-studio-hosted-start');
  await expect(chooser.getByRole('searchbox')).toBeEnabled();
  const toggle = text('core.administrator.content_form.use_the_structured_form');
  const isToggle = (stop: FocusStop): boolean => stop.role === 'button' && stop.name === toggle;
  const inReadingOrder = (stops: readonly FocusStop[]): void => {
    for (let index = 1; index < stops.length; index += 1) {
      const [previous, current] = [stops[index - 1], stops[index]];
      expect(current?.top ?? 0, `${current?.name ?? ''} must not precede ${previous?.name ?? ''} vertically`)
        .toBeGreaterThanOrEqual((previous?.top ?? 0) - 2);
    }
  };

  // The skip link is the first stop and leads into the editor; the surface toggle follows its tabs.
  await page.keyboard.press('Tab');
  expect((await focusStop(page)).role).toBe('link');
  await page.keyboard.press('Enter');
  await tabUntil(page, isToggle);

  // The chooser follows the toggle: the type search, its submit, the start radio group, then its actions.
  const choices = await tabStops(page, 5);
  expect(choices.map(({ role }) => role)).toEqual(['searchbox', 'button', 'radio', 'button', 'button']);
  inReadingOrder(choices);
  await expect(choices[2]?.locator ?? chooser).toHaveAttribute('value', 'blank');
  await expect(choices[2]?.locator ?? chooser).toBeChecked();
  await tabUntil(page, (stop) => stop.role === 'radio', 4, 'Shift+Tab');
  await page.keyboard.press('ArrowDown');
  const typed = await focusStop(page);
  expect(typed.role).toBe('radio');
  await expect(typed.locator).toBeChecked();
  await expect(typed.locator).not.toHaveAttribute('value', 'blank');
  await page.keyboard.press('ArrowUp');
  await expect((await focusStop(page)).locator).toHaveAttribute('value', 'blank');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-item-title]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-item-alias]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#item-tab-content')).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.locator('#item-tab-options')).toBeFocused();
  await tabUntil(page, (stop) => stop.name === text('core.administrator.content_form.advanced'), 5);
  await page.keyboard.press('Enter');
  const shell = shellOf(page);
  await expect(shell).toBeVisible();
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'blank');

  // Opening Studio focuses Return in both presentations.
  const header = await studioHeaderStops(page);
  expect(header.slice(0, 8).map(({ name }) => name)).toEqual([
    studio('return', { destination: text('core.administrator.content_form.studio_return_destination') }),
    studio('presentation-inline'),
    studio('presentation-minimized'),
    studio('presentation-maximized'),
    studio('presentation-fullscreen'),
    studio('save-item'),
    studio('save-new-type-version'),
    studio('save-as-new-type'),
  ]);
  expect(header[8]?.role).toBe('tab');
  await expect(header[8]?.locator ?? shell).toHaveAttribute('aria-selected', 'true');
  // In a wide workspace, the mode tabs share the header row between the title and action groups.
  // Narrow workspaces stack them below the actions in the same order as the keyboard walk.
  if (await shell.locator('.contextual-body').evaluate((body) => getComputedStyle(body).display === 'contents')) {
    inReadingOrder(header.slice(0, 8));
    const actions = await shell.locator('.contextual-actions').boundingBox();
    const tabs = await shell.locator('.contextual-mode-tabs').boundingBox();
    const frame = await shell.locator('.contextual-header').boundingBox();
    if (!actions || !tabs || !frame) throw new Error('Studio must expose the header, actions and mode tabs.');
    expect(tabs.y).toBeGreaterThanOrEqual(frame.y);
    expect(tabs.y + tabs.height).toBeLessThanOrEqual(frame.y + frame.height);
    expect(tabs.x + tabs.width <= actions.x || actions.x + actions.width <= tabs.x).toBe(true);
  } else {
    inReadingOrder(header);
  }

  // Presentation by keyboard: the maximized state and back, keeping the start and the session.
  await tabUntil(page, (stop) => stop.name === studio('presentation-maximized'), 8, 'Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', 'maximized');
  await tabUntil(page, (stop) => stop.name === studio('presentation-inline'), 12, 'Shift+Tab');
  await page.keyboard.press('Enter');
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', 'inline');
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'blank');

  // Modes by arrow keys, then a typed field defined without a pointer.
  await tabUntil(page, (stop) => stop.role === 'tab', 12);
  expect(header[8]?.name).toBe(studio('mode-blueprint'));
  await page.keyboard.press('ArrowLeft');
  const model = await focusStop(page);
  expect(model.name).toBe(studio('mode-model'));
  await expect(model.locator).toHaveAttribute('aria-selected', 'true');
  await tabUntil(page, (stop) => stop.name === studio('field-identifier'),
    1 + await shell.locator('button, input, select, textarea, [tabindex]').count());
  await page.keyboard.type('caption');
  await tabUntil(page, (stop) => stop.name === studio('field-label'), 4);
  await page.keyboard.type('Caption');
  await tabUntil(page, (stop) => stop.name === studio('add-field'), 12);
  await page.keyboard.press('Enter');
  await expect(shell.locator('li[data-field-path="caption"]')).toBeVisible();
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');

  // A block inserted from the palette with Enter: the explicit, non-drag insertion path.
  await tabUntil(page, (stop) => stop.role === 'tab',
    1 + await shell.locator('button, input, select, textarea, [tabindex]').count(), 'Shift+Tab');
  await page.keyboard.press('ArrowRight');
  const blueprint = await focusStop(page);
  expect(blueprint.name).toBe(studio('mode-blueprint'));
  await expect(blueprint.locator).toHaveAttribute('aria-selected', 'true');
  const panels = shell.getByRole('navigation', { name: text('core.studio.shell.workspace-panels') });
  const isBlocksSwitch = (stop: FocusStop): boolean =>
    stop.role === 'button' && stop.name === text('core.studio.shell.palette-heading');
  if (await panels.isVisible()) {
    await tabUntil(page, isBlocksSwitch, 12);
    await page.keyboard.press('Enter');
    await expect(panels.getByRole('button', { name: text('core.studio.shell.palette-heading'), exact: true }))
      .toHaveAttribute('aria-pressed', 'true');
  }
  const inPalette = (stop: FocusStop): Promise<boolean> =>
    stop.locator.evaluate((element) => element.closest('ul.palette') !== null);
  await tabUntil(page, inPalette, 40);
  await page.keyboard.press('Enter');
  await expect.poll(() => rootTypes(shell)).toHaveLength(1);
  // Navigate to Add to page so the pattern goes beside the first block, even if it accepts children.
  if (await panels.isVisible()) {
    const outline = text('core.studio.shell.outline-heading');
    await tabUntil(page, (stop) => stop.role === 'button' && stop.name === outline, 16, 'Shift+Tab');
    await page.keyboard.press('Enter');
    await expect(panels.getByRole('button', { name: outline, exact: true }))
      .toHaveAttribute('aria-pressed', 'true');
  }
  await tabUntil(page, (stop) => stop.locator.evaluate((node) => node.classList.contains('outline-add-page')), 24);
  await page.keyboard.press('Enter');
  const search = shell.getByRole('searchbox', { name: text('core.studio.shell.library-search') });
  await expect(search).toBeFocused();
  // Find the pattern by its translated label without tabbing through the whole catalogue.
  const pattern = text('core.administrator.content_form.studio_pattern_empty_section');
  await page.keyboard.insertText(pattern);
  await tabUntil(page, (stop) => stop.name === pattern, 6);
  await page.keyboard.press('Enter');
  await expect.poll(() => rootTypes(shell)).toEqual([expect.any(String), 'studio.core/section']);
  await expectAccessible(page);

  // Touch: on a touch-capable device the same explicit controls answer a tap.
  if (test.info().project.use.hasTouch === true) {
    await shell.getByRole('tab', { name: studio('mode-content') }).tap();
    await expect(shell.getByRole('tab', { name: studio('mode-content') })).toHaveAttribute('aria-selected', 'true');
    await shell.getByRole('button', { name: studio('presentation-maximized'), exact: true }).tap();
    await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', 'maximized');
    await shell.getByRole('button', { name: studio('presentation-inline'), exact: true }).tap();
    await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-presentation', 'inline');
  }

  // Reflow: at 320 CSS pixels the editor and the shell still fit the width without horizontal scrolling.
  await page.setViewportSize({ width: 320, height: 720 });
  await expect(shell).toBeVisible();
  await expectNoDocumentOverflow(page, { root: '#administrator-content', detectControlOverlaps: false });
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'blank');
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
});

/** A new design can mix real dynamic data and visual blocks without requiring unrelated fields. */
test('a new Article mixes fields, visual patterns and media across save and preview', async ({ page }) => {
  test.slow();
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  const chooser = page.locator('kumwe-studio-hosted-start');
  await chooser.locator('label.choice', { hasText: /\bArticle\b/u }).locator('input').check();
  await chooser.locator('button.primary').click();
  const shell = shellOf(page);
  const name = page.locator('[data-item-title]');
  const alias = page.locator('[data-item-alias]');
  await expect(name).toBeFocused();
  await name.fill('Studio pattern');
  await expect(alias).toHaveValue('studio-pattern');
  const slug = `studio-mixed-${Date.now().toString(36)}`;
  const title = 'Studio pattern and image';
  await alias.fill(slug);
  await name.fill(title);
  await expect(alias).toHaveValue(slug);
  await expect(page.locator('#item-tab-fields, #item-fields')).toHaveCount(0);
  await page.locator('[data-open-studio]').click();
  await shell.locator('[data-dynamic-content]').click();
  await expect(shell.locator('[data-item-eyebrow]')).toBeVisible();
  const eyebrow = shell.getByRole('textbox', { name: 'Eyebrow', exact: true });
  await eyebrow.fill('News');
  await eyebrow.press('Tab');
  await expectAccessible(page);
  await revealContentControls(page);
  const date = '2032-01-15T09:00';
  await page.locator('#item-tab-publishing').click();
  await page.locator('[data-item-start]').fill(date);
  await page.locator('#item-tab-content').click();
  await page.locator('[data-open-studio]').click();
  await expectStudioWorkspace(page);
  await expect(shell.locator('.contextual-mode-tabs')).toBeHidden();
  expect(await rootTypes(shell)).toEqual([]);
  await insertStudioRoot(shell, 'studio.core/heading', journeyLocale);
  await openStudioPanel(shell, 'inspector', journeyLocale);
  const source = shell.locator('[data-dynamic-source]').first();
  await source.selectOption('["data_eyebrow"]');
  await shell.locator('[data-edit-value]').click();
  await expect(eyebrow).toBeFocused();
  await expect(eyebrow).toHaveValue('News');
  await eyebrow.fill('Kumwe news');
  await shell.locator('[data-dynamic-back]').click();
  await openStudioPanel(shell, 'inspector', journeyLocale);
  await source.selectOption('');
  await expect(shell.locator('[data-scalar-key="port:text"] input')).toHaveValue('Kumwe news');
  await source.selectOption('["title"]');
  await expectAccessible(page);
  await openStudioPanel(shell, 'outline', journeyLocale);
  await shell.locator('button.outline-add-page').click();
  await openStudioPanel(shell, 'blocks', journeyLocale);
  await shell.locator('button[data-pattern-id="studio.pattern/hero"]').click();
  await insertStudioRoot(shell, 'studio.core/image', journeyLocale);

  const assertLayout = async (): Promise<void> => {
    await openStudioPanel(shell, 'canvas', journeyLocale);
    await expect.poll(() => rootTypes(shell)).toEqual(['studio.core/heading', 'studio.core/section', 'studio.core/image']);
    const rendered = shell.frameLocator('iframe[data-studio-canvas]').locator('main .studio-page');
    await expect(rendered).toContainText(title);
    await expect(rendered).toContainText('A portable Studio page.');
    expect(await shell.evaluate((element) =>
      (element as HTMLElement & { blueprintElement: { diagnostics: unknown[] } }).blueprintElement.diagnostics,
    )).toEqual([]);
  };
  await assertLayout();
  await revealContentControls(page);
  await expect(name).toHaveValue(title);
  await expect(alias).toHaveValue(slug);
  await page.locator('#item-tab-content').click();
  await page.locator('[data-open-studio]').click();
  await shell.locator('[data-dynamic-content]').click();
  await expect(eyebrow).toHaveValue('Kumwe news');
  await shell.locator('[data-dynamic-back]').click();
  await assertLayout();
  await revealContentControls(page);
  await page.locator('[data-item-save]').click();
  const confirm = page.locator('[data-studio-save-confirmation]');
  await expect(confirm.locator('[data-studio-save-consequence="kumwe.app/item-layout-kept"]')).toBeVisible();
  await confirm.locator('[data-studio-save-confirmation-action="confirm"]').click();
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u);
  await expect(name).toHaveValue(title);
  await page.locator('#item-tab-publishing').click();
  await expect(page.locator('[data-item-start]')).toHaveValue(date);
  await page.locator('#item-tab-content').click();
  await page.locator('[data-open-studio]').click();
  await shell.locator('[data-dynamic-content]').click();
  await expect(eyebrow).toHaveValue('Kumwe news');
  await shell.locator('[data-dynamic-back]').click();
  await assertLayout();
  await revealContentControls(page);
  await page.locator('[data-item-preview]').click();
  const preview = page.frameLocator('iframe[data-studio-contextual-preview]').locator('body');
  await expect(preview).toContainText('A portable Studio page.');
  await expect(preview).toContainText(title);
});

/** A type selected in Content opens the full builder, including the website's separate save boundary. */
test('an Article draft can change Website layout without publishing the draft', async ({ page, browser }) => {
  test.slow();
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  await startFrom(page, /\bArticle\b/u);
  const shell = shellOf(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'from-type');

  await mode(shell, 'content');
  const title = shell.getByRole('textbox', { name: 'Title', exact: true });
  const draft = 'An unpublished article about the website';
  await title.fill(draft);
  await title.press('Tab');
  await mode(shell, 'blueprint');
  await openStudioPanel(shell, 'canvas', journeyLocale);
  const canvas = shell.locator('iframe[data-studio-canvas]');
  await expect(canvas).toHaveAttribute('sandbox', 'allow-same-origin');
  await expect(canvas.contentFrame().locator('main .studio-page')).toBeAttached();
  await expect(canvas.contentFrame().locator('main [data-studio-node]')).toHaveCount(0);
  const initialWidth = await canvas.contentFrame().locator('body')
    .evaluate((body) => getComputedStyle(body).getPropertyValue('--site-width').trim());
  await openStudioPanel(shell, 'outline', journeyLocale);
  await shell.getByRole('button', { name: text('core.studio.shell.site-website'), exact: true }).click();
  await shell.getByRole('button', { name: text('core.studio.shell.site-layout'), exact: true }).click();
  const layout = shell.locator('[data-site-view="layout"]');
  await expect(layout.locator('[data-build-region="header"]')).toBeVisible();
  await expect(layout.locator('[data-build-region="footer"]')).toBeVisible();
  const width = layout.locator('input[name="contentWidth"]');
  const saveDesign = layout.getByRole('button', { name: text('core.studio.shell.site-save'), exact: true });
  await expect(saveDesign).toBeDisabled();
  await expectAccessible(page);
  const requests = recordRequests(page);
  const original = await width.inputValue();
  const changed = original === '1137' ? '1193' : '1137';
  const saveWidth = async (value: string): Promise<void> => {
    await width.fill(value);
    await width.press('Tab');
    await expect(saveDesign).toBeEnabled();
    // Website changes must be visible in this draft before saving them for visitors.
    const expectedWidth = value === original ? initialWidth : `${value}px`;
    await expect(canvas.contentFrame().locator('body')).toHaveCSS('--site-width', expectedWidth, { timeout: 20_000 });
    const saved = page.waitForResponse((response) =>
      response.url().endsWith('/administrator/studio/website') && response.request().method() === 'POST');
    await saveDesign.click();
    const response = await saved;
    expect(response.status()).toBe(200);
    expect(response.request().headers()['x-csrf-token']).toBeTruthy();
    await expect(layout.getByRole('status')).toHaveText(text('core.studio.shell.site-saved'));
  };

  // The test matrix shares this installation. Restore its previous width through the same editor.
  await saveWidth(changed);
  try {
    const visitor = await browser.newPage();
    try {
      const home = await visitor.goto(new URL('/', page.url()).href);
      expect(home?.status()).toBe(200);
      await expect(visitor.locator('body')).toHaveCSS('--site-width', `${changed}px`);
      await expect(visitor.getByText(draft)).toHaveCount(0);
    } finally {
      await visitor.close();
    }
  } finally {
    await saveWidth(original);
  }
  expect(requests.filter((request) => request.url().endsWith('/administrator/studio/ports/authoring/save-item'))).toHaveLength(0);
  await mode(shell, 'content');
  await expect(title).toHaveValue(draft);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
});

/** A structured title edit must not rewrite the signed Studio field's saved line breaks. */
async function changeSignedItemTitle(page: Page, summary: string): Promise<void> {
  const form = page.locator('[data-studio-authoring-fallback-form]');

  const title = 'Studio product with a new title';
  await openStructuredEditor(page);
  await expect(form.locator('textarea[name="field__summary"]')).toHaveValue(summary);
  const version = Number(await form.locator('input[name="version"]').inputValue());
  await form.locator('[data-title-input]').fill(title);
  await form.locator('button[type="submit"]').click();
  await expect(form.locator('input[name="version"]')).toHaveValue(String(version + 1));
  await expect(form.locator('textarea[name="field__summary"]')).toHaveValue(summary);
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await openAdvancedStudio(page);
  await mode(shellOf(page), 'content');
  await expect(shellOf(page).getByRole('textbox', { name: 'Title', exact: true })).toHaveValue(title);
}

/** A signed extension owns one explicit type from its first launch through the accepted item's edit page. */
test('a signed Studio target only offers its mapped type and saves its item under the same owner', {
  tag: '@packaged-signed-target',
}, async ({ page }) => {
  test.slow();
  await signInToAdministrator(page);
  const chooser = page.locator('kumwe-studio-hosted-start');
  const product = chooser.getByRole('radio', { name: /Studio product/u });
  await openEditor(page, '/administrator/content/new');
  await expect(chooser.locator('input[value="blank"]')).toBeEnabled();
  await expect(product).toHaveCount(0);
  const control = 'kumwe.contract-manifest-seven/summary-control';
  const coreControls = await page.locator('#kumwe-studio-content-configuration').evaluate((script) =>
    (JSON.parse(script.textContent ?? '') as StudioHostedDeploymentConfiguration).contributions?.payloads
      .filter((payload) => payload.kind === 'field-adapter').map((adapter) => adapter.control) ?? []);
  expect(coreControls).not.toContain(control);

  const expectProductLaunch = async (intent: 'create' | 'edit'): Promise<void> => {
    const launch = await page.locator('#kumwe-studio-content-configuration').evaluate((script) =>
      (JSON.parse(script.textContent ?? '') as StudioHostedDeploymentConfiguration).launch);
    expect(launch).toMatchObject({
      intent,
      targetId: 'kumwe.contract-manifest-seven/product-content',
      resourceContext: {
        surface: 'kumwe.contract-manifest-seven/product-editor',
        resource: { type: 'kumwe.contract-manifest-seven/product' },
      },
      start: { kind: intent === 'create' ? 'from-type' : 'existing' },
    });
  };

  await openEditor(page, '/administrator/content/new?content_type=studio-product');
  await expectProductLaunch('create');
  await expect(chooser.getByRole('radio')).toHaveCount(1);
  await expect(product).toBeChecked();
  await chooser.locator('button.primary').click();
  await openAdvancedStudio(page);
  const shell = shellOf(page);
  await expectStudioWorkspace(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'from-type');
  await mode(shell, 'content');
  for (const outcome of ['save-as-new-type', 'save-new-type-version']) {
    await expect(shell.getByRole('button', { name: studio(outcome), exact: true })).toHaveCount(0);
  }
  const summary = shell.locator(`[data-entry-control="${control}"]`).getByRole('textbox', { name: 'Summary', exact: true });
  await expect(summary).toBeEditable();
  await expect(summary).toHaveValue('');
  await summary.focus();
  await expect(summary).toBeFocused();
  await summary.press('Tab');
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
  const value = 'Handmade in Windhoek.\nAvailable in two colours.';
  await summary.fill(value);
  await expect(summary).toHaveValue(value);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
  const slug = `studio-product-${Date.now().toString(36)}`;
  await shell.getByRole('textbox', { name: 'Title', exact: true }).fill('Studio product item');
  const slugField = shell.getByRole('textbox', { name: 'Slug', exact: true });
  await slugField.fill(slug);
  await slugField.press('Tab');

  // Keep the signed owner's two-column starter with this item, alongside the multiline Entry value.
  await mode(shell, 'blueprint');
  await openStudioPanel(shell, 'outline', journeyLocale);
  expect(await rootTypes(shell)).toEqual([]);
  await insertBoundField(shell, 'core/field-text', 'data_summary', journeyLocale);
  await openStudioPanel(shell, 'outline', journeyLocale);
  await shell.locator('button.outline-add-page').click();
  await openStudioPanel(shell, 'blocks', journeyLocale);
  await shell.locator('button[data-pattern-id="kumwe.contract-manifest-seven/two-columns"]').click();
  const layout = ['core/field-text', 'kumwe.contract-manifest-seven/grid'];
  await expect.poll(() => rootTypes(shell)).toEqual(layout);
  await openStudioPanel(shell, 'canvas', journeyLocale);
  const draft = shell.frameLocator('iframe[data-studio-canvas]');
  await expect(draft.locator('.studio-preview-field-text')).toHaveText(value);
  await expect(draft.locator('.studio-preview-extension-grid')).toContainText('Contributed grid: 2 columns');
  await save(page, 'save-item', ['kumwe.app/item-created', 'kumwe.app/item-layout-kept']);
  await revealContentControls(page);
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u);
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expectProductLaunch('edit');
  await openAdvancedStudio(page);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'existing');
  expect(await rootTypes(shell)).toEqual(layout);
  await mode(shell, 'content');
  await expect(slugField).toHaveValue(slug);
  await expect(shell.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('Studio product item');
  await expect(summary).toHaveValue(value);
  await changeSignedItemTitle(page, value);
  await expect(summary).toHaveValue(value);
  await expectAccessible(page);

  const editPath = new URL(page.url()).pathname;
  const preview = await previewAcceptedItem(page);
  expect(preview.text).toContain(value);
  expect(preview.grids).toEqual([expect.stringContaining('Contributed grid: 2 columns')]);
  await publishAcceptedItem(page, slug);
  await expect(page.locator('.studio-preview-field-text', { hasText: value })).toBeVisible();
  await expect(page.locator('.studio-preview-extension-grid')).toContainText('Contributed grid: 2 columns');

  // Only the isolated distribution owns its extension registry. The full browser matrix shares one
  // database between projects and must leave the original signed declarations available for each.
  if (process.env.KUMWE_BROWSER_APP_ROOT) {
    await verifyPackagedUpgrade(page, editPath, slug, value, control);
  }
});

/** Protect a live public page on planned replacement and recover a separately withdrawn owner. */
async function verifyPackagedUpgrade(
  page: Page, editPath: string, slug: string, value: string, control: string,
): Promise<void> {
  const fixture = (...args: string[]): string => execFileSync('php', [
    'tests/Support/prepare-packaged-studio.php', ...args,
  ], { encoding: 'utf8' });
  const entry = editPath.split('/')[3] ?? '';
  const stored = fixture('layout', entry);
  const previous = JSON.parse(stored) as { revision: string };
  const grid = 'kumwe.contract-manifest-seven/grid';
  expect(JSON.parse(stored)).toMatchObject({
    dependencyLock: { blocks: expect.arrayContaining([{ type: grid, version: '1.0.0', revision: 'grid-block-r1' }]) },
  });

  const assertUnavailable = async (): Promise<void> => {
    const response = await page.request.get('/' + slug);
    expect(response.status()).toBe(503);
    expect(response.headers()['cache-control']).toContain('no-store');
    expect(await response.text()).toBe('');
  };

  fixture('withdraw');
  await assertUnavailable();
  await page.goto(editPath);
  expect(await awaitStudioLaunchSettled(page)).toBe('fallback');
  await expect(page.locator('#kumwe-studio-content-configuration')).toHaveCount(0);
  fixture('reject');
  await assertUnavailable();
  expect(fixture('layout', entry)).toBe(stored);
  fixture('recover');
  await openEditor(page, editPath);
  const shell = shellOf(page);
  const summary = shell.locator(`[data-entry-control="${control}"]`).getByRole('textbox', { name: 'Summary', exact: true });
  await mode(shell, 'content');
  await expect(summary).toHaveValue(value);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
  const restored = await page.goto(`/${slug}`);
  expect(restored?.status()).toBe(200);
  expect(restored?.headers()['cache-control']).toContain('must-revalidate');
  await expect(page.locator('.studio-preview-field-text', { hasText: value })).toBeVisible();
  await expect(page.locator('.studio-preview-extension-grid')).toContainText('Contributed grid: 2 columns');

  // A signed successor with a lossless migration still requires editor consent. The planned install
  // must stop before taking the old renderer offline or changing the published item's pointer.
  fixture('preflight');
  expect(fixture('layout', entry)).toBe(stored);
  const preserved = await page.goto(`/${slug}`);
  expect(preserved?.status()).toBe(200);
  await expect(page.locator('.studio-preview-field-text', { hasText: value })).toBeVisible();
  await expect(page.locator('.studio-preview-extension-grid')).toContainText('Contributed grid: 2 columns');

  // Explicit operator withdrawal is separate from a planned live upgrade. Recovery of a disabled
  // package remains fail-closed until an editor has accepted the exact signed migration.
  fixture('withdraw');
  fixture('upgrade');
  await assertUnavailable();
  await openEditor(page, editPath);
  await mode(shell, 'content');
  await expect(summary).toHaveValue(value);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'true');
  expect(fixture('layout', entry)).toBe(stored);
  await save(page, 'save-item', [
    'kumwe.app/item-block-upgrade', 'kumwe.app/item-layout-kept', 'kumwe.app/item-layout-live',
  ]);
  expect(fixture('layout', entry, previous.revision)).toBe(stored);
  const updated = JSON.parse(fixture('layout', entry)) as { revision: string };
  expect(updated.revision).not.toBe(previous.revision);
  expect(updated).toMatchObject({
    dependencyLock: { blocks: expect.arrayContaining([{ type: grid, version: '1.1.0', revision: 'grid-block-r2' }]) },
    roots: expect.arrayContaining([expect.objectContaining({
      type: grid, version: '1.1.0', properties: { columns: 2, collapse: 'stack' },
    })]),
  });
  await openEditor(page, editPath);
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
  const preview = await previewAcceptedItem(page);
  expect(preview.text).toContain(value);
  expect(preview.grids).toEqual([expect.stringContaining('Updated grid: 2 columns')]);
  expect((await page.goto(`/${slug}`))?.status()).toBe(200);
  await expect(page.locator('.studio-preview-field-text', { hasText: value })).toBeVisible();
  await expect(page.locator('.studio-preview-extension-grid')).toContainText('Updated grid: 2 columns');

  // The type was provisioned while the original grid was installed. Its generated default never used it.
  await openEditor(page, '/administrator/content/new?content_type=studio-product');
  await startFrom(page, /Studio product/u);
  await expect(shell.locator('.contextual-workspace')).toHaveAttribute('data-start', 'from-type');
  await mode(shell, 'content');
  await expect(summary).toHaveValue('');
  await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', 'false');
}

/** The normal builder can create reusable data without writing to a shared built-in type. */
test('a Document connects two blocks to a new dynamic value and saves the item separately', async ({ page }) => {
  test.slow();
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  const chooser = page.locator('kumwe-studio-hosted-start');
  await chooser.locator('label.choice', { hasText: /\bDocument\b/u }).locator('input').check();
  await chooser.locator('button.primary').click();
  await expect(page.locator('#item-tab-fields, #item-fields')).toHaveCount(0);
  const name = 'Invoice ' + Date.now().toString(36);
  await page.locator('[data-item-title]').fill(name);
  await page.locator('[data-open-studio]').click();
  const shell = shellOf(page);
  const source = shell.locator('[data-dynamic-source]').first();
  const value = shell.locator('[data-scalar-key="port:text"] input');
  const create = async (label: string, initial: string): Promise<void> => {
    await insertStudioRoot(shell, 'studio.core/heading', journeyLocale);
    await openStudioPanel(shell, 'inspector', journeyLocale);
    await value.fill(initial);
    await value.blur();
    await source.selectOption('new');
    const field = shell.locator('[data-dynamic-sources] form input');
    await expect(field).toBeFocused();
    await field.fill(label);
    await field.press('Enter');
    await expect(source.locator('option:checked')).toHaveText(label);
    await expect(value).toHaveValue(initial);
    await expect(shell.locator('[data-outcome="save-item"]')).toBeHidden();
  };
  await create('Invoice number', 'INV-101');
  await expectAccessible(page);
  await revealContentControls(page);
  await page.locator('#item-tab-options').click();
  await page.locator('[data-template-name]').fill(name);
  await page.locator('button[data-save-template]').click();
  const confirm = page.locator('[data-studio-save-confirmation-action="confirm"]');
  await confirm.click();
  await expect(page.locator('[data-studio-launch-state="saved"]')).toBeAttached({ timeout: 20_000 });
  await page.locator('#item-tab-content').click();
  await page.locator('[data-open-studio]').click();
  await create('Customer name', 'Acme');
  await insertStudioRoot(shell, 'studio.core/heading', journeyLocale);
  await openStudioPanel(shell, 'inspector', journeyLocale);
  await source.selectOption({ label: 'Invoice number' });
  await expect(value).toHaveValue('INV-101');
  await value.fill('INV-102');
  await value.blur();
  await openStudioPanel(shell, 'canvas', journeyLocale);
  const invoice = shell.frameLocator('iframe[data-studio-canvas]').locator('main .studio-page');
  await expect(invoice.getByText('INV-102', { exact: true })).toHaveCount(2);
  await save(page, 'save-new-type-version', ['kumwe.app/dependent-entries-remain'], true);
  await save(page, 'save-item');
  await revealContentControls(page);
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u);
  await expect(page.locator('[data-item-title]')).toHaveValue(name);
  await page.locator('[data-open-studio]').click();
  await openStudioPanel(shell, 'canvas', journeyLocale);
  await expect(invoice).toContainText('Acme');
  await expect(invoice.getByText('INV-102', { exact: true })).toHaveCount(2);
  await shell.locator('[data-dynamic-content]').click();
  await expect(shell.getByRole('textbox', { name: 'Invoice number', exact: true })).toHaveValue('INV-102');
});

test('a Guide saves nested values, decimal amounts and local times from Studio', async ({ page }) => {
  test.slow();
  await signInToAdministrator(page);
  await openEditor(page, '/administrator/content/new');
  const chooser = page.locator('kumwe-studio-hosted-start');
  await chooser.locator('label.choice', { hasText: /\bGuide\b/u }).locator('input').check();
  await chooser.locator('button.primary').click();
  const name = 'Timed guide ' + Date.now().toString(36);
  await page.locator('[data-item-title]').fill(name);
  await page.locator('[data-open-studio]').click();
  const shell = shellOf(page);
  const source = shell.locator('[data-dynamic-source]').first();
  const amount = shell.locator('[data-field-path="amount"] input');
  const time = shell.locator('[data-field-path="starts"] input');
  await insertStudioRoot(shell, 'studio.core/heading', journeyLocale);
  await openStudioPanel(shell, 'inspector', journeyLocale);
  await source.selectOption('["data_outcome","body"]');
  const heading = shell.locator('[data-scalar-key="port:text"] input');
  await heading.fill('Ready');
  await heading.blur();
  await shell.locator('[data-dynamic-content]').click();
  await expect(shell.locator('[data-field-path="data_outcome.body"] input')).toHaveValue('Ready');
  await shell.locator('[data-field-path="data_outcome.heading"] input').fill('Outcome');
  await shell.locator('[data-dynamic-back]').click();

  for (const [kind, label] of [['decimal', 'Amount'], ['date-time', 'Starts'], ['media', 'Cover']] as const) {
    await insertStudioRoot(shell, 'core/field-' + kind, journeyLocale);
    await openStudioPanel(shell, 'inspector', journeyLocale);
    await source.selectOption('new');
    const input = shell.locator('[data-dynamic-sources] form input');
    await input.fill(label);
    await input.press('Enter');
    await shell.locator('[data-edit-value]').click();
    if (kind === 'decimal') await amount.fill('4.75');
    if (kind === 'date-time') await time.fill('2027-02-18T14:45');
    if (kind === 'media') {
      await expect(shell.locator('[data-field-path="cover"] .studio-media-control button').first()).toBeEnabled();
    }
    await shell.locator('[data-dynamic-back]').click();
  }
  await revealContentControls(page);
  await page.locator('#item-tab-options').click();
  await page.locator('[data-template-name]').fill(name);
  await page.locator('button[data-save-template]').click();
  await page.locator('[data-studio-save-confirmation-action="confirm"]').click();
  await expect(page.locator('[data-studio-launch-state="saved"]')).toBeAttached({ timeout: 20_000 });
  await page.locator('[data-item-save]').click();
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u, { timeout: 20_000 });
  await page.locator('[data-open-studio]').click();
  await shell.locator('[data-dynamic-content]').click();
  await expect(amount).toHaveValue('4.75');
  await expect(time).toHaveValue('2027-02-18T14:45');
  await expect(shell.locator('[data-field-path="data_outcome.body"] input')).toHaveValue('Ready');
  await expect(shell.locator('[data-field-path="data_outcome.heading"] input')).toHaveValue('Outcome');
});
