/**
 * Run against an installed documentation profile with the same credentials as the browser journeys.
 * Other profiles ship different pages, so this check runs separately from the shared browser matrix.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium, expect } from '@playwright/test';

const profile = new URL('../resources/demo/content/documentation.json', import.meta.url);
const { content } = JSON.parse(readFileSync(profile, 'utf8'));
const paths = new Set(content.map((item) => item.canonical_path));
assert.ok(paths.size >= 28 && paths.has('/') && paths.size === content.length, 'Expected all 28 distinct documentation pages.');

const baseURL = process.env.KUMWE_BROWSER_BASE_URL ?? 'http://127.0.0.1:8080';
const editDisposable = process.argv.includes('--edit-disposable');
if (editDisposable && !['localhost', '127.0.0.1', '[::1]'].includes(new URL(baseURL).hostname)) {
  throw new Error('Editing requires a disposable documentation installation on loopback.');
}
const email = process.env.KUMWE_BROWSER_ADMIN_EMAIL;
const password = process.env.KUMWE_BROWSER_ADMIN_PASSWORD;
if (!email || !password) throw new Error('Set KUMWE_BROWSER_ADMIN_EMAIL and KUMWE_BROWSER_ADMIN_PASSWORD.');

async function workspace(page) {
  await expect(page.locator('[data-studio-launch-status]')).toHaveAttribute(
    'data-studio-launch-state', 'ready', { timeout: 30_000 },
  );
  await expect(page.locator('#item-tab-fields, #item-fields')).toHaveCount(0);
  const open = page.locator('[data-open-studio]');
  if (await open.isVisible()) await open.click();
  const editor = page.locator('[data-studio-fullscreen] kumwe-studio-contextual .contextual-workspace');
  await expect(editor).toHaveAttribute('data-start', 'existing');
  await expect(editor).toHaveAttribute('data-presentation', 'fullscreen');
  await expect(editor.locator('[data-dynamic-content]')).toBeVisible();
  await expect(editor.locator('.canvas-page [data-studio-node]').first()).toBeVisible();
  return editor;
}

/** Change the homepage layout and the first FAQ answer through Studio's own controls. */
async function editAndVerify(page, { slug, canonical_path: path, data }) {
  const home = slug === 'welcome';
  const title = home ? 'Welcome from Studio' : 'What can I edit in Studio?';
  const answer = 'You can edit this answer in Studio.';
  const shell = page.locator('kumwe-studio-contextual');
  const design = page.url();
  if (home) {
    const heading = shell.locator('aside.outline .map-row[data-node-id="page/heading/data_heading"] button.outline-entry');
    await heading.press('Space');
    await shell.locator('aside.outline button.outline-move-up').click();
    await heading.click();
    const text = shell.locator('aside.inspector [data-scalar-key="port:text"] input');
    await expect(text).toHaveValue(data.heading);
    await text.fill(title);
    await text.blur();
  }

  await shell.locator('[data-dynamic-content]').click();
  if (home) {
    // A linked block and Studio's value controls must share one unsaved entry.
    await expect(shell.locator('[data-field-path="data_heading"] input').first()).toHaveValue(title);
    const destination = shell.locator('[data-field-path="data_primary_action.url"] input').first();
    await expect(destination).toHaveValue(data.primary_action.url);
    await destination.fill('/start-here/faq');
    await destination.blur();
  } else {
    const question = shell.locator('[data-field-path="data_items.item-1.question"] input').first();
    await expect(question).toHaveValue(data.items[0].question);
    await question.fill(title);
    await question.blur();
    const prose = shell.locator('[data-field-path="data_items.item-1.body"] [contenteditable=true]').first();
    await prose.press('Home');
    await page.keyboard.type(answer + ' ');
    await prose.blur();
  }
  await shell.locator('[data-dynamic-back]').click();
  await expect(page.locator('[data-studio-fullscreen] [data-dynamic-content]')).toBeVisible();
  const canvas = shell.locator('.canvas-page');
  await expect(canvas).toContainText(title);

  await shell.getByRole('button', { name: 'Save item', exact: true }).click();
  const saved = page.locator('[data-studio-launch-state="saved"]');
  const confirm = page.locator('[data-studio-save-confirmation-action="confirm"]:visible');
  await saved.or(confirm).first().waitFor({ state: 'attached' });
  if (await confirm.isVisible()) await confirm.click();
  await expect(saved).toBeAttached({ timeout: 20_000 });

  async function verifyChanges(surface) {
    await expect(surface).toContainText(title);
    if (home) {
      await expect(surface).toContainText(data.eyebrow);
      const text = await surface.textContent();
      assert.ok(text.indexOf(title) < text.indexOf(data.eyebrow), 'The heading should precede the badge.');
    } else {
      await expect(surface).toContainText(answer);
    }
  }

  await shell.locator('.contextual-return-button').click();
  await page.locator('[data-item-preview]').click();
  await expect(page.locator('[data-studio-preview-status]')).toHaveAttribute(
    'data-studio-preview-state', 'ready', { timeout: 20_000 },
  );
  const preview = page.frameLocator('iframe[data-studio-contextual-preview]');
  await expect(preview.locator('script[type="module"], [data-site-edit-page]')).toHaveCount(0);
  await verifyChanges(preview.locator('body'));
  await page.goto(design);
  await verifyChanges((await workspace(page)).locator('.canvas-page'));
  await page.goto(path);
  await verifyChanges(page.locator('main'));
  if (home) {
    await expect(page.locator('main').getByRole('link', { name: data.primary_action.label, exact: true }))
      .toHaveAttribute('href', '/start-here/faq');
  }
  console.log(`${path} saved and verified in preview, reopened Studio and on the website.`);
}

const browser = await chromium.launch({ executablePath: process.env.KUMWE_BROWSER_CHROMIUM });
try {
  const page = await browser.newPage({ baseURL, locale: 'en-NA', viewport: { width: 1440, height: 960 } });
  const edit = page.locator('[data-site-edit-page]');
  let lookups = 0;
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/administrator/content/edit-link') lookups++;
  });
  await page.goto('/');
  assert.equal(lookups, 0, 'An anonymous visit should not need an administrator request.');
  await expect(edit).toHaveCount(0);

  await page.goto('/administrator/login');
  await page.getByLabel('Email address').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in to Kumwe' }).click();
  await page.waitForURL('/administrator');

  const entries = new Set();
  const editTargets = new Set(['welcome', 'faq']);
  for (const item of content) {
    const { canonical_path: path, slug } = item;
    const response = await page.goto(path);
    assert.equal(response?.status(), 200, path);
    assert.equal(new URL(page.url()).pathname, path);
    // The installer assigns real entry IDs. Read the one the public renderer bound to this page.
    const stylesheet = await page.locator('link[data-studio-composition]').getAttribute('href');
    const id = new URL(stylesheet, baseURL).searchParams.get('entry');
    assert.ok(id && !entries.has(id), `Missing or duplicate entry on ${path}`);
    entries.add(id);
    const published = await page.locator('main [data-studio-node]').evaluateAll(
      (nodes) => nodes.map((node) => node.dataset.studioNode),
    );
    assert.ok(published.length > 0, `Missing published blocks on ${path}`);

    const target = `/administrator/content/${id}/edit?surface=studio`;
    await expect(edit).toHaveAccessibleName('Edit Page');
    await expect(edit).toHaveAttribute('href', target);
    await edit.click();
    await expect(page).toHaveURL(new URL(target, baseURL).href);
    await expect(page.locator('[data-slug-input]')).toHaveValue(slug);
    const editor = await workspace(page);
    const blocks = editor.locator('.canvas-page [data-studio-node]');
    const opened = await blocks.evaluateAll((nodes) => nodes.map((node) => node.dataset.studioNode));
    assert.deepEqual(opened, published, `Studio must open the published layout of ${path}`);
    console.log(`${path} opened in Studio with ${published.length} blocks.`);
    if (editDisposable && editTargets.delete(slug)) await editAndVerify(page, item);
  }
  if (editDisposable) assert.equal(editTargets.size, 0, 'Both disposable edit targets must be present.');
  console.log(`Verified Edit Page and Studio for all ${entries.size} documentation pages.`);
} finally {
  await browser.close();
}
