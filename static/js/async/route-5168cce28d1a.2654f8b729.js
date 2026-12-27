"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["w"],{ce(e,r,n){n.N(r);var s=n.r("A8"),d=n.r("R");function h(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...d.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"简介",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#简介",children:"#"}),"简介"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"markdown-wasm"})," 用于将 Markdown 转换为 HTML。解析器是用 C 语言编写的 ",(0,s.jsx)(r.a,{href:"https://github.com/mity/md4c",rel:"noopener noreferrer",target:"_blank",children:"md4c"}),",并编译为 WebAssembly。本包是 ",(0,s.jsx)(r.a,{href:"https://github.com/rsms/markdown-wasm",rel:"noopener noreferrer",target:"_blank",children:"rsms/markdown-wasm"})," 的分支,更新了 md4c 并提供 TypeScript 类型。"]}),`
`,(0,s.jsxs)(r.h2,{id:"功能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["支持 ",(0,s.jsx)(r.strong,{children:"CommonMark 语法"}),",以及表格、删除线、任务列表、自动链接、LaTeX 数学公式、Wiki 链接和下划线"]}),`
`,(0,s.jsxs)(r.li,{children:["只需异步初始化一次,之后",(0,s.jsx)(r.strong,{children:"同步解析"})]}),`
`,(0,s.jsxs)(r.li,{children:["输入和输出均支持",(0,s.jsx)(r.strong,{children:"字符串或字节"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"标题锚点"}),",可以关闭"]}),`
`,(0,s.jsxs)(r.li,{children:["面向打包工具和 Node.js 的 ",(0,s.jsx)(r.strong,{children:"ESM 构建"}),",以及面向 ",(0,s.jsx)(r.code,{children:"<script>"})," 标签的 ",(0,s.jsx)(r.strong,{children:"UMD 构建"})]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"限制",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["输出不会经过清理。请参阅",(0,s.jsx)(r.a,{href:"/zh/guide/usage.html#untrusted-input",children:"不可信的输入"}),"。"]}),`
`,(0,s.jsx)(r.li,{children:"生成的 HTML 在某些地方与 CommonMark 参考输出不同,例如列表项内的换行和实体的写法。"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"基准测试",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基准测试",children:"#"}),"基准测试"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsxs)(r.a,{href:"https://github.com/logue/markdown-wasm/tree/master/benchmark",rel:"noopener noreferrer",target:"_blank",children:[(0,s.jsx)(r.code,{children:"benchmark"})," 目录"]}),"将 markdown-wasm 与 commonmark、markdown-it、marked、micromark、remarkable 和 showdown 进行了比较。"]}),`
`,(0,s.jsxs)(r.h2,{id:"下一步",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步",children:"#"}),"下一步"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/zh/guide/getting-started.html",children:"快速开始"}),":安装并转换第一个文档。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/zh/playground.html",children:"演练场"}),":在浏览器中试用。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/zh/api.html",children:"API"}),":函数和选项。"]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...d.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(h,{...e})}):h(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Fguide%2Fintroduction.md"]={toc:[{id:"功能",text:"功能",depth:2},{id:"限制",text:"限制",depth:2},{id:"基准测试",text:"基准测试",depth:2},{id:"下一步",text:"下一步",depth:2}],title:"简介",headingTitle:"简介",frontmatter:{description:"介绍 markdown-wasm 是什么、支持哪些语法以及有哪些限制。"}},n.d(r,{},{default:i})}}]);