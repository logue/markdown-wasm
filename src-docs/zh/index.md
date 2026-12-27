---
description: markdown-wasm 是将 md4c 编译为 WebAssembly 的 Markdown 解析器与 HTML 渲染器,适用于浏览器和 Node.js。
pageType: home

hero:
  name: markdown-wasm
  text: 用 WebAssembly 将 Markdown 转换为 HTML
  tagline: 将 md4c 解析器编译为 WebAssembly,可在浏览器和 Node.js 中使用。
  actions:
    - theme: brand
      text: 快速开始
      link: /zh/guide/getting-started
    - theme: alt
      text: 演练场
      link: /zh/playground
    - theme: alt
      text: GitHub
      link: https://github.com/logue/markdown-wasm
features:
  - title: 使用 C 语言实现
    details: 基于 md4c,解析和 HTML 渲染都在 WebAssembly 中完成。
    icon: ⚡
    link: /zh/guide/introduction
  - title: 只有两个函数
    details: 先等待一次 ready(),之后即可同步调用 parse()。
    icon: 🧩
    link: /zh/guide/getting-started
  - title: 可选语法
    details: 通过标志位开关表格、任务列表、数学公式、Wiki 链接等扩展语法。
    icon: 🎛️
    link: /zh/api/parse-flags
  - title: 支持打包工具
    details: wasm 是独立文件,打包工具可以检测到它并作为资源输出。
    icon: 📦
    link: /zh/guide/bundling
---
