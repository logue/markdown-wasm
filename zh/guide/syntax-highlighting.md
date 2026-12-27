> For AI agents: the complete documentation index is available at /markdown-wasm/zh/llms.txt, the full documentation bundle is available at /markdown-wasm/zh/llms-full.txt.

# 语法高亮

## 渲染后高亮

围栏代码块带有 `language-*` 类,[highlight.js](https://highlightjs.org/) 等高亮工具可以识别:

```ts
import { parse, ready } from '@logue/markdown-wasm';
import hljs from 'highlight.js/lib/common';

await ready();
element.innerHTML = parse(source);

for (const block of element.querySelectorAll('pre code[class^="language-"]')) {
  hljs.highlightElement(block);
}
```

[演练场](/markdown-wasm/zh/playground.md)也使用这种方式。

## `onCodeBlock` 选项

`onCodeBlock` 会在解析过程中替换每个代码块的内容,因此在没有 DOM 的环境中也能使用。回调会收到语言名称(没有时为空字符串)和未转义的代码:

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

返回 `null` 或空字符串时,会保留默认的转义输出。

:::warning
返回值会作为 HTML 直接插入 `<pre><code>`,不会经过转义。如果要自行返回 `body` 的内容,请先进行转义。
:::
