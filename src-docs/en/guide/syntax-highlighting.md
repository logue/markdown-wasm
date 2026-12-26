---
description: Highlight code blocks in the generated HTML, and the current state of the onCodeBlock option.
---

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

The [Playground](../playground) works this way.

## The `onCodeBlock` option

:::warning
`onCodeBlock` is meant to replace the contents of each code block during parsing. In the current version it receives an empty string for the first fenced block, its result is added after the original code, and inline code can disappear from the output. Do not use it until this is fixed.
:::
