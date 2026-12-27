---
description: 生成された HTML のコードブロックを、変換後、または onCodeBlock オプションで解析中にハイライトする方法を説明します。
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

`onCodeBlock` は、解析中に各コードブロックの中身を置き換えます。そのため、DOM がない環境でも使えます。コールバックには、言語名(ない場合は空文字列)と、エスケープ前のコードが渡されます。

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

`null` または空文字列を返すと、通常どおりエスケープされたコードが出力されます。

:::warning
戻り値は、エスケープされずに HTML として `<pre><code>` の中に挿入されます。`body` の内容を自分で返す場合は、エスケープしてください。
:::
