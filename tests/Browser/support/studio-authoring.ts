import { expect, type Locator, type Page } from '@playwright/test';

/** The settled outcomes of the Studio launch on a Content editor page. */
export type StudioLaunchOutcome = 'deferred' | 'ready' | 'failed' | 'error' | 'saved' | 'fallback';

/**
 * Wait until the Content editor's Studio launch has settled and answer how.
 *
 * A page without the launch region carries the structured-editor fallback notice instead; a page with
 * it moves the status from `pending` either to `deferred` (the form is in front and Studio waits for
 * the toggle) or through `loading` to `ready`, `failed` or `error`. Asserting layout or accessibility
 * before that point measures whichever surface the race has reached.
 */
export async function awaitStudioLaunchSettled(page: Page): Promise<StudioLaunchOutcome> {
  if ((await page.locator('[data-studio-authoring-fallback]').count()) > 0) {
    return 'fallback';
  }
  const status = page.locator('[data-studio-launch-status]');
  await expect(status).toHaveAttribute('data-studio-launch-state', /^(deferred|ready|failed|error|saved)$/u, {
    timeout: 30_000,
  });
  const state = await status.getAttribute('data-studio-launch-state');
  if (state === 'deferred' || state === 'ready' || state === 'failed' || state === 'error' || state === 'saved') {
    return state;
  }
  throw new Error(`The Studio launch settled with the unexpected state "${state ?? 'null'}".`);
}

/** An isolation fixture can include other Studio instances beside the Content editor. */
const CONTENT_WORKSPACE = '[data-studio-authoring-region] kumwe-studio-contextual .contextual-workspace';

/** The chooser stays in Content. Once a start is selected, wide canvases take over the viewport. */
export async function expectStudioWorkspace(page: Page): Promise<'inline' | 'fullscreen'> {
  const narrow = await page.evaluate(() => matchMedia('(max-width: 50rem)').matches);
  const presentation = narrow ? 'inline' : 'fullscreen';
  await expect(page.locator(CONTENT_WORKSPACE)).toHaveAttribute('data-presentation', presentation, { timeout: 30_000 });
  return presentation;
}

/** Advanced authoring remains available under Options for reusable models and templates. */
export async function openAdvancedStudio(page: Page): Promise<void> {
  await page.locator('#item-tab-options').click();
  await page.locator('[data-open-advanced]').click();
  await expectStudioWorkspace(page);
}

/** Switch from either builder presentation to the item, including after an accepted save. */
export async function revealContentControls(page: Page): Promise<void> {
  const desk = page.locator('[data-content-desk]');
  const back = page.locator('[data-studio-authoring-region] .contextual-return-button');
  await expect(desk.locator('input[data-item-title]:visible').or(back.filter({ visible: true })).first()).toBeVisible({ timeout: 30_000 });
  if (await back.isVisible()) await back.click();
  await expect(desk).toBeVisible({ timeout: 30_000 });
}

export async function openStructuredEditor(page: Page): Promise<void> {
  await revealContentControls(page);
  await page.locator('#item-tab-options').click();
  await page.locator('[data-open-structured]').click();
}

/** Each transition redirects to a fresh Edit page. Open the new revision's publishing panel. */
export async function publishContentDraft(
  page: Page,
  moveTo: (state: string) => string = (state) => `Move to ${state}`,
): Promise<void> {
  for (const state of ['Review', 'Published']) {
    await page.locator('#item-tab-publishing').click();
    await page.getByRole('button', { name: moveTo(state) }).click();
    await expect(page.locator('.workflow-state h2')).toHaveText(state);
    await revealContentControls(page);
  }
}

/** The attribute a keyboard walk uses to address the focused element through open shadow roots. */
const FOCUS_MARKER = 'data-kumwe-focus-stop';

/** One stop of a keyboard walk: the element holding focus, its accessible role and name, and its place. */
export interface FocusStop {
  /** The focused element, addressable for visibility, state and accessible-name assertions. */
  readonly locator: Locator;
  /** The ARIA role the accessibility tree reports for it. */
  readonly role: string;
  /** The accessible name the accessibility tree reports for it. */
  readonly name: string;
  /** Its top and left edges in page coordinates, for reading-order assertions. */
  readonly top: number;
  readonly left: number;
  readonly right: number;
}

/**
 * Measure viewport intersection through scrolling ancestors and open shadow hosts.
 *
 * A fresh IntersectionObserver for every Tab stop costs about half a second in WebKit. A long keyboard
 * walk then exhausts its budget while every control remains visible. Read the settled layout instead;
 * the caller still polls after native focus scrolling, and never scrolls a control on the test's behalf.
 * Slot distribution, positioned controls, transforms and shaped clipping retain the native observer.
 */
export function hasViewportIntersection(element: Element): boolean | null {
  const bounds = element.getBoundingClientRect();
  let left = Math.max(0, bounds.left);
  let top = Math.max(0, bounds.top);
  let right = Math.min(window.innerWidth, bounds.right);
  let bottom = Math.min(window.innerHeight, bounds.bottom);
  let ancestor: Element | null = element;
  while (ancestor !== null) {
    const style = getComputedStyle(ancestor);
    if (ancestor.assignedSlot !== null || style.position === 'absolute' || style.position === 'fixed'
      || style.transform !== 'none' || style.perspective !== 'none' || style.clipPath !== 'none'
      || style.clip !== 'auto' || (style.translate && style.translate !== 'none')
      || (style.rotate && style.rotate !== 'none') || (style.scale && style.scale !== 'none')
      || (style.zoom && !['1', 'normal', '100%'].includes(style.zoom))) return null;
    if (ancestor !== element) {
      const paintContained = /(?:^|\s)(?:paint|strict|content)(?:\s|$)/u.test(style.contain);
      const rootStyle = ancestor === document.body ? getComputedStyle(document.documentElement) : null;
      // Observers differ on body clipping when root overflow prevents viewport propagation.
      if (rootStyle !== null && (rootStyle.overflowX !== 'visible' || rootStyle.overflowY !== 'visible')
        && (style.overflowX !== 'visible' || style.overflowY !== 'visible')) return null;
      // Root overflow, and body overflow propagated through a visible root, clip the viewport above.
      const viewportOverflow = ancestor === document.documentElement
        || (rootStyle?.overflowX === 'visible' && rootStyle.overflowY === 'visible');
      if (viewportOverflow && paintContained) return null;
      const clipX = paintContained || (!viewportOverflow && style.overflowX !== 'visible');
      const clipY = paintContained || (!viewportOverflow && style.overflowY !== 'visible');
      if (clipX || clipY) {
        // Boxless/inline ancestors do not supply this rectangle; overflow clips may also be expanded.
        if (style.display === 'contents' || style.display === 'inline'
          || (style.overflowClipMargin && style.overflowClipMargin !== '0px')) return null;
        const clip = ancestor.getBoundingClientRect();
        const clipLeft = clip.left + ancestor.clientLeft;
        const clipTop = clip.top + ancestor.clientTop;
        if (clipX) {
          left = Math.max(left, clipLeft);
          right = Math.min(right, clipLeft + ancestor.clientWidth);
        }
        if (clipY) {
          top = Math.max(top, clipTop);
          bottom = Math.min(bottom, clipTop + ancestor.clientHeight);
        }
      }
    }
    const root = ancestor.getRootNode();
    ancestor = ancestor.parentElement ?? (root instanceof ShadowRoot ? root.host : null);
  }
  return right > left && bottom > top;
}

/**
 * Describe the element that holds keyboard focus now, following focus into open shadow roots.
 *
 * Studio renders its shell in shadow DOM, so `document.activeElement` names only the host element. The
 * focused element is marked with the walk's own sequence number, so each stop stays addressable after focus
 * moves on, and its role and name are read from the accessibility tree rather than from markup, because that
 * is what an assistive technology announces. A stop must be visible, inside the viewport, and carry a
 * non-empty accessible name.
 */
export async function focusStop(page: Page, viewportTimeout?: number): Promise<FocusStop> {
  const place = await page.evaluate((marker) => {
    const holder = window as Window & { kumweFocusStops?: number };
    let element: Element | null = document.activeElement;
    while (element?.shadowRoot?.activeElement) element = element.shadowRoot.activeElement;
    if (element === null || element === document.body || element === document.documentElement) return null;
    holder.kumweFocusStops = (holder.kumweFocusStops ?? 0) + 1;
    element.setAttribute(marker, String(holder.kumweFocusStops));
    const bounds = element.getBoundingClientRect();

    return {
      stop: holder.kumweFocusStops,
      top: bounds.top + window.scrollY,
      left: bounds.left + window.scrollX,
      right: bounds.right + window.scrollX,
    };
  }, FOCUS_MARKER);
  expect(place, 'Keyboard focus must rest on a control, never on the document itself.').not.toBeNull();
  const locator = page.locator(`[${FOCUS_MARKER}="${String(place?.stop ?? 0)}"]`);
  await expect(locator).toHaveCount(1);
  await expect(locator, 'A focused control must be visible.').toBeVisible();
  const viewportMessage = 'A focused control must be scrolled into the viewport.';
  await expect.poll(async () => {
    const intersection = await locator.evaluate(hasViewportIntersection);
    if (intersection !== null) return intersection;
    await expect(locator, viewportMessage).toBeInViewport({ timeout: viewportTimeout });
    return true;
  }, { message: viewportMessage, timeout: viewportTimeout }).toBe(true);
  const snapshot = await locator.ariaSnapshot();
  const announced = /^- ([\w-]+)(?: "((?:[^"\\]|\\.)*)")?/u.exec(snapshot.trim());
  const role = announced?.[1] ?? '';
  const name = (announced?.[2] ?? '').replaceAll('\\"', '"');
  expect(name, `The focused ${role || 'element'} must carry an accessible name: ${snapshot}`).not.toBe('');

  return { locator, role, name, top: place?.top ?? 0, left: place?.left ?? 0, right: place?.right ?? 0 };
}

/**
 * Press one key until focus reaches a stop the predicate accepts, and answer every stop on the way.
 *
 * Each intermediate stop is held to the same visibility and naming obligations as the one sought, so a
 * walk proves the whole sequence an editor tabs through, not only its destination.
 */
export async function tabUntil(
  page: Page,
  accept: (stop: FocusStop) => boolean | Promise<boolean>,
  limit = 60,
  key: 'Tab' | 'Shift+Tab' = 'Tab',
): Promise<FocusStop[]> {
  const stops: FocusStop[] = [];
  for (let index = 0; index < limit; index += 1) {
    await page.keyboard.press(key);
    const stop = await focusStop(page);
    stops.push(stop);
    if (await accept(stop)) return stops;
  }
  throw new Error(`No focus stop matched within ${limit} presses of ${key}: ${
    stops.map(({ role, name }) => `${role} "${name}"`).join(' -> ')}`);
}

/** Press Tab a fixed number of times and answer each stop, in order. */
export async function tabStops(page: Page, count: number, key: 'Tab' | 'Shift+Tab' = 'Tab'): Promise<FocusStop[]> {
  const stops: FocusStop[] = [];
  for (let index = 0; index < count; index += 1) {
    await page.keyboard.press(key);
    stops.push(await focusStop(page));
  }

  return stops;
}

/** Follow the focus handed off by the chooser, including the first control inside fullscreen Studio. */
export async function studioHeaderStops(page: Page, _toggle: string, _heading: string): Promise<FocusStop[]> {
  await expectStudioWorkspace(page);
  await expect(page.locator('[data-studio-authoring-region] .contextual-return-button')).toBeFocused();
  return [await focusStop(page), ...await tabStops(page, 8)];
}

/**
 * Read the same-origin, scriptless PHP preview from its parent. A frame locator would require
 * Playwright to execute a selector inside the sandbox, which can stall in Firefox.
 */
export async function readAcceptedPreview(page: Page) {
  const frame = page.locator('iframe[data-studio-contextual-preview]');
  await expect(frame).toBeVisible();
  await expect(frame).toHaveAttribute('sandbox', 'allow-same-origin');
  return frame.evaluate((element: HTMLIFrameElement) => {
    const doc = element.contentDocument;
    if (!doc?.querySelector('[data-kis-surface="core.administrator.content-editor"]')) {
      throw new Error('The accepted Content preview is unavailable.');
    }
    const values = (selector: string) => Array.from(doc.querySelectorAll<HTMLElement>(selector), (field) => {
      const rect = field.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0 || doc.defaultView?.getComputedStyle(field).visibility !== 'visible') {
        throw new Error('Hidden preview output for ' + selector);
      }
      return field.textContent?.trim() ?? '';
    });
    return {
      markers: doc.querySelectorAll('[data-studio-preview-marker]').length,
      text: values('.studio-preview-field-text'),
      integers: values('.studio-preview-field-integer'),
      booleans: values('.studio-preview-field-boolean'),
      grids: values('.studio-preview-extension-grid'),
    };
  });
}
