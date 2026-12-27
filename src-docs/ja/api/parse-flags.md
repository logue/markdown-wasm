---
description: parse() が認識する Markdown の構文を選ぶビットフラグです。
---

# ParseFlags

`|` で組み合わせて `parseFlags` に渡します。

```ts
import { ParseFlags, parse } from '@logue/markdown-wasm';

parse(source, { parseFlags: ParseFlags.DEFAULT | ParseFlags.UNDERLINE });
```

## フラグ

| フラグ                        | `DEFAULT` | `DIALECT_GITHUB` | 説明                                                           |
| ----------------------------- | :-------: | :--------------: | -------------------------------------------------------------- |
| `TABLES`                      |     ✓     |        ✓         | 表                                                             |
| `STRIKETHROUGH`               |     ✓     |        ✓         | `~` または `~~` による取り消し線                               |
| `TASK_LISTS`                  |     ✓     |        ✓         | `- [x] 完了` のようなタスクリスト                              |
| `COLLAPSE_WHITESPACE`         |     ✓     |                  | 連続する空白を 1 つにまとめる                                  |
| `PERMISSIVE_ATX_HEADERS`      |     ✓     |                  | `#見出し` のような空白なしの見出しを許可する                   |
| `PERMISSIVE_URL_AUTO_LINKS`   |     ✓     |        ✓         | URL を自動的にリンクにする                                     |
| `PERMISSIVE_EMAIL_AUTO_LINKS` |           |        ✓         | メールアドレスを自動的にリンクにする                           |
| `PERMISSIVE_WWW_AUTOLINKS`    |           |        ✓         | `www.` で始まるアドレスを自動的にリンクにする                  |
| `LATEX_MATH_SPANS`            |           |                  | `$…$` と `$$…$$`。`<x-equation>` 要素として出力                |
| `WIKI_LINKS`                  |           |                  | `[[Page]]` と `[[Page\|Label]]`。`<x-wikilink>` 要素として出力 |
| `UNDERLINE`                   |           |                  | `_text_` を強調ではなく下線にする                              |
| `NO_INDENTED_CODE_BLOCKS`     |           |                  | 字下げされたテキストをコードとして扱わない                     |
| `NO_HTML_BLOCKS`              |           |                  | HTML ブロックをエスケープする                                  |
| `NO_HTML_SPANS`               |           |                  | インライン HTML をエスケープする                               |

:::info
数式と Wiki リンクは、カスタム要素名の HTML として出力されます。表示するには、ページ側でスクリプトやスタイルを用意してください。
:::

## プリセット

| プリセット             | 説明                                            |
| ---------------------- | ----------------------------------------------- |
| `DEFAULT`              | `parseFlags` を省略したときに使われる組み合わせ |
| `DIALECT_GITHUB`       | GitHub Flavored Markdown に近い構文             |
| `DIALECT_COMMONMARK`   | 拡張なしの CommonMark。値は `0`                 |
| `PERMISSIVE_AUTOLINKS` | 自動リンクの 3 つのフラグすべて                 |
| `NO_HTML`              | `NO_HTML_BLOCKS` と `NO_HTML_SPANS`             |
