---
description: parse() 接受的选项及其类型和默认值。
---

# 选项

作为 [`parse()`](./#parse) 的第二个参数传入。所有选项均可省略。

| 选项                     | 类型                                               | 默认值               | 说明                                                                                    |
| ------------------------ | -------------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------- |
| `parseFlags`             | `number`                                           | `ParseFlags.DEFAULT` | 要识别的语法。请参阅 [ParseFlags](./parse-flags)。                                      |
| `xhtml`                  | `boolean`                                          | `true`               | 将空元素输出为 `<br />` 而不是 `<br>`。                                                 |
| `verbatimEntities`       | `boolean`                                          | `true`               | 保留 `&copy;` 等实体的原样。设为 `false` 时,除 HTML 必需的实体外,都会转换为对应的字符。 |
| `disableHeadlineAnchors` | `boolean`                                          | `false`              | 不为标题添加锚点。                                                                      |
| `allowJSURIs`            | `boolean`                                          | `false`              | 保留 `javascript:` 链接。请参阅[不可信的输入](../guide/usage#untrusted-input)。         |
| `bytes`                  | `boolean`                                          | `false`              | 返回 `Uint8Array`,在下一次调用 `parse()` 之前有效。                                     |
| `onCodeBlock`            | `(langname, body) => string \| Uint8Array \| null` | `undefined`          | 替换代码块的内容。请参阅[语法高亮](../guide/syntax-highlighting)。                      |
| `debug`                  | `boolean`                                          | `false`              | 为调试保留,目前没有效果。                                                               |
