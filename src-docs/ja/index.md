---
description: markdown-wasm は md4c を WebAssembly にコンパイルした、ブラウザと Node.js 向けの Markdown パーサー・HTML レンダラーです。
pageType: home

hero:
  name: markdown-wasm
  text: WebAssembly で Markdown を HTML に変換
  tagline: md4c パーサーを WebAssembly にコンパイルし、ブラウザと Node.js で使えるようにしました。
  actions:
    - theme: brand
      text: はじめる
      link: /ja/guide/getting-started
    - theme: alt
      text: Playground
      link: /ja/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/markdown-wasm
features:
  - title: C 言語で実装
    details: md4c をベースに、解析と HTML の生成を WebAssembly で行います。
    icon: ⚡
    link: /ja/guide/introduction
  - title: 関数は 2 つだけ
    details: 最初に ready() を待てば、あとは parse() を同期的に呼び出せます。
    icon: 🧩
    link: /ja/guide/getting-started
  - title: 構文を選べる
    details: 表、タスクリスト、数式、Wiki リンクなどの拡張構文をフラグで切り替えられます。
    icon: 🎛️
    link: /ja/api/parse-flags
  - title: バンドラー対応
    details: wasm バイナリは独立したファイルなので、バンドラーが検出してアセットとして出力します。
    icon: 📦
    link: /ja/guide/bundling
---
