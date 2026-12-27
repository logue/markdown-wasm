# @logue/markdown-wasm

[![npm version](https://img.shields.io/npm/v/@logue/markdown-wasm.svg)](https://www.npmjs.com/package/@logue/markdown-wasm)
[![NPM Downloads](https://img.shields.io/npm/dm/@logue/markdown-wasm.svg?style=flat)](https://www.npmjs.com/package/@logue/markdown-wasm)
[![jsdelivr CDN](https://data.jsdelivr.com/v1/package/npm/@logue/markdown-wasm/badge)](https://www.jsdelivr.com/package/npm/@logue/markdown-wasm)
[![Open in unpkg](https://img.shields.io/badge/Open%20in-unpkg-blue)](https://uiwjs.github.io/npm-unpkg/#/pkg/@logue/markdown-wasm/file/README.md)
[![Open in Gitpod](https://shields.io/badge/Open%20in-Gitpod-green?logo=Gitpod)](https://gitpod.io/#https://github.com/logue/markdown-wasm)
[![X Follow](https://img.shields.io/twitter/follow/logue256?style=plastic)](https://twitter.com/logue256)
[![GitHub Sponsors](https://img.shields.io/github/sponsors/logue?label=Sponsor&logo=github&color=ea4aaa)](https://github.com/sponsors/logue)

Very fast Markdown parser & HTML renderer implemented in WebAssembly

**[Documentation](https://logue.dev/markdown-wasm/)** · **[Playground](https://logue.dev/markdown-wasm/playground)** · [日本語](https://logue.dev/markdown-wasm/ja/) · [简体中文](https://logue.dev/markdown-wasm/zh/)

- Portable & safe (WASM executes in isolated memory and can run almost anywhere)
- [Simple API](https://logue.dev/markdown-wasm/api/)
- [Very fast](#benchmarks)
- Based on [md4c](http://github.com/mity/md4c)

## Install

```sh
pnpm add @logue/markdown-wasm
```

## Examples

ES module

```js
import { parse, ready } from '@logue/markdown-wasm';

await ready();
console.log(parse('# hello\n*world*'));
```

Web browser

```html
<script src="https://cdn.jsdelivr.net/npm/@logue/markdown-wasm@1/dist/index.umd.js"></script>
<script>
  MarkdownWasm.ready().then(() => {
    console.log(MarkdownWasm.parse('# hello\n*world*'));
  });
</script>
```

The output is not sanitized. See [Untrusted input](https://logue.dev/markdown-wasm/guide/usage#untrusted-input) before you render Markdown written by other people.

## CLI Usage

```shell
md2html [FILE] [-o FILE] [-t NAME]
```

### Options

| Switch             | Type    | Default   | Description                                               |
| ------------------ | ------- | --------- | --------------------------------------------------------- |
| `--version`        | boolean |           | Show version number                                       |
| `--help`           | boolean |           | Show help                                                 |
| `-o`, `--output`   | string  |           | Output file path                                          |
| `-t`, `--template` | string  | `default` | Template name                                             |
| `--toc-min`        | number  | `2`       | Minimum heading level to include in the table of contents |
| `--toc-max`        | number  | `4`       | Maximum heading level to include in the table of contents |
| `--html`           | boolean | `false`   | Allow HTML in the input                                   |

### CLI Examples

Convert input.md to output.html.

```shell
md2html input.md -o output.html
cat input.md | md2html > output.html Convert input.md to output.html.
```

## API

See the [API documentation](https://logue.dev/markdown-wasm/api/) for `ready()`, `parse()`, the options, and `ParseFlags`.

## Building from source

```sh
pnpm install
pnpm run build      # library, into dist/
pnpm run build:docs # demo and documentation, into docs/
```

The compiled wasm binary is included in the repository. To rebuild it from the C source, install Emscripten and run `pnpm run build:wasm`. See [Building from Source](https://logue.dev/markdown-wasm/guide/building).

## Benchmarks

The [`benchmark`](benchmark) directory contain a benchmark suite which you can
run yourself. It tests a few popular markdown parser-renderers by parsing & rendering a bunch
of different sample markdown files.

To regenerate the benchmark CSV and SVG graphs from the repository root:

```sh
pnpm install
pnpm benchmark
pnpm benchmark:graph
```

### Test Environments

MacBook Pro M5 running on macOS Tahoe 26.4.1, NodeJS v24.15.0

| Name                                                      | Version |
| --------------------------------------------------------- | ------- |
| [commonmark](https://github.com/commonmark/commonmark.js) | 0.31.2  |
| [markdown-it](https://github.com/markdown-it/markdown-it) | 15.0.0  |
| [marked](https://github.com/markedjs/marked)              | 18.0.9  |
| [micromark](https://github.com/micromark/micromark)       | 4.0.2   |
| [remarkable](https://github.com/jonschlinkert/remarkable) | 2.0.1   |
| [showdown](https://github.com/showdownjs/showdown)        | 2.1.0   |

### Average ops/second

Ops/second represents how many times a library is able to parse markdown and render HTML
during a second, on average across all sample files.

![Average ops/second](benchmark/results/avg-ops-per-sec.svg)

### Average throughput

Throughput is the average amount of markdown data processed during a second while both parsing
and rendering to HTML. The statistics does not include HTML generated but only bytes of markdown
source text parsed.

![Average throughput](benchmark/results/avg-throughput.svg)

### Min–max parse time

This graph shows the spread between the fastest and slowest parse-and-render operations
for each library. Lower numbers are better.

![Min–max parse time](benchmark/results/minmax-parse-time.svg)

See [`benchmark`](benchmark#readme) for more information.

## See Also

- [vue-markdown-wasm](https://github.com/logue/vue-markdown-wasm) - Markdown-wasm for Vue2 and 3 component.

## License

[LICENSE](LICENSE)

(c) 2019-2020 Rasmus Andersson <https://rsms.me/>

(c) 2023-2026 Logue <https://logue.dev/>
