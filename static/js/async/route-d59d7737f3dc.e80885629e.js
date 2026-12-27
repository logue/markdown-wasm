"use strict";(self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).push([[3],{Bx(e,r,n){n.N(r);var s=n.r("A8"),d=n.r("R");function h(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...d.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"はじめに",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#はじめに",children:"#"}),"はじめに"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.strong,{children:"markdown-wasm"})," は Markdown を HTML に変換するライブラリです。パーサーには C 言語で書かれた ",(0,s.jsx)(r.a,{href:"https://github.com/mity/md4c",rel:"noopener noreferrer",target:"_blank",children:"md4c"})," を使い、WebAssembly にコンパイルしています。",(0,s.jsx)(r.a,{href:"https://github.com/rsms/markdown-wasm",rel:"noopener noreferrer",target:"_blank",children:"rsms/markdown-wasm"})," のフォークで、md4c を更新し、TypeScript の型を付けています。"]}),`
`,(0,s.jsxs)(r.h2,{id:"機能",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#機能",children:"#"}),"機能"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"CommonMark の構文"}),"に加えて、表、取り消し線、タスクリスト、自動リンク、LaTeX 数式、Wiki リンク、下線に対応"]}),`
`,(0,s.jsxs)(r.li,{children:["最初に一度だけ非同期で初期化すれば、",(0,s.jsx)(r.strong,{children:"解析は同期的に実行"})]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"文字列とバイト列"}),"の入出力"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.strong,{children:"見出しのアンカー"}),"(無効化も可能)"]}),`
`,(0,s.jsxs)(r.li,{children:["バンドラーと Node.js 向けの ",(0,s.jsx)(r.strong,{children:"ESM ビルド"}),"と、",(0,s.jsx)(r.code,{children:"<script>"})," タグ向けの ",(0,s.jsx)(r.strong,{children:"UMD ビルド"})]}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"制限事項",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#制限事項",children:"#"}),"制限事項"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:["出力はサニタイズされません。",(0,s.jsx)(r.a,{href:"/ja/guide/usage.html#untrusted-input",children:"信頼できない入力"}),"を参照してください。"]}),`
`,(0,s.jsx)(r.li,{children:"リスト項目内の改行や実体参照の書き方など、生成される HTML が CommonMark の参照出力と異なる箇所があります。"}),`
`]}),`
`,(0,s.jsxs)(r.h2,{id:"ベンチマーク",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ベンチマーク",children:"#"}),"ベンチマーク"]}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsxs)(r.a,{href:"https://github.com/logue/markdown-wasm/tree/master/benchmark",rel:"noopener noreferrer",target:"_blank",children:[(0,s.jsx)(r.code,{children:"benchmark"})," ディレクトリ"]}),"で、commonmark、markdown-it、marked、micromark、remarkable、showdown と比較しています。"]}),`
`,(0,s.jsxs)(r.h2,{id:"次のステップ",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#次のステップ",children:"#"}),"次のステップ"]}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/ja/guide/getting-started.html",children:"はじめかた"}),": パッケージをインストールして、最初の文書を変換します。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/ja/playground.html",children:"Playground"}),": ブラウザで動作を試せます。"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"/ja/api.html",children:"API"}),": 関数とオプションの一覧です。"]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...d.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(h,{...e})}):h(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["ja%2Fguide%2Fintroduction.md"]={toc:[{id:"機能",text:"機能",depth:2},{id:"制限事項",text:"制限事項",depth:2},{id:"ベンチマーク",text:"ベンチマーク",depth:2},{id:"次のステップ",text:"次のステップ",depth:2}],title:"はじめに",headingTitle:"はじめに",frontmatter:{description:"markdown-wasm の概要、対応している構文、制限事項について説明します。"}},n.d(r,{},{default:i})}}]);