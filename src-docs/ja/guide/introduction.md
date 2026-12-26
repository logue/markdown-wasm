---
description: markdown-wasm の概要、対応している構文、制限事項について説明します。
---

# はじめに

**markdown-wasm** は Markdown を HTML に変換するライブラリです。パーサーには C 言語で書かれた [md4c](https://github.com/mity/md4c) を使い、WebAssembly にコンパイルしています。[rsms/markdown-wasm](https://github.com/rsms/markdown-wasm) のフォークで、md4c を更新し、TypeScript の型を付けています。

## 機能

- **CommonMark の構文**に加えて、表、取り消し線、タスクリスト、自動リンク、LaTeX 数式、Wiki リンク、下線に対応
- 最初に一度だけ非同期で初期化すれば、**解析は同期的に実行**
- **文字列とバイト列**の入出力
- **見出しのアンカー**(無効化も可能)
- バンドラーと Node.js 向けの **ESM ビルド**と、`<script>` タグ向けの **UMD ビルド**

## 制限事項

- 出力はサニタイズされません。[信頼できない入力](./usage#untrusted-input)を参照してください。
- リスト項目内の改行や実体参照の書き方など、生成される HTML が CommonMark の参照出力と異なる箇所があります。
- `onCodeBlock` オプションは現在正しく動作しません。[シンタックスハイライト](./syntax-highlighting)を参照してください。

## ベンチマーク

[`benchmark` ディレクトリ](https://github.com/logue/markdown-wasm/tree/next/benchmark)で、commonmark、markdown-it、marked、micromark、remarkable、showdown と比較しています。

## 次のステップ

- [はじめかた](./getting-started): パッケージをインストールして、最初の文書を変換します。
- [Playground](../playground): ブラウザで動作を試せます。
- [API](../api/): 関数とオプションの一覧です。
