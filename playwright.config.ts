import { existsSync, readFileSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';
import { parseBrowserMatrix } from './tests/Browser/manifest.mjs';

/**
 * The browser matrix has two axes: the device a page is drawn on, and the language it is drawn in.
 *
 * The device axis existed from the start. The language axis is here because a right-to-left page
 * compared against a left-to-right baseline proves nothing: the two are meant to differ, so such a
 * comparison is either a false failure or a green run that checked nothing. Baselines are stored per
 * project and the project name carries the locale, which gives `he` and `ar` a place of their own to
 * be compared against rather than a shared one they would always disagree with.
 *
 * The source-language projects keep their original names, because their committed baselines are
 * filed under those names and renaming a project would silently orphan every one of them.
 */
const rightToLeftSpec = /right-to-left\.spec\.ts/;

/** The bounded cross-engine proof used where full mobile emulation is not portable to Firefox. */
const breadthSpec = /nightly-browser-breadth\.spec\.ts/;

/**
 * The browser matrix is defined once, in tests/Browser/projects.json, because two languages read it.
 *
 * This file builds its projects from that manifest and tests/Support/prepare-browser-contribution.php
 * seeds its fixtures from the same file, so a project cannot exist in one and be missing from the other.
 * It used to be possible: the maker-checker journey needs an approval identity per project, the seeder
 * named its projects in PHP, and nothing connected the two — two projects silently shared one account,
 * and because TOTP enrollment cannot be repeated the second met a refusal that surfaced only as a
 * ninety-second timeout. Deriving both from one file is what makes that unrepresentable rather than
 * merely tested for.
 */
const matrixUrl = new URL('./tests/Browser/projects.json', import.meta.url);
const matrix = parseBrowserMatrix(readFileSync(matrixUrl, 'utf8'), 'tests/Browser/projects.json');
const studioTargets = new URL('./storage/tmp/browser-studio-targets.json', import.meta.url);

/** Emulation and comparison options per project; the manifest decides which projects exist. */
const projectOptions: Record<string, Record<string, unknown>> = {
  'desktop-chromium': { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 960 } },
  'mobile-chromium': { ...devices['Pixel 7'] },
  'desktop-chromium-he': { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 960 }, locale: 'he-IL' },
  'desktop-chromium-ar': { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 960 }, locale: 'ar-EG' },
  'mobile-chromium-he': { ...devices['Pixel 7'], locale: 'he-IL' },
  'mobile-chromium-ar': { ...devices['Pixel 7'], locale: 'ar-EG' },
  // `ignoreSnapshots` on the breadth projects is deliberate and is not a weakening: a pixel baseline
  // belongs to the browser that recorded it, so comparing a Firefox or WebKit render against a Chromium
  // baseline reports font hinting rather than the product. Behaviour and accessibility are asserted
  // identically on all three engines; only the pixel comparison stays with the browser that owns them.
  'desktop-firefox': { ...devices['Desktop Firefox'], viewport: { width: 1440, height: 960 } },
  // Playwright does not support `isMobile` in Firefox. This project therefore proves the responsive
  // mobile viewport and touch-input contract at the same 412 x 915 CSS-pixel envelope as Pixel 7,
  // without claiming Firefox applied mobile meta-viewport emulation that it cannot provide.
  'mobile-firefox': {
    ...devices['Desktop Firefox'],
    viewport: { width: 412, height: 915 },
    screen: { width: 412, height: 915 },
    hasTouch: true,
  },
  'desktop-webkit': { ...devices['Desktop Safari'], viewport: { width: 1440, height: 960 } },
  'mobile-webkit': {
    ...devices['iPhone 15'],
    viewport: { width: 412, height: 915 },
    screen: { width: 412, height: 915 },
  },
};

const snapshotIgnoringProjects = new Set([
  'desktop-firefox',
  'mobile-firefox',
  'desktop-webkit',
  'mobile-webkit',
]);

/**
 * Answer the emulation a project runs under, or refuse a project nothing describes.
 *
 * Falling back to an empty option set was the one way deriving the matrix from the manifest could still
 * be silently wrong: a name the table does not know would have run with no emulation at all, so a mobile
 * project would assert its touch targets and overflow against a desktop render and pass. A project that
 * exists must be described, or the run stops here rather than reporting a green lie.
 *
 * @param   name  Project name taken from the manifest.
 *
 * @returns The emulation and comparison options for that project.
 */
function emulationFor(name: string): Record<string, unknown> {
  const options = projectOptions[name];
  if (options === undefined) {
    throw new Error(
      `tests/Browser/projects.json declares "${name}", which playwright.config.ts has no emulation for. `
      + 'Add its options beside the others; a project with none would run unemulated and assert against '
      + 'the wrong render.',
    );
  }

  return options;
}

export default defineConfig({
  testDir: './tests/Browser',
  outputDir: './test-results/browser',
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? matrix.retries : 0,
  workers: 1,
  // The JSON report is what tools/summarize-browser-attempts.mjs reads to separate a journey that passed
  // on its first attempt from one that only passed on a retry. Reporting the two together hides the
  // difference, and the difference is the whole signal.
  reporter: process.env.CI
    ? [
        ['line'],
        // Surface failed calls at their source lines even when a full trace archive is large.
        ...(process.env.GITHUB_ACTIONS ? [['github'] as ['github']] : []),
        ['html', { outputFolder: 'test-results/playwright-report', open: 'never' }],
        ['json', { outputFile: 'test-results/browser-results.json' }],
      ]
    : 'list',
  expect: {
    timeout: 10_000,
    toHaveScreenshot: {
      animations: 'disabled',
      caret: 'hide',
      maxDiffPixelRatio: 0.003,
    },
  },
  snapshotPathTemplate: '{testDir}/screenshots/{projectName}/{arg}{ext}',
  webServer: process.env.KUMWE_BROWSER_START_SERVER === '1'
    ? {
        // The installed package deliberately omits development tools. PHP's directory-index fallback
        // handles the Content routes there and serves the package's own compiled assets directly.
        command: process.env.KUMWE_BROWSER_APP_ROOT
          ? 'php bin/kumwe extension:runtime:watch --once && php -S 127.0.0.1:8080 -t public'
          : 'sh tools/development-server.sh',
        // The signed ZIP journey inherits its own mapping from the workflow. Never mix in a checkout's UUID.
        env: !process.env.KUMWE_BROWSER_APP_ROOT && existsSync(studioTargets)
          ? { KUMWE_STUDIO_CONTENT_TARGETS: readFileSync(studioTargets, 'utf8') }
          : undefined,
        cwd: process.env.KUMWE_BROWSER_APP_ROOT,
        url: `${process.env.KUMWE_BROWSER_BASE_URL ?? 'http://127.0.0.1:8080'}/health/ready`,
        reuseExistingServer: false,
        timeout: 30_000,
      }
    : undefined,
  use: {
    baseURL: process.env.KUMWE_BROWSER_BASE_URL ?? 'http://127.0.0.1:8080',
    colorScheme: 'light',
    locale: 'en-NA',
    timezoneId: 'Africa/Windhoek',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    // A pre-provisioned Chromium (for example an offline CI or development container) may not
    // match the pinned Playwright revision; naming its binary here avoids a network install.
    ...(process.env.KUMWE_BROWSER_CHROMIUM
      ? { launchOptions: { executablePath: process.env.KUMWE_BROWSER_CHROMIUM } }
      : {}),
  },
  projects: matrix.projects.map((project) => ({
    name: project.name,
    ...(project.specs === 'right-to-left'
      ? { testMatch: rightToLeftSpec }
      : project.specs === 'breadth'
        ? { testMatch: breadthSpec }
        : { testIgnore: rightToLeftSpec }),
    ...(snapshotIgnoringProjects.has(project.name) ? { ignoreSnapshots: true } : {}),
    use: emulationFor(project.name),
  })),
});
