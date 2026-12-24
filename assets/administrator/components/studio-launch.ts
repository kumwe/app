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
import { createStudioParallax, type ResolvedWebMedia } from '@kumwe/studio-renderer-web';
import { computePreviewDraftDigest } from '@kumwe/studio-preview';
import type {
  MediaAsset, PreviewPort, StudioConfiguration, StudioDeploymentOperationEndpoints,
  StudioDeploymentOperationRoute, StudioDeploymentSameOriginSessionAuthentication,
} from '@kumwe/studio-protocol';
import { bindContentCanvas, ContentPreviewChannel, type PreviewChannel } from './studio-canvas';
import { connectWorkspace, loadWebsite, styleChooser } from './studio-workspace';
import { connectContentEditor } from './content-editor';
import { studioFieldControls } from './studio-field-controls';

const MOUNT_SELECTOR = '[data-kumwe-studio][data-studio-module-url]';

/** The elements Studio attaches to the mount: the create-source chooser, then the contextual shell. */
const STUDIO_ELEMENT_SELECTOR = 'kumwe-studio-hosted-start, kumwe-studio-contextual';

/** The Studio message namespaces the contextual shell reads its labels from. */
const MESSAGE_NAMESPACES = ['studio.shell', 'studio.contextual'];

/** The qualified `session.extensions` member PHP carries the preview channel coordinates in. */
const PREVIEW_EXTENSION = 'kumwe.app/preview';

/** Prefix of a Blueprint that exists only in the browser session and has no saved preview. */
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
    preview?: ContentPreviewChannel,
  ): Promise<HostResult> {
    const endpoint = this.endpoints[route];
    if (endpoint === undefined) throw new Error(`The deployment routes no ${route} operation.`);
    const { csrf } = this;
    const headers: Record<string, string> = { 'content-type': 'application/json', [csrf.headerName]: csrf.token };
    if (preview) Object.assign(headers, preview.headers());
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
      signal: preview ? AbortSignal.timeout(20_000) : undefined,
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

/** The saved preview scrolls inside its script-free frame. Its printout must always be at rest. */
function previewScrollEffects(frame: HTMLIFrameElement): (() => void) | undefined {
  const doc = frame.contentDocument;
  const view = doc?.defaultView;
  if (!doc || !view) return;
  const markers = doc.querySelectorAll<HTMLElement>('[data-studio-animation="parallax"][data-studio-parallax]');
  if (!markers.length) return;

  // Suppress the simple CSS fallback even while the evaluator is suspended for print.
  for (const marker of markers) marker.style.animation = 'none';
  const events = new AbortController();
  const { signal } = events;
  const print = view.matchMedia('print');
  let motion: ReturnType<typeof createStudioParallax> | undefined;
  let pending: number | undefined;
  let printing = false;
  const update = (): void => {
    if (printing || print.matches || signal.aborted) {
      motion?.dispose();
      motion = undefined;
      return;
    }
    motion ??= createStudioParallax(doc);
    motion.update({ top: 0, width: view.innerWidth, height: view.innerHeight });
  };
  const schedule = (): void => {
    pending ??= requestAnimationFrame(() => {
      pending = undefined;
      update();
    });
  };
  view.addEventListener('scroll', schedule, { capture: true, passive: true, signal });
  view.addEventListener('resize', schedule, { signal });
  view.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', update, { signal });
  print.addEventListener('change', update, { signal });
  // A print dialog can freeze animation frames before the print media query changes.
  view.addEventListener('beforeprint', () => { printing = true; update(); }, { signal });
  view.addEventListener('afterprint', () => { printing = false; update(); }, { signal });
  const resize = new ResizeObserver(schedule);
  resize.observe(doc.body);
  resize.observe(frame);
  update();
  return () => {
    events.abort();
    resize.disconnect();
    if (pending !== undefined) cancelAnimationFrame(pending);
    motion?.dispose();
    for (const marker of markers) marker.style.removeProperty('animation');
  };
}

/**
 * Content's separate saved-revision preview. Printing and publication continue to read
 * the accepted item, never a pending canvas render.
 */
function setupPreview(
  region: HTMLElement,
  shell: KumweStudioContextualElement,
  client: HostPortClient,
  channel: ContentPreviewChannel | undefined,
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
  let generation = 0;
  let disposeEffects: (() => void) | undefined;
  const clearEffects = (): void => {
    disposeEffects?.();
    disposeEffects = undefined;
  };
  const setState = (state: PreviewState, text: string): void => {
    status.dataset.studioPreviewState = state;
    status.textContent = text;
    frame.dispatchEvent(new Event('studio-preview-state'));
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
    clearEffects();
    setState('rendering', messages.rendering);
    try {
      await channel.ordered(async () => {
        if (attempt !== generation) return;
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
        const url = channel.documentUrl(requestId);
        await loadPreviewDocument(frame, url, requestId, Array.isArray(markers) ? markers.length : 0);
      });
      if (attempt !== generation) return;
      frame.hidden = false;
      disposeEffects = previewScrollEffects(frame);
      setState('ready', messages.ready);
    } catch (error) {
      if (attempt !== generation) return;
      frame.hidden = true;
      setState('failed', error instanceof Error && error.message !== '' ? error.message : messages.failed);
    } finally {
      if (attempt === generation) button.disabled = false;
    }
  };
  const requestPreview = (): void => { void render(); };
  button.addEventListener('click', requestPreview);
  shell.addController({
    hostDisconnected() {
      generation += 1;
      button.removeEventListener('click', requestPreview);
      clearEffects();
    },
  });

  return {
    markStale: () => {
      generation += 1;
      clearEffects();
      button.disabled = false;
      if (!frame.hidden || status.dataset.studioPreviewState === 'rendering') {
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
  let editorControls: ReturnType<typeof connectContentEditor> | undefined;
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
  const sections = editor?.querySelector<HTMLElement>('[data-studio-form-sections]');
  const desk = region.querySelector<HTMLElement>('[data-content-desk]');
  const explicitForm = new URL(window.location.href).searchParams.get('surface') === 'form';
  let surface: Surface = explicitForm || form?.hasAttribute('data-retained-input') ? 'form' : 'studio';

  const show = (next: Surface): void => {
    surface = next;
    region.dataset.studioSurface = next;
    mount.hidden = next !== 'studio';
    formShell.hidden = next !== 'form';
    if (typeSelector) typeSelector.hidden = formShell.hidden;
    if (sections) sections.hidden = next === 'studio';
    if (next === 'form') {
      if (workflow) workflow.hidden = false;
      if (desk) desk.hidden = true;
      delete region.dataset.editorView;
    } else {
      if (workflow) workflow.hidden = true;
      editorControls?.resume();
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
      const channel = client && previewChannelOf(client.session);
      const connection = channel && client && client.supports('preview/render') && client.supports('preview/cancel')
        ? new ContentPreviewChannel(client.session, channel)
        : undefined;
      const frameTitle = region.querySelector<HTMLIFrameElement>('[data-studio-contextual-preview]')?.title;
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
      // Use Studio's compact inspector tab caption in the narrow block sidebar.
      if (messages?.['studio.shell/inspector-advanced-short']) {
        messages['studio.shell/inspector-advanced'] = messages['studio.shell/inspector-advanced-short'];
      }
      attached.observe(mount, { childList: true });
      // The public mount API checks that configuration.mount resolves to this exact element. A document-wide
      // discovery pass would also claim neighboring local/hosted instances and couple their failures and handles.
      // Studio owns insertion, including block-specific defaults, slot destinations and grouped undo.
      const handle = await imported.mountStudio(mount, configuration, {
        root: region,
        hosted: () => ({
          adapter: {
            fetchImplementation: (input, init) =>
              connection?.transport(input, init) ?? editorControls?.transport(input, init) ?? fetch(input, init),
          },
          createPreviewBinding: connection
            ? (element: KumweStudioContextualElement, port: PreviewPort) =>
              bindContentCanvas(element, port, connection, frameTitle || 'Studio')
            : undefined,
          authoringControlRegistry: registry,
          messages: { ...messages, 'studio.contextual/start': { defaultMessage: region.dataset.next ?? 'Next' } },
          siteDesign: website?.design,
        }),
      });
      attached.disconnect();
      shell = handle.element as KumweStudioContextualElement;
      if (client !== undefined) setupCanvasMedia(shell, client);
      connectWorkspace(shell, website?.style);
      mount.setAttribute('data-studio-workspace', '');
      bindPresentation(mount, shell);
      if (client !== undefined) {
        preview = setupPreview(region, shell, client, connection);
      }
      reveal();
      editorControls = connectContentEditor({
        region, shell,
        markStale: () => preview.markStale(),
        openStructured: () => toggle.click(),
        refresh(path, hash) {
          const url = new URL(path, location.origin);
          const locale = new URLSearchParams(location.search).get('locale');
          if (locale) url.searchParams.set('locale', locale);
          url.hash = hash;
          leaving = true;
          if (url.pathname === location.pathname && url.search === location.search) {
            history.replaceState(history.state, '', url);
            location.reload();
          } else {
            location.assign(url);
          }
        },
      });
      if (surface === 'form') show('form');
    } catch (error) {
      fail(error);
    }
  };

  const hasDraft = (): boolean => shell?.dirty === true || shell?.siteDesign?.dirty === true || editorControls?.timingChanged() === true;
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

  // A fallback form is a separate server-rendered editor. Never silently discard a
  // pending draft or post its original version after the hosted session has saved.
  toggle.addEventListener('click', () => {
    if (surface === 'studio') {
      const selected = shell?.snapshot?.type?.id.replace(/^content-type:/u, '');
      const current = typeSelector?.querySelector<HTMLSelectElement>('select')?.value;
      const changeType = selected && current && selected !== current;
      if (savedReturnPath || hasDraft() || changeType) {
        const url = new URL(savedReturnPath ?? location.href, location.origin);
        if (!savedReturnPath && changeType) url.searchParams.set('content_type', selected);
        url.searchParams.set('surface', 'form');
        leaveStudio(url.href);
        return;
      }
      switchSurface('form');
      return;
    }
    if (form?.closest('kumwe-dirty-form')?.hasAttribute('data-dirty')) {
      if (!window.confirm(status.dataset.messageDiscard)) return;
      form.closest('kumwe-dirty-form')?.removeAttribute('data-dirty');
      if (form instanceof HTMLFormElement) form.reset();
    }
    switchSurface('studio');
    void launch();
  });

  mount.addEventListener('studio-contextual-return-request', (event) => {
    event.preventDefault();
    if (editorControls) {
      editorControls.returnToContent();
      return;
    }
    const detail = (event as CustomEvent<ReturnRequestDetail>).detail;
    if (detail?.returnContext !== undefined) leaveStudio(returnPath);
  });

  mount.addEventListener('studio-contextual-save-complete', (event) => {
    const next = returnPathOf((event as CustomEvent<SaveCompleteDetail>).detail);
    if (next !== undefined) savedReturnPath = next;
    editorControls?.saved(next);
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
