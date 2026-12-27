/**
 * Install the packed library into an empty project and use it as npm users do.
 * Run `pnpm run build` first.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const { name, version } = JSON.parse(
  readFileSync(path.join(root, 'package.json'), 'utf8')
);
const project = mkdtempSync(path.join(tmpdir(), 'check-package-'));

const run = (command, args, options = {}) =>
  execFileSync(command, args, {
    cwd: project,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'inherit'],
    ...options
  });

const expectIncludes = (label, actual, expected) => {
  if (!actual.includes(expected)) {
    throw new Error(`${label}: expected "${expected}" in:\n${actual}`);
  }
  console.log(`✓ ${label}`);
};

try {
  const [{ filename }] = JSON.parse(
    run(
      'npm',
      ['pack', '--json', '--ignore-scripts', '--pack-destination', project],
      { cwd: root }
    )
  );
  writeFileSync(
    path.join(project, 'package.json'),
    JSON.stringify({ private: true, type: 'module' })
  );
  run('npm', ['install', '--no-audit', '--no-fund', `./${filename}`]);

  writeFileSync(
    path.join(project, 'esm.js'),
    `import { parse, ready } from '${name}';
await ready();
console.log(parse('# hello', { disableHeadlineAnchors: true }));`
  );
  expectIncludes('ES module', run('node', ['esm.js']), '<h1>hello</h1>');

  const cli = path.join('node_modules', '.bin', 'md2html');
  expectIncludes('md2html --version', run(cli, ['--version']), version);
  expectIncludes(
    'md2html',
    run(cli, ['-t', 'plain'], { input: '*world*' }),
    '<em>world</em>'
  );

  // Fails if a declaration file is missing: `parse` would accept anything.
  writeFileSync(
    path.join(project, 'types.ts'),
    `import { parse, ParseFlags, ready, type ParseOptions } from '${name}';
export const options: ParseOptions = { xhtml: false };
const module = await ready();
export const heap: Uint8Array = module.HEAPU8;
parse('', { parseFlags: ParseFlags.DEFAULT, onCodeBlock: lang => lang });
// @ts-expect-error -- not a boolean
parse('', { xhtml: 'yes' });
// @ts-expect-error -- not a member
module.missing;`
  );
  const typescript = createRequire(import.meta.url).resolve(
    'typescript/package.json'
  );
  for (const resolution of ['nodenext', 'bundler']) {
    run(
      process.execPath,
      [
        path.join(path.dirname(typescript), 'bin', 'tsc'),
        '--noEmit',
        '--strict',
        '--target',
        'es2022',
        '--module',
        resolution === 'bundler' ? 'esnext' : resolution,
        '--moduleResolution',
        resolution,
        '--types',
        '',
        'types.ts'
      ],
      { stdio: 'inherit' }
    );
    console.log(`✓ Types (${resolution})`);
  }
} finally {
  rmSync(project, { recursive: true, force: true });
}
