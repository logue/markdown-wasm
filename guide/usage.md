> For AI agents: the complete documentation index is available at /markdown-wasm/llms.txt, the full documentation bundle is available at /markdown-wasm/llms-full.txt.

# Usage

## Choose the syntax

`parseFlags` selects the syntax. Without it, `ParseFlags.DEFAULT` is used.

```ts
import { ParseFlags, parse, ready } from '@logue/markdown-wasm';

await ready();

parse(source, { parseFlags: ParseFlags.DIALECT_GITHUB });
```

Flags are bits, so combine them with `|` and remove one with `& ~`:

```ts
parse(source, {
  parseFlags:
    (ParseFlags.DEFAULT | ParseFlags.LATEX_MATH_SPANS) &
    ~ParseFlags.PERMISSIVE_ATX_HEADERS
});
```

All flags are listed in [ParseFlags](/markdown-wasm/api/parse-flags.md).

## Heading anchors

Every heading gets an anchor by default:

```html
<h2><a id="usage" class="anchor" aria-hidden="true" href="#usage"></a>Usage</h2>
```

IDs are built from ASCII letters and digits only. A heading without them, such as one written in Japanese, gets an empty ID, and headings with the same text get the same ID. Turn the anchors off if you generate IDs yourself:

```ts
parse(source, { disableHeadlineAnchors: true });
```

## Line breaks and void elements

Void elements are written in XHTML style, such as `<br />`. Set `xhtml: false` for HTML style, such as `<br>`.

## Work with bytes

`parse()` also accepts a UTF-8 `Uint8Array`. With `bytes: true` it returns one, which avoids decoding when you only write the result to a file or a response.

```ts
const bytes = parse(source, { bytes: true });
```

:::warning
The returned array is a view of WebAssembly memory and is overwritten by the next `parse()` call. Copy it with `slice()` if you need it longer.
:::

## Untrusted input \{#untrusted-input}

Raw HTML in the Markdown source is passed through by default, including `<script>`. `ParseFlags.NO_HTML` escapes it instead:

```ts
parse(source, { parseFlags: ParseFlags.DEFAULT | ParseFlags.NO_HTML });
```

This alone does not make the output safe. `allowJSURIs: false`, the default, removes `javascript:` links, including those written with character references, but not image sources or other schemes such as `data:`. Always run the result through a sanitizer such as [DOMPurify](https://github.com/cure53/DOMPurify) before you show input from other people:

```ts
import DOMPurify from 'dompurify';

element.innerHTML = DOMPurify.sanitize(parse(source));
```
