> For AI agents: the complete documentation index is available at /markdown-wasm/llms.txt, the full documentation bundle is available at /markdown-wasm/llms-full.txt.

# Bundling

## How the wasm binary is loaded

The ESM build refers to the binary like this:

```js
new URL('markdown.wasm', import.meta.url);
```

Rspack, Rsbuild, webpack 5, and Vite production builds recognize this pattern and emit the file as an asset. No loader or plugin is needed.

## Vite development server

Vite pre-bundles dependencies during development, which moves the script away from the binary. Exclude the package from pre-bundling:

```ts filename="vite.config.ts"
import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    exclude: ['@logue/markdown-wasm']
  }
});
```

## Serving the file

Serve `.wasm` files as `application/wasm`. With another type the browser prints a warning and falls back to a slower way of loading.

## Content Security Policy

If your site sets a Content Security Policy, `script-src` must include `'wasm-unsafe-eval'`.
