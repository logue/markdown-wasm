> For AI agents: the complete documentation index is available at /markdown-wasm/ja/llms.txt, the full documentation bundle is available at /markdown-wasm/ja/llms-full.txt.

# 使い方

## 構文を選ぶ

`parseFlags` で構文を選びます。省略した場合は `ParseFlags.DEFAULT` が使われます。

```ts
import { ParseFlags, parse, ready } from '@logue/markdown-wasm';

await ready();

parse(source, { parseFlags: ParseFlags.DIALECT_GITHUB });
```

フラグはビット値なので、`|` で組み合わせ、`& ~` で取り除けます。

```ts
parse(source, {
  parseFlags:
    (ParseFlags.DEFAULT | ParseFlags.LATEX_MATH_SPANS) &
    ~ParseFlags.PERMISSIVE_ATX_HEADERS
});
```

すべてのフラグは [ParseFlags](/markdown-wasm/ja/api/parse-flags.md) に載せています。

## 見出しのアンカー

初期設定では、すべての見出しにアンカーが付きます。

```html
<h2><a id="usage" class="anchor" aria-hidden="true" href="#usage"></a>Usage</h2>
```

ID に使われるのは ASCII の英数字だけです。日本語だけの見出しのように英数字を含まない場合は ID が空になり、同じ文字列の見出しには同じ ID が付きます。ID を自分で生成する場合は、アンカーを無効にしてください。

```ts
parse(source, { disableHeadlineAnchors: true });
```

## 改行と空要素

空要素は `<br />` のような XHTML 形式で出力されます。`<br>` のような HTML 形式にするには `xhtml: false` を指定します。

## バイト列を扱う

`parse()` には UTF-8 の `Uint8Array` も渡せます。`bytes: true` を指定すると戻り値も `Uint8Array` になります。結果をファイルやレスポンスに書き出すだけなら、デコードを省けます。

```ts
const bytes = parse(source, { bytes: true });
```

:::warning
返される配列は WebAssembly のメモリを直接参照しており、次に `parse()` を呼び出すと上書きされます。使い続ける場合は `slice()` でコピーしてください。
:::

## 信頼できない入力 \{#untrusted-input}

初期設定では、Markdown 中の HTML は `<script>` も含めてそのまま出力されます。`ParseFlags.NO_HTML` を指定するとエスケープされます。

```ts
parse(source, { parseFlags: ParseFlags.DEFAULT | ParseFlags.NO_HTML });
```

ただし、これだけでは安全な出力になりません。初期設定の `allowJSURIs: false` は、文字参照で書かれたものも含めて `javascript:` リンクを取り除きますが、画像の URL や `data:` などの他のスキームは取り除きません。他人が書いた入力を表示する前に、必ず [DOMPurify](https://github.com/cure53/DOMPurify) などのサニタイザーを通してください。

```ts
import DOMPurify from 'dompurify';

element.innerHTML = DOMPurify.sanitize(parse(source));
```
