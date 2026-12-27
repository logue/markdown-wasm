# AGENTS.md

You are an expert in TypeScript, Rstack (Rsbuild, Rslib, Rspress, Rstest), and library development. You write maintainable, performant, and accessible code.

## Setup & Overview

- **Build tools**: Rstack (Rslib for the library, Rsbuild for the demo, Rspress for the documentation site)
- **Linter**: Rslint and Prettier
- **Testing**: Rstest
- **Language**: TypeScript 7
- **Package manager**: pnpm (do not use npm or yarn)

**Last updated**: 2026-12-27
**Verified with**: `package.json` in this repository

### Tool Versions

See `package.json` for authoritative dependency versions.

This guide assumes:

- TypeScript 7.0.2 or later
- rstack 0.8.5 or later
- @rspress/core 2.2.1 or later

**If you encounter version-related issues, check `package.json` directly—it is the source of truth.**

### Dependency Management

- `minimumReleaseAge: 0` is set in `pnpm-workspace.yaml` to prevent unpredictable auto-injection of `minimumReleaseAgeExclude`
- This ensures version resolution is deterministic and reproducible across projects

### VS Code Setup

Recommended extensions are listed in `.vscode/extensions.json`.
Formatter and linter are configured in `.vscode/settings.json`:

- Default formatter: **Biome**
- Format on save: enabled
- Auto-fix on save: Rslint

When you open the project in VS Code, you'll be prompted to install recommended extensions.

## Project

### Project Structure

All tools are configured in `rstack.config.ts` through `define.lib`, `define.app`,
`define.doc`, `define.test`, `define.lint`, and `define.fmt`.

| Directory    | Contents                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------- |
| `src/`       | Library source. `src/generated/` holds the compiled wasm binary                          |
| `native/`    | C source (md4c and the HTML renderer) and CMake configuration                            |
| `src-demo/`  | Demo (Carbon Web Components, `vue-codemirror6/wc-auto`), embedded on the Playground page |
| `src-docs/`  | Rspress documentation (`en`, `ja`, `zh`)                                                 |
| `theme/`     | Rspress theme entry (`@c60/rspress`)                                                     |
| `benchmark/` | Comparison with other Markdown libraries                                                 |

Build output (not committed):

- `dist/` - Library, published to npm
- `src-docs/public/demo/` - Demo, served by the documentation site
- `docs/` - Documentation site, deployed to GitHub Pages

TypeScript configurations are organized by **tool name, not by purpose**:

- `tsconfig.rslib.json` - Library source and declaration generation
- `tsconfig.rsbuild.json` - Demo application
- `tsconfig.rspress.json` - Documentation site and theme
- `tsconfig.rstest.json` - Tests

### Generated Files

`src/generated/markdown.js` and `markdown.wasm` are created by `pnpm run build:wasm`,
which requires Emscripten. Do not edit them by hand; change `native/` instead and
commit the rebuilt files. `native/CMakeLists.txt` patches the generated loader after the build.

## Commands

- `pnpm run dev` - Start the demo with hot reload
- `pnpm run dev:lib` - Watch mode for the library
- `pnpm run dev:docs` - Build the demo and start the documentation server
- `pnpm run build` - Build the library into `dist/`
- `pnpm run build:wasm` - Rebuild the wasm binary from C (requires Emscripten)
- `pnpm run build:demo` - Build the demo into `src-docs/public/demo/`
- `pnpm run build:docs` - Build the demo and the documentation into `docs/`
- `pnpm run preview` - Preview the built demo
- `pnpm run preview:docs` - Preview the built documentation site
- `pnpm run test` - Run tests
- `pnpm run test:watch` - Watch mode for tests
- `pnpm run test:package` - Install the built package into an empty project and check it
- `pnpm run lint` - Lint and format all code (Rslint + Prettier)
- `pnpm run clean` - Remove build artifacts
- `pnpm run clean:hard` - Remove build artifacts and build caches

## Localization

- The demo (`src-demo/`) is English only.
- Pages in `src-docs/en/`, `src-docs/ja/`, and `src-docs/zh/` mirror each other: same files,
  headings, tables, and code blocks. Update all three together.

## Documentation

- Rstack: <https://rstack.rs/llms.txt>
- Rslib: <https://rslib.rs/llms.txt>
- Rsbuild: <https://rsbuild.rs/llms.txt>
- Rspress: <https://rspress.rs/llms.txt>
- Rslint: <https://rslint.rs/llms.txt>
- Rstest: <https://rstest.rs/llms.txt>

## Code Style

TypeScript conventions, lint rules, and their rationale are defined in
[`@logue/biome-plugins`](../biome-plugins/AGENTS.md). Read that file for the full
picture. The summary of what is **enforced at lint time** in this project:

| Rule                     | Severity | What it checks                                    |
| ------------------------ | -------- | ------------------------------------------------- |
| `enforce-pure-src`       | error    | No Storybook/demo imports inside `src/`           |
| `prefer-union-over-enum` | error    | `enum` is forbidden; use union types              |
| `no-null-type`           | warn     | `\| null` in type annotations; use optional (`?`) |

### Directory Structure & File Organization

- **`types/`** — Type-only definitions:
  - `.d.ts`: Type aliases, interfaces, generic types (no values)
  - `.ts` instead of `.d.ts` for types used by the public API: `.d.ts` files are not copied to `dist/`
  - `.ts`: Type definitions paired with default values or constants
- **`interfaces/`** — Use only when:
  - Multiple inheritance levels needed
  - Clear contract inheritance matters

### Facade Pattern: Hiding Complexity

This project employs the **Facade pattern**. The public API should be simple and focused;
internal complexity is intentionally hidden.

- Users interact with high-level operations (read/write files, transform data)
- Implementation details (binary parsing, encoding, version handling) are internal
- This reduces cognitive load and provides stable contracts

Example: [`symbol-art-parser`](https://github.com/logue/symbol-art-parser) exposes only `.sar` ↔ JSON conversions, hiding binary protocol details.

### API Design Principle

Prioritize external API clarity over internal implementation patterns.
Hidden complexity is acceptable if it provides users with simple, intuitive interfaces.

This may include using the same identifier for both type and value when it improves ergonomics.

## Testing

This project uses **Rstest** for testing.

### Running Tests

- `pnpm run test` - Run all tests
- `pnpm run test:watch` - Run tests in watch mode

### Test Structure & Naming

Tests are co-located with source code in `__tests__/` directories:

```plain
src/
  components/
    Button.ts
    __tests__/
      Button.spec.ts
  utils/
    helpers.ts
    __tests__/
      helpers.spec.ts
```

Naming convention:

- Test files: `[SourceFile].spec.ts`
- Co-location makes tests easy to find and maintain

### Test Code Style

- Use descriptive test names
- Group related tests with `describe`
- Use `it` or `test` for individual cases
- Clean up resources after tests (`afterEach`, `afterAll`)
- Follow the same TypeScript rules as non-test code

## Markdown Generation

When generating markdown (documentation, AGENTS.md, etc.):

- **Preserve code formatting**: `__` should NOT be converted to bold
  within inline code or code blocks
- Use backticks for inline code: `` `__tests__` ``
- Code blocks will preserve literal `__` as-is
- This applies to Node.js globals (`__dirname`, `__filename`)
  and directory names (`__tests__`, `__mocks__`, etc.)

Example:

- ✓ Tests in `` `__tests__` `` directories
- ✗ Tests in `**tests**` directories (incorrect)
