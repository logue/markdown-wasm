---
description: 为生成的 HTML 中的代码块添加高亮,以及 onCodeBlock 选项的现状。
---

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

[演练场](../playground)也使用这种方式。

## `onCodeBlock` 选项

:::warning
`onCodeBlock` 用于在解析过程中替换每个代码块的内容。但在当前版本中,第一个围栏代码块会收到空字符串,返回值会被追加到原始代码之后,行内代码也可能从输出中消失。在修复之前请不要使用。
:::
