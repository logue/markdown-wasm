> For AI agents: the complete documentation index is available at /markdown-wasm/zh/llms.txt, the full documentation bundle is available at /markdown-wasm/zh/llms-full.txt.

# 使用方法

## 选择语法

`parseFlags` 用于选择语法。省略时使用 `ParseFlags.DEFAULT`。

```ts
import { ParseFlags, parse, ready } from '@logue/markdown-wasm';

await ready();

parse(source, { parseFlags: ParseFlags.DIALECT_GITHUB });
```

标志是位值,可以用 `|` 组合,用 `& ~` 移除:

```ts
parse(source, {
  parseFlags:
    (ParseFlags.DEFAULT | ParseFlags.LATEX_MATH_SPANS) &
    ~ParseFlags.PERMISSIVE_ATX_HEADERS
});
```

所有标志请参阅 [ParseFlags](/markdown-wasm/zh/api/parse-flags.md)。

## 标题锚点

默认情况下,每个标题都带有锚点:

```html
<h2><a id="usage" class="anchor" aria-hidden="true" href="#usage"></a>Usage</h2>
```

ID 只由 ASCII 字母和数字组成。不含这些字符的标题(例如纯中文标题)的 ID 为空,文字相同的标题会得到相同的 ID。如果要自行生成 ID,请关闭锚点:

```ts
parse(source, { disableHeadlineAnchors: true });
```

## 换行与空元素

空元素以 XHTML 形式输出,例如 `<br />`。如需 `<br>` 这样的 HTML 形式,请设置 `xhtml: false`。

## 处理字节数据

`parse()` 也接受 UTF-8 编码的 `Uint8Array`。设置 `bytes: true` 后返回值也是 `Uint8Array`。如果只是把结果写入文件或响应,可以省去解码。

```ts
const bytes = parse(source, { bytes: true });
```

:::warning
返回的数组是 WebAssembly 内存的视图,下一次调用 `parse()` 时会被覆盖。如需继续使用,请用 `slice()` 复制。
:::

## 不可信的输入 \{#untrusted-input}

默认情况下,Markdown 中的原始 HTML(包括 `<script>`)会原样输出。使用 `ParseFlags.NO_HTML` 可以将其转义:

```ts
parse(source, { parseFlags: ParseFlags.DEFAULT | ParseFlags.NO_HTML });
```

仅此还不能保证输出安全。默认的 `allowJSURIs: false` 会移除 `javascript:` 链接(包括用字符引用书写的链接),但不会移除图片地址和 `data:` 等其他协议。在显示他人提供的内容之前,请务必使用 [DOMPurify](https://github.com/cure53/DOMPurify) 等工具进行清理:

```ts
import DOMPurify from 'dompurify';

element.innerHTML = DOMPurify.sanitize(parse(source));
```
