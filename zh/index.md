> For AI agents: the complete documentation index is available at /markdown-wasm/zh/llms.txt, the full documentation bundle is available at /markdown-wasm/zh/llms-full.txt.

# markdown-wasm

用 WebAssembly 将 Markdown 转换为 HTML

> 将 md4c 解析器编译为 WebAssembly,可在浏览器和 Node.js 中使用。

[快速开始](/zh/guide/getting-started) | [演练场](/zh/playground) | [GitHub](https://github.com/logue/markdown-wasm)

## Features

- [⚡ **使用 C 语言实现**](/zh/guide/introduction): 基于 md4c,解析和 HTML 渲染都在 WebAssembly 中完成。
- [🧩 **只有两个函数**](/zh/guide/getting-started): 先等待一次 ready(),之后即可同步调用 parse()。
- [🎛️ **可选语法**](/zh/api/parse-flags): 通过标志位开关表格、任务列表、数学公式、Wiki 链接等扩展语法。
- [📦 **支持打包工具**](/zh/guide/bundling): wasm 是独立文件,打包工具可以检测到它并作为资源输出。
