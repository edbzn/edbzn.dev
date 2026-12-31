// @ts-check

import { getSingletonHighlighter } from 'shiki';
import { visit } from 'unist-util-visit';

const themeConfig = {
  light: 'dark-plus',
  dark: 'aurora-x',
  abyss: 'github-dark-default',
};

const langs = [
  'text',
  'vue',
  'angular-ts',
  'javascript',
  'typescript',
  'bash',
  'html',
  'json',
  'docker',
  'tsx',
  'yaml',
  'css',
  'scss',
  'shellscript',
];

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Highlights code blocks for the three site themes at once: each token
 * carries one CSS variable per theme (see .shiki in src/styles/main.css).
 */
export const remarkShiki = () => async (tree) => {
  const highlighter = await getSingletonHighlighter({
    themes: Object.values(themeConfig),
    langs,
  });

  visit(tree, 'code', (node) => {
    node.type = 'html';
    node.value = node.lang
      ? highlighter.codeToHtml(node.value, {
          lang: node.lang,
          themes: themeConfig,
          defaultColor: false,
        })
      : `<pre class="shiki-unknown"><code>${escapeHtml(node.value)}</code></pre>`;
  });
};
