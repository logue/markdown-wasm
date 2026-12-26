---
description: Set up the repository, build the library and documentation, and rebuild the wasm binary from C.
---

# Building from Source

## Set up

Node.js and pnpm are required.

```sh
git clone https://github.com/logue/markdown-wasm.git
cd markdown-wasm
pnpm install
pnpm run build
```

The compiled wasm binary is checked in under `src/generated/`, so you do not need Emscripten to work on the TypeScript code, the demo, or the documentation.

## Rebuild the wasm binary

To change the C code in `native/src/`, install [Emscripten](https://emscripten.org/docs/getting_started/downloads.html), CMake, and Python 3. Then run:

```sh
pnpm run build:wasm
pnpm run build
```

This writes `markdown.js` and `markdown.wasm` to `src/generated/`. Commit both files.

## Project layout

| Directory    | Contents                                 |
| ------------ | ---------------------------------------- |
| `src/`       | TypeScript source and tests              |
| `native/`    | C source and CMake configuration         |
| `src-demo/`  | Demo shown on the Playground page        |
| `src-docs/`  | This documentation                       |
| `theme/`     | Documentation theme                      |
| `benchmark/` | Comparison with other Markdown libraries |

## Commands

| Command               | Description                                       |
| --------------------- | ------------------------------------------------- |
| `pnpm run dev`        | Start the demo with hot reload                    |
| `pnpm run dev:docs`   | Start the documentation server                    |
| `pnpm run test`       | Run the tests                                     |
| `pnpm run build`      | Build the library into `dist/`                    |
| `pnpm run build:docs` | Build the demo and the documentation into `docs/` |
