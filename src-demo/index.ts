// Carbon Web Components used by the demo.
import '@carbon/web-components/es/components/accordion/index.js';
import '@carbon/web-components/es/components/checkbox/index.js';
import '@carbon/web-components/es/components/content-switcher/index.js';
import '@carbon/web-components/es/components/grid/index.js';
import '@carbon/web-components/es/components/icon/index.js';
import '@carbon/web-components/es/components/notification/index.js';
import '@carbon/web-components/es/components/select/index.js';
import '@carbon/web-components/es/components/toggle/index.js';
import '@carbon/web-components/es/components/ui-shell/index.js';

import LogoGithub20 from '@carbon/icons/es/logo--github/20.js';
import { html as htmlLanguage } from '@codemirror/lang-html';
import { markdown } from '@codemirror/lang-markdown';
import hljs from 'highlight.js/lib/common';

import { type CodeMirrorElement, setEditorTheme, setupEditor } from './editor';
import { connectToParent, isEmbedded } from './embed';
// Resolved by Rspack (see `tools.rspack` in rstack.config.ts), not by the lint resolver.
// rslint-disable-next-line import/no-unresolved
import sample from './sample.md?raw';

import type CDSCheckbox from '@carbon/web-components/es/components/checkbox/checkbox.js';
import type CDSIcon from '@carbon/web-components/es/components/icon/icon.js';
import type CDSSelect from '@carbon/web-components/es/components/select/select.js';
import type CDSToggle from '@carbon/web-components/es/components/toggle/toggle.js';

import { ParseFlags, parse, ready } from '@/index';

// rslint-disable-next-line import/no-unresolved
import './styles.scss';

/** Parser flags that can be toggled one by one in the demo, by group. */
const FLAG_GROUPS: Record<string, string[]> = {
  'Syntax extensions': [
    'TABLES',
    'STRIKETHROUGH',
    'TASK_LISTS',
    'LATEX_MATH_SPANS',
    'WIKI_LINKS',
    'UNDERLINE'
  ],
  Autolinks: [
    'PERMISSIVE_URL_AUTO_LINKS',
    'PERMISSIVE_EMAIL_AUTO_LINKS',
    'PERMISSIVE_WWW_AUTOLINKS'
  ],
  'Parsing rules': [
    'PERMISSIVE_ATX_HEADERS',
    'COLLAPSE_WHITESPACE',
    'NO_INDENTED_CODE_BLOCKS'
  ]
};

/** Get an element that must exist in `index.html`. */
// rslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.querySelector(`#${id}`);
  if (!element) {
    throw new Error(`Demo element not found: #${id}`);
  }
  return element as T;
}

const input = getElement<CodeMirrorElement>('markdown-input');
const output = getElement<CodeMirrorElement>('html-output');
const preview = getElement('preview');
const status = getElement('status');
const preset = getElement<CDSSelect>('preset');
const flagGrid = getElement('flags');
const xhtml = getElement<CDSCheckbox>('xhtml');
const anchors = getElement<CDSCheckbox>('anchors');
const entities = getElement<CDSCheckbox>('entities');
const themeToggle = getElement<CDSToggle>('theme-toggle');

function setDark(dark: boolean): void {
  document.documentElement.dataset.carbonTheme = dark ? 'g100' : 'white';
  themeToggle.toggled = dark;
  setEditorTheme(input, dark);
  setEditorTheme(output, dark);
}

const flagInputs = Object.entries(FLAG_GROUPS).flatMap(([legend, names]) => {
  const column = document.createElement('cds-column');
  column.setAttribute('sm', '4');
  column.setAttribute('md', '4');
  column.setAttribute('lg', '5');
  const group = document.createElement('cds-checkbox-group');
  group.setAttribute('legend-text', legend);

  const checkboxes = names.map(name => {
    const checkbox = document.createElement('cds-checkbox') as CDSCheckbox;
    checkbox.id = `flag-${name}`;
    checkbox.value = name;
    checkbox.labelText = name;
    return checkbox;
  });

  group.append(...checkboxes);
  column.append(group);
  flagGrid.append(column);
  return checkboxes;
});

/** Reflect the selected preset in the individual flags. */
function applyPreset(name: string): void {
  const flags = ParseFlags[name];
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

  const source = input.value;
  const start = performance.now();
  const html = parse(source, {
    // Raw HTML is always disabled here because the result goes to `innerHTML`.
    parseFlags: parseFlags | ParseFlags.NO_HTML,
    xhtml: xhtml.checked,
    disableHeadlineAnchors: !anchors.checked,
    verbatimEntities: entities.checked
  }) as string;
  const elapsed = performance.now() - start;

  output.value = html;
  preview.innerHTML = html;
  for (const block of preview.querySelectorAll<HTMLElement>(
    'pre code[class^="language-"]'
  )) {
    hljs.highlightElement(block);
  }

  const size = new TextEncoder().encode(source).length;
  status.textContent = `${size.toLocaleString('en')} bytes parsed in ${elapsed.toFixed(2)} ms`;
}

setupEditor(input, markdown());
setupEditor(output, htmlLanguage(), true);
input.value = sample;

getElement<CDSIcon>('github-icon').icon = LogoGithub20;
getElement('github').addEventListener('click', () => {
  globalThis.open(
    'https://github.com/logue/markdown-wasm',
    '_blank',
    'noopener'
  );
});
getElement('site-header').hidden = isEmbedded;
getElement('site-footer').hidden = isEmbedded;
getElement('page-grid').toggleAttribute('full-width', isEmbedded);

setDark(globalThis.matchMedia('(prefers-color-scheme: dark)').matches);
connectToParent(setDark);
themeToggle.addEventListener('cds-toggle-changed', event => {
  setDark((event as CustomEvent<{ checked: boolean }>).detail.checked);
});

getElement('view').addEventListener('cds-content-switcher-selected', event => {
  const { value } = (event as CustomEvent<{ item: { value: string } }>).detail
    .item;
  preview.hidden = value !== 'preview';
  output.hidden = value !== 'html';
});

applyPreset('DEFAULT');

try {
  await ready();
  render();

  input.addEventListener('update:model-value', render);
  preset.addEventListener('cds-select-selected', event => {
    applyPreset((event as CustomEvent<{ value: string }>).detail.value);
    render();
  });
  for (const checkbox of [...flagInputs, xhtml, anchors, entities]) {
    checkbox.addEventListener('cds-checkbox-changed', render);
  }
} catch (error) {
  status.textContent = `Failed to load markdown.wasm: ${String(error)}`;
}
