> For AI agents: the complete documentation index is available at /markdown-wasm/llms.txt, the full documentation bundle is available at /markdown-wasm/llms-full.txt.

***

title: API Overview
description: The functions exported by markdown-wasm: ready() and parse().
--------------------------------------------------------------------------

# API Overview

## `ready()`

```ts
function ready(): Promise<MarkdownModule>;
```

Loads and initializes the wasm module. Wait for it before you call `parse()`.

Call it once. Every call creates a new wasm instance and replaces the previous one. The returned value is the low-level module, which you normally do not need.

## `parse()`

```ts
function parse(
  source: string | Uint8Array,
  options?: Partial<ParseOptions>
): Uint8Array | string | null | undefined;
```

Converts Markdown to HTML.

| Parameter | Type | Description |
| - | - | - |
| `source` | `string \| Uint8Array` | Markdown source. A `Uint8Array` must contain UTF-8. |
| `options` | `Partial<ParseOptions>` | See [Options](/markdown-wasm/api/options.md). |

Returns a string, or a `Uint8Array` if `bytes` is `true`. It throws an error if the module is not initialized or if the parser reports an error.

## `ParseFlags`

Constants for the `parseFlags` option. See [ParseFlags](/markdown-wasm/api/parse-flags.md).
