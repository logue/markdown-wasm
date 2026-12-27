(()=>{"use strict";var e,t,r,n,a,o,i,s,l,c,d={HN(){},xx(e,t,r){e.exports=r.p+"static/wasm/762ba6b092.module.wasm"},D3(e){e.exports=`# Example

A third of the distance across the Beach, the meadow ends and sand begins. This slopes gradually up for another third of the distance, to the foot of the sand hills, which seem tumbled into their places by some mighty power, sometimes three tiers of them deep, sometimes two, _and sometimes only one._ A third of the distance across the Beach, the meadow ends and sand begins.

The outline of this inner shore is most irregular, curving and bending in and out and back upon itself, making coves and points and creeks and channels, and often pushing out in flats with not water enough on them at low tide to wet your ankles.

## Subtitle

This is another fine paragraph

### Smaller subtitle

This is a paragraph \`with\` ~style~ *italic* _italic_ **bold** __bold__

![image](https://www.gravatar.com/avatar/55cd40fddaa006a743cbf7532f021ee1?s=256)

*Hello [link](https://logue.dev/) lol*

Hello [*link*](https://logue.dev/) lol "cat"

Hello from *[link](https://logue.dev/)* to __everyone__ \`reading this\`

Here's an [**important** anchor link](#example).

line 1
line 2

Code & Poetry
-------------

    You can also indent
    blocks to display
    code or poetry.

    Indented code/poetry blocks
    can be hard-wrapped.

**Or, wrap your code in three backticks:**

\`\`\`js
function codeBlocks() {
  return "Can be inserted"
}
\`\`\`


### Embedded HTML

With default settings, markdown-wasm allows embedded HTML.

> It has been disabled in this demo for safety reasons, by means of setting \`ParseFlags.NO_HTML\`.
> Not setting the \`NO_HTML\` flag allows embedding HTML like this:

<input type="text" value="type"></input>


### Block Quotes

> You can insert quotes by
> preceeding each line with \`>\`.
>
> Blockquotes can also contain line
> breaks.


## Lists

### Unordered lists

- Unordered
- Lists
- Hello

- Nested 1
  - Nested 1-1
  - Nested 1-2
- Nested 2
  - Nested 2-1

### Ordered lists

1. Ordered
2. Lists
4. Numbers are ignored
1. Ordered

121) Ordered lists can start
122) with any number and
123) use . as well as ) as a separator.

### Task lists

- [ ] Task 1
- [x] Task 2
- [ ] Task 3
- Regular list item

## Tables

| Column 1 | Column 2 | Column 3 | Column 4
|----------|:---------|:--------:|---------:
| default | left | center | right

### Table of image file types

| Header                    | Mime type    | Extensions | Description
|---------------------------|--------------|------------|-------------
| \`89 50 4E 47 0D 0A 1A 0A\` | image/png    | png        | PNG image
| \`47 49 46 38 39 61\`       | image/gif    | gif        | GIF image
| \`FF D8 FF\`                | image/jpeg   | jpg jpeg   | JPEG image
| \`4D 4D 00 2B\`             | image/tiff   | tif tiff   | TIFF image
| \`42 4D\`                   | image/bmp    | bmp        | Bitmap image
| \`00 00 01 00\`             | image/x-icon | ico        | Icon image
`},FE(e,t,r){var n=r("dq"),a=r("x");r("P");let o=a.L.theme({"&":{height:"var(--pane-height)"},".cm-scroller":{fontFamily:"var(--font-mono)",lineHeight:"1.5",overflow:"auto"}});r.d(t,{},{$:function(e,t){let r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];e.basic=!0,e.wrap=!0,e.readonly=r,e.language=t},B:function(e,t){e.dark=t,e.extensions=[t?n._:n.w,o,a.L.contentAttributes.of({"aria-label":e.readonly?"Generated HTML":"Markdown source"})]}})},X(e,t,r){let n=globalThis.self!==globalThis.top;r.d(t,{},{A:function(e){if(!n)return;document.documentElement.dataset.embedded="";let{origin:t}=globalThis.location;function r(){let e={type:"resize-iframe",height:String(Math.ceil(document.body.getBoundingClientRect().height))};globalThis.parent.postMessage(e,t)}globalThis.addEventListener("message",n=>{var a;n.origin===t&&"object"==typeof(a=n.data)&&null!==a&&"set-theme"===a.type&&(e(n.data.dark),r())}),new ResizeObserver(r).observe(document.body)},n:n})},h(e,t,r){r.a(e,async function(e,t){try{r("c"),r("A"),r("V"),r("pS"),r("YO"),r("UJ"),r("B"),r("G"),r("sT");var n=r("q"),a=r("WH"),o=r("S5"),i=r("Q"),s=r("FE"),l=r("X"),c=r("D3"),d=r("cC"),u=r("kP");function h(e){let t=document.querySelector(`#${e}`);if(!t)throw Error(`Demo element not found: #${e}`);return t}r("HN");let e=h("markdown-input"),p=h("html-output"),b=h("preview"),w=h("status"),E=h("preset"),_=h("flags"),y=h("xhtml"),v=h("anchors"),T=h("entities"),A=h("theme-toggle");function f(t){document.documentElement.dataset.carbonTheme=t?"g100":"white",A.toggled=t,s.B(e,t),s.B(p,t)}let k=Object.entries({"Syntax extensions":["TABLES","STRIKETHROUGH","TASK_LISTS","LATEX_MATH_SPANS","WIKI_LINKS","UNDERLINE"],Autolinks:["PERMISSIVE_URL_AUTO_LINKS","PERMISSIVE_EMAIL_AUTO_LINKS","PERMISSIVE_WWW_AUTOLINKS"],"Parsing rules":["PERMISSIVE_ATX_HEADERS","COLLAPSE_WHITESPACE","NO_INDENTED_CODE_BLOCKS"]}).flatMap(e=>{let[t,r]=e,n=document.createElement("cds-column");n.setAttribute("sm","4"),n.setAttribute("md","4"),n.setAttribute("lg","5");let a=document.createElement("cds-checkbox-group");a.setAttribute("legend-text",t);let o=r.map(e=>{let t=document.createElement("cds-checkbox");return t.id=`flag-${e}`,t.value=e,t.labelText=e,t});return a.append(...o),n.append(a),_.append(n),o});function m(e){let t=d.h[e];for(let e of k)e.checked=(t&d.h[e.value])!=0}function g(){let t=0;for(let e of k)e.checked&&(t|=d.h[e.value]);let r=e.value,n=performance.now(),a=u.q(r,{parseFlags:t|d.h.NO_HTML,xhtml:y.checked,disableHeadlineAnchors:!v.checked,verbatimEntities:T.checked}),o=performance.now()-n;for(let e of(p.value=a,b.innerHTML=a,b.querySelectorAll('pre code[class^="language-"]')))i.A.highlightElement(e);let s=new TextEncoder().encode(r).length;w.textContent=`${s.toLocaleString("en")} bytes parsed in ${o.toFixed(2)} ms`}s.$(e,o.w()),s.$(p,a.q(),!0),e.value=c,h("github-icon").icon=n.A,h("github").addEventListener("click",()=>{globalThis.open("https://github.com/logue/markdown-wasm","_blank","noopener")}),h("site-header").hidden=l.n,h("site-footer").hidden=l.n,h("page-grid").toggleAttribute("full-width",l.n),f(globalThis.matchMedia("(prefers-color-scheme: dark)").matches),l.A(f),A.addEventListener("cds-toggle-changed",e=>{f(e.detail.checked)}),h("view").addEventListener("cds-content-switcher-selected",e=>{let{value:t}=e.detail.item;b.hidden="preview"!==t,p.hidden="html"!==t}),m("DEFAULT");try{for(let t of(await u.G(),g(),e.addEventListener("update:model-value",g),E.addEventListener("cds-select-selected",e=>{m(e.detail.value),g()}),[...k,y,v,T]))t.addEventListener("cds-checkbox-changed",g)}catch(e){w.textContent=`Failed to load markdown.wasm: ${String(e)}`}t()}catch(e){t(e)}},1)},kP(e,t,r){let n;r.d(t,{q:()=>c,G:()=>l});var a=async function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};var t=!!globalThis.window,n=!!globalThis.WorkerGlobalScope,a=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(a){let{createRequire:e}=globalThis.process.getBuiltinModule("node:module");var o=e("file:///home/runner/work/markdown-wasm/markdown-wasm/src/generated/markdown.js")}var i,s,l=(e,t)=>{throw t},c="file:///home/runner/work/markdown-wasm/markdown-wasm/src/generated/markdown.js",d="";if(a){var u=o("node:fs");c.startsWith("file:")&&(d=o("node:path").dirname(o("node:url").fileURLToPath(c))+"/"),s=e=>(e=g(e)?new URL(e):e,u.readFileSync(e)),i=async e=>(e=g(e)?new URL(e):e,u.readFileSync(e,void 0)),process.argv.slice(2),l=(e,t)=>{throw process.exitCode=e,t}}else if(t||n){try{d=new URL(".",c).href}catch{}i=async e=>{if((e=await fetch(e,{credentials:"same-origin"})).ok)return e.arrayBuffer();throw Error(e.status+" : "+e.url)}}console.log.bind(console);var h,f=console.error.bind(console),m=!1,g=e=>e.startsWith("file://");function p(){if(!T?.buffer?.resizable){var t=ei.buffer;e.HEAP8=T=new Int8Array(t),e.HEAP16=_=new Int16Array(t),e.HEAPU8=L=new Uint8Array(t),e.HEAPU16=new Uint16Array(t),e.HEAP32=y=new Int32Array(t),e.HEAPU32=S=new Uint32Array(t),e.HEAPF32=A=new Float32Array(t),e.HEAPF64=k=new Float64Array(t),e.HEAP64=v=new BigInt64Array(t),e.HEAPU64=new BigUint64Array(t)}}function b(e){throw f(e=`Aborted(${e})`),m=!0,new WebAssembly.RuntimeError(e+". Build with -sASSERTIONS for more info.")}class w{name="ExitStatus";constructor(e){this.message=`Program terminated with exit(${e})`,this.status=e}}var E,_,y,v,T,A,k,S,L,x,I=t=>{for(;t.length>0;)t.shift()(e)},U=()=>b(""),H=0,P=()=>{H=0},M=e=>{if(e instanceof w||"unwind"==e)return h;l(1,e)},O=e=>{h=e,l(e,new w(e))},C=e=>{h=e,O(e)},F=function(e){for(var t=arguments.length,r=Array(t>1?t-1:0),n=1;n<t;n++)r[n-1]=arguments[n];if(!m)try{return e(...r)}catch(e){M(e)}finally{}},N=new Map,R=(e,t)=>(N.has(e)&&(clearTimeout(N.get(e)),N.delete(e)),t&&(t=setTimeout(()=>{N.delete(e),F(en,e,performance.now())},t),N.set(e,t)),0),W=e=>{e=(e-ei.buffer.byteLength+65535)/65536|0;try{return ei.grow(e),p(),1}catch(e){}},D=e=>{var t=L.length;if((e>>>=0)>0x80000000)return!1;for(var r=1;r<=4;r*=2){var n=t*(1+.2/r);if(n=Math.min(n,e+0x6000000),W(Math.min(0x80000000,65536*Math.ceil(Math.max(e,n)/65536))))return!0}return!1},B=e=>{var t=e.length;return[t%128|128,t>>7,...e]},j={i:127,p:127,j:126,f:125,d:124,e:111},K=e=>B(Array.from(e,e=>j[e])),$={},G=(e,t)=>{var r=$[t];return r||(r=Uint8Array.of(0,97,115,109,1,0,0,0,1,...B([1,96,...K(t.slice(1)),...K("v"===t[0]?"":t[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),r=$[t]=new WebAssembly.Module(r)),new WebAssembly.Instance(r,{e:{f:e}}).exports.f},V=[],q=()=>V.length?V.pop():es.grow(1),z=[],J=e=>{var t=z[e];return t||(z[e]=t=es.get(e)),t},X=(e,t)=>{if(x)for(var r=e;r<e+t;r++){var n=J(r);n&&x.set(n,r)}},Y=e=>(x||(x=new WeakMap,X(0,es.length)),x.get(e)||0),Q=(e,t)=>{es.set(e,t),z[e]=es.get(e)},Z=(e,t)=>{var r=Y(e);if(r)return r;r=q();try{Q(r,e)}catch(n){if(!(n instanceof TypeError))throw n;Q(r,t=G(e,t))}return x.set(e,r),r},ee=[],et=globalThis.TextDecoder&&new TextDecoder,er=(e,t,r,n)=>{if(r=t+r,n)return r;for(;e[t]&&!(t>=r);)++t;return t};e.ExitStatus=w,e.callRuntimeCallbacks=I,e.getValue=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"i8";switch(t.endsWith("*")&&(t="*"),t){case"i1":case"i8":return T[e];case"i16":return _[e>>1];case"i32":return y[e>>2];case"i64":return v[e>>3];case"float":return A[e>>2];case"double":return k[e>>3];case"*":return S[e>>2];default:b(`invalid type for getValue: ${t}`)}},e.setValue=function(e,t){let r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"i8";switch(r.endsWith("*")&&(r="*"),r){case"i1":case"i8":T[e]=t;break;case"i16":_[e>>1]=t;break;case"i32":y[e>>2]=t;break;case"i64":v[e>>3]=BigInt(t);break;case"float":A[e>>2]=t;break;case"double":k[e>>3]=t;break;case"*":S[e>>2]=t;break;default:b(`invalid type for setValue: ${r}`)}},e.stackRestore=e=>ea(e),e.stackSave=()=>eo(),e.__abort_js=U,e.__emscripten_runtime_keepalive_clear=P,e.runtimeKeepaliveCounter=H,e.__setitimer_js=R,e.callUserCallback=F,e.handleException=M,e.maybeExit=()=>{},e.keepRuntimeAlive=()=>!0,e._exit=C,e.exitJS=C,e._proc_exit=O,e.clearTimers=()=>{for(var e of N.values())clearTimeout(e)},e.timers=N,e._emscripten_get_now=()=>performance.now(),e._emscripten_resize_heap=D,e.alignMemory=(e,t)=>Math.ceil(e/t)*t,e.getHeapMax=()=>0x80000000,e.growMemory=W,e.ptrToString=function(e){return"0x"+(e>>>0).toString(16).padStart(8,"0")},e.addFunction=Z,e.addFunctionInternal=Z,e.convertJsFunctionToWasm=G,e.generateTypePack=K,e.uleb128EncodeWithLen=B,e.wasmTypeCodes=j,e.wrapperModuleCache=$,e.functionsInTableMap=x,e.getEmptyTableSlot=q,e.freeTableIndexes=V,e.getFunctionAddress=Y,e.updateTableMap=X,e.getWasmTableEntry=J,e.wasmTableMirror=z,e.setWasmTableEntry=Q,e.removeFunction=e=>{x.delete(J(e)),Q(e,null),V.push(e)},e.addOnPostRun=e=>ee.push(e),e.onPostRuns=ee,e.UTF8ArrayToString=function(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2?arguments[2]:void 0,n=arguments.length>3?arguments[3]:void 0;if((r=er(e,t,r,n))-t>16&&e.buffer&&et)return et.decode(e.subarray(t,r));for(n="";t<r;){var a=e[t++];if(128&a){var o=63&e[t++];if((224&a)==192)n+=String.fromCharCode((31&a)<<6|o);else{var i=63&e[t++];(a=(240&a)==224?(15&a)<<12|o<<6|i:(7&a)<<18|o<<12|i<<6|63&e[t++])<65536?n+=String.fromCharCode(a):(a-=65536,n+=String.fromCharCode(55296|a>>10,56320|1023&a))}}else n+=String.fromCharCode(a)}return n},e.UTF8Decoder=et,e.findStringEnd=er;var en,ea,eo,ei,es,el,ec={e:U,d:P,a:R,b:D,c:O};return el=await async function(){var t={a:ec};return E??=e.locateFile?d+"markdown.wasm":new URL(r("xx"),r.b).href,e._wrealloc=(t=el=(await async function(e){if(!a)try{var t=fetch(E,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(t,e)}catch(e){f(`wasm streaming compile failed: ${e}`),f("falling back to ArrayBuffer instantiation")}return async function(e,t){try{var r=await async function(e){try{return await i(e)}catch{}if(s)e=s(e);else throw"both async and sync fetching of the wasm failed";return e}(e);return await WebAssembly.instantiate(r,t)}catch(e){f(`failed to asynchronously prepare wasm: ${e}`),b(e)}}(E,e)}(t)).instance.exports).h,e._wfree=t.i,e._WErrGetCode=t.j,e._WErrGetMsg=t.k,e._WErrClear=t.l,e._parseUTF8=t.m,en=e.__emscripten_timeout=t.o,e._setThrew=t.p,ea=e.__emscripten_stack_restore=t.q,e.__emscripten_stack_alloc=t.r,eo=e._emscripten_stack_get_current=t.s,e.memory=ei=t.f,e.__indirect_function_table=es=t.n,p(),el}(),await async function(){m||(el.g(),I(ee))}(),e},o=r("cC");let i=!1,s=0,l=async()=>(n=await a(),i=!0,n.addOnPostRun(()=>{s=n._wrealloc(0,4)}),n);function c(e,t){let r;if(!i)throw Error("[markdown-wasm] markdown-wasm does not initialized. Use `await ready();` before `parse()` function.");let a={allowJSURIs:!1,verbatimEntities:!0,parseFlags:o.h.DEFAULT,xhtml:!0,disableHeadlineAnchors:!1,debug:!1,bytes:!1,...t},s;s=4|16*!!a.allowJSURIs,s|=2*!!a.verbatimEntities,s|=8*(!0===a.xhtml),s|=32*!!a.disableHeadlineAnchors;let l=d(e);if(t?.onCodeBlock){var c;let e=(c=t.onCodeBlock,n.addFunction((e,t,r,a,o)=>{try{let i=t>0?new TextDecoder("utf-8").decode(n.HEAPU8.subarray(e,e+t)):"",s=n.HEAPU8.subarray(r,r+a),l=c(i,new TextDecoder("utf-8").decode(s));if(!l)return -1;let u=d(l);if(u.length>0){let e=f(u,u.length);n.HEAPU32[o>>2]=e}return u.length}catch(e){return console.error(`[markdown-wasm] error in markdown onCodeBlock callback: ${e instanceof Error?e.stack??e.message:String(e)}`),-1}},"iiiiii"));r=u(t=>h(l,(r,i)=>n._parseUTF8(r,i,a.parseFlags??o.h.DEFAULT,s,t,e))),n.removeFunction(e)}else r=u(e=>h(l,(t,r)=>n._parseUTF8(t,r,a.parseFlags??o.h.DEFAULT,s,e,0)));if(function(){let e=function(){let e=n._WErrGetCode();if(0!==e){let t=n._WErrGetMsg(),r=0===t?"":n.UTF8ArrayToString(n.HEAPU8,t);return n._WErrClear(),new m(e,r)}}();if(e)throw e}(),r)return t?.bytes?r:new TextDecoder("utf-8").decode(r)}function d(e){return"string"==typeof e?new TextEncoder().encode(e):e instanceof Uint8Array?e:new Uint8Array(e)}function u(e){let t=e(s),r=n.HEAP32[s>>2];if(0===r)return;let a=n.HEAPU8.subarray(r,r+t);return a.heapAddr=r,a}function h(e,t){let r=e.length,a=f(e,r),o=t(a,r);return n._wfree(a),o}function f(e,t){let r=n._wrealloc(0,t);return n.HEAPU8.set(e,r),r}class m extends Error{code;constructor(e,t){super(t),this.name="WError",this.code=e}}},cC(e,t,r){r.d(t,{},{h:{COLLAPSE_WHITESPACE:1,PERMISSIVE_ATX_HEADERS:2,PERMISSIVE_URL_AUTO_LINKS:4,PERMISSIVE_EMAIL_AUTO_LINKS:8,NO_INDENTED_CODE_BLOCKS:16,NO_HTML_BLOCKS:32,NO_HTML_SPANS:64,TABLES:256,STRIKETHROUGH:512,PERMISSIVE_WWW_AUTOLINKS:1024,TASK_LISTS:2048,LATEX_MATH_SPANS:4096,WIKI_LINKS:8192,UNDERLINE:16384,PERMISSIVE_AUTOLINKS:1036,NO_HTML:96,DEFAULT:2823,DIALECT_COMMONMARK:0,DIALECT_GITHUB:3852}})}},u={};function h(e){var t=u[e];if(void 0!==t)return t.exports;var r=u[e]={exports:{}};return d[e](r,r.exports,h),r.exports}h.m=d,h.c=u,e=Symbol("rspack queues"),t=h.aE=Symbol("rspack exports"),r=Symbol("rspack error"),n=Symbol("rspack done"),a=h.zS=Symbol("rspack defer"),h.zT=e=>{if(e.some(e=>{var t=h.c[e];return!t||!1===t[n]}))return{then:(t,r)=>Promise.all(e.map(h)).then(t,r)}},o=e=>{e&&e.d<1&&(e.d=1,e.forEach(e=>e.r--),e.forEach(e=>e.r--?e.r++:e()))},h.a=(i,s,l,c)=>{l&&((d=[]).d=-1);var d,u,f,m,g=new Set,p=i.exports,b=new Promise((e,t)=>{m=t,f=e});b[t]=p,b[e]=e=>{d&&e(d),g.forEach(e),b.catch(e=>{})},i.exports=b;var w=i;c&&((w=Object.create(i)).exports=p),s(n=>{u=n.map(n=>{if(null!==n&&"object"==typeof n){if(!n[e]&&n[a]){var i=h.zT(n[a]);if(!i)return n;var s=n;n={then(e,t){i.then(()=>e(s),t)}}}if(n[e])return n;if(n.then){var l=[];l.d=0,n.then(e=>{c[t]=e,o(l)},e=>{c[r]=e,o(l)});var c={};return c[a]=!1,c[e]=e=>e(l),c}}var d={};return d[e]=e=>{},d[t]=n,d});var i,s=()=>u.map(e=>{if(e[a])return e;if(e[r])throw e[r];return e[t]}),l=new Promise(t=>{(i=()=>(d||((d=[]).d=0),t(s))).r=0;var r=e=>e!==d&&!g.has(e)&&(g.add(e),e&&!e.d&&(i.r++,e.push(i)));u.map(t=>t[a]||t[e](r))});return i.r?l:s()},e=>(e?m(b[r]=e):(c&&(p=b[t]=w.exports),f(p)),o(d),b[n]=!0),w),d&&d.d<0&&(d.d=0)},h.d=(e,t,r)=>{var n=(t,r)=>{for(var n in t)h.o(t,n)&&!h.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,[r]:t[n]})};n(t,"get"),n(r,"value")},h.g=(()=>{if("object"==typeof globalThis)return globalThis;try{return this||Function("return this")()}catch(e){if("object"==typeof window)return window}})(),h.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),i=[],h.O=(e,t,r,n)=>{if(t){n=n||0;for(var a=i.length;a>0&&i[a-1][2]>n;a--)i[a]=i[a-1];i[a]=[t,r,n];return}for(var o=1/0,a=0;a<i.length;a++){for(var[t,r,n]=i[a],s=!0,l=0;l<t.length;l++)((1&n)==0||o>=n)&&Object.keys(h.O).every(e=>h.O[e](t[l]))?t.splice(l--,1):(s=!1,n<o&&(o=n));if(s){i.splice(a--,1);var c=r();void 0!==c&&(e=c)}}return e},h.p="./",h.b=document.baseURI||self.location.href,s={q:0},h.O.j=e=>0===s[e],l=(e,t)=>{var r,n,[a,o,i]=t,l=0;if(a.some(e=>0!==s[e])){for(r in o)h.o(o,r)&&(h.m[r]=o[r]);if(i)var c=i(h)}for(e&&e(t);l<a.length;l++)n=a[l],h.o(s,n)&&s[n]&&s[n][0](),s[n]=0;return h.O(c)},(c=self.rspackChunk_logue_markdown_wasm=self.rspackChunk_logue_markdown_wasm||[]).forEach(l.bind(null,0)),c.push=l.bind(null,c.push.bind(c));var f=h.O(void 0,["5"],()=>h("h"));f=h.O(f)})();