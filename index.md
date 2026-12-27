> For AI agents: the complete documentation index is available at /markdown-wasm/llms.txt, the full documentation bundle is available at /markdown-wasm/llms-full.txt.

# markdown-wasm

Markdown to HTML in WebAssembly

> The md4c parser, compiled to WebAssembly, for browsers and Node.js.

[Get Started](/guide/getting-started) | [Playground](/playground) | [GitHub](https://github.com/logue/markdown-wasm)

## Features

- [⚡ **Written in C**](/guide/introduction): Parsing and rendering run in WebAssembly, based on md4c.
- [🧩 **Two functions**](/guide/getting-started): Wait for ready() once, then call parse() synchronously.
- [🎛️ **Selectable syntax**](/api/parse-flags): Turn tables, task lists, math, wiki links, and other extensions on or off with flags.
- [📦 **Works with bundlers**](/guide/bundling): The wasm binary is a separate file that bundlers detect and emit as an asset.
