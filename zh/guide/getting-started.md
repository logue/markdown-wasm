> For AI agents: the complete documentation index is available at /markdown-wasm/zh/llms.txt, the full documentation bundle is available at /markdown-wasm/zh/llms-full.txt.

# 快速开始

## 安装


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


## 转换 Markdown

先等待一次 `ready()`,之后可以随意多次调用 `parse()`。

```ts
import { parse, ready } from '@logue/markdown-wasm';

await ready();

const html = parse('# Hello\n\nThis is *Markdown*.');
```

:::warning
如果在 `ready()` 完成之前调用 `parse()`,会抛出错误。
:::

## Node.js

同样的代码也可以在 Node.js 中运行。wasm 文件会从已安装的包中读取。

```ts filename="convert.mjs"
import { readFile, writeFile } from 'node:fs/promises';

import { parse, ready } from '@logue/markdown-wasm';

await ready();
await writeFile('README.html', parse(await readFile('README.md', 'utf8')));
```

## 从 CDN 加载

不使用打包工具时,可以从 jsDelivr 导入 ESM 文件:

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

UMD 构建可以通过普通的 `<script>` 标签加载,并定义全局变量 `MarkdownWasm`:

```html
<script src="https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@2/dist/index.umd.js"></script>
<script>
  MarkdownWasm.ready().then(() => {
    document.body.innerHTML = MarkdownWasm.parse('# Hello');
  });
</script>
```

两种构建都会从脚本所在的目录加载 `markdown.wasm`。如果自行托管,请把这些文件放在一起。

## 包的导出

| 导出 | 内容 |
| - | - |
| `@logue/markdown-wasm` | ESM 构建和类型定义 |
| `@logue/markdown-wasm/umd` | UMD 构建 |
| `@logue/markdown-wasm/markdown.wasm` | wasm 文件 |

## 下一步

- [使用方法](/markdown-wasm/zh/guide/usage.md):语法、输出格式和不可信的输入
- [打包](/markdown-wasm/zh/guide/bundling.md):各打包工具的注意事项
