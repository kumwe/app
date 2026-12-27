import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import type { KumweStudioStandaloneElement } from '@kumwe/studio';
import type { StudioHostedDeploymentConfiguration } from '@kumwe/studio-protocol';
import { message } from './support/interface-catalogue';
import { signInAdministrator } from './support/locale-qualification';
import { awaitStudioLaunchSettled, openAdvancedStudio, publishContentDraft, readAcceptedPreview, revealContentControls } from './support/studio-authoring';
import { insertBoundField, openStudioPanel } from './support/studio-navigation';

const root = resolve(import.meta.dirname, '../..');
const appRoot = process.env.KUMWE_BROWSER_APP_ROOT ?? root;
const manifest = JSON.parse(readFileSync(resolve(appRoot, 'public/assets/build/.vite/manifest.json'), 'utf8')) as
  Record<string, { file: string; css?: string[]; assets?: string[] }>;
const launch = manifest['assets/administrator/main.ts'];
if (!launch?.css?.length) throw new Error('The production administrator entry or its styles are missing.');
const workspace = manifest['assets/administrator/components/studio-launch.ts'];
if (!workspace?.css?.length || !workspace.assets?.length) throw new Error('Missing Studio workspace styles or fonts.');
// The administrator stylesheet hides the inactive editor and pins the fullscreen mount.
// Without it, opening a model resizes an already visible local canvas in the same layout pass.
const administratorStyles = launch.css.map((file) => `/assets/build/${file}`);
const stylesheets = new Set([...administratorStyles, ...workspace.css.map((file) => `/assets/build/${file}`)]);
const fonts = new Set(workspace.assets.filter((file) => file.endsWith('.woff2')).map((file) => `/assets/build/${file}`));
const browserRoot = resolve(root, 'node_modules/@kumwe/studio/dist/browser');
const browserManifest = JSON.parse(readFileSync(resolve(browserRoot, 'studio-assets.json'), 'utf8')) as {
  assets: Array<{ path: string; integrity: string }>;
  module: { entryPoint: string };
  release: { version: string; corpusManifestDigest: string };
};
const modulePath = '/studio-official.js';
const moduleIntegrity = browserManifest.assets.find(({ path }) => path === browserManifest.module.entryPoint)?.integrity;
if (moduleIntegrity === undefined) throw new Error('The Studio browser module has no integrity digest.');
const portPath = '/administrator/studio/ports/';
const websitePath = '/administrator/studio/website';
const policy = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "style-src-attr 'none'", "connect-src 'self'",
  "font-src 'self'", "base-uri 'none'", "object-src 'none'",
].join('; ');

/** Serve the committed App launcher and official package bytes beside either PHP or an explicit refusal. */
async function openMountDocument(
  page: Page, configuration: unknown, host: 'php' | 401 | 403 = 403,
): Promise<string[]> {
  // Firefox may request the stylesheet while page.url() still names about:blank.
  // Check every intercepted request against the configured destination, even before navigation commits.
  const mountUrl = new URL('/studio-mount.html?surface=studio', test.info().project.use.baseURL);
  const requests: string[] = [];
  const deployment = JSON.stringify(configuration).replaceAll('<', '\\u003c');
  // Reuse the authenticated editor's controls without borrowing its mount or its operation map.
  const editor = host === 'php'
    ? await page.locator('[data-content-desk]').evaluate((element) => element.outerHTML)
    : '';
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    expect(url.origin).toBe(mountUrl.origin);
    const path = url.pathname;
    requests.push(path);
    if (path === '/studio-mount.html') {
      await route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': policy }, body: `
        <!doctype html><html lang="en"><head><meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1"><title>Studio mount isolation</title>
        ${administratorStyles.map((href) => `<link rel="stylesheet" href="${href}">`).join('')}
        <link rel="modulepreload" href="${modulePath}" integrity="${moduleIntegrity}" crossorigin="anonymous"></head><body>
        <div id="local" data-kumwe-studio></div>
        <div id="unrelated" data-kumwe-studio="missing-configuration"></div>
        <section class="panel panel-body stack studio-authoring-region" data-studio-authoring-region aria-labelledby="studio-title">
          <h1 id="studio-title">Content authoring</h1>
          <p data-studio-launch-status data-studio-launch-state="pending">Loading</p>
          <button data-studio-surface-toggle hidden>Use the structured form</button>
          ${editor}
          <div id="hosted" class="studio-authoring-mount" data-kumwe-studio="host-config" data-studio-module-url="${modulePath}"></div>
          <script id="host-config" type="application/json">${deployment}</script>
          <details class="studio-authoring-preview" data-studio-preview-region open>
            <summary>Preview</summary>
            <button data-studio-preview-action hidden>Preview this item</button>
            <p data-studio-preview-status></p>
            <iframe data-studio-contextual-preview title="Saved item" hidden></iframe>
          </details>
        </section>
        <form data-studio-authoring-fallback-form><label>Title<input name="title"></label></form>
        <div id="restored"></div>
        <script type="module" src="/studio-harness.js"></script></body></html>` });
    } else if (path === '/studio-harness.js') {
      await route.fulfill({ contentType: 'text/javascript', body:
        `import '/assets/build/${launch?.file}';` });
    } else if (path === modulePath) {
      await route.fulfill({ path: resolve(browserRoot, browserManifest.module.entryPoint), contentType: 'text/javascript' });
    } else if (path.startsWith('/assets/build/js/') && /^\/assets\/build\/js\/[\w.-]+\.js$/u.test(path)) {
      await route.fulfill({ path: resolve(appRoot, `public${path}`), contentType: 'text/javascript' });
    } else if (stylesheets.has(path) || fonts.has(path)) {
      expect(route.request().method()).toBe('GET');
      await route.fulfill({ path: resolve(appRoot, `public${path}`), contentType: fonts.has(path) ? 'font/woff2' : 'text/css' });
    } else if (path === websitePath) {
      expect(route.request().method()).toBe('GET');
      if (host === 'php') await route.continue();
      else await route.fulfill({ status: host });
    } else if (host === 'php' && path.startsWith(portPath)) {
      expect(route.request().method()).toBe('POST');
      expect(route.request().headers()['x-csrf-token']).toBeTruthy();
      await route.continue();
    } else if (host !== 'php' && path === '/host/resolve') {
      expect(route.request().method()).toBe('POST');
      expect(route.request().headers()['x-csrf-token']).toBe('mount-isolation-csrf');
      await route.fulfill({ status: host, contentType: 'application/json', body: JSON.stringify({
        contractVersion: '0.1-draft', kind: 'host-error',
        category: host === 401 ? 'unauthenticated' : 'forbidden',
        message: { key: 'kumwe.test/refused', defaultMessage: 'This hosted target was refused.' },
        retryable: false,
      }) });
    } else {
      throw new Error(`Unexpected mount request: ${path}`);
    }
  });
  await page.goto(mountUrl.href);
  await expect(page.locator('[data-studio-launch-status]'))
    .toHaveAttribute('data-studio-launch-state', host === 'php' ? 'ready' : 'failed');
  // Complete the hosted workspace's font loads before measuring standalone network isolation.
  await page.evaluate(async () => { await document.fonts.ready; });
  return requests;
}

/** Use the published deployment fixture with the installed exact release and explicit test-host transport. */
function hostedConfiguration(): StudioHostedDeploymentConfiguration {
  const configuration = JSON.parse(readFileSync(resolve(
    root, 'node_modules/@kumwe/studio-testkit/fixtures/studio-deployment.hosted.example.json',
  ), 'utf8')) as StudioHostedDeploymentConfiguration;
  configuration.mount = '#hosted';
  configuration.release = browserManifest.release;
  configuration.transport.routing = { kind: 'operation-map', endpoints: {
    'authoring/resolve-target': '/host/resolve', 'authoring/start': '/host/start',
  } };
  configuration.transport.authentication = {
    kind: 'same-origin-session', credentials: 'same-origin',
    csrf: { headerName: 'X-CSRF-Token', token: 'mount-isolation-csrf' },
  };
  return configuration;
}

/** Exercise the official local runtime with no transport and retain its final state for comparison. */
async function exerciseLocalStudio(page: Page, requests: string[]): Promise<string> {
  const beforeLocalWork = [...requests];
  // Mount explicitly without configuration, using the same official compiled module App just loaded.
  await page.evaluate(async (url) => {
    const studio: typeof import('@kumwe/studio') = await import(url);
    await studio.mountStudio('#local');
  }, modulePath);
  const local = page.locator('#local > kumwe-studio-standalone');
  await expect(local).toBeVisible();
  const blank = await local.evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson());
  expect(JSON.parse(blank).state.blueprint.roots).toEqual([]);
  await openStudioPanel(local, 'blocks');
  // A portable project must keep the exact source of a built-in starter when imported on another mount.
  await local.locator('button[data-pattern-id="studio.pattern/hero"]').click();
  const project = await local.evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson());
  expect(JSON.parse(project).state.blueprint.roots[0].extensions['studio.pattern/source']).toMatchObject({
    id: 'studio.pattern/hero', version: expect.any(String), revision: expect.any(String),
  });
  const downloadPromise = page.waitForEvent('download');
  await local.evaluate((element) => (element as KumweStudioStandaloneElement).downloadProject());
  const download = await downloadPromise;
  const downloadedPath = await download.path();
  expect(downloadedPath).not.toBeNull();
  expect(readFileSync(downloadedPath!, 'utf8')).toBe(project);
  const intentPromise = page.waitForEvent('download');
  const intent = await local.evaluate((element) => {
    const standalone = element as KumweStudioStandaloneElement;
    standalone.downloadSaveIntent();
    return standalone.exportSaveIntentJson();
  });
  const intentPath = await (await intentPromise).path();
  expect(intentPath).not.toBeNull();
  expect(readFileSync(intentPath!, 'utf8')).toBe(intent);

  await page.evaluate(async (url) => {
    const studio: typeof import('@kumwe/studio') = await import(url);
    await studio.mountStudio('#restored');
  }, modulePath);
  const restored = page.locator('#restored > kumwe-studio-standalone');
  expect(await restored.evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson()))
    .toBe(blank);
  await restored.evaluate((element, json) => (element as KumweStudioStandaloneElement).importProjectJson(json), project);
  expect(await restored.evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson()))
    .toBe(project);
  // Further block edits stay private to the first project.
  await openStudioPanel(local, 'blocks');
  await local.getByRole('complementary', { name: 'Block palette' })
    .getByRole('button', { name: 'Section', exact: true }).click();
  const updated = await local.evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson());
  expect(updated).not.toBe(project);
  expect(await restored.evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson()))
    .toBe(project);
  expect(requests).toEqual(beforeLocalWork);
  return updated;
}

for (const status of [401, 403] as const) {
  /** STUDIO-PROD-010/011/012/015: a configured refusal neither claims nor downgrades a neighboring local mount. */
  test(`the Content launcher isolates a configured ${status} from standalone authoring`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const requests = await openMountDocument(page, hostedConfiguration(), status);
    await expect(page.locator('[data-studio-launch-status]')).toHaveAttribute('data-studio-launch-state', 'failed');
    await expect(page.locator('[data-studio-authoring-fallback-form]')).toBeVisible();
    await expect(page.locator('#hosted kumwe-studio-standalone')).toHaveCount(0);
    await expect(page.locator('#hosted [role="alert"]')).toHaveText('This hosted target was refused.');
    await expect(page.locator('#local > *')).toHaveCount(0);
    await expect(page.locator('#unrelated > *')).toHaveCount(0);
    expect(requests.filter((path) => path.startsWith('/host/'))).toEqual(['/host/resolve']);

    await exerciseLocalStudio(page, requests);
    expect(errors).toEqual([]);
  });
}

/** Give the neighboring target a real optional endpoint so an early catalogue request is detectable. */
function otherTargetConfiguration(): StudioHostedDeploymentConfiguration {
  const configuration = hostedConfiguration();
  configuration.mount = '#local';
  configuration.session.hostCapabilities.ports.push({
    id: 'studio.port/localization', version: '1.0.0', operations: ['studio.operation/localization.messages'],
  });
  const { routing } = configuration.transport;
  if (routing.kind === 'operation-map') {
    routing.endpoints = { ...routing.endpoints, 'localization/messages': '/host/messages' };
  }
  return configuration;
}

for (const kind of ['missing', 'standalone', 'other-target'] as const) {
  /** A Content mount always needs its own hosted configuration; never borrow a local or neighboring target. */
  test(`the Content launcher rejects ${kind} deployment configuration`, async ({ page }) => {
    const configuration = kind === 'missing' ? null : kind === 'standalone' ? {
      kind: 'studio-deployment', contractVersion: '0.1-draft',
      instanceId: 'local-content', mount: '#hosted', release: browserManifest.release,
    } : otherTargetConfiguration();
    const requests = await openMountDocument(page, configuration);
    await expect(page.locator('[data-studio-launch-status]')).toHaveAttribute('data-studio-launch-state', 'failed');
    await expect(page.locator('[data-studio-authoring-fallback-form]')).toBeVisible();
    await expect(page.locator('kumwe-studio-standalone, kumwe-studio-contextual')).toHaveCount(0);
    expect(requests.filter((path) => path.startsWith('/host/') || path === websitePath)).toEqual([]);
  });
}

/** STUDIO-PROD-015: use an actual authenticated session and keep the local project independent across saves. */
test('PHP saves, reopens, previews and publishes a hosted item beside standalone Studio', {
  tag: '@packaged-studio',
}, async ({ page }) => {
  test.slow();
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await signInAdministrator(page, 'en-GB');

  // Acquire a fresh PHP context without starting its session in the original document.
  await page.goto('/administrator/content/new?surface=form');
  const deployment = await page.locator('#kumwe-studio-content-configuration').evaluate((script) =>
    JSON.parse(script.textContent ?? '') as StudioHostedDeploymentConfiguration);
  deployment.mount = '#hosted';
  const { routing } = deployment.transport;
  if (routing.kind !== 'operation-map') throw new Error('Content must declare its PHP operation map.');
  expect(deployment.session.extensions?.['kumwe.app/preview']).toBeDefined();
  expect(routing.endpoints['preview/render']).toBeDefined();

  // Keep the channel and the PHP-issued permissions. Neither can supply an omitted operation.
  const endpoints = { ...routing.endpoints };
  deployment.session.preview.enabled = false;
  delete endpoints['preview/render'];
  delete endpoints['preview/cancel'];
  routing.endpoints = endpoints;
  const capabilities = deployment.session.hostCapabilities;
  capabilities.ports = capabilities.ports.filter((port) => port.id !== 'studio.port/preview');

  const requests = await openMountDocument(page, deployment, 'php');
  const hosted = page.locator('#hosted');
  const blank = hosted.getByRole('radio', { name: /Blank start/u });
  await expect(blank).toBeEnabled();
  const project = await exerciseLocalStudio(page, requests);

  await blank.check();
  await hosted.locator('button.primary').click();
  await expect(page.locator('[data-item-title]')).toBeVisible();
  const shell = hosted.locator('kumwe-studio-contextual');
  await expect(shell).toBeAttached();
  await expect(shell).toBeHidden();
  await openAdvancedStudio(page);
  await expect(shell).toBeVisible();
  await expect(page.locator('[data-studio-preview-region]')).toHaveAttribute('hidden', '');
  await expect(page.locator('[data-studio-preview-action]')).toBeHidden();
  await expect(hosted.locator('kumwe-studio-standalone')).toHaveCount(0);

  const label = (id: string): string => message('en-GB', `core.studio.contextual.${id}`);
  await shell.getByRole('tab', { name: label('mode-model') }).click();
  await shell.getByLabel(label('field-identifier')).fill('summary');
  await shell.getByLabel(label('field-label'), { exact: true }).fill('Summary');
  await shell.getByLabel(label('field-type')).selectOption('string');
  await shell.getByRole('button', { name: label('add-field') }).click();
  await expect(shell.locator('li[data-field-path="summary"]')).toBeVisible();

  // The first type version must own an authored layout, so public rendering has a real binding to resolve.
  await shell.getByRole('tab', { name: label('mode-blueprint') }).click();
  await insertBoundField(shell, 'core/field-text', 'summary');

  const slug = `studio-dual-${Date.now().toString(36)}`;
  const values = { Title: 'Hosted authoring', Slug: slug, Summary: 'Saved by PHP beside a local project.' };
  await shell.getByRole('tab', { name: label('mode-content') }).click();
  for (const [name, value] of Object.entries(values)) {
    await shell.getByRole('textbox', { name, exact: true }).fill(value);
  }
  await shell.getByRole('textbox', { name: 'Summary', exact: true }).press('Tab');

  // The browser projects a bound field locally before the first save, even without a PHP preview port.
  await shell.getByRole('tab', { name: label('mode-blueprint') }).click();
  await openStudioPanel(shell, 'canvas');
  const projected = shell.locator('.canvas-page [data-studio-part="value"]');
  await expect(projected).toBeVisible();
  await expect(projected).toHaveText(values.Summary);
  await shell.getByRole('tab', { name: label('mode-content') }).click();

  for (const outcome of ['save-as-new-type', 'save-item']) {
    const accepted = page.waitForResponse((response) => response.url().endsWith(`${portPath}authoring/${outcome}`));
    await shell.getByRole('button', { name: label(outcome), exact: true }).click();
    if (outcome === 'save-as-new-type') {
      await hosted.locator('[data-studio-save-confirmation-action="confirm"]').click();
    }
    expect((await accepted).status()).toBe(200);
    await expect(page.locator('[data-studio-launch-status]')).toHaveAttribute('data-studio-launch-state', 'saved');
    await expect(shell.locator('.dirty-summary')).toHaveAttribute('data-dirty', String(outcome === 'save-as-new-type'));
  }

  expect(requests.filter((path) => path.startsWith(`${portPath}preview/`))).toEqual([]);
  await expect(page.locator('#unrelated > *')).toHaveCount(0);
  expect(await page.locator('#local > kumwe-studio-standalone')
    .evaluate((element) => (element as KumweStudioStandaloneElement).exportProjectJson())).toBe(project);

  // Follow the saved item's own PHP return path and read a new session, without the static harness.
  await page.unrouteAll({ behavior: 'wait' });
  const render = page.waitForResponse((response) => response.url().endsWith(`${portPath}preview/render`));
  await shell.locator('.contextual-return-button').click();
  await expect(page).toHaveURL(/\/administrator\/content\/[0-9a-f-]{36}\/edit/u);
  const moduleUrl = await page.locator('#kumwe-studio-content').getAttribute('data-studio-module-url');
  expect(moduleUrl).toContain(browserManifest.module.entryPoint);
  await expect(page.locator(`link[rel="modulepreload"][href="${moduleUrl}"]`)).toHaveAttribute('integrity', moduleIntegrity);
  // The new session has the full PHP operation map and previews the accepted revision on load.
  expect(await awaitStudioLaunchSettled(page)).toBe('ready');
  await expect(page.locator('#item-tab-content')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-studio-preview-region]')).toHaveJSProperty('open', true);
  const preview = await render;
  expect(preview.status()).toBe(200);
  expect(preview.request().headers()['x-kumwe-studio-preview-channel']).toMatch(/^channels\/preview-/u);
  await expect(page.locator('[data-studio-preview-status]'))
    .toHaveAttribute('data-studio-preview-state', 'ready', { timeout: 20_000 });
  const frame = await readAcceptedPreview(page);
  expect(frame.markers).toBe(1);
  expect(frame.text).toEqual([values.Summary]);

  await openAdvancedStudio(page);
  const reopened = page.locator('#kumwe-studio-content kumwe-studio-contextual');
  await reopened.getByRole('tab', { name: label('mode-content') }).click();
  for (const [name, value] of Object.entries(values)) {
    await expect(reopened.getByRole('textbox', { name, exact: true })).toHaveValue(value);
  }

  await revealContentControls(page);
  await publishContentDraft(page, (to) => message('en-GB', 'core.administrator.content_form.move_to', { to }));

  // An anonymous visitor receives the published content without Studio or its preview metadata.
  await page.context().clearCookies();
  const response = await page.goto(`/${slug}`);
  expect(response?.status()).toBe(200);
  await expect(page.locator('.studio-preview-field-text')).toHaveText(values.Summary);
  await expect(page.locator('script[src*="studio-browser"], link[href*="studio-browser"], [data-studio-preview-marker]'))
    .toHaveCount(0);
  expect(errors).toEqual([]);
});
