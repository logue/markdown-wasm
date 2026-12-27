> For AI agents: the complete documentation index is available at /markdown-wasm/ja/llms.txt, the full documentation bundle is available at /markdown-wasm/ja/llms-full.txt.

# オプション

[`parse()`](/markdown-wasm/ja/api.md#parse) の第 2 引数に渡します。すべて省略できます。

| オプション | 型 | 初期値 | 説明 |
| - | - | - | - |
| `parseFlags` | `number` | `ParseFlags.DEFAULT` | 認識する構文。[ParseFlags](/markdown-wasm/ja/api/parse-flags.md) を参照。 |
| `xhtml` | `boolean` | `true` | 空要素を `<br>` ではなく `<br />` の形で出力します。 |
| `verbatimEntities` | `boolean` | `true` | `&copy;` などの実体参照をそのまま残します。`false` の場合は、HTML で必要なものを除き、対応する文字に変換します。 |
| `disableHeadlineAnchors` | `boolean` | `false` | 見出しにアンカーを付けません。 |
| `allowJSURIs` | `boolean` | `false` | `javascript:` リンクを残します。[信頼できない入力](/markdown-wasm/ja/guide/usage.md#untrusted-input)を参照。 |
| `bytes` | `boolean` | `false` | 次に `parse()` を呼び出すまで有効な `Uint8Array` を返します。 |
| `onCodeBlock` | `(langname, body) => string \| Uint8Array \| null` | `undefined` | コードブロックの中身を置き換えます。[シンタックスハイライト](/markdown-wasm/ja/guide/syntax-highlighting.md)を参照。 |
| `debug` | `boolean` | `false` | デバッグ用に予約されています。現在は効果がありません。 |
