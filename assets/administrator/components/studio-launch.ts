/**
 * Start module for the contextual Studio mount on the Content editor.
 *
 * The pinned Studio browser module never scans the document on its own: importing it has no side
 * effect, and `mountStudio()` opens the exact target with its Producer-emitted deployment. It imports
 * the module from the exact URL PHP resolved (the page carries a `modulepreload` with the manifest
 * integrity for the same URL, so the module map already holds the integrity-checked bytes), mounts
 * only the Content target, and owns what the shell deliberately leaves to the host: swapping between the
 * page builder and the structured form, dirty-state confirmation, navigation when the shell
 * asks to return, the interface-locale message catalogue, and the authenticated preview surface.
 *
 * Every ordinary New or Edit opens Studio. The fallback form is local to an explicit request or
 * a refused form submission, whose unsaved inputs must stay visible. In either case defer the
 * mount until the author asks for it, avoiding a second copy of the fields behind the form.
 *
 * `mountStudio()` resolves only once a session is open. On a create target that offers more
 * than a blank start, Studio first attaches its create-source chooser to the mount and awaits the
 * editor's choice, so the surface is brought in front as soon as Studio attaches its first element
 * rather than when the mount promise settles; a hidden chooser could never be answered.
 *
 * Every host port call below goes to the exact endpoint the PHP-emitted deployment names for that
 * operation, with the same-origin credentials and CSRF header it prescribes. Nothing here derives a
 * route from a base path, and no response is ever turned into local success: a refusal is shown as
 * the host's own message.
 *
 * The status element reports the launch through `data-studio-launch-state`: `pending` as rendered,
 * then `deferred` or `loading`, then `ready` or `failed`; Studio's own `error` and `saved` follow.
 */

import '../../interface-standard/studio-fonts.css';
import type { KumweStudioContextualElement, StudioHostedHostErrorDetail } from '@kumwe/studio';
import type { ResolvedWebMedia } from '@kumwe/studio-renderer-web';
import { computePreviewDraftDigest } from '@kumwe/studio-preview';
import type {
  MediaAsset, StudioConfiguration, StudioDeploymentOperationEndpoints,
  StudioDeploymentOperationRoute, StudioDeploymentSameOriginSessionAuthentication,
} from '@kumwe/studio-protocol';
import { connectWorkspace, loadWebsite, styleChooser } from './studio-workspace';
import { studioFieldControls } from './studio-field-controls';

const MOUNT_SELECTOR = '[data-kumwe-studio][data-studio-module-url]';

/** The elements Studio attaches to the mount: the create-source chooser, then the contextual shell. */
const STUDIO_ELEMENT_SELECTOR = 'kumwe-studio-hosted-start, kumwe-studio-contextual';

/** The Studio message namespaces the contextual shell reads its labels from. */
const MESSAGE_NAMESPACES = ['studio.shell', 'studio.contextual'];

/** The qualified `session.extensions` member PHP carries the preview channel coordinates in. */
const PREVIEW_EXTENSION = 'kumwe.app/preview';

/** Prefix of a Blueprint that exists only in the browser session and cannot be previewed yet. */
const DRAFT_BLUEPRINT_PREFIX = 'content-blueprint:draft/';

type StudioBrowserModule = Pick<
  typeof import('@kumwe/studio'),
  'mountStudio' | 'parseStudioDeploymentConfiguration' | 'StudioAuthoringControlRegistry' | 'StudioSiteDesign'
>;

interface ReturnRequestDetail {
  readonly returnContext?: { key: string };
}

interface SaveCompleteDetail {
  readonly result?: {
    readonly session?: {
      readonly extensions?: Record<string, unknown>;
    };
  };
}

interface PreviewChannel {
  readonly channelId: string;
  readonly documentPath: string;
  readonly origin: string;
  readonly sourceId: string;
}

interface HostResult {
  readonly value: unknown;
}

type Surface = 'studio' | 'form';

type PreviewState = 'idle' | 'rendering' | 'ready' | 'stale' | 'failed' | 'unsaved';

function isStudioBrowserModule(candidate: unknown): candidate is StudioBrowserModule {
  return (
    typeof candidate === 'object' &&
    candidate !== null &&
    'StudioSiteDesign' in candidate && typeof candidate.StudioSiteDesign === 'function' &&
    typeof (candidate as { mountStudio?: unknown }).mountStudio === 'function' &&
    typeof (candidate as { parseStudioDeploymentConfiguration?: unknown }).parseStudioDeploymentConfiguration
      === 'function' &&
    typeof (candidate as { StudioAuthoringControlRegistry?: unknown }).StudioAuthoringControlRegistry === 'function'
  );
}

function returnPathOf(detail: SaveCompleteDetail | undefined): string | undefined {
  const extension = detail?.result?.session?.extensions?.['kumwe.app/return'];
  if (typeof extension !== 'object' || extension === null) return undefined;
  const path = (extension as { path?: unknown }).path;
  return typeof path === 'string' && path.startsWith('/administrator/') ? path : undefined;
}

function previewChannelOf(session: StudioConfiguration): PreviewChannel | undefined {
  const extension = session.extensions?.[PREVIEW_EXTENSION];
  if (typeof extension !== 'object' || extension === null) return undefined;
  const candidate = extension as Partial<PreviewChannel>;
  if (
    typeof candidate.channelId !== 'string'
    || typeof candidate.documentPath !== 'string'
    || typeof candidate.origin !== 'string'
    || typeof candidate.sourceId !== 'string'
    || !URL.canParse(candidate.origin)
    || new URL(candidate.origin).origin !== window.location.origin
    || !candidate.documentPath.startsWith('/administrator/')
  ) {
    return undefined;
  }
  return candidate as PreviewChannel;
}

function hostErrorMessage(body: unknown): string | undefined {
  if (typeof body !== 'object' || body === null) return undefined;
  const message = (body as { message?: { defaultMessage?: unknown } }).message?.defaultMessage;
  return typeof message === 'string' && message !== '' ? message : undefined;
}

/** One exact host port call over the endpoint the deployment routes for that operation. */
class HostPortClient {
  private previewSequence = 0;

  constructor(
    readonly session: StudioConfiguration,
    private readonly endpoints: StudioDeploymentOperationEndpoints,
    private readonly csrf: StudioDeploymentSameOriginSessionAuthentication['csrf'],
  ) {}

  /** A channel or permission alone never supplies a missing operation. */
  supports(route: StudioDeploymentOperationRoute): boolean {
    const operation = `studio.operation/${route.replace('/', '.')}` as const;
    const portId = `studio.port/${route.split('/')[0]}`;
    return this.endpoints[route] !== undefined
      && this.session.hostCapabilities.ports.some((port) => port.id === portId && port.operations.includes(operation));
  }

  async call(
    route: StudioDeploymentOperationRoute,
    args: Record<string, unknown>,
    preview?: PreviewChannel,
  ): Promise<HostResult> {
    const endpoint = this.endpoints[route];
    if (endpoint === undefined) throw new Error(`The deployment routes no ${route} operation.`);
    const { csrf } = this;
    const headers: Record<string, string> = { 'content-type': 'application/json', [csrf.headerName]: csrf.token };
    if (preview !== undefined) {
      headers['X-Kumwe-Studio-Preview-Channel'] = preview.channelId;
      headers['X-Kumwe-Studio-Preview-Source'] = preview.sourceId;
      headers['X-Kumwe-Studio-Preview-Sequence'] = String(this.previewSequence);
      this.previewSequence += 1;
    }
    const response = await fetch(endpoint, {
      body: JSON.stringify({
        arguments: args,
        context: {
          locale: this.session.locale.resolved,
          operationId: `studio.operation/${route.replace('/', '.')}`,
          protocolVersion: this.session.protocolVersion,
          requestId: `studio-request/${crypto.randomUUID()}`,
          resourceContextKey: this.session.resourceContext.key,
          sessionGeneration: this.session.sessionGeneration,
        },
      }),
      credentials: 'same-origin',
      headers,
      method: 'POST',
      mode: 'same-origin',
      redirect: 'error',
    });
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new Error(`The ${route} response was not JSON.`);
    }
    if (!response.ok) {
      throw new Error(hostErrorMessage(body) ?? `The host refused ${route} (${String(response.status)}).`);
    }
    if (typeof body !== 'object' || body === null || !('value' in body)) {
      throw new Error(`The ${route} response carried no value.`);
    }
    return body as HostResult;
  }
}

/**
 * The hosted local canvas deliberately leaves media delivery to App. Resolve from the declared
 * media port only. Reuse lookups within this mount so typing does not refetch every visible asset.
 * An absent or refused lookup leaves Studio's ordinary unavailable-image placeholder intact.
 */
function setupCanvasMedia(shell: KumweStudioContextualElement, client: HostPortClient): void {
  const context = shell.localCanvasContext;
  if (context === undefined || context.renderContext?.resolveMedia || !client.supports('media/get')) return;

  const lookups = new Map<string, Promise<Partial<MediaAsset> | undefined>>();
  const unavailable: ResolvedWebMedia = { src: '', altText: '' };
  const fieldText = (path: readonly string[] | undefined): string | undefined => {
    let value: unknown = shell.snapshot?.state.entry.values;
    for (const key of path ?? []) {
      if (!value || typeof value !== 'object' || !Object.hasOwn(value, key)) return undefined;
      value = (value as Record<string, unknown>)[key];
    }
    return typeof value === 'string' ? value : undefined;
  };

  shell.localCanvasContext = {
    ...context,
    renderContext: {
      ...context.renderContext,
      async resolveMedia({ assetId, assetRevision, accessibility }): Promise<ResolvedWebMedia> {
        if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/u.test(assetId)) return unavailable;
        let lookup = lookups.get(assetId);
        if (!lookup) {
          lookup = client.call('media/get', { assetId }).then(({ value }) =>
            typeof value === 'object' && value !== null ? value as Partial<MediaAsset> : undefined,
          ).catch(() => undefined);
          lookups.set(assetId, lookup);
        }
        const asset = await lookup;
        if (asset?.kind !== 'media-asset' || asset.id !== assetId || asset.state !== 'ready'
          || (assetRevision !== undefined && assetRevision !== asset.revision)) return unavailable;
        const src = asset.extensions?.['kumwe.app/media-url'];
        if (typeof src !== 'string' || !src.startsWith(`/media/${assetId}/`)
          || !/^[/a-zA-Z0-9._%~-]+$/u.test(src) || new URL(src, window.location.origin).pathname !== src) {
          return unavailable;
        }
        const media = { src, mediaType: asset.mediaType };
        if (accessibility.mode === 'decorative') return { ...media, altText: '' };
        const altText = accessibility.mode === 'informative' ? accessibility.altText : fieldText(accessibility.altFieldPath);
        if (!altText?.trim()) return unavailable;
        const caption = accessibility.mode === 'informative' ? accessibility.caption : fieldText(accessibility.captionFieldPath);
        return { ...media, altText, caption };
      },
    },
  };
}

/** Studio message overrides keyed by Studio message key, as the contextual shell accepts them. */
type ShellMessages = Record<string, { defaultMessage: string }>;

/**
 * Fetch the interface-locale Studio catalogue the localization port serves.
 *
 * Only the validated Content target may request this catalogue. Studio uses its built-in labels
 * when the host omits localization.
 */
async function shellMessages(client: HostPortClient): Promise<ShellMessages | undefined> {
  if (!client.supports('localization/messages')) return undefined;
  const result = await client.call('localization/messages', {
    locale: client.session.locale.resolved,
    namespaces: MESSAGE_NAMESPACES,
  });
  if (typeof result.value !== 'object' || result.value === null) return undefined;
  const messages: ShellMessages = {};
  for (const [key, pattern] of Object.entries(result.value as Record<string, unknown>)) {
    if (typeof pattern === 'string') messages[key] = { defaultMessage: pattern };
  }
  return messages;
}

/**
 * The host-owned authenticated preview beside the shell.
 *
 * It renders the item's last accepted composition through the origin-pinned, replay-resistant
 * preview channel and loads the single-use document into a same-origin frame, validating that the
 * frame really shows that document before revealing it. The pinned Studio hosted runtime cannot
 * stage the live draft for its in-shell preview, so this surface deliberately previews accepted
 * revisions only: unsaved work is named as such rather than rendered from the browser's own state.
 */
function setupPreview(
  region: HTMLElement,
  shell: KumweStudioContextualElement,
  client: HostPortClient,
  channel: PreviewChannel | undefined,
): { markStale(): void } {
  const button = region.querySelector<HTMLButtonElement>('[data-studio-preview-action]');
  const frame = region.querySelector<HTMLIFrameElement>('[data-studio-contextual-preview]');
  const status = region.querySelector<HTMLElement>('[data-studio-preview-status]');
  if (button === null || frame === null || status === null || channel === undefined || !client.supports('preview/render')) {
    region.querySelector('[data-studio-preview-region]')?.setAttribute('hidden', '');
    return { markStale: () => undefined };
  }
  const messages = {
    failed: status.dataset.messageFailed ?? 'The preview could not be rendered.',
    ready: status.dataset.messageReady ?? 'The preview shows the last saved composition of this item.',
    rendering: status.dataset.messageRendering ?? 'Rendering the preview.',
    stale: status.dataset.messageStale ?? 'The item changed since this preview; preview it again.',
    unsaved: status.dataset.messageUnsaved ?? 'Save the item before previewing it.',
  };
  let documentSequence = 0;
  let generation = 0;
  const setState = (state: PreviewState, text: string): void => {
    status.dataset.studioPreviewState = state;
    status.textContent = text;
  };
  button.hidden = false;
  setState('idle', '');

  const render = async (): Promise<void> => {
    const snapshot = shell.snapshot;
    const blueprint = snapshot?.state.blueprint;
    if (snapshot === undefined || blueprint === undefined || shell.dirty === true || blueprint.id.startsWith(DRAFT_BLUEPRINT_PREFIX)) {
      setState('unsaved', messages.unsaved);
      return;
    }
    const attempt = ++generation;
    button.disabled = true;
    frame.hidden = true;
    setState('rendering', messages.rendering);
    try {
      const requestId = `requests/preview-${crypto.randomUUID()}`;
      const result = await client.call('preview/render', {
        payload: {
          artifactId: blueprint.id,
          draftDigest: await computePreviewDraftDigest(blueprint, { subtle: crypto.subtle }),
          draftRevision: blueprint.revision,
          requestId,
          viewport: 'expanded',
        },
      }, channel);
      const markers = (result.value as { markers?: unknown }).markers;
      if (attempt !== generation) return;
      const url = new URL(channel.documentPath, channel.origin);
      url.search = new URLSearchParams({
        channel: channel.channelId,
        context: client.session.resourceContext.key,
        generation: client.session.sessionGeneration,
        render: requestId,
        sequence: String(documentSequence),
        source: channel.sourceId,
      }).toString();
      documentSequence += 1;
      await loadPreviewDocument(frame, url, requestId, Array.isArray(markers) ? markers.length : 0);
      if (attempt !== generation) return;
      frame.hidden = false;
      setState('ready', messages.ready);
    } catch (error) {
      if (attempt !== generation) return;
      frame.hidden = true;
      setState('failed', error instanceof Error && error.message !== '' ? error.message : messages.failed);
    } finally {
      if (attempt === generation) button.disabled = false;
    }
  };
  button.addEventListener('click', () => { void render(); });

  return {
    markStale: () => {
      generation += 1;
      button.disabled = false;
      if (!frame.hidden || status.dataset.studioPreviewState === 'ready') {
        frame.hidden = true;
        setState('stale', messages.stale);
      }
    },
  };
}

/** Load one single-use preview document and prove the frame shows exactly that same-origin document. */
function loadPreviewDocument(frame: HTMLIFrameElement, url: URL, requestId: string, markerCount: number): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    let settled = false;
    const finish = (error?: Error): void => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      frame.removeEventListener('load', onLoad);
      if (error === undefined) resolve();
      else reject(error);
    };
    const onLoad = (): void => {
      try {
        const loaded = frame.contentDocument;
        const location = frame.contentWindow?.location;
        if (
          loaded === null
          || location === undefined
          || location.origin !== window.location.origin
          || location.pathname !== url.pathname
          || new URLSearchParams(location.search).get('render') !== requestId
          || loaded.contentType !== 'text/html'
          || loaded.querySelector('[data-kis-surface="core.administrator.content-editor"]') === null
          || loaded.querySelectorAll('[data-studio-preview-marker]').length !== markerCount
        ) {
          throw new Error('The preview document did not load its same-origin HTML contract.');
        }
        finish();
      } catch (error) {
        finish(error instanceof Error ? error : new Error('The preview document was invalid.'));
      }
    };
    const timeout = window.setTimeout(() => finish(new Error('The preview document did not finish loading.')), 10_000);
    frame.addEventListener('load', onLoad);
    frame.src = url.toString();
  });
}

/** The element holding keyboard focus, followed into open shadow roots, or null when focus is on the document. */
function focusedElement(): Element | null {
  let element: Element | null = document.activeElement;
  while (element?.shadowRoot?.activeElement) element = element.shadowRoot.activeElement;
  return element === null || element === document.body || element === document.documentElement ? null : element;
}

/**
 * Return keyboard focus to the Studio region's heading.
 *
 * Studio replaces its create-source chooser with the contextual shell once a start is chosen, and the
 * control that held focus leaves the document with the chooser. Focus would otherwise fall back to the
 * top of the page; the region's heading names what just changed and makes the shell the next stops.
 */
function focusRegionHeading(region: HTMLElement): void {
  const id = region.getAttribute('aria-labelledby');
  const heading = id === null ? null : document.getElementById(id);
  if (heading === null) return;
  heading.tabIndex = -1;
  heading.focus();
}

/** Keep the administrator behind fullscreen Studio out of the tab order, preserving any pre-existing inert state. */
function bindPresentation(mount: HTMLElement, shell: KumweStudioContextualElement): void {
  const background = new Set<HTMLElement>();
  const sync = (): void => {
    const fullscreen = shell.currentPresentation === 'fullscreen';
    mount.toggleAttribute('data-studio-fullscreen', fullscreen);
    if (!fullscreen) {
      for (const element of background) element.inert = false;
      background.clear();
      return;
    }
    for (let panel = mount; panel.parentElement && panel !== document.body; panel = panel.parentElement) {
      for (const peer of panel.parentElement.children) {
        if (peer === panel || !(peer instanceof HTMLElement) || peer.inert || peer.matches('script, link, style')) continue;
        peer.inert = true;
        background.add(peer);
      }
    }
  };
  shell.addEventListener('studio-contextual-presentation-change', sync);
  sync();
}

export async function setupStudioLaunch(): Promise<void> {
  const mount = document.querySelector<HTMLElement>(MOUNT_SELECTOR);
  const region = mount?.closest<HTMLElement>('[data-studio-authoring-region]') ?? null;
  const form = document.querySelector<HTMLElement>('[data-studio-authoring-fallback-form]');
  const formShell = form?.closest<HTMLElement>('.editor-grid') ?? form;
  const status = region?.querySelector<HTMLElement>('[data-studio-launch-status]') ?? null;
  const toggle = region?.querySelector<HTMLButtonElement>('[data-studio-surface-toggle]') ?? null;
  if (mount === null || region === null || formShell === null || status === null || toggle === null) return;

  const moduleUrl = mount.dataset.studioModuleUrl ?? '';
  const returnPath = mount.dataset.studioReturnPath ?? '/administrator/content';
  let savedReturnPath: string | undefined;
  let client: HostPortClient | undefined;
  let shell: KumweStudioContextualElement | undefined;
  let preview: { markStale(): void } = { markStale: () => undefined };
  let leaving = false;

  const labels = {
    showForm: toggle.dataset.labelForm ?? 'Use the structured form',
    showStudio: toggle.dataset.labelStudio ?? 'Use the page builder',
    deferred: status.dataset.messageDeferred ?? 'The page builder loads when you switch to it.',
    failed: status.dataset.messageFailed ?? 'The Studio page builder could not start; the structured form remains available.',
    loading: status.textContent ?? '',
    ready: status.dataset.messageReady ?? 'The Studio page builder is ready.',
  };

  const editor = region.closest('[data-kis-surface]');
  const typeSelector = editor?.querySelector<HTMLElement>('[data-content-type-selector]')?.closest('form');
  const workflow = editor?.querySelector<HTMLElement>('#content-workflow');
  const workflowLink = editor?.querySelector<HTMLAnchorElement>('[data-studio-form-sections] a[href="#content-workflow"]');
  const sections = editor?.querySelectorAll<HTMLAnchorElement>('[data-studio-form-sections] a[href^="#"]');
  const explicitForm = new URL(window.location.href).searchParams.get('surface') === 'form';
  let surface: Surface = explicitForm || form?.hasAttribute('data-retained-input') ? 'form' : 'studio';

  const show = (next: Surface): void => {
    surface = next;
    region.dataset.studioSurface = next;
    mount.hidden = next !== 'studio';
    formShell.hidden = next !== 'form';
    if (typeSelector) typeSelector.hidden = formShell.hidden;
    // The canvas and Content tab own the title, slug and fields. Keep scheduling and workflow reachable.
    for (const link of sections ?? []) {
      if (link.hash === '#content-details' || link.hash === '#content-fields') link.hidden = formShell.hidden;
    }
    toggle.textContent = next === 'studio' ? labels.showForm : labels.showStudio;
    toggle.setAttribute('aria-pressed', next === 'form' ? 'true' : 'false');
  };

  let revealed = false;
  const reveal = (): void => {
    if (revealed) return;
    revealed = true;
    if (status.dataset.studioLaunchState === 'loading') {
      status.textContent = labels.ready;
      status.dataset.studioLaunchState = 'ready';
    }
    toggle.hidden = false;
    show(surface);
  };

  const attached = new MutationObserver(() => {
    if (mount.querySelector(STUDIO_ELEMENT_SELECTOR) === null) return;
    attached.disconnect();
    styleChooser(mount);
    reveal();
  });

  const fail = (error: unknown): void => {
    attached.disconnect();
    status.textContent = labels.failed;
    status.dataset.studioLaunchState = 'failed';
    show('form');
    toggle.hidden = true;
    console.error('Studio page builder failed to mount.', error);
  };

  // Whether keyboard focus was last inside the mount, which is where Studio's create-source chooser lives.
  let focusInMount = false;
  document.addEventListener('focusin', (event) => {
    focusInMount = event.target instanceof Node && mount.contains(event.target);
  });

  let launched = false;
  const launch = async (): Promise<void> => {
    if (launched) return;
    launched = true;
    status.textContent = labels.loading;
    status.dataset.studioLaunchState = 'loading';
    try {
      const imported: unknown = await import(/* @vite-ignore */ moduleUrl);
      if (!isStudioBrowserModule(imported)) {
        throw new TypeError('The Studio browser module does not export the hosted runtime.');
      }
      const configurationElement = document.getElementById(mount.dataset.kumweStudio ?? '');
      if (!(configurationElement instanceof HTMLScriptElement) || !region.contains(configurationElement)) {
        throw new TypeError('The Content target has no associated deployment configuration.');
      }
      const configuration = imported.parseStudioDeploymentConfiguration(configurationElement);
      if (configuration.transport?.kind !== 'http' || configuration.session === undefined) {
        throw new TypeError('The Content target requires a hosted deployment.');
      }
      // Studio checks this again at mount. Prove ownership before even an optional host request.
      const targets = region.querySelectorAll(configuration.mount);
      if (targets.length !== 1 || targets[0] !== mount) {
        throw new TypeError('The Content deployment must target this mount.');
      }
      const { routing, authentication } = configuration.transport;
      if (routing.kind === 'operation-map' && authentication.kind === 'same-origin-session') {
        client = new HostPortClient(configuration.session, routing.endpoints, authentication.csrf);
      }
      const registry = new imported.StudioAuthoringControlRegistry({
        strictContentSecurityPolicy: true,
        extensionControls: studioFieldControls(configuration),
      });
      const [messages, website] = await Promise.all([
        client && shellMessages(client).catch((error: unknown) => {
          console.error('Studio message catalogue unavailable; built-in labels remain.', error);
          return undefined;
        }),
        authentication.kind === 'same-origin-session'
          ? loadWebsite(imported, authentication.csrf, leaveStudio, () => preview.markStale()).catch((error: unknown) => {
            console.error('Website design unavailable. Item editing remains available.', error);
            return undefined;
          })
          : undefined,
      ]);
      attached.observe(mount, { childList: true });
      // The public mount API checks that configuration.mount resolves to this exact element. A document-wide
      // discovery pass would also claim neighboring local/hosted instances and couple their failures and handles.
      // Studio owns insertion, including block-specific defaults, slot destinations and grouped undo.
      const handle = await imported.mountStudio(mount, configuration, {
        root: region,
        hosted: () => ({ authoringControlRegistry: registry, messages, siteDesign: website?.design }),
      });
      attached.disconnect();
      shell = handle.element as KumweStudioContextualElement;
      if (client !== undefined) setupCanvasMedia(shell, client);
      connectWorkspace(shell, website?.style);
      mount.setAttribute('data-studio-workspace', '');
      bindPresentation(mount, shell);
      // At Studio's narrow-header breakpoint the wrapped controls and mode tabs can leave less
      // room than the workspace minimum in a maximized shell. Inline lets the page grow around
      // the panels. Choose it once, keeping the authorized start and later user choices intact.
      const deepLink = window.location.hash !== '' && window.location.hash !== '#administrator-content';
      if (surface === 'studio' && !deepLink && shell.currentPresentation === 'maximized') {
        const presentations = shell.snapshot?.capabilities.presentationStates;
        if (window.matchMedia('(max-width: 50rem)').matches) {
          if (presentations?.includes('inline')) shell.setPresentation('inline');
          if (focusedElement() === null) {
            // On a phone, the surrounding page title and actions alone can fill the first screen.
            mount.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        } else if (presentations?.includes('fullscreen')) {
          // A page canvas needs the full viewport. A deep link to Workflow or Publication must remain reachable.
          shell.setPresentation('fullscreen');
        }
      }
      if (shell.currentPresentation === 'fullscreen') {
        await shell.updateComplete;
        shell.shadowRoot?.querySelector<HTMLButtonElement>('.contextual-return-button')?.focus({ preventScroll: true });
      } else if (focusInMount && focusedElement() === null) {
        focusRegionHeading(region);
      }
      if (client !== undefined) {
        preview = setupPreview(region, shell, client, previewChannelOf(client.session));
      }
      reveal();
    } catch (error) {
      fail(error);
    }
  };

  const hasDraft = (): boolean => shell?.dirty === true || shell?.siteDesign?.dirty === true;
  const leaveStudio = (destination: string): boolean => {
    if (hasDraft() && !window.confirm(status.dataset.messageDiscard ?? 'Discard unsaved changes and return?')) {
      return false;
    }
    leaving = true;
    window.location.assign(destination);
    return true;
  };

  const switchSurface = (next: Surface): void => {
    // Keep an explicit URL in sync. Leaving ?surface=form on Studio would turn a later Workflow link
    // into a fragment-only navigation and bypass the fresh PHP response.
    const url = new URL(window.location.href);
    if (url.searchParams.has('surface')) {
      url.searchParams.set('surface', next);
      window.history.replaceState(window.history.state, '', url);
    }
    show(next);
  };

  // The original form can still create a second item or submit a superseded revision after a Studio save.
  // Ask PHP for the accepted target's fields, workflow actions and version together.
  const openForm = (section = ''): void => {
    if (savedReturnPath === undefined) {
      switchSurface('form');
      return;
    }
    const destination = new URL(savedReturnPath, window.location.origin);
    // A bare fragment on the same edit URL would expose stale actions without a fresh PHP request.
    if (section === '#content-workflow') {
      if (!new URL(window.location.href).searchParams.has('surface')) destination.searchParams.set('surface', 'studio');
    } else {
      destination.searchParams.set('surface', 'form');
    }
    const locale = new URL(window.location.href).searchParams.get('locale');
    if (locale !== null) destination.searchParams.set('locale', locale);
    destination.hash = section;
    leaveStudio(destination.href);
  };

  toggle.addEventListener('click', () => {
    if (surface === 'studio') {
      openForm();
      return;
    }
    switchSurface('studio');
    void launch();
  });

  for (const link of sections ?? []) {
    link.addEventListener('click', (event) => {
      if (surface !== 'studio' || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      // Workflow is next to Studio. Only a save makes its original revision and actions stale.
      if (link.hash === '#content-workflow' && savedReturnPath === undefined) return;
      // A same-page anchor scrolls normally once the form is visible. A fresh page needs the fragment instead.
      if (savedReturnPath !== undefined) event.preventDefault();
      openForm(link.hash);
    });
  }

  mount.addEventListener('studio-contextual-return-request', (event) => {
    // Return to the surrounding Content editor without re-opening fullscreen or losing a draft.
    if (shell?.currentPresentation === 'fullscreen'
      && shell.snapshot?.capabilities.presentationStates.includes('maximized')) {
      event.preventDefault();
      shell.setPresentation('maximized');
      focusRegionHeading(region);
      return;
    }
    const detail = (event as CustomEvent<ReturnRequestDetail>).detail;
    if (detail?.returnContext !== undefined && !leaveStudio(savedReturnPath ?? returnPath)) event.preventDefault();
  });

  mount.addEventListener('studio-contextual-save-complete', (event) => {
    const next = returnPathOf((event as CustomEvent<SaveCompleteDetail>).detail);
    if (next !== undefined) {
      savedReturnPath = next;
      if (workflow) workflow.hidden = true;
      if (workflowLink) workflowLink.hidden = !new URL(next, window.location.origin).pathname.endsWith('/edit');
      // A save may have finished while the editor was switching surfaces.
      if (surface === 'form') switchSurface('studio');
    }
    status.textContent = status.dataset.messageSaved ?? 'Saved.';
    status.dataset.studioLaunchState = 'saved';
    preview.markStale();
  });

  mount.addEventListener('studio-host-error', (event) => {
    const error = (event as CustomEvent<StudioHostedHostErrorDetail>).detail?.error;
    // PHP includes delivery-safe field violations in addition to its generic refusal.
    // Keep every other category on the host's non-disclosing message.
    const violations = error?.category === 'validation-failed' ? error.diagnostics
      ?.filter(({ code, severity }) => severity === 'error'
        && (code === 'studio.authoring/invalid-values' || code === 'studio.authoring/invalid-identity'))
      .map(({ message }) => message.defaultMessage?.replace(/^\$\.([a-z0-9_]+)/iu, (_, key: string) =>
        shell?.snapshot?.state.model.fields.find(({ id }) => id === `data_${key}` || id === key)
          ?.label.defaultMessage ?? key,
      )).filter(Boolean).slice(0, 3).join(' · ') : undefined;
    const alert = mount.querySelector<HTMLElement>('[data-studio-host-error]');
    if (alert && violations) alert.textContent = violations;
    status.textContent = violations || error?.message?.defaultMessage || labels.failed;
    status.dataset.studioLaunchState = 'error';
  });

  // Unsaved Studio work is protected the way the structured form's dirty state is: leaving the page
  // asks first, unless the editor already confirmed the shell's own return request.
  window.addEventListener('beforeunload', (event) => {
    if (!leaving && hasDraft()) event.preventDefault();
    // A dirty structured form can still veto this navigation.
    leaving = false;
  });

  if (surface === 'form') {
    status.textContent = labels.deferred;
    status.dataset.studioLaunchState = 'deferred';
    toggle.hidden = false;
    show('form');
    return;
  }
  // Hide duplicate controls before the module fetch. A failed import reopens the fallback.
  show('studio');
  await launch();
}
