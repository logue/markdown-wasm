import { describe, expect, it } from 'rstack/test';

import spec from 'commonmark-spec'; // eslint-disable-line import/no-unresolved

import type { ParseOptions } from '@/types/ParseOptions';

import { ParseFlags, parse, ready } from '@/index';

await ready();

describe('issue2', () => {
  // When MD4C_USE_UTF8 is not defined for md4c, the example input here fail to parse as a valid reference link. In that case, instead of the expected output, we get "<p>[Á]</p>".
  it('MD4C_USE_UTF8', () => {
    expect(
      parse(`
[á]: /url
[Á]
`)
    ).toBe(`<p><a href="/url">Á</a></p>
`);
  });
});

describe('issue5', () => {
  it('this triggers the bug', () => {
    expect(parse('```\n                 |\n```')).toBe(
      '<pre><code>                 |\n</code></pre>\n'
    );
  });

  it('this does not (indent is 1 less space)#1', () => {
    expect(parse('```\n                |\n```')).toBe(
      '<pre><code>                |\n</code></pre>\n'
    );
  });

  it('this does not (indent is 1 more space)#2', () => {
    expect(parse('```\n                  |\n```')).toBe(
      '<pre><code>                  |\n</code></pre>\n'
    );
  });
});

describe('issue22', () => {
  it('DISABLE_HEADLINE_ANCHOR', () => {
    expect(
      parse(
        `# Test1
## Test2
### Test3
#### Test4
`,
        {
          disableHeadlineAnchors: true
        }
      )
    ).toBe(`<h1>Test1</h1>
<h2>Test2</h2>
<h3>Test3</h3>
<h4>Test4</h4>
`);
  });
  it('ENABLE_HEADLINE_ANCHOR', () => {
    expect(
      parse(
        `# Test1
## Test2
### Test3
#### Test4`,
        {
          disableHeadlineAnchors: false
        }
      )
    )
      .toBe(`<h1><a id="test1" class="anchor" aria-hidden="true" href="#test1"></a>Test1</h1>
<h2><a id="test2" class="anchor" aria-hidden="true" href="#test2"></a>Test2</h2>
<h3><a id="test3" class="anchor" aria-hidden="true" href="#test3"></a>Test3</h3>
<h4><a id="test4" class="anchor" aria-hidden="true" href="#test4"></a>Test4</h4>
`);
  });
});

describe('XHTML Test', () => {
  it('hr tag', () => {
    expect(
      parse('---', {
        xhtml: true
      })
    ).toBe('<hr />\n');
  });

  it('img tag', () => {
    expect(
      parse('![image](https://rsms.me/raster/examples/image1.jpg)', {
        xhtml: true
      })
    ).toBe(
      '<p><img src="https://rsms.me/raster/examples/image1.jpg" alt="image" /></p>\n'
    );
  });

  it('task list', () => {
    expect(
      parse('- [x] Task', {
        xhtml: true,
        parseFlags: ParseFlags.TASK_LISTS
      })
    ).toBe(
      '<ul>\n<li class="task-list-item"><input type="checkbox" class="task-list-item-checkbox" disabled="disabled" checked="checked" />Task</li>\n</ul>\n'
    );
  });

  it('non xhtml hr tag', () => {
    expect(
      parse('---', {
        xhtml: false
      })
    ).toBe('<hr>\n');
  });
});

describe('javascript: links', () => {
  const sources = {
    plain: '[a](javascript:x)',
    'mixed case': '[a](JavaScript:x)',
    autolink: '<javascript:x>',
    'reference link': '[a]\n\n[a]: &#106;avascript:x',
    'decimal entity': '[a](&#106;avascript:x)',
    'hexadecimal entity': '[a](java&#x53;cript:x)',
    'colon entity': '[a](javascript&colon;x)',
    'tab entity': '[a](java&Tab;script:x)',
    'line break entity': '[a](java&NewLine;script&#13;:x)',
    'leading control character': '[a](&#1;javascript:x)',
    'leading space': '[a](<&#32; javascript:x>)',
    'backslash escape': String.raw`[a](javascript\:x)`
  };

  for (const [name, source] of Object.entries(sources)) {
    for (const verbatimEntities of [true, false]) {
      it(`removes the URL: ${name}, verbatimEntities: ${String(verbatimEntities)}`, () => {
        expect(parse(source, { verbatimEntities })).toContain('<a href="">');
      });
    }
  }

  it('keeps the URL when allowed', () => {
    expect(parse('[a](&#106;avascript:x)', { allowJSURIs: true })).toBe(
      '<p><a href="&#106;avascript:x">a</a></p>\n'
    );
  });

  it('keeps other URLs', () => {
    for (const url of [
      'https://example.com/?a=1&amp;b=javascript:x',
      'javascript',
      'javascripts:x',
      './javascript:x',
      '&unknown;javascript:x'
    ]) {
      expect(parse(`[a](${url})`)).not.toContain('href=""');
    }
  });
});

describe('onCodeBlock', () => {
  const run = (
    source: string,
    onCodeBlock: NonNullable<ParseOptions['onCodeBlock']>
  ) => parse(source, { onCodeBlock });

  it('receives the language and the unescaped body of every block', () => {
    const calls: unknown[][] = [];
    run('```js\na < b\n\n  c\n```\n\n~~~\nx\n~~~\n\n    y\n', (...args) => {
      calls.push(args);
      return '';
    });
    expect(calls).toEqual([
      ['js', 'a < b\n\n  c\n'],
      ['', 'x\n'],
      ['', 'y\n']
    ]);
  });

  it('replaces the body with the returned HTML', () => {
    expect(run('```js\nabc\n```', () => '<b>あ</b>')).toBe(
      '<pre><code class="language-js"><b>あ</b></code></pre>\n'
    );
    expect(run('```\nabc\n```', () => new Uint8Array([120]))).toBe(
      '<pre><code>x</code></pre>\n'
    );
  });

  it('falls back to the escaped body', () => {
    const source = '```\na < b\0\n```';
    const expected = '<pre><code>a &lt; b\u{FFFD}\n</code></pre>\n';
    expect(parse(source)).toBe(expected);
    // rslint-disable-next-line unicorn/no-null -- `null` is part of the API.
    expect(run(source, () => null)).toBe(expected);
    expect(run(source, () => '')).toBe(expected);
  });

  it('leaves the text around code blocks alone', () => {
    expect(run('`a`\n\n```\nb\n```\n\n`c` d', () => 'B')).toBe(
      '<p><code>a</code></p>\n<pre><code>B</code></pre>\n<p><code>c</code> d</p>\n'
    );
  });

  it('handles output that makes the wasm memory grow', () => {
    const large = 'x'.repeat(20_000_000);
    const html = run('```\na\n```\n\n```\nb\n```', () => large) as string;
    const block = `<pre><code>${large}</code></pre>\n`;
    expect(html === block + block).toBe(true);
  });
});

/** The spec writes tab characters as `→` in its examples. */
const restoreTabs = (text: string): string => text.replaceAll('→', '\t');

/**
 * Drop whitespace that does not affect rendering, as the CommonMark reference
 * test runner does: line breaks around block tags and repeated whitespace.
 * The content of `<pre>` is compared exactly.
 */
const normalizeHtml = (html: string): string =>
  html
    .split(/(<pre[\s>][\s\S]*?<\/pre>)/)
    .map((part, index) =>
      // Odd entries are the captured `<pre>` elements.
      index % 2 === 1
        ? part
        : part
            // Not `\s`, which would also match a non-breaking space.
            .replace(/[ \t\r\n]+/g, ' ')
            .replace(
              / ?(<\/?(?:blockquote|h[1-6]|hr|li|ol|p|ul)(?: [^>]*)?>) ?/g,
              '$1'
            )
            .trim()
    )
    .join('');

describe('verbatimEntities', () => {
  it('keeps entities as written by default', () => {
    expect(parse('&copy; &auml;')).toBe('<p>&copy; &auml;</p>\n');
  });

  it('decodes entities when disabled', () => {
    expect(parse('&copy; &auml;', { verbatimEntities: false })).toBe(
      '<p>© ä</p>\n'
    );
  });
});

describe('Commonmark spec test', () => {
  const commonmarkTests = (
    spec as unknown as {
      tests: {
        section: string;
        number: number;
        markdown: string;
        html: string;
      }[];
    }
  ).tests;

  for (const testCase of commonmarkTests) {
    describe(testCase.section, () => {
      it(`#${String(testCase.number)}`, () => {
        const html = parse(restoreTabs(testCase.markdown), {
          parseFlags: ParseFlags.DIALECT_COMMONMARK,
          disableHeadlineAnchors: true,
          // The spec expects entities to be decoded.
          verbatimEntities: false
        }) as string;

        expect(normalizeHtml(html)).toBe(
          normalizeHtml(restoreTabs(testCase.html))
        );
      });
    });
  }
});
