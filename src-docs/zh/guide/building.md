---
description: 准备仓库、构建库和文档,以及从 C 源码重新构建 wasm 文件的步骤。
---

# 从源码构建

## 准备

需要 Node.js 和 pnpm。

```sh
git clone https://github.com/logue/markdown-wasm.git
cd markdown-wasm
pnpm install
pnpm run build
```

编译好的 wasm 文件已提交到 `src/generated/`,因此修改 TypeScript 代码、演示或文档时不需要 Emscripten。

## 重新构建 wasm 文件

如需修改 `native/src/` 中的 C 代码,请安装 [Emscripten](https://emscripten.org/docs/getting_started/downloads.html)、CMake 和 Python 3,然后运行:

```sh
pnpm run build:wasm
pnpm run build
```

该命令会将 `markdown.js` 和 `markdown.wasm` 输出到 `src/generated/`。请提交这两个文件。

## 目录结构

| 目录         | 内容                     |
| ------------ | ------------------------ |
| `src/`       | TypeScript 源码和测试    |
| `native/`    | C 源码和 CMake 配置      |
| `src-demo/`  | 演练场页面中的演示       |
| `src-docs/`  | 本文档                   |
| `theme/`     | 文档主题                 |
| `benchmark/` | 与其他 Markdown 库的比较 |

## 命令

| 命令                  | 说明                       |
| --------------------- | -------------------------- |
| `pnpm run dev`        | 启动支持热更新的演示       |
| `pnpm run dev:docs`   | 启动文档服务器             |
| `pnpm run test`       | 运行测试                   |
| `pnpm run build`      | 将库构建到 `dist/`         |
| `pnpm run build:docs` | 将演示和文档构建到 `docs/` |
