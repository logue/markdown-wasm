---
description: markdown-wasm is a Markdown parser and HTML renderer based on md4c, compiled to WebAssembly for browsers and Node.js.
pageType: home

hero:
  name: markdown-wasm
  text: Markdown to HTML in WebAssembly
  tagline: The md4c parser, compiled to WebAssembly, for browsers and Node.js.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Playground
      link: /playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/markdown-wasm
features:
  - title: Written in C
    details: Parsing and rendering run in WebAssembly, based on md4c.
    icon: ⚡
    link: /guide/introduction
  - title: Two functions
    details: Wait for ready() once, then call parse() synchronously.
    icon: 🧩
    link: /guide/getting-started
  - title: Selectable syntax
    details: Turn tables, task lists, math, wiki links, and other extensions on or off with flags.
    icon: 🎛️
    link: /api/parse-flags
  - title: Works with bundlers
    details: The wasm binary is a separate file that bundlers detect and emit as an asset.
    icon: 📦
    link: /guide/bundling
---
