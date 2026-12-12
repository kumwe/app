import { expect, type Locator } from '@playwright/test';
import { interfaceLocales, message, type InterfaceLocale } from './interface-catalogue';

function studioLocale(locale: string): InterfaceLocale {
  const supported = interfaceLocales.find((candidate) => candidate === locale);
  if (supported === undefined) throw new Error(`Unsupported Studio journey locale: ${locale}`);
  return supported;
}

/** Open a workspace pane through the narrow sheet switcher or the wide Outline and Inspector controls. */
export async function openStudioPanel(
  shell: Locator,
  panel: 'canvas' | 'blocks' | 'outline' | 'inspector',
  locale = 'en-GB',
): Promise<void> {
  const selectedLocale = studioLocale(locale);
  const navigation = shell.getByRole('navigation', {
    name: message(selectedLocale, 'core.studio.shell.workspace-panels'),
    includeHidden: true,
  });
  await expect(navigation).toBeAttached();
  if (!await navigation.isVisible()) {
    const inspector = shell.locator('aside.inspector');
    if (panel === 'inspector') {
      if (!await inspector.isVisible()) await shell.locator('button.outline-edit').click();
      await expect(inspector).toBeVisible();
    } else if (panel === 'outline' || panel === 'blocks') {
      if (await inspector.isVisible()) await inspector.locator('button.panel-back').click();
      await expect(shell.locator('aside.outline')).toBeVisible();
      if (panel === 'blocks') {
        const toggle = shell.locator('button.add-blocks-toggle');
        if (await toggle.getAttribute('aria-expanded') === 'false') await toggle.click();
        await expect(shell.locator('aside.library')).toBeVisible();
      }
    }
    return;
  }
  const labels = {
    canvas: 'canvas-pane',
    blocks: 'palette-heading',
    outline: 'outline-heading',
    inspector: 'inspector-heading',
  } as const;
  const button = navigation.getByRole('button', {
    name: message(selectedLocale, `core.studio.shell.${labels[panel]}`),
    exact: true,
  });
  if (await button.getAttribute('aria-pressed') !== 'true') await button.click();
  await expect(button).toHaveAttribute('aria-pressed', 'true');
}

/** Preset cards share the list with definitions, so the DOM position is not a catalogue index. */
export async function blockPaletteButton(shell: Locator, type: string, locale = 'en-GB'): Promise<Locator> {
  await openStudioPanel(shell, 'blocks', locale);
  const palette = shell.getByRole('complementary', {
    name: message(studioLocale(locale), 'core.studio.shell.palette-label'),
  });
  const button = palette.locator(`button[data-block-type="${type}"]`);
  await expect(button, `Block ${type} must be present in the admitted authoring catalogue.`).toBeVisible();
  return button;
}

/** Use Add to page so a selected container cannot redirect insertion into a slot. */
export async function insertStudioRoot(shell: Locator, type: string, locale = 'en-GB'): Promise<void> {
  await openStudioPanel(shell, 'outline', locale);
  await shell.locator('button.outline-add-page').click();
  const block = await blockPaletteButton(shell, type, locale);
  await block.click();
}

/** Bind a new page-level block to an existing Entry field through the Inspector's picker. */
export async function insertBoundField(shell: Locator, type: string, field: string, locale = 'en-GB'): Promise<void> {
  await insertStudioRoot(shell, type, locale);
  await openStudioAdvanced(shell, locale);
  const inspector = shell.getByRole('complementary', {
    name: message(studioLocale(locale), 'core.studio.shell.inspector-heading'),
  });
  const path = JSON.stringify([field]);
  const binding = inspector.locator('select', { has: shell.page().locator(`option[value='${path}']`) });
  await binding.selectOption(path);
  await expect(binding).toHaveValue(path);
}

/** Advanced JSON editing is an explicit disclosure inside the Inspector. */
export async function openStudioAdvanced(shell: Locator, locale = 'en-GB'): Promise<void> {
  await openStudioPanel(shell, 'inspector', locale);
  const advanced = shell.locator('details.inspector-advanced');
  if (await advanced.getAttribute('open') === null) {
    await advanced.locator('summary').getByText(
      message(studioLocale(locale), 'core.studio.shell.inspector-advanced'), { exact: true },
    ).click();
  }
  await expect(advanced).toHaveAttribute('open', '');
}
