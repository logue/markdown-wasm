> For AI agents: the complete documentation index is available at /markdown-wasm/zh/llms.txt, the full documentation bundle is available at /markdown-wasm/zh/llms-full.txt.

# 简介

**markdown-wasm** 用于将 Markdown 转换为 HTML。解析器是用 C 语言编写的 [md4c](https://github.com/mity/md4c),并编译为 WebAssembly。本包是 [rsms/markdown-wasm](https://github.com/rsms/markdown-wasm) 的分支,更新了 md4c 并提供 TypeScript 类型。

## 功能

- 支持 **CommonMark 语法**,以及表格、删除线、任务列表、自动链接、LaTeX 数学公式、Wiki 链接和下划线
- 只需异步初始化一次,之后**同步解析**
- 输入和输出均支持**字符串或字节**
- **标题锚点**,可以关闭
- 面向打包工具和 Node.js 的 **ESM 构建**,以及面向 `<script>` 标签的 **UMD 构建**

## 限制

- 输出不会经过清理。请参阅[不可信的输入](/markdown-wasm/zh/guide/usage.md#untrusted-input)。
- 生成的 HTML 在某些地方与 CommonMark 参考输出不同,例如列表项内的换行和实体的写法。

## 基准测试

[`benchmark` 目录](https://github.com/logue/markdown-wasm/tree/master/benchmark)将 markdown-wasm 与 commonmark、markdown-it、marked、micromark、remarkable 和 showdown 进行了比较。

## 下一步

- [快速开始](/markdown-wasm/zh/guide/getting-started.md):安装并转换第一个文档。
- [演练场](/markdown-wasm/zh/playground.md):在浏览器中试用。
- [API](/markdown-wasm/zh/api.md):函数和选项。
