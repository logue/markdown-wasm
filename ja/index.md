> For AI agents: the complete documentation index is available at /markdown-wasm/ja/llms.txt, the full documentation bundle is available at /markdown-wasm/ja/llms-full.txt.

# markdown-wasm

WebAssembly で Markdown を HTML に変換

> md4c パーサーを WebAssembly にコンパイルし、ブラウザと Node.js で使えるようにしました。

[はじめる](/ja/guide/getting-started) | [Playground](/ja/playground) | [GitHub](https://github.com/logue/markdown-wasm)

## Features

- [⚡ **C 言語で実装**](/ja/guide/introduction): md4c をベースに、解析と HTML の生成を WebAssembly で行います。
- [🧩 **関数は 2 つだけ**](/ja/guide/getting-started): 最初に ready() を待てば、あとは parse() を同期的に呼び出せます。
- [🎛️ **構文を選べる**](/ja/api/parse-flags): 表、タスクリスト、数式、Wiki リンクなどの拡張構文をフラグで切り替えられます。
- [📦 **バンドラー対応**](/ja/guide/bundling): wasm バイナリは独立したファイルなので、バンドラーが検出してアセットとして出力します。
