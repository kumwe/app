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

const canvas = 'iframe[data-studio-canvas]';
const article = 'main article.studio-page';

async function workspace(page) {
  await expect(page.locator('[data-studio-launch-status]')).toHaveAttribute(
    'data-studio-launch-state', 'ready', { timeout: 30_000 },
  );
  await expect(page.locator('#item-tab-fields, #item-fields')).toHaveCount(0);
  const open = page.locator('[data-open-studio]');
  if (await open.isVisible()) await open.click();
  const shell = page.locator('[data-studio-fullscreen] kumwe-studio-contextual');
  const editor = shell.locator('.contextual-workspace');
  await expect(editor).toHaveAttribute('data-start', 'existing');
  await expect(editor).toHaveAttribute('data-presentation', 'fullscreen');
  await expect(editor.locator('[data-dynamic-content]')).toBeVisible();
  await expect(shell.frameLocator(canvas).locator(article)).toBeVisible({ timeout: 30_000 });
  return shell;
}

/** Measure inside the page. The outer editor can scale its iframe to leave room for the inspector. */
function presentation(surface) {
  return surface.locator('body').evaluate(async () => {
    await document.fonts.ready;
    const elements = document.querySelectorAll(
      'body, .site-header, .site-brand, .site-navigation, .site-footer, main article.studio-page, '
      + '[data-studio-node], h1, h2, h3, img, p, summary, a',
    );
    return Array.from(elements, (element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        tag: element.tagName,
        node: element.dataset.studioNode,
        href: element.getAttribute('href'),
        image: element.getAttribute('src'),
        text: element.matches('h1, h2, h3, p, summary, a') ? element.textContent : undefined,
        rectangle: [x, y, width, height].map(Math.round),
        font: [style.fontFamily, style.fontSize, style.fontWeight, style.lineHeight, style.letterSpacing],
        colours: [style.color, style.backgroundColor],
        decoration: style.textDecorationLine,
        padding: style.padding,
        gap: style.gap,
      };
    });
  });
}

/** Compare the first screen in the same Chromium session, without committing machine-specific baselines. */
async function comparePixels(element, visitor, width) {
  const bounds = await element.boundingBox();
  assert.equal(bounds?.width, width, 'The wide test workspace must fit the canvas at its native scale.');
  const clip = { x: 0, y: 0, width, height: 700 };
  const captures = await Promise.all([
    visitor.screenshot({ clip }),
    element.page().screenshot({
      clip: { ...clip, x: Math.round(bounds.x), y: Math.round(bounds.y) },
      style: '.preview-canvas-overlay { visibility: hidden !important; }',
    }),
  ]);
  const difference = await visitor.evaluate(async (images) => {
    const [site, editor] = await Promise.all(images.map(async (png) => {
      const bitmap = await createImageBitmap(new Blob([Uint8Array.fromBase64(png)], { type: 'image/png' }));
      const { width, height } = bitmap;
      const context = new OffscreenCanvas(width, height).getContext('2d');
      context.drawImage(bitmap, 0, 0);
      return context.getImageData(0, 0, width, height).data;
    }));
    if (site.length !== editor.length) return 1;
    let changed = 0;
    for (let i = 0; i < site.length; i += 4) {
      // Ignore the minor channel variation from rasterizing an iframe at a fractional pane offset.
      if (Math.abs(site[i] - editor[i]) > 20 || Math.abs(site[i + 1] - editor[i + 1]) > 20
        || Math.abs(site[i + 2] - editor[i + 2]) > 20) changed++;
    }
    return changed / (site.length / 4);
  }, captures.map((png) => png.toString('base64')));
  assert.ok(difference <= 0.003, `/content at ${width}px diverged on ${(difference * 100).toFixed(2)}% of pixels.`);
}

/** Compare the current canvas with an independent signed-out visit, including the shared website frame. */
async function comparePage(shell, visitor, path, width) {
  const frame = shell.frameLocator(canvas);
  const element = shell.locator(canvas);
  await expect(element).toHaveAttribute('width', String(width), { timeout: 30_000 });
  await expect(shell.locator('.preview-region')).toHaveAttribute('data-preview-state', 'current', { timeout: 30_000 });
  await expect(frame.locator('script[type="module"], [data-site-edit-page]')).toHaveCount(0);
  // The iframe stretches to fit the whole page. Its initial height remains the site's 100vh reference.
  const viewport = await element.evaluate((iframe) => ({
    width: iframe.contentWindow.innerWidth,
    height: Number(iframe.height),
  }));
  assert.equal(viewport.width, width);
  await visitor.setViewportSize(viewport);
  const [actual, expected] = await Promise.all([presentation(frame), presentation(visitor)]);
  assert.equal(actual.length, expected.length, `${path} at ${width}px is missing site elements.`);
  actual.forEach((entry, index) => {
    const key = expected[index].node ?? expected[index].tag;
    assert.deepEqual(entry, expected[index], `${path} at ${width}px differs at ${key} (element ${index}).`);
  });
  if (path === '/content') {
    const heading = frame.locator('main h1');
    const lines = await heading.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getClientRects().length;
    });
    assert.ok(lines > 1, 'The Content heading should wrap within the website reading width.');
    await expect(frame.locator('main p a[href="/content/pages"]')).toHaveText('Pages and publishing');
    await comparePixels(element, visitor, width);
  }
}

/** Change the homepage layout and the first FAQ answer through Studio's own controls. */
async function editAndVerify(page, visitor, { slug, canonical_path: path, data }) {
  const home = slug === 'welcome';
  const title = home ? 'Welcome from Studio' : 'What can I edit in Studio?';
  const answer = 'You can edit this answer in Studio.';
  const shell = page.locator('kumwe-studio-contextual');
  const draft = shell.frameLocator(canvas).locator(article);
  const design = page.url();
  if (home) {
    const heading = shell.locator('aside.outline .map-row[data-node-id="page/heading/data_heading"] button.outline-entry');
    await heading.press('Space');
    await shell.locator('aside.outline button.outline-move-up').click();
    await expect(draft.locator('[data-studio-block="heading"] + [data-studio-block="badge"]'))
      .toContainText(data.eyebrow, { timeout: 20_000 });
    const overlay = shell.locator('.preview-canvas-region[data-node-id="page/heading/data_heading"]');
    await overlay.click();
    await expect(overlay).toHaveAttribute('data-selected', 'true');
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
  await expect(draft).toContainText(title, { timeout: 20_000 });
  if (home) {
    await expect(draft.locator('a[data-studio-part="action"]').first()).toHaveAttribute('href', '/start-here/faq');
  } else {
    await expect(draft).toContainText(answer);
  }
  await visitor.reload();
  await expect(visitor.locator('main')).toContainText(home ? data.heading : data.items[0].question);
  await expect(visitor.locator('main')).not.toContainText(title);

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
  await verifyChanges((await workspace(page)).frameLocator(canvas).locator(article));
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
  const options = { baseURL, locale: 'en-NA', reducedMotion: 'reduce' };
  const page = await browser.newPage({ ...options, viewport: { width: 2160, height: 1200 } });
  const visitor = await browser.newPage(options);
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
    const shell = await workspace(page);
    const blocks = shell.frameLocator(canvas).locator(`${article} [data-studio-node]`);
    const opened = await blocks.evaluateAll((nodes) => nodes.map((node) => node.dataset.studioNode));
    assert.deepEqual(opened, published, `Studio must open the published layout of ${path}`);
    await visitor.goto(path);
    await comparePage(shell, visitor, path, 1440);
    if (path === '/content') {
      for (const [id, width] of [['medium', 768], ['compact', 360]]) {
        await shell.locator(`.viewport-switcher [data-viewport-id="${id}"]`).click();
        await comparePage(shell, visitor, path, width);
      }
    }
    console.log(`${path} matched the published presentation in Studio with ${published.length} blocks.`);
    if (editDisposable && editTargets.delete(slug)) await editAndVerify(page, visitor, item);
  }
  if (editDisposable) assert.equal(editTargets.size, 0, 'Both disposable edit targets must be present.');
  console.log(`Verified Edit Page and Studio for all ${entries.size} documentation pages.`);
} finally {
  await browser.close();
}
