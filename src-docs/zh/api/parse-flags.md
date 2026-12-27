---
description: 用于选择 parse() 识别哪些 Markdown 语法的位标志。
---

# ParseFlags

用 `|` 组合标志,并作为 `parseFlags` 传入。

```ts
import { ParseFlags, parse } from '@logue/markdown-wasm';

parse(source, { parseFlags: ParseFlags.DEFAULT | ParseFlags.UNDERLINE });
```

## 标志

| 标志                          | `DEFAULT` | `DIALECT_GITHUB` | 说明                                                       |
| ----------------------------- | :-------: | :--------------: | ---------------------------------------------------------- |
| `TABLES`                      |     ✓     |        ✓         | 表格                                                       |
| `STRIKETHROUGH`               |     ✓     |        ✓         | 使用 `~` 或 `~~` 的删除线                                  |
| `TASK_LISTS`                  |     ✓     |        ✓         | `- [x] 完成` 这样的任务列表                                |
| `COLLAPSE_WHITESPACE`         |     ✓     |                  | 将连续空白合并为一个空格                                   |
| `PERMISSIVE_ATX_HEADERS`      |     ✓     |                  | 允许没有空格的标题,例如 `#标题`                            |
| `PERMISSIVE_URL_AUTO_LINKS`   |     ✓     |        ✓         | 自动链接 URL                                               |
| `PERMISSIVE_EMAIL_AUTO_LINKS` |           |        ✓         | 自动链接邮箱地址                                           |
| `PERMISSIVE_WWW_AUTOLINKS`    |           |        ✓         | 自动链接以 `www.` 开头的地址                               |
| `LATEX_MATH_SPANS`            |           |                  | `$…$` 和 `$$…$$`,输出为 `<x-equation>` 元素                |
| `WIKI_LINKS`                  |           |                  | `[[Page]]` 和 `[[Page\|Label]]`,输出为 `<x-wikilink>` 元素 |
| `UNDERLINE`                   |           |                  | `_text_` 变为下划线而不是强调                              |
| `NO_INDENTED_CODE_BLOCKS`     |           |                  | 不将缩进文本视为代码                                       |
| `NO_HTML_BLOCKS`              |           |                  | 转义 HTML 块                                               |
| `NO_HTML_SPANS`               |           |                  | 转义行内 HTML                                              |

:::info
数学公式和 Wiki 链接会输出为自定义元素名的 HTML。需要在页面中自行提供脚本或样式才能显示。
:::

## 预设

| 预设                   | 说明                                 |
| ---------------------- | ------------------------------------ |
| `DEFAULT`              | 省略 `parseFlags` 时使用             |
| `DIALECT_GITHUB`       | 接近 GitHub Flavored Markdown 的语法 |
| `DIALECT_COMMONMARK`   | 不含扩展的 CommonMark,值为 `0`       |
| `PERMISSIVE_AUTOLINKS` | 全部三个自动链接标志                 |
| `NO_HTML`              | `NO_HTML_BLOCKS` 和 `NO_HTML_SPANS`  |
