/**
 * Messages exchanged with the documentation site.
 * Keep in sync with `src-docs/components/DemoIframe.tsx`.
 */
type ResizeIframeMessage = { type: 'resize-iframe'; height: string };
type SetThemeMessage = { type: 'set-theme'; dark: boolean };

/** Whether the demo runs inside an iframe (embedded in the documentation site). */
export const isEmbedded = globalThis.self !== globalThis.top;

function isSetThemeMessage(data: unknown): data is SetThemeMessage {
  return (
    typeof data === 'object' &&
    data !== null &&
    (data as Partial<SetThemeMessage>).type === 'set-theme'
  );
}

/**
 * When embedded, follow the parent page's theme and report the content height
 * so the parent can size the iframe. Does nothing when opened standalone.
 *
 * @param setDark Called with the theme of the parent page.
 */
export function connectToParent(setDark: (dark: boolean) => void): void {
  if (!isEmbedded) {
    return;
  }

  document.documentElement.dataset.embedded = '';
  const { origin } = globalThis.location;

  function postHeight(): void {
    const message: ResizeIframeMessage = {
      type: 'resize-iframe',
      height: String(Math.ceil(document.body.getBoundingClientRect().height))
    };
    globalThis.parent.postMessage(message, origin);
  }

  globalThis.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.origin === origin && isSetThemeMessage(event.data)) {
      setDark(event.data.dark);
      // Heights posted before the parent page was hydrated are lost, so send it again.
      postHeight();
    }
  });

  new ResizeObserver(postHeight).observe(document.body);
}
