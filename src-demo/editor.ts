import { carbonDark, carbonLight } from '@c60/codemirror-theme';
import { EditorView } from '@codemirror/view';
// Registers `<code-mirror>`.
import 'vue-codemirror6/wc-auto';

import type { LanguageSupport } from '@codemirror/language';

export type CodeMirrorElement = HTMLElementTagNameMap['code-mirror'];

/** Same height as the preview (see `--pane-height` in styles.scss), scrolling inside the editor. */
const layout = EditorView.theme({
  '&': { height: 'var(--pane-height)' },
  '.cm-scroller': {
    fontFamily: 'var(--font-mono)',
    lineHeight: '1.5',
    overflow: 'auto'
  }
});

/** Switch the editor between the light and dark Carbon themes. */
export function setEditorTheme(editor: CodeMirrorElement, dark: boolean): void {
  editor.dark = dark;
  // A theme is a CodeMirror extension. Replacing the array reconfigures the editor.
  editor.extensions = [
    dark ? carbonDark : carbonLight,
    layout,
    EditorView.contentAttributes.of({
      'aria-label': editor.readonly ? 'Generated HTML' : 'Markdown source'
    })
  ];
}

/** Apply the settings shared by the editors in this demo. */
export function setupEditor(
  editor: CodeMirrorElement,
  language: LanguageSupport,
  readonly = false
): void {
  editor.basic = true;
  editor.wrap = true;
  editor.readonly = readonly;
  editor.language = language;
}
