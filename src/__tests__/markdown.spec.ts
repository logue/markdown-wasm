import { describe, expect, it } from 'rstack/test';

import spec from 'commonmark-spec'; // eslint-disable-line import/no-unresolved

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
