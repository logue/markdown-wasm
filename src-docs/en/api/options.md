---
description: Options accepted by parse(), with their types and defaults.
---

# Options

Pass these as the second argument of [`parse()`](./#parse). All of them are optional.

| Option                   | Type                                               | Default              | Description                                                                                                                    |
| ------------------------ | -------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `parseFlags`             | `number`                                           | `ParseFlags.DEFAULT` | Syntax to recognize. See [ParseFlags](./parse-flags).                                                                          |
| `xhtml`                  | `boolean`                                          | `true`               | Write void elements as `<br />` instead of `<br>`.                                                                             |
| `verbatimEntities`       | `boolean`                                          | `true`               | Keep entities such as `&copy;` as written. With `false` they become the characters they stand for, except those HTML requires. |
| `disableHeadlineAnchors` | `boolean`                                          | `false`              | Do not add anchors to headings.                                                                                                |
| `allowJSURIs`            | `boolean`                                          | `false`              | Keep `javascript:` links. See [Untrusted input](../guide/usage#untrusted-input).                                               |
| `bytes`                  | `boolean`                                          | `false`              | Return a `Uint8Array` that is valid until the next `parse()` call.                                                             |
| `onCodeBlock`            | `(langname, body) => string \| Uint8Array \| null` | `undefined`          | Replace the contents of code blocks. See [Syntax highlighting](../guide/syntax-highlighting).                                  |
| `debug`                  | `boolean`                                          | `false`              | Reserved for debugging. It has no effect at the moment.                                                                        |
