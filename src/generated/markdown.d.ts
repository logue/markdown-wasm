import type { MarkdownModule } from '../types/MarkdownModule';

/** Initialize markdown.wasm Module */
export interface ModuleOptions {
  locateFile?: (filename: string) => string;
  [key: string]: unknown;
}

export default function Module(
  moduleArg?: ModuleOptions
): Promise<MarkdownModule>;
