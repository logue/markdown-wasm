---
description: What markdown-wasm is, what it supports, and where its limits are.
---

# Introduction

**markdown-wasm** converts Markdown to HTML. The parser is [md4c](https://github.com/mity/md4c), written in C and compiled to WebAssembly. This package is a fork of [rsms/markdown-wasm](https://github.com/rsms/markdown-wasm) with an updated md4c and TypeScript types.

## Features

- **CommonMark syntax**, plus tables, strikethrough, task lists, autolinks, LaTeX math spans, wiki links, and underline
- **Synchronous parsing** after a single asynchronous initialization
- **String or byte input and output**
- **Anchors in headings**, which can be turned off
- **ESM build** for bundlers and Node.js, and a **UMD build** for `<script>` tags

## Limitations

- The output is not sanitized. See [Untrusted input](./usage#untrusted-input).
- The generated HTML differs from the CommonMark reference output in places, such as line breaks inside list items and how entities are written.
- The `onCodeBlock` option does not work correctly at the moment. See [Syntax highlighting](./syntax-highlighting).

## Benchmarks

The [`benchmark` directory](https://github.com/logue/markdown-wasm/tree/next/benchmark) compares markdown-wasm with commonmark, markdown-it, marked, micromark, remarkable, and showdown.

## Next steps

- [Getting started](./getting-started): install the package and convert your first document.
- [Playground](../playground): try it in your browser.
- [API](../api/): functions and options.
