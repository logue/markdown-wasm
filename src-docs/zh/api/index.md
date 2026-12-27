---
title: API 概览
description: markdown-wasm 导出的函数 ready() 和 parse() 的说明。
---

# API 概览

## `ready()`

```ts
function ready(): Promise<MarkdownModule>;
```

加载并初始化 wasm 模块。请在调用 `parse()` 之前等待其完成。

只需调用一次。每次调用都会创建新的 wasm 实例并替换之前的实例。返回值是底层模块,通常不需要使用。

## `parse()`

```ts
function parse(
  source: string | Uint8Array,
  options?: Partial<ParseOptions>
): Uint8Array | string | null | undefined;
```

将 Markdown 转换为 HTML。

| 参数      | 类型                    | 说明                                                     |
| --------- | ----------------------- | -------------------------------------------------------- |
| `source`  | `string \| Uint8Array`  | Markdown 源文本。使用 `Uint8Array` 时必须为 UTF-8 编码。 |
| `options` | `Partial<ParseOptions>` | 请参阅[选项](./options)。                                |

返回字符串;当 `bytes` 为 `true` 时返回 `Uint8Array`。如果模块尚未初始化或解析器报告错误,则会抛出异常。

## `ParseFlags`

用于 `parseFlags` 选项的常量。请参阅 [ParseFlags](./parse-flags)。
