import { pluginSass } from '@rsbuild/plugin-sass';
import { pluginTypeCheck } from '@rsbuild/plugin-type-check';
import { RsdoctorRspackPlugin } from '@rsdoctor/rspack-plugin';
import { define } from 'rstack';

import { readFileSync } from 'node:fs';
import path from 'node:path';

import { pluginFullerene } from '@c60/rspress';
import markdownPlugin from '@eslint/markdown';
import prettierPlugin from 'eslint-config-prettier';
import { configs as yamlConfigs } from 'eslint-plugin-yml';

/**
 * The UMD name is used for the global variable name when the library
 * is included via a <script> tag.
 * DO NOT use kebab-case or snake_case for the UMD name.
 * Use camelCase or PascalCase instead.
 *
 * For example, if your library is called "my-library", you might use
 * "MyLibrary" as the UMD name.
 * Then, name might be used in the following way:
 *
 * @example
 * <script src="https://cdn.jsdelivr.net/npm/your-library@1.0.0/dist/index.umd.js"></script>
 * <script>
 *   const myLibrary = window.umdName;
 * </script>
 */
const umdName = 'MarkdownWasm'; // CHANGE THIS to your library's global variable name.

/** Parse package.json content */
const pkg = JSON.parse(readFileSync('./package.json', 'utf-8')) as {
  name: string;
  description: string;
  author: {
    name: string;
    email: string;
  };
  license: string;
  version: string;
  homepage: string;
};

const buildDate = new Date().toISOString();
const bannerText = `/**
* ${pkg.name}
*
* @description ${pkg.description}
* @author ${pkg.author.name} <${pkg.author.email}>
* @license ${pkg.license}
* @version ${pkg.version}
* @see {@link ${pkg.homepage}}
*/
`;

const createBuildDefines = () => ({
  'import.meta.env.APP_VERSION': JSON.stringify(pkg.version),
  'import.meta.env.BUILD_DATE': JSON.stringify(buildDate)
});

const IGNORE_PATTERNS = [
  // AI agents skill docs.
  '**/.agent/**',
  '**/.agents/**',
  '**/.claude/**',
  '**/.cursor/**',
  '**/.windsurf/**',
  // Build intermediate artifacts.
  '**/.cache/**',
  '**/.data/**',
  '**/.mf/**',
  '**/.nitro/**',
  '**/.nuxt/**',
  '**/.pnpm/**',
  '**/.rstack/**',
  // Test coverage reports.
  '**/coverage/**',
  '**/e2e/**',
  '**/playwright-report/**',
  '**/reports/**',
  '**/test-results/**',
  // Build artifacts.
  '**/demo/**',
  '**/dist/**',
  '**/docs/**',
  '**/storybook-static/**',
  '**/target/**',
  // Node modules
  '**/node_modules/**',
  //
  '**/src/generated/**',
  '**/benchmark/samples/**',
  '**/src-demo/sample.md'
];

const APP_FILES = ['**/*.{ts,mts,tsx,js,mjs,jsx,json,jsonc,vue,astro,svelte}'];
const TEST_FILES = ['**/*.{test,spec}.{ts,mts,tsx,js,mjs,jsx}'];
const DOC_FILES = ['**/*.{md,mdx}'];
const YAML_FILES = ['**/*.{yml,yaml}'];

/**
 * Rslib Config
 * @see {@link https://rslib.rs/config/ | Rslib Config}
 */
define.lib({
  plugins: [pluginTypeCheck()],
  banner: {
    css: bannerText,
    dts: bannerText,
    js: bannerText
  },
  bundle: true,
  syntax: 'esnext',
  output: {
    target: 'node',
    autoExternal: true,
    // Emit the wasm binary as `dist/markdown.wasm`, next to the entry files.
    // This is the file exposed as `./markdown.wasm` in package.json.
    distPath: {
      wasm: './'
    }
  },
  lib: [
    {
      format: 'esm',
      dts: {
        // isolated: true,  // SWC fast_dts
        bundle: false,
        autoExtension: true,
        tsgo: true // Enable TypeScript 7 native compiler
      },
      output: {
        filename: {
          js: 'index.es.js',
          wasm: 'markdown.wasm'
        },
        sourceMap: true
      }
    },
    {
      // The `md2html` command.
      format: 'esm',
      banner: {
        // Only works on the first line, so it cannot come from the source file.
        js: `#!/usr/bin/env node\n${bannerText}`
      },
      output: {
        cleanDistPath: false,
        filename: {
          js: 'md2html.js',
          wasm: 'markdown.wasm'
        }
      },
      source: {
        entry: {
          md2html: './bin/md2html.ts'
        }
      }
    },
    {
      // Compatibility-only browser build. npm consumers should prefer the ESM entry
      // above, which is the default package export and the primary distribution target.
      format: 'umd',
      output: {
        target: 'web',
        // Resolve the wasm URL from the URL of the <script> element at runtime.
        assetPrefix: 'auto',
        cleanDistPath: false,
        filename: {
          js: 'index.umd.js',
          wasm: 'markdown.wasm'
        },
        minify: true,
        sourceMap: false
      },
      source: {
        define: {
          // `import.meta` is a syntax error in classic scripts.
          'import.meta.url': 'document.baseURI'
        }
      },
      syntax: 'es2020',
      umdName
    }
  ],
  source: {
    define: createBuildDefines(),
    tsconfigPath: './tsconfig.rslib.json'
  },
  tools: {
    rspack: {
      plugins: [
        // Only register the plugin when RSDOCTOR is true, as the plugin will increase the build time.
        process.env.RSDOCTOR &&
          new RsdoctorRspackPlugin({
            // plugin options
            // @see {@link https://rsdoctor.rs/guide/start/features | Rsdoctor Docs}
            output: {
              // Do not output report in dist dir.
              reportDir: '.rstack/'
            }
          })
      ].filter(Boolean)
    }
  }
});

/**
 * Rsbuild (Demo application) config
 * @see {@link https://rsbuild.rs/config | Rsbuild Config}
 */
define.app({
  plugins: [pluginSass(), pluginTypeCheck()],
  output: {
    assetPrefix: './',
    // Served by the documentation site and embedded on its Playground page.
    distPath: {
      root: './src-docs/public/demo/'
    },
    filenameHash: true
  },
  tools: {
    rspack: {
      module: {
        rules: [
          // `import text from './sample.md?raw'` returns the file as a string.
          { test: /\.md$/, resourceQuery: /raw/, type: 'asset/source' }
        ]
      }
    }
  },
  html: {
    template: './src-demo/index.html'
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src')
    }
  },
  source: {
    define: createBuildDefines(),
    entry: {
      index: './src-demo/index.ts'
    },
    include: ['./src'],
    tsconfigPath: './tsconfig.rsbuild.json'
  }
});

/**
 * Rspress Config
 * To use this, you will need to install @rspress/core separately.
 *
 * @see {@link https://rstack.rs/guide/cli/doc | Doc Config}
 * @see {@link https://rspress.rs/api/ | Rspress Config}
 */
define.doc({
  // Directory settings
  root: 'src-docs',
  outDir: 'docs',
  // If the package name and repository name are different, correct them as needed.
  base: `/${pkg.name.slice(pkg.name.lastIndexOf('/') + 1)}/`,
  route: {
    exclude: ['components/**'],
    // Redirect by browser language only when an English (default) page is opened,
    // so explicit links to /ja/ or /zh/ pages are respected.
    localeRedirect: 'only-default-lang'
  },
  plugins: [pluginFullerene()],
  themeConfig: {
    socialLinks: [
      { icon: 'x', mode: 'link', content: 'https://x.com/logue256' },
      { icon: 'github', mode: 'link', content: pkg.homepage },
      {
        icon: 'npm',
        mode: 'link',
        content: `https://www.npmjs.com/package/${pkg.name}`
      }
    ],
    footer: {
      message:
        '<p>&copy; 2019-2020 Rasmus Andersson, 2023-2026 <a href="https://logue.dev/">Logue</a>.<br />Licensed under the <a href="https://opensource.org/license/mit">MIT License</a>.</p>'
    }
  },
  // Site information settings
  title: 'markdown-wasm',
  description: pkg.description,
  head: [['meta', { name: 'author', content: pkg.author.name }]],
  lang: 'en',
  // `en` is the default locale (served without a prefix); `ja` and `zh` live under `/ja/` and `/zh/`.
  locales: [
    {
      lang: 'en',
      label: 'English',
      title: 'markdown-wasm',
      description: 'Markdown parser and HTML renderer in WebAssembly'
    },
    {
      lang: 'ja',
      label: '日本語',
      title: 'markdown-wasm',
      description: 'WebAssembly で動作する Markdown パーサー・HTML レンダラー'
    },
    {
      lang: 'zh',
      label: '简体中文',
      title: 'markdown-wasm',
      description: '基于 WebAssembly 的 Markdown 解析器与 HTML 渲染器'
    }
  ],
  // generate llms.txt
  llms: true
});

/**
 * Rstest Config
 * @see {@link https://rstest.rs/config/ | Rstest Config}
 */
define.test({
  source: {
    tsconfigPath: './tsconfig.rstest.json'
  }
});

/**
 * Rslint Config
 * @see {@link https://rslint.rs/config/ | Rslint Config}
 */
define.lint(
  ({
    globals,
    // See https://rslint.rs/config/rules-and-presets
    js,
    ts,
    reactPlugin,
    reactHooksPlugin,
    importPlugin,
    // nodePlugin,
    promisePlugin,
    // jestPlugin,
    rstestPlugin,
    unicornPlugin,
    jsxA11yPlugin
  }) => [
    // `ignores` must live in its own object to act as a global ignore.
    { ignores: IGNORE_PATTERNS },
    {
      languageOptions: {
        globals: {
          ...globals.browser,
          ...globals.nodeBuiltin
        },
        parserOptions: {
          project: [
            './tsconfig.node.json',
            './tsconfig.rsbuild.json',
            './tsconfig.rslib.json',
            './tsconfig.rspress.json',
            './tsconfig.rstest.json'
          ]
        }
      }
    },

    // Base TypeScript recommended sets.
    js.configs.recommended,
    ts.configs.strictTypeChecked,
    ts.configs.stylisticTypeChecked,
    importPlugin.configs.recommended,
    promisePlugin.configs.recommended,
    unicornPlugin.configs.recommended,
    // nodePlugin.configs.recommended,
    reactPlugin.configs.recommended,
    reactHooksPlugin.configs.recommended, // Comment out this line when using Vue.
    jsxA11yPlugin.configs.recommended,

    {
      files: APP_FILES,
      plugins: ['@typescript-eslint', 'import', 'promise', 'unicorn'],
      rules: {
        '@typescript-eslint/array-type': [
          'error',
          {
            default: 'array'
          }
        ],

        // Keep project lint behavior aligned with the previous baseline.
        '@typescript-eslint/ban-ts-comment': 'off',
        '@typescript-eslint/consistent-generic-constructors': [
          'error',
          'type-annotation'
        ],
        '@typescript-eslint/explicit-function-return-type': 'off',

        // Ignore intentionally unused identifiers with underscore prefix.
        '@typescript-eslint/no-unused-vars': [
          'error',
          {
            args: 'all',
            argsIgnorePattern: '^_',
            caughtErrors: 'all',
            caughtErrorsIgnorePattern: '^_',
            destructuredArrayIgnorePattern: '^_',
            ignoreRestSiblings: true,
            varsIgnorePattern: '^_'
          }
        ],
        '@typescript-eslint/triple-slash-reference': 'off',
        // Use them according to the context (see AGENTS.md).
        '@typescript-eslint/consistent-type-definitions': 'off',

        // Using parent traversal is prohibited in app code. Use @/ alias instead.
        'import/no-relative-parent-imports': [
          'error',
          {
            ignore: ['^@/']
          }
        ],
        'import/order': [
          'error',
          {
            alphabetize: {
              order: 'asc'
            },
            groups: [
              'builtin',
              'external',
              'parent',
              'sibling',
              'index',
              'object',
              'type'
            ],
            'newlines-between': 'always',
            pathGroups: [
              {
                group: 'builtin',
                pattern:
                  '{@rsbuild/**,@rsdoctor/**,@rslint/**,@rslib/*,@rspack/**,@rstest/**,rstack,rstack/**}',
                position: 'before'
              },
              {
                group: 'internal',
                pattern: '{@/**}',
                position: 'before'
              }
            ],
            pathGroupsExcludedImportTypes: ['builtin']
          }
        ],
        // File names should, in principle, be in PascalCase, with some exceptions.
        'unicorn/filename-case': 'off'
      },
      settings: {
        'import/resolver': {
          typescript: {
            project: [
              './tsconfig.node.json',
              './tsconfig.rsbuild.json',
              './tsconfig.rspress.json',
              './tsconfig.rslib.json',
              './tsconfig.rstest.json'
            ]
          }
        }
      }
    },

    {
      // Test files intentionally import from parent directories.
      files: TEST_FILES,
      ...rstestPlugin.configs.recommended,
      rules: {
        // The demo data for the test code should preferably be of type `any`.
        '@typescript-eslint/no-explicit-any': 'warn',
        'import/no-relative-parent-imports': 'off'
      }
    },

    ...markdownPlugin.configs.recommended.map(config => ({
      ...config,
      language: 'markdown/gfm',
      files: DOC_FILES
    })),

    ...yamlConfigs['flat/prettier'].map(config => ({
      ...config,
      files: YAML_FILES,
      plugins: ['yml']
    })),
    // Must come last: turns off the rules that conflict with Prettier.
    { rules: prettierPlugin.rules }
  ]
);

/**
 * Prettier Configs
 * @see {@link https://prettier.io/docs/options | Prettier Options}
 */
define.fmt({
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  trailingComma: 'none',
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'avoid',
  endOfLine: 'lf',
  // Bellow is rstack options
  // see https://rstack.rs/guide/formatting
  ignorePatterns: IGNORE_PATTERNS,
  sortPackageJson: true
});

/**
 * Git hooks
 * @see {@link https://rstack.rs/guide/cli/hooks | Git Hooks}
 */
define.staged({
  '*.{js,jsx,ts,tsx,mjs,cjs,mts,cts}': ['rs lint --fix', 'rs fmt'],
  '*.{json,md,mdx,css,scss,less,html,yml,yaml}': 'rs fmt'
});
