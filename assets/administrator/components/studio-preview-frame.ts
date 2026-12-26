import type { PreviewMeasurement, PreviewMessageEvent, PreviewMessageListener, PreviewMessageSource, PreviewMessageTarget } from '@kumwe/studio-preview';
import type { PreviewMarkerRect, PreviewRenderedPayload, StableId } from '@kumwe/studio-protocol';

/** Build a hidden frame without copying a single-use document URL or sharing its referrer policy. */
export function createStagingPreviewFrame(active: HTMLIFrameElement): HTMLIFrameElement {
  const candidate = document.createElement('iframe');
  // The frame's viewport size lives in its inline style, which the shell writes through the CSSOM.
  // Copying it as a `style` attribute would be refused by `style-src-attr 'none'`, leaving the swapped
  // frame at its stylesheet width, so the declarations are carried across through the CSSOM instead.
  const omitted = new Set(['data-studio-preview', 'hidden', 'slot', 'src', 'style']);
  for (const attribute of active.attributes) {
    if (!omitted.has(attribute.name)) candidate.setAttribute(attribute.name, attribute.value);
  }
  for (const property of Array.from(active.style)) {
    candidate.style.setProperty(
      property,
      active.style.getPropertyValue(property),
      active.style.getPropertyPriority(property),
    );
  }
  candidate.hidden = true;
  return candidate;
}

/** Accept only the complete single-use document and its approved inventory before swapping frames. */
export async function loadPreviewFrame(
  frame: HTMLIFrameElement,
  url: URL,
  rendered: Pick<PreviewRenderedPayload, 'requestId' | 'markers'>,
  signal: AbortSignal,
  canvas = false,
): Promise<void> {
  await new Promise<void>((resolve, reject) => {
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
        throwIfAborted(signal);
        const document = frame.contentDocument;
        const location = frame.contentWindow?.location;
        if (
          document === null
          || location === undefined
          || location.origin !== window.location.origin
          || location.pathname !== url.pathname
          || new URLSearchParams(location.search).get('render') !== rendered.requestId
          || document.contentType !== 'text/html'
          || document.querySelector(canvas ? 'main .studio-page' : '[data-kis-surface="core.administrator.content-editor"]') === null
        ) {
          throw new Error('The Studio preview document did not load its same-origin HTML contract.');
        }
        const actual = Array.from(document.querySelectorAll<HTMLElement>('[data-studio-preview-marker]'))
          .map((element) => element.getAttribute('data-studio-preview-marker'));
        if (
          actual.some((marker): marker is null => marker === null)
          || actual.length !== rendered.markers.length
          || rendered.markers.some((marker) => !actual.includes(marker))
        ) {
          throw new Error('The Studio preview marker inventory does not match the rendered response.');
        }
        finish();
      } catch (error) {
        finish(error instanceof Error ? error : new Error('The Studio preview document was invalid.'));
      }
    };
    const timeout = window.setTimeout(
      () => finish(new Error('The Studio preview document did not finish loading.')),
      10_000,
    );
    frame.addEventListener('load', onLoad);
    frame.src = url.toString();
  });
}

export async function measurePreviewFrame(
  frame: HTMLIFrameElement,
  markers: StableId[],
  signal: AbortSignal,
): Promise<PreviewMeasurement> {
  throwIfAborted(signal);
  const document = frame.contentDocument;
  const previewWindow = frame.contentWindow;
  if (document === null || previewWindow === null || previewWindow.location.origin !== window.location.origin) {
    throw new Error('The Studio preview frame is not available for same-origin measurement.');
  }
  const requested = new Set(markers);
  const rects = Object.create(null) as Record<StableId, PreviewMarkerRect[]>;
  const elements = document.querySelectorAll<HTMLElement>('[data-studio-preview-marker]');
  if (elements.length > 100_000) throw new Error('The Studio preview marker inventory is too large.');
  for (const element of elements) {
    const marker = element.getAttribute('data-studio-preview-marker');
    if (marker === null || !requested.has(marker)) continue;
    const fragments = element.getClientRects();
    if (fragments.length > 1_000) throw new Error('A Studio preview marker has too many rectangles.');
    for (const rect of fragments) {
      const member = {
        height: cssExtent(rect.height),
        width: cssExtent(rect.width),
        x: cssCoordinate(rect.x),
        y: cssCoordinate(rect.y),
      };
      (rects[marker] ??= []).push(member);
    }
  }
  throwIfAborted(signal);
  return {
    rects,
    viewport: {
      devicePixelRatio: positiveRatio(previewWindow.devicePixelRatio),
      height: cssExtent(previewWindow.innerHeight),
      scrollX: cssCoordinate(previewWindow.scrollX),
      scrollY: cssCoordinate(previewWindow.scrollY),
      width: cssExtent(previewWindow.innerWidth),
    },
  };
}

export function previewMarkerElement(frame: HTMLIFrameElement, marker: string): HTMLElement | undefined {
  for (const element of frame.contentDocument?.querySelectorAll<HTMLElement>('[data-studio-preview-marker]') ?? []) {
    if (element.getAttribute('data-studio-preview-marker') === marker) return element;
  }
  return undefined;
}

function cssCoordinate(value: number): number {
  if (!Number.isFinite(value) || Math.abs(value) > 100_000_000) {
    throw new Error('A Studio preview coordinate is outside the protocol bounds.');
  }
  return value;
}

function cssExtent(value: number): number {
  if (!Number.isFinite(value) || value < 0 || value > 100_000_000) {
    throw new Error('A Studio preview extent is outside the protocol bounds.');
  }
  return value;
}

function positiveRatio(value: number): number {
  if (!Number.isFinite(value) || value <= 0 || value > 100) {
    throw new Error('The Studio preview pixel ratio is outside the protocol bounds.');
  }
  return value;
}

export function throwIfAborted(signal: AbortSignal): void {
  if (signal.aborted) throw abortError();
}

export function abortError(): DOMException {
  return new DOMException('The Studio preview operation was aborted.', 'AbortError');
}

export function localPreviewBridge(origin: string): {
  clientSource: PreviewMessageSource;
  clientTarget: PreviewMessageTarget;
  hostSource: PreviewMessageSource;
  hostTarget: PreviewMessageTarget;
} {
  const clientSource = new LocalMessageSource();
  const hostSource = new LocalMessageSource();
  const clientTarget: PreviewMessageTarget = { postMessage: (data) => clientSource.emit({ data, origin, source: hostTarget }) };
  const hostTarget: PreviewMessageTarget = { postMessage: (data) => hostSource.emit({ data, origin, source: clientTarget }) };
  return { clientSource, clientTarget, hostSource, hostTarget };
}

class LocalMessageSource implements PreviewMessageSource {
  private readonly listeners = new Set<PreviewMessageListener>();
  addEventListener(_type: 'message', listener: PreviewMessageListener): void { this.listeners.add(listener); }
  removeEventListener(_type: 'message', listener: PreviewMessageListener): void { this.listeners.delete(listener); }
  emit(event: PreviewMessageEvent): void { queueMicrotask(() => this.listeners.forEach((listener) => listener(event))); }
}
