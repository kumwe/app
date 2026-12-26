import { findNode } from './studio-insertion';
import { parseStudioMotion } from '@kumwe/studio-core';
import type { KumweStudioContextualElement, StudioContextualChangeDetail, StudioPreviewBinding } from '@kumwe/studio';
import { computePreviewDraftDigest, PreviewClient, PreviewHost } from '@kumwe/studio-preview';
import { createStudioParallax, type StudioParallaxHandle } from '@kumwe/studio-renderer-web';
import type {
  HostRequestContext, PreviewPort, PreviewRenderedPayload, PreviewRenderPayload, StudioConfiguration,
} from '@kumwe/studio-protocol';
import {
  loadPreviewFrame, localPreviewBridge, measurePreviewFrame, previewMarkerElement, throwIfAborted,
} from './studio-preview-frame';

export interface PreviewChannel {
  readonly channelId: string;
  readonly documentPath: string;
  readonly origin: string;
  readonly sourceId: string;
}

/**
 * Both Content and Studio use the same authenticated session and two monotonic sequences.
 * Complete each render and its one-use navigation together. Dropping an in-flight navigation
 * could otherwise leave a gap in the server's document sequence or supersede a saved preview.
 */
export class ContentPreviewChannel {
  private sequence = 0;
  private documentSequence = 0;
  private tail = Promise.resolve();
  private readonly attachments = new Map<string, object>();

  constructor(readonly session: StudioConfiguration, readonly channel: PreviewChannel) {}

  headers(): Record<string, string> {
    return {
      'X-Kumwe-Studio-Preview-Channel': this.channel.channelId,
      'X-Kumwe-Studio-Preview-Source': this.channel.sourceId,
      'X-Kumwe-Studio-Preview-Sequence': String(this.sequence++),
    };
  }

  ordered<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.tail.then(operation);
    this.tail = result.then(() => undefined, () => undefined);
    return result;
  }

  documentUrl(requestId: string): URL {
    const url = new URL(this.channel.documentPath, this.channel.origin);
    url.search = new URLSearchParams({
      channel: this.channel.channelId,
      context: this.session.resourceContext.key,
      generation: this.session.sessionGeneration,
      render: requestId,
      sequence: String(this.documentSequence++),
      source: this.channel.sourceId,
    }).toString();
    return url;
  }

  /** Augment only the exact preview call issued through Studio's configured HTTP adapter. */
  transport(input: RequestInfo | URL, init: RequestInit | undefined): Promise<Response> | undefined {
    if (typeof init?.body !== 'string' || !this.attachments.size) return undefined;
    const request = JSON.parse(init.body) as { context: HostRequestContext; arguments: Record<string, unknown> };
    const context = request.context;
    const attachment = this.attachments.get(context.requestId);
    if (!attachment) return undefined;
    this.attachments.delete(context.requestId);
    if (context.operationId === 'studio.operation/preview.render') {
      request.arguments['kumwe.app/canvas'] = attachment;
    }
    const body = JSON.stringify(request);
    const headers = new Headers(init.headers);
    const sequence = this.sequence;
    for (const [key, value] of Object.entries(this.headers())) headers.set(key, value);
    const deadline = AbortSignal.timeout(20_000);
    const signal = init.signal ? AbortSignal.any([init.signal, deadline]) : deadline;
    return fetch(input, { ...init, headers, body, signal, mode: 'same-origin' }).then((response) => {
      // The body limit runs before Studio can claim a sequence. An edit that shrinks
      // the draft must still be able to render. Never retry an ambiguous delivery.
      if (response.status === 413 && response.headers.get('content-type')?.startsWith('application/problem+json')
        && this.sequence === sequence + 1) this.sequence = sequence;
      return response;
    });
  }

  async send<T>(operation: 'render' | 'cancel', attachment: object, send: (context: HostRequestContext) => Promise<T>): Promise<T> {
    const requestId = `canvas/${crypto.randomUUID()}`;
    this.attachments.set(requestId, attachment);
    try {
      return await send({
        operationId: `studio.operation/preview.${operation}`,
        protocolVersion: this.session.protocolVersion,
        requestId,
        locale: this.session.locale.resolved,
        resourceContextKey: this.session.resourceContext.key,
        sessionGeneration: this.session.sessionGeneration,
      });
    } finally {
      this.attachments.delete(requestId);
    }
  }
}

/** A real responsive viewport. Only the frame is scaled, never the page's layout or its fonts. */
function canvasSurface(shell: KumweStudioContextualElement, title: string) {
  const holder = document.createElement('div');
  holder.slot = 'preview';
  holder.style.display = 'block';
  holder.style.position = 'relative';
  holder.style.overflow = 'hidden';
  shell.append(holder);
  let active: HTMLIFrameElement | undefined;
  let width = 0;
  let scale = 1;
  let offset = 0;
  let animation: number | undefined;
  let pane: HTMLElement | undefined;
  let parallax: StudioParallaxHandle | undefined;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // In the script-free preview only the outer pane scrolls. Convert its bounds
  // into the same CSS pixel space the public runtime sees inside a real window.
  const updateMotion = (): void => {
    if (!parallax || !active || !pane || !pane.clientHeight) return;
    parallax.update({
      top: (pane.getBoundingClientRect().top + pane.clientTop - active.getBoundingClientRect().top) / scale,
      height: pane.clientHeight / scale,
      width,
    });
  };

  const layout = (): void => {
    const page = active?.contentDocument;
    if (!active || !page?.body || !holder.clientWidth) return;
    const available = holder.clientWidth;
    scale = Math.min(1, available / width);
    offset = (available - scale * width) / 2;
    const height = Math.max(320, Math.ceil(page.body.getBoundingClientRect().height));
    active.style.height = `${height}px`;
    active.style.left = `${offset}px`;
    active.style.transform = `scale(${scale})`;
    holder.style.height = `${Math.ceil(height * scale)}px`;
    const nextPane = parallax
      ? shell.blueprintElement?.shadowRoot?.querySelector<HTMLElement>('main.canvas') ?? undefined
      : undefined;
    if (pane !== nextPane) {
      if (pane) {
        pane.removeEventListener('scroll', refresh);
        resize.unobserve(pane);
      }
      pane = nextPane;
      if (pane) {
        pane.addEventListener('scroll', refresh, { passive: true });
        resize.observe(pane);
      }
    }
    updateMotion();
  };
  const refresh = (): void => {
    if (animation !== undefined) return;
    animation = requestAnimationFrame(() => {
      animation = undefined;
      layout();
      shell.blueprintElement?.refreshPreviewGeometry();
    });
  };
  // Give continuous slider feedback while the authoritative draft is being rendered.
  // A command can only alter the motion of its already admitted, marked block.
  let settleAfter = 0;
  let preserveScrollFor: string | undefined;
  const adjustMotion = (event: Event): void => {
    const detail = (event as CustomEvent<StudioContextualChangeDetail>).detail;
    if (event.target !== shell || detail?.artifact !== 'blueprint') return;
    settleAfter = 0;
    preserveScrollFor = undefined;
    const { command, snapshot } = detail;
    if (command?.type !== 'studio.command/set-motion' && !(
      (command?.type === 'studio.command/set-property' || command?.type === 'studio.command/unset-property')
      && command.payload.property === 'design'
    )) return;
    const doc = active?.contentDocument;
    if (!doc) return;
    // Undo and redo carry the originating command. Read the resulting document.
    const node = findNode(snapshot.state.blueprint.roots, command.payload.nodeId);
    if (!node) return;
    const marker = doc.querySelector<HTMLElement>(
      `[data-studio-preview-marker][data-studio-node="${CSS.escape(node.id)}"]`,
    );
    if (!marker) return;
    const design = node.properties.design;
    const enabled = design && typeof design === 'object' && !Array.isArray(design) && design.animation === 'parallax';
    if (!enabled && !marker.hasAttribute('data-studio-parallax')) return;
    parallax?.dispose();
    if (enabled) {
      const motion = parseStudioMotion(node.motion ?? {});
      marker.dataset.studioAnimation = 'parallax';
      marker.dataset.studioParallax = JSON.stringify({ ...shell.siteDesign?.style.motion, ...motion });
    } else {
      delete marker.dataset.studioAnimation;
      delete marker.dataset.studioParallax;
    }
    parallax = doc.querySelector('[data-studio-parallax]') ? createStudioParallax(doc) : undefined;
    layout();
    refresh();
    preserveScrollFor = node.id;
    if (command.type === 'studio.command/set-motion') settleAfter = performance.now() + 120;
  };
  shell.addEventListener('studio-contextual-change', adjustMotion);
  const resize = new ResizeObserver(refresh);
  resize.observe(holder);
  reduced.addEventListener('change', refresh);

  const load = async (url: URL, result: PreviewRenderedPayload, viewport: string, signal: AbortSignal): Promise<void> => {
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-same-origin');
    frame.title = title;
    // Website navigation can contain focusable controls. Keep the named frame in the
    // keyboard order even though its sandbox prevents the public scripts from running.
    frame.tabIndex = 0;
    frame.hidden = true;
    const nextWidth = shell.viewports?.find((v) => v.id === viewport)?.previewWidth;
    if (!nextWidth) throw new Error('Unrecognized Studio viewport.');
    frame.width = String(nextWidth);
    frame.height = '900';
    frame.style.position = 'absolute';
    frame.style.top = '0';
    frame.style.maxWidth = 'none';
    frame.style.border = '0';
    frame.style.transformOrigin = 'top left';
    holder.append(frame);
    try {
      await loadPreviewFrame(frame, url, result, signal, true);
      throwIfAborted(signal);
      const doc = frame.contentDocument;
      if (!doc?.body || !doc.querySelector<HTMLLinkElement>('link[data-studio-composition]')?.sheet) {
        throw new Error('The website stylesheet did not load.');
      }
      const prevent = (event: Event) => event.preventDefault();
      for (const event of ['submit', 'auxclick', 'dragstart']) doc.addEventListener(event, prevent, true);
      doc.addEventListener('click', (event) => {
        const target = event.target as Element | null;
        if (target?.closest?.('a,button,input,form')) event.preventDefault();
        const marker = target?.closest?.('[data-studio-preview-marker]')?.getAttribute('data-studio-preview-marker');
        if (marker && frame === active && result.markerMap[marker]) surface.activate(marker);
      }, true);
      frame.hidden = false;
      frame.style.visibility = 'hidden';
      // Force layout at the selected CSS width before asking for the site's fonts.
      doc.body.getBoundingClientRect();
      // Slow fonts must not hold the session's ordered queue indefinitely. Re-measure
      // the current document when late fonts finish, even if the body height is unchanged.
      const fonts = doc.fonts.ready.then(() => { if (active === frame) refresh(); });
      await Promise.race([fonts, new Promise<void>((resolve) => window.setTimeout(resolve, 2_000))]);
      throwIfAborted(signal);
      // The Studio pane owns scrolling. Resolve the theme's viewport-relative minimums
      // at the original height so stretching to show the footer cannot grow them again.
      const main = doc.querySelector<HTMLElement>('main.site-main');
      if (main) main.style.minHeight = getComputedStyle(main).minHeight;
      doc.body.style.minHeight = getComputedStyle(doc.body).minHeight;
      doc.documentElement.style.overflow = 'hidden';
      if (active) {
        parallax?.dispose();
        if (active.contentDocument?.body) resize.unobserve(active.contentDocument.body);
        active.remove();
      }
      active = frame;
      parallax = doc.querySelector('[data-studio-parallax]') ? createStudioParallax(doc) : undefined;
      width = nextWidth;
      frame.dataset.studioCanvas = '';
      frame.style.visibility = 'visible';
      resize.observe(doc.body);
      layout();
      refresh();
    } catch (error) {
      frame.remove();
      throw error;
    }
  };
  const surface = {
    load,
    async settle(signal: AbortSignal) {
      // Superseded intermediate stops need no preview grants or frame navigations.
      const delay = settleAfter - performance.now();
      if (delay > 0) await new Promise<void>((resolve) => window.setTimeout(resolve, delay));
      throwIfAborted(signal);
    },
    activate: (_marker: string): void => undefined,
    reveal(marker: string) {
      const element = active && previewMarkerElement(active, marker);
      if (!element || !active) return;
      // The host reselects the same node after rendering. Keep the author at
      // the scroll position where they are comparing the edited effect.
      const preserve = preserveScrollFor !== undefined && element.getAttribute('data-studio-node') === preserveScrollFor;
      preserveScrollFor = undefined;
      if (preserve) return;
      const rect = element.getBoundingClientRect();
      const bounds = active.getBoundingClientRect();
      const pane = shell.blueprintElement?.shadowRoot?.querySelector<HTMLElement>('main.canvas');
      if (pane) {
        const top = bounds.top + rect.top * scale;
        const area = pane.getBoundingClientRect();
        if (top < area.top || top + rect.height * scale > area.bottom) {
          pane.scrollBy({ top: top - area.top - 80, behavior: 'instant' });
        }
      }
    },
    async measure(markers: string[], signal: AbortSignal) {
      if (!active) throw new Error('The Studio canvas is unavailable.');
      layout();
      const measured = await measurePreviewFrame(active, markers, signal);
      for (const fragments of Object.values(measured.rects)) {
        for (const rect of fragments) {
          rect.x = rect.x * scale + offset;
          rect.y *= scale;
          rect.width *= scale;
          rect.height *= scale;
        }
      }
      measured.viewport.width = holder.clientWidth || width;
      measured.viewport.height = holder.clientHeight || Math.ceil(measured.viewport.height * scale);
      return measured;
    },
    dispose() {
      pane?.removeEventListener('scroll', refresh);
      shell.removeEventListener('studio-contextual-change', adjustMotion);
      reduced.removeEventListener('change', refresh);
      parallax?.dispose();
      resize.disconnect();
      if (animation !== undefined) cancelAnimationFrame(animation);
      holder.remove();
    },
  };
  return surface;
}

/** Bind one hosted editor to a script-free, same-origin document and its measured block markers. */
export function bindContentCanvas(
  shell: KumweStudioContextualElement,
  port: PreviewPort,
  connection: ContentPreviewChannel,
  title: string,
): StudioPreviewBinding {
  const { channel, session } = connection;
  const bridge = localPreviewBridge(channel.origin);
  const shared = {
    channelId: channel.channelId,
    sessionGeneration: session.sessionGeneration,
    targetOrigin: channel.origin,
  };
  const client = new PreviewClient({ ...shared, timeoutMilliseconds: 30_000, source: bridge.clientSource, target: bridge.hostTarget });
  const surface = canvasSurface(shell, title);
  let staged: { digest: string; input: object; signal: AbortSignal } | undefined;
  let current: PreviewRenderedPayload | undefined;
  let unclaimedDigest: string | undefined;
  const render = async (payload: PreviewRenderPayload, signal: AbortSignal): Promise<PreviewRenderedPayload> => {
    const attempt = staged;
    if (!attempt || attempt.digest !== payload.draftDigest) throw new Error('No matching Studio draft.');
    return connection.ordered(async () => {
      throwIfAborted(attempt.signal);
      throwIfAborted(signal);
      unclaimedDigest = payload.draftDigest;
      const response = await connection.send('render', attempt.input, (context) => port.render(payload, context));
      const result = response.value;
      throwIfAborted(attempt.signal);
      throwIfAborted(signal);
      if (result.requestId !== payload.requestId || result.draftDigest !== payload.draftDigest) {
        throw new Error('The preview does not match the current draft.');
      }
      const pending = AbortSignal.any([attempt.signal, signal]);
      await surface.load(connection.documentUrl(payload.requestId), result, payload.viewport, pending);
      throwIfAborted(pending);
      unclaimedDigest = undefined;
      current = result;
      return result;
    });
  };
  const host = new PreviewHost({
    ...shared, source: bridge.hostSource, target: bridge.clientTarget,
    renderer: 'core.renderer/layout',
    viewports: ['compact', 'medium', 'expanded'],
    render, measure: surface.measure,
  });
  surface.activate = (marker) => {
    if (current?.markerMap[marker]) host.announceActivation({ interaction: 'activate', marker });
  };
  host.onSelect(({ nodeId, reveal }) => {
    if (!reveal || !current) return;
    const marker = Object.keys(current.markerMap).find((key) => current?.markerMap[key] === nodeId);
    if (marker) surface.reveal(marker);
  });
  host.onDispose(({ draftDigest }) => {
    current = undefined;
    // A queued edit has no server grant, and a loaded frame has already consumed its
    // grant. Cancel only a dispatched, unclaimed render when typing overtakes it.
    if (draftDigest && draftDigest === unclaimedDigest) {
      unclaimedDigest = undefined;
      void connection.ordered(() => connection.send('cancel', {}, (context) => port.cancel(draftDigest, context)))
        .catch(() => undefined);
    }
  });
  shell.addController({ hostDisconnected() { host.dispose(); surface.dispose(); } });
  host.announce();
  return {
    client,
    editByDefault: true,
    async stage(blueprint, { signal }) {
      await surface.settle(signal);
      const snapshot = shell.snapshot;
      const { siteDesign } = shell;
      if (!snapshot) throw new Error('No live Content editor.');
      const { model, entry } = snapshot.state;
      const input = {
        state: { blueprint, model, entry },
        ...(siteDesign?.dirty ? { website: siteDesign.style } : {}),
      };
      const digest = await computePreviewDraftDigest(blueprint);
      throwIfAborted(signal);
      staged = { digest, input, signal };
      return { artifactId: blueprint.id, draftDigest: digest, draftRevision: blueprint.revision };
    },
  };
}
