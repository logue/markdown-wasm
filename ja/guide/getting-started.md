> For AI agents: the complete documentation index is available at /markdown-wasm/ja/llms.txt, the full documentation bundle is available at /markdown-wasm/ja/llms-full.txt.

# はじめかた

## インストール


```sh [npm]
npm install @logue/markdown-wasm
```

```sh [yarn]
yarn add @logue/markdown-wasm
```

```sh [pnpm]
pnpm add @logue/markdown-wasm
```

```sh [bun]
bun add @logue/markdown-wasm
```

```sh [deno]
deno add npm:@logue/markdown-wasm
```

```sh [vlt]
vlt install @logue/markdown-wasm
```


## Markdown を変換する

最初に一度だけ `ready()` を待てば、あとは何度でも `parse()` を呼び出せます。

```ts
import { parse, ready } from '@logue/markdown-wasm';

await ready();

const html = parse('# Hello\n\nThis is *Markdown*.');
```

:::warning
`ready()` が完了する前に `parse()` を呼び出すと、エラーになります。
:::

## Node.js

同じコードが Node.js でも動きます。wasm バイナリは、インストールしたパッケージから読み込まれます。

```ts filename="convert.mjs"
import { readFile, writeFile } from 'node:fs/promises';

import { parse, ready } from '@logue/markdown-wasm';

await ready();
await writeFile('README.html', parse(await readFile('README.md', 'utf8')));
```

## CDN から読み込む

バンドラーを使わない場合は、jsDelivr の ESM ファイルを import します。

```html
<script type="module">
  import {
    parse,
    ready
  } from 'https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@2/dist/index.es.js';

  await ready();
  document.body.innerHTML = parse('# Hello');
</script>
```

UMD ビルドは通常の `<script>` タグで読み込めます。グローバル変数 `MarkdownWasm` が定義されます。

```html
<script src="https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@2/dist/index.umd.js"></script>
<script>
  MarkdownWasm.ready().then(() => {
    document.body.innerHTML = MarkdownWasm.parse('# Hello');
  });
</script>
```

どちらのビルドも、スクリプトと同じディレクトリから `markdown.wasm` を読み込みます。自分でホストする場合は、同じ場所に置いてください。

## パッケージの export

| Export | 内容 |
| - | - |
| `@logue/markdown-wasm` | ESM ビルドと型定義 |
| `@logue/markdown-wasm/umd` | UMD ビルド |
| `@logue/markdown-wasm/markdown.wasm` | wasm バイナリ |

## 次のステップ

- [使い方](/markdown-wasm/ja/guide/usage.md): 構文、出力形式、信頼できない入力の扱い
- [バンドル](/markdown-wasm/ja/guide/bundling.md): バンドラーごとの注意点
