> For AI agents: the complete documentation index is available at /markdown-wasm/llms.txt, the full documentation bundle is available at /markdown-wasm/llms-full.txt.

# Syntax Highlighting

## Highlight after rendering

Fenced code blocks get a `language-*` class, which highlighters such as [highlight.js](https://highlightjs.org/) recognize:

```ts
import { parse, ready } from '@logue/markdown-wasm';
import hljs from 'highlight.js/lib/common';

await ready();
element.innerHTML = parse(source);

for (const block of element.querySelectorAll('pre code[class^="language-"]')) {
  hljs.highlightElement(block);
}
```

The [Playground](/markdown-wasm/playground.md) works this way.

## The `onCodeBlock` option

`onCodeBlock` replaces the contents of each code block during parsing, so it also works without a DOM. It receives the language, or an empty string if there is none, and the unescaped code:

```ts
import { parse, ready } from '@logue/markdown-wasm';
import hljs from 'highlight.js/lib/common';

await ready();
element.innerHTML = parse(source, {
  onCodeBlock: (langname, body) =>
    hljs.getLanguage(langname)
      ? hljs.highlight(String(body), { language: langname }).value
      : null
});
```

Return `null` or an empty string to keep the default, escaped output.

:::warning
The returned value is inserted into `<pre><code>` as HTML, without escaping. Escape any part of `body` that you return yourself.
:::
