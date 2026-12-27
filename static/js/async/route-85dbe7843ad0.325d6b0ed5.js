"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([["5ho"],{Fp(e,r,n){n.N(r);var s=n.r("A8"),t=n.r("R");function i(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...t.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"introduction",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#introduction",children:"#"}),"Introduction"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"markdown-wasm"})," converts Markdown to HTML. The parser is ",(0,s.jsx)(r.a,{href:"https://github.com/mity/md4c",rel:"noopener noreferrer",target:"_blank",children:"md4c"}),", written in C and compiled to WebAssembly. This package is a fork of ",(0,s.jsx)(r.a,{href:"https://github.com/rsms/markdown-wasm",rel:"noopener noreferrer",target:"_blank",children:"rsms/markdown-wasm"})," with an updated md4c and TypeScript types."]}),`
`,(0,s.jsxs)(r.h2,{id:"features",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#features",children:"#"}),"Features"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"CommonMark syntax"}),", plus tables, strikethrough, task lists, autolinks, LaTeX math spans, wiki links, and underline"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Synchronous parsing"})," after a single asynchronous initialization"]}),`
`,(0,s.jsx)(r.li,{children:(0,s.jsx)(r.strong,{children:"String or byte input and output"})}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"Anchors in headings"}),", which can be turned off"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"ESM build"})," for bundlers and Node.js, and a ",(0,s.jsx)(r.strong,{children:"UMD build"})," for ",(0,s.jsx)(r.code,{children:"<script>"})," tags"]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"limitations",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#limitations",children:"#"}),"Limitations"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["The output is not sanitized. See ",(0,s.jsx)(r.a,{href:"/guide/usage.html#untrusted-input",children:"Untrusted input"}),"."]}),`
`,(0,s.jsx)(r.li,{children:"The generated HTML differs from the CommonMark reference output in places, such as line breaks inside list items and how entities are written."}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"benchmarks",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#benchmarks",children:"#"}),"Benchmarks"]}),`
`,(0,s.jsxs)(r.p,{children:["The ",(0,s.jsxs)(r.a,{href:"https://github.com/logue/markdown-wasm/tree/master/benchmark",rel:"noopener noreferrer",target:"_blank",children:[(0,s.jsx)(r.code,{children:"benchmark"})," directory"]})," compares markdown-wasm with commonmark, markdown-it, marked, micromark, remarkable, and showdown."]}),`
`,(0,s.jsxs)(r.h2,{id:"next-steps",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#next-steps",children:"#"}),"Next steps"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/guide/getting-started.html",children:"Getting started"}),": install the package and convert your first document."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/playground.html",children:"Playground"}),": try it in your browser."]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/api.html",children:"API"}),": functions and options."]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fguide%2Fintroduction.md"]={toc:[{id:"features",text:"Features",depth:2},{id:"limitations",text:"Limitations",depth:2},{id:"benchmarks",text:"Benchmarks",depth:2},{id:"next-steps",text:"Next steps",depth:2}],title:"Introduction",headingTitle:"Introduction",frontmatter:{description:"What markdown-wasm is, what it supports, and where its limits are."}},n.d(r,{},{default:a})}}]);