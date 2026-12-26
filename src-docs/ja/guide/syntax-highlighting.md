---
description: 生成された HTML のコードブロックをハイライトする方法と、onCodeBlock オプションの現状について説明します。
---

# シンタックスハイライト

## 変換後にハイライトする

フェンス付きコードブロックには `language-*` クラスが付きます。[highlight.js](https://highlightjs.org/) などのハイライターは、このクラスを認識します。

```ts
import { parse, ready } from '@logue/markdown-wasm';
import hljs from 'highlight.js/lib/common';

await ready();
element.innerHTML = parse(source);

for (const block of element.querySelectorAll('pre code[class^="language-"]')) {
  hljs.highlightElement(block);
}
```

[Playground](../playground) もこの方法を使っています。

## `onCodeBlock` オプション

:::warning
`onCodeBlock` は、解析中に各コードブロックの中身を置き換えるためのオプションです。しかし現在のバージョンでは、最初のフェンス付きブロックで空文字列が渡され、戻り値は元のコードの後ろに追加され、インラインコードが出力から消えることがあります。修正されるまでは使わないでください。
:::
