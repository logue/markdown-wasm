import hljs from 'highlight.js/lib/common';

import { connectToParent } from './embed';
// Resolved by Rspack (see `tools.rspack` in rstack.config.ts), not by the lint resolver.
// rslint-disable-next-line import/no-unresolved
import sample from './sample.md?raw';

import { ParseFlags, parse, ready } from '@/index';

// rslint-disable-next-line import/no-unresolved
import './styles.css';

/** Parser flags that can be toggled one by one in the demo. */
const FLAGS = [
  'TABLES',
  'STRIKETHROUGH',
  'TASK_LISTS',
  'PERMISSIVE_ATX_HEADERS',
  'PERMISSIVE_URL_AUTO_LINKS',
  'PERMISSIVE_EMAIL_AUTO_LINKS',
  'PERMISSIVE_WWW_AUTOLINKS',
  'COLLAPSE_WHITESPACE',
  'NO_INDENTED_CODE_BLOCKS',
  'LATEX_MATH_SPANS',
  'WIKI_LINKS',
  'UNDERLINE'
];

/** Get an element that must exist in `index.html`. */
// rslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Demo element not found: #${id}`);
  }
  return element as T;
}

const input = getElement<HTMLTextAreaElement>('markdown-input');
const preview = getElement('preview');
const source = getElement('source');
const status = getElement('status');
const preset = getElement<HTMLSelectElement>('preset');
const flagList = getElement('flags');
const xhtml = getElement<HTMLInputElement>('xhtml');
const anchors = getElement<HTMLInputElement>('anchors');
const entities = getElement<HTMLInputElement>('entities');
const showPreview = getElement<HTMLButtonElement>('show-preview');
const showSource = getElement<HTMLButtonElement>('show-source');
const themeToggle = getElement<HTMLButtonElement>('theme-toggle');

function setDark(dark: boolean): void {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(dark));
}

const flagInputs = FLAGS.map(name => {
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.value = name;
  const code = document.createElement('code');
  code.textContent = name;
  label.append(checkbox, code);
  flagList.append(label);
  return checkbox;
});

/** Reflect the selected preset in the individual flags. */
function applyPreset(): void {
  const flags = ParseFlags[preset.value];
  for (const checkbox of flagInputs) {
    checkbox.checked = (flags & ParseFlags[checkbox.value]) !== 0;
  }
}

function render(): void {
  let parseFlags = 0;
  for (const checkbox of flagInputs) {
    if (checkbox.checked) {
      parseFlags |= ParseFlags[checkbox.value];
    }
  }

  const start = performance.now();
  const html = parse(input.value, {
    // Raw HTML is always disabled here because the result goes to `innerHTML`.
    parseFlags: parseFlags | ParseFlags.NO_HTML,
    xhtml: xhtml.checked,
    disableHeadlineAnchors: !anchors.checked,
    verbatimEntities: entities.checked
  }) as string;
  const elapsed = performance.now() - start;

  source.textContent = html;
  preview.innerHTML = html;
  for (const block of preview.querySelectorAll<HTMLElement>(
    'pre code[class^="language-"]'
  )) {
    hljs.highlightElement(block);
  }

  const size = new TextEncoder().encode(input.value).length;
  status.textContent = `${size.toLocaleString('en')} bytes parsed in ${elapsed.toFixed(2)} ms`;
}

function selectView(view: 'preview' | 'source'): void {
  const isPreview = view === 'preview';
  preview.hidden = !isPreview;
  source.hidden = isPreview;
  showPreview.setAttribute('aria-pressed', String(isPreview));
  showSource.setAttribute('aria-pressed', String(!isPreview));
}

setDark(globalThis.matchMedia('(prefers-color-scheme: dark)').matches);
connectToParent(setDark);
themeToggle.addEventListener('click', () => {
  setDark(document.documentElement.dataset.theme !== 'dark');
});
showPreview.addEventListener('click', () => {
  selectView('preview');
});
showSource.addEventListener('click', () => {
  selectView('source');
});

input.value = sample;
applyPreset();

try {
  await ready();
  render();

  input.addEventListener('input', render);
  preset.addEventListener('change', () => {
    applyPreset();
    render();
  });
  for (const checkbox of [...flagInputs, xhtml, anchors, entities]) {
    checkbox.addEventListener('change', render);
  }
} catch (error) {
  status.textContent = `Failed to load markdown.wasm: ${String(error)}`;
}
