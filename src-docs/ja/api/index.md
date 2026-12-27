---
title: API の概要
description: markdown-wasm が公開している関数 ready() と parse() の説明です。
---

# API の概要

## `ready()`

```ts
function ready(): Promise<MarkdownModule>;
```

wasm モジュールを読み込んで初期化します。`parse()` を呼び出す前に完了を待ってください。

呼び出しは一度だけにしてください。呼び出すたびに新しい wasm インスタンスが作られ、以前のものと置き換わります。戻り値は低レベルのモジュールで、通常は使う必要がありません。

## `parse()`

```ts
function parse(
  source: string | Uint8Array,
  options?: Partial<ParseOptions>
): Uint8Array | string | null | undefined;
```

Markdown を HTML に変換します。

| 引数      | 型                      | 説明                                                        |
| --------- | ----------------------- | ----------------------------------------------------------- |
| `source`  | `string \| Uint8Array`  | Markdown のソース。`Uint8Array` の場合は UTF-8 で渡します。 |
| `options` | `Partial<ParseOptions>` | [オプション](./options)を参照してください。                 |

文字列を返します。`bytes` が `true` の場合は `Uint8Array` を返します。モジュールが初期化されていない場合や、パーサーがエラーを報告した場合は例外が発生します。

## `ParseFlags`

`parseFlags` オプションに使う定数です。[ParseFlags](./parse-flags) を参照してください。
