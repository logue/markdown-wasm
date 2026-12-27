> For AI agents: the complete documentation index is available at /markdown-wasm/zh/llms.txt, the full documentation bundle is available at /markdown-wasm/zh/llms-full.txt.

# 打包

## wasm 文件的加载方式

ESM 构建以如下方式引用该文件:

```js
new URL('markdown.wasm', import.meta.url);
```

Rspack、Rsbuild、webpack 5 以及 Vite 的生产构建都能识别这种写法,并将文件作为资源输出。不需要 loader 或插件。

## Vite 开发服务器

Vite 在开发时会预构建依赖,导致脚本与 wasm 文件的位置不一致。请将本包排除在预构建之外:

```ts filename="vite.config.ts"
import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    exclude: ['@logue/markdown-wasm']
  }
});
```

## 提供文件

请以 `application/wasm` 类型提供 `.wasm` 文件。使用其他类型时,浏览器会显示警告,并改用较慢的加载方式。

## 内容安全策略

如果网站设置了内容安全策略(CSP),`script-src` 必须包含 `'wasm-unsafe-eval'`。
