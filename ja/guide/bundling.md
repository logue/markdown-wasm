> For AI agents: the complete documentation index is available at /markdown-wasm/ja/llms.txt, the full documentation bundle is available at /markdown-wasm/ja/llms-full.txt.

# バンドル

## wasm バイナリの読み込み方

ESM ビルドは、次の形でバイナリを参照しています。

```js
new URL('markdown.wasm', import.meta.url);
```

Rspack、Rsbuild、webpack 5、Vite の本番ビルドはこの書き方を認識し、ファイルをアセットとして出力します。ローダーやプラグインは不要です。

## Vite の開発サーバー

Vite は開発時に依存パッケージを事前バンドルするため、スクリプトとバイナリの場所がずれます。このパッケージを事前バンドルの対象から外してください。

```ts filename="vite.config.ts"
import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    exclude: ['@logue/markdown-wasm']
  }
});
```

## ファイルの配信

`.wasm` ファイルは `application/wasm` として配信してください。別の種類で配信すると、ブラウザが警告を表示し、より遅い読み込み方法に切り替わります。

## Content Security Policy

Content Security Policy を設定しているサイトでは、`script-src` に `'wasm-unsafe-eval'` が必要です。
