import { rememberSiteEditAccess, shouldCheckSiteEditAccess, siteEditHint } from '../interface-standard/site-edit-links';

/** Keep session state and administrator controls out of the public page cache and embedded previews. */
export function setupEditPage(): void {
  if (window.top !== window || location.pathname.startsWith('/administrator')) return;
  const main = document.querySelector('main');
  if (!main) return;

  const link = document.createElement('a');
  link.className = 'site-edit-page';
  link.dataset.siteEditPage = '';
  let lookup: AbortController | undefined;

  function reset(): void {
    lookup?.abort();
    link.remove();
  }

  async function refresh(): Promise<void> {
    reset();
    if (!shouldCheckSiteEditAccess()) return;
    const controller = new AbortController();
    lookup = controller;
    const params = new URLSearchParams({ page: location.pathname, locale: document.documentElement.lang });
    try {
      const response = await fetch('/administrator/content/edit-link?' + params, {
        credentials: 'same-origin',
        mode: 'same-origin',
        redirect: 'manual',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (response.type === 'opaqueredirect' || response.status === 403) {
        rememberSiteEditAccess(false);
        return;
      }
      if (response.status !== 200) return;
      const action: unknown = await response.json();
      if (controller.signal.aborted || !action || typeof action !== 'object'
          || !('href' in action) || typeof action.href !== 'string'
          || !/^\/administrator\/content\/[a-f0-9-]{36}\/edit\?surface=studio$/u.test(action.href)
          || !('label' in action) || typeof action.label !== 'string' || !action.label) return;
      link.href = action.href;
      link.textContent = action.label;
      const header = document.querySelector('.site-header-inner');
      if (header) header.append(link);
      else main?.before(link);
    } catch {
      // A missing connection or expired session never prevents reading the public page.
    }
  }

  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) void refresh();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === siteEditHint || event.key === null) void refresh();
  });
  void refresh();
}
