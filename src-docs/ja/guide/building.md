---
description: リポジトリの準備、ライブラリとドキュメントのビルド、C のソースから wasm バイナリを再ビルドする手順を説明します。
---

# ソースからビルド

## 準備

Node.js と pnpm が必要です。

```sh
git clone https://github.com/logue/markdown-wasm.git
cd markdown-wasm
pnpm install
pnpm run build
```

コンパイル済みの wasm バイナリは `src/generated/` にコミットされています。TypeScript のコード、デモ、ドキュメントを変更するだけなら、Emscripten は不要です。

## wasm バイナリを再ビルドする

`native/src/` の C コードを変更する場合は、[Emscripten](https://emscripten.org/docs/getting_started/downloads.html)、CMake、Python 3 をインストールしてから、次のコマンドを実行します。

```sh
pnpm run build:wasm
pnpm run build
```

`src/generated/` に `markdown.js` と `markdown.wasm` が出力されます。両方のファイルをコミットしてください。

## ディレクトリ構成

| ディレクトリ | 内容                              |
| ------------ | --------------------------------- |
| `src/`       | TypeScript のソースとテスト       |
| `native/`    | C のソースと CMake の設定         |
| `src-demo/`  | Playground ページに表示されるデモ |
| `src-docs/`  | このドキュメント                  |
| `theme/`     | ドキュメントのテーマ              |
| `benchmark/` | 他の Markdown ライブラリとの比較  |

## コマンド

| コマンド              | 説明                                  |
| --------------------- | ------------------------------------- |
| `pnpm run dev`        | デモをホットリロード付きで起動        |
| `pnpm run dev:docs`   | ドキュメントのサーバーを起動          |
| `pnpm run test`       | テストを実行                          |
| `pnpm run build`      | ライブラリを `dist/` にビルド         |
| `pnpm run build:docs` | デモとドキュメントを `docs/` にビルド |
