import type { KumweStudioContextualElement, KumweStudioElement, StudioSiteDesign, StudioSitePage } from '@kumwe/studio';
import type { StudioDeploymentSameOriginSessionAuthentication, StudioSiteStyle } from '@kumwe/studio-protocol';
import { adoptStyles, type LitElement } from 'lit';
import { chooserStyles, workspaceStyles } from './studio-workspace-styles';

type StudioRuntime = Pick<typeof import('@kumwe/studio'), 'StudioSiteDesign'>;

interface WebsiteProfile {
  revision: number;
  style: StudioSiteStyle;
}

interface WebsiteWorkspace extends WebsiteProfile {
  canEdit: boolean;
  pages: StudioSitePage[];
}

/** Website design has its own permissions, revision, history and save action, independent of item saves. */
export async function loadWebsite(
  runtime: StudioRuntime,
  csrf: StudioDeploymentSameOriginSessionAuthentication['csrf'],
  navigate: (path: string) => void,
  onSaved: () => void,
): Promise<{ style: StudioSiteStyle; design?: StudioSiteDesign }> {
  const endpoint = '/administrator/studio/website';
  const request = { credentials: 'same-origin', cache: 'no-store', mode: 'same-origin', redirect: 'error' } as const;
  const response = await fetch(endpoint, request);
  if (!response.ok) throw new Error('Could not open the website design.');
  const workspace: WebsiteWorkspace = await response.json();
  const { style } = workspace;
  if (workspace.canEdit !== true) return { style };

  let revision = workspace.revision;
  const pages = workspace.pages.filter(({ id }) =>
    /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u.test(id)
      && window.location.pathname !== `/administrator/content/${id}/edit`,
  );
  const design = new runtime.StudioSiteDesign({
    style,
    baseFont: 'inter',
    baseColors: { heading: '#13233a', body: '#13233a' },
    pages,
    openPage(id) {
      if (!pages.some((page) => page.id === id)) return;
      const destination = new URL(`/administrator/content/${id}/edit`, window.location.origin);
      const locale = new URLSearchParams(window.location.search).get('locale');
      if (locale !== null) destination.searchParams.set('locale', locale);
      navigate(destination.href);
    },
    async save(draft) {
      const result = await fetch(endpoint, {
        ...request,
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [csrf.headerName]: csrf.token },
        body: JSON.stringify({ revision, style: draft }),
      });
      if (!result.ok) throw new Error(`Website save refused (${String(result.status)}).`);
      const accepted: WebsiteProfile = await result.json();
      revision = accepted.revision;
      onSaved();
      return accepted.style;
    },
  });
  return { style, design };
}

export function styleChooser(mount: HTMLElement): void {
  const chooser = mount.querySelector<LitElement>('kumwe-studio-hosted-start');
  if (!chooser?.shadowRoot) return;
  const styles = (chooser.constructor as typeof LitElement).elementStyles;
  adoptStyles(chooser.shadowRoot, [...styles, chooserStyles]);
}

/** Apply the playground's workspace to each live Studio editor. No project can inject CSS. */
export function connectWorkspace(
  shell: KumweStudioContextualElement,
  style?: StudioSiteStyle,
): void {
  // The contribution bundle precedes the content-type chooser. Only offer the admitted
  // stationery for this model. Ordinary Studio patterns remain available everywhere.
  const modelId = shell.snapshot?.state.model.id;
  shell.patterns = shell.patterns?.filter((pattern) => {
    const target = pattern.extensions?.['kumwe.app/content-model'];
    return target === undefined || target === modelId;
  });
  if (style && !shell.siteDesign && shell.localCanvasContext) {
    const context = shell.localCanvasContext;
    shell.localCanvasContext = { ...context, renderContext: { ...context.renderContext, siteStyle: style } };
  }
  const seen = new WeakSet<HTMLElement>();
  const connect = (component: KumweStudioContextualElement | KumweStudioElement, update?: () => void): void => {
    if (!component.shadowRoot || seen.has(component)) return;
    seen.add(component);
    const styles = (component.constructor as typeof LitElement).elementStyles;
    adoptStyles(component.shadowRoot, [...styles, workspaceStyles]);
    if (update) {
      component.addController({ hostUpdated: update });
      update();
    }
  };
  connect(shell, () => {
    const page = shell.blueprintElement;
    if (!page) return;
    connect(page, () => {
      const region = page.shadowRoot?.querySelector<KumweStudioElement>('kumwe-studio[data-site-region]');
      if (region) connect(region);
    });
  });
}
