---
description: Bit flags that select which Markdown syntax parse() recognizes.
---

# ParseFlags

Combine flags with `|` and pass them as `parseFlags`.

```ts
import { ParseFlags, parse } from '@logue/markdown-wasm';

parse(source, { parseFlags: ParseFlags.DEFAULT | ParseFlags.UNDERLINE });
```

## Flags

| Flag                          | `DEFAULT` | `DIALECT_GITHUB` | Description                                                          |
| ----------------------------- | :-------: | :--------------: | -------------------------------------------------------------------- |
| `TABLES`                      |     ✓     |        ✓         | Tables                                                               |
| `STRIKETHROUGH`               |     ✓     |        ✓         | Strikethrough with `~` or `~~`                                       |
| `TASK_LISTS`                  |     ✓     |        ✓         | Task lists such as `- [x] Done`                                      |
| `COLLAPSE_WHITESPACE`         |     ✓     |                  | Collapse runs of whitespace into one space                           |
| `PERMISSIVE_ATX_HEADERS`      |     ✓     |                  | Allow headings without a space, such as `#Heading`                   |
| `PERMISSIVE_URL_AUTO_LINKS`   |     ✓     |        ✓         | Link bare URLs                                                       |
| `PERMISSIVE_EMAIL_AUTO_LINKS` |           |        ✓         | Link bare email addresses                                            |
| `PERMISSIVE_WWW_AUTOLINKS`    |           |        ✓         | Link addresses that start with `www.`                                |
| `LATEX_MATH_SPANS`            |           |                  | `$…$` and `$$…$$`, written as `<x-equation>` elements                |
| `WIKI_LINKS`                  |           |                  | `[[Page]]` and `[[Page\|Label]]`, written as `<x-wikilink>` elements |
| `UNDERLINE`                   |           |                  | `_text_` becomes underline instead of emphasis                       |
| `NO_INDENTED_CODE_BLOCKS`     |           |                  | Do not treat indented text as code                                   |
| `NO_HTML_BLOCKS`              |           |                  | Escape HTML blocks                                                   |
| `NO_HTML_SPANS`               |           |                  | Escape inline HTML                                                   |

:::info
The HTML for math and wiki links uses custom element names. Your page needs its own script or styles to display them.
:::

## Presets

| Preset                 | Description                                     |
| ---------------------- | ----------------------------------------------- |
| `DEFAULT`              | Used when `parseFlags` is omitted               |
| `DIALECT_GITHUB`       | Syntax close to GitHub Flavored Markdown        |
| `DIALECT_COMMONMARK`   | CommonMark without extensions. The value is `0` |
| `PERMISSIVE_AUTOLINKS` | All three autolink flags                        |
| `NO_HTML`              | `NO_HTML_BLOCKS` and `NO_HTML_SPANS`            |
