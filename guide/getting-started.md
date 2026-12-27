> For AI agents: the complete documentation index is available at /markdown-wasm/llms.txt, the full documentation bundle is available at /markdown-wasm/llms-full.txt.

# Getting Started

## Installation


```sh [npm]
npm install @logue/markdown-wasm
```

```sh [yarn]
yarn add @logue/markdown-wasm
```

```sh [pnpm]
pnpm add @logue/markdown-wasm
```

```sh [bun]
bun add @logue/markdown-wasm
```

```sh [deno]
deno add npm:@logue/markdown-wasm
```

```sh [vlt]
vlt install @logue/markdown-wasm
```


## Convert Markdown

Wait for `ready()` once, then call `parse()` as often as you like.

```ts
import { parse, ready } from '@logue/markdown-wasm';

await ready();

const html = parse('# Hello\n\nThis is *Markdown*.');
```

:::warning
`parse()` throws an error if it is called before `ready()` has finished.
:::

## Node.js

The same code runs in Node.js. The wasm binary is read from the installed package.

```ts filename="convert.mjs"
import { readFile, writeFile } from 'node:fs/promises';

import { parse, ready } from '@logue/markdown-wasm';

await ready();
await writeFile('README.html', parse(await readFile('README.md', 'utf8')));
```

## Load from a CDN

Without a bundler, import the ESM file from jsDelivr:

```html
<script type="module">
  import {
    parse,
    ready
  } from 'https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@2/dist/index.es.js';

  await ready();
  document.body.innerHTML = parse('# Hello');
</script>
```

The UMD build works with a classic `<script>` tag and defines the global variable `MarkdownWasm`:

```html
<script src="https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@2/dist/index.umd.js"></script>
<script>
  MarkdownWasm.ready().then(() => {
    document.body.innerHTML = MarkdownWasm.parse('# Hello');
  });
</script>
```

Both builds load `markdown.wasm` from the same directory as the script. If you host the files yourself, keep them together.

## Package exports

| Export | Contents |
| - | - |
| `@logue/markdown-wasm` | ESM build with types |
| `@logue/markdown-wasm/umd` | UMD build |
| `@logue/markdown-wasm/markdown.wasm` | The wasm binary |

## Next steps

- [Usage](/markdown-wasm/guide/usage.md): syntax, output format, and untrusted input
- [Bundling](/markdown-wasm/guide/bundling.md): notes for each bundler
