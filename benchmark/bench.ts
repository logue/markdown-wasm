#!/usr/bin/env node
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { TextDecoder } from 'node:util';

// Resolves to the build output, which may not exist when linting.
// rslint-disable-next-line import/no-unresolved
import { ParseFlags, parse, ready } from '@logue/markdown-wasm';
import Benchmark from 'benchmark';
import { HtmlRenderer, Parser } from 'commonmark';
import MarkdownIt from 'markdown-it';
import { parse as markdParse } from 'marked';
import { micromark } from 'micromark';
import { Remarkable } from 'remarkable';

/** setup markdownit */
const markdownit = new MarkdownIt('commonmark');
// const markdownit_encode = markdownit.utils.lib.mdurl.encode;
// markdownit.normalizeLink = url => markdownit_encode(url);
// disable expensive IDNa links encoding:
// markdownit.normalizeLinkText = str => str;

/** setup commonmark */
const commonmarkParser = new Parser();
const renderer = new HtmlRenderer();

/** setup remarkable */
const remarkable = new Remarkable('commonmark');

/** Setup markdown-wasm */
await ready();

/** Decoder */
const decoder = new TextDecoder('utf-8');

/** CSV output buffer */
const csvOutput: string[] = [];
/** Keep result output anchored to benchmark directory even when chdir'ing into samples. */
const benchmarkRootDir = process.cwd();

// parse CLI input
const filename = process.argv[2];
if (!filename) {
  console.error(`usage: bench.js <markdown-file>`);
  console.error(`usage: bench.js <dir-of-markdown-files>`);
  process.exit(1);
}

// Add CSV header
const csvHeader = csv(['library', 'file', 'ops/sec', 'filesize']);
console.log(csvHeader);
csvOutput.push(csvHeader);

const inputStat = await stat(filename);
if (inputStat.isDirectory()) {
  process.chdir(filename);
  const dir = await readdir('.');
  // run tests on all files in a directory or a single file
  for (const fn of dir) {
    const entryStat = await stat(fn);
    // Skip files such as `.DS_Store`.
    if (!entryStat.isFile() || path.extname(fn) !== '.md') {
      continue;
    }
    await benchmarkFile(fn);
  }
} else {
  await benchmarkFile(filename);
}

// Write CSV output to results/bench.csv
await writeBenchmarkResults();

// Benchmark.options.maxTime = 10

/**
 * toCSV
 */
function csv(values: string[]): string {
  return values.map(s => String(s).replace(/,/g, String.raw`\,`)).join(',');
}

/**
 * Benchmark. Resolves when every library has been measured, so that files are
 * measured one after another.
 *
 * @param benchfile
 */
async function benchmarkFile(benchfile: string): Promise<void> {
  const contentsBuffer: Uint8Array = await readFile(benchfile);
  const contents: string = decoder.decode(contentsBuffer);

  // let csvLinePrefix = `${benchfile.replace(/,/g, "\\,")},${
  //   contentsBuffer.length
  // },`;
  const { promise, resolve, reject } = Promise.withResolvers<undefined>();
  new Benchmark.Suite({
    onComplete() {
      resolve(undefined);
    },
    onError(ev: Benchmark.Event) {
      reject(new Error(`${benchfile}: ${String(ev.target)}`));
    },
    onCycle(ev: Benchmark.Event) {
      const b = ev.target;
      if (!b) {
        return;
      }
      const csvLine = csv([
        b.name,
        benchfile,
        String(b.hz),
        contentsBuffer.length.toString()
      ]);
      console.log(csvLine);
      csvOutput.push(csvLine);
    }
  })
    .add('commonmark', () => renderer.render(commonmarkParser.parse(contents)))
    .add('marked', () => markdParse(contents))
    .add('markdown-it', () => markdownit.render(contents))
    .add('remarkable', () => remarkable.render(contents))
    .add('micromark', () => micromark(contents))
    .add('markdown-wasm', () =>
      parse(contentsBuffer, {
        parseFlags: ParseFlags.DIALECT_COMMONMARK
      })
    )
    // .add('markdown-wasm/string', () => _parse(contents))
    // .add('markdown-wasm/bytes', () => _parse(contentsBuffer, { bytes: true })
    .run({
      async: true
    });

  await promise;
}

/**
 * Write benchmark results to CSV file
 */
async function writeBenchmarkResults() {
  try {
    const resultsDir = path.join(benchmarkRootDir, 'results');
    const csvPath = path.join(resultsDir, 'bench.csv');

    // Ensure results directory exists
    await mkdir(resultsDir, {
      recursive: true
    });

    // Write CSV content to file
    const csvContent = `${csvOutput.join('\n')}\n`;
    await writeFile(csvPath, csvContent, 'utf-8');

    console.log(`\nBenchmark results written to ${csvPath}`);
  } catch (error) {
    console.error('Error writing benchmark results:', error);
  }
}
