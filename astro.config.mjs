import { readdirSync, readFileSync } from 'node:fs';
import { parseFrontmatter, unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { selfHostImages } from './src/integrations/self-host-images.js';
import { rehypeExcerpt } from './src/markdown/rehype-excerpt.js';
import { remarkGitHubLinks } from './src/markdown/remark-github-links.js';
import { remarkHeadingAnchors } from './src/markdown/remark-heading-anchors.js';
import { remarkMermaid } from './src/markdown/remark-mermaid.js';
import { remarkRawHtml } from './src/markdown/remark-raw-html.js';
import { remarkShiki } from './src/markdown/remark-shiki.js';
import { remarkSmartypants } from './src/markdown/remark-smartypants.js';
import { remarkStaticTweet } from './src/markdown/remark-static-tweet.js';
import { remarkUnwrapImages } from './src/markdown/remark-unwrap-images.js';
import { remarkYouTube } from './src/markdown/remark-youtube.js';
import { site } from './src/site.config.js';
import { slugifyTag } from './src/utils/slugify-tag.js';

// Former tag slugs and the category each one was merged into.
const retiredTags = {
  ai: 'open-source',
  benchmark: 'performance',
  capacitor: 'mobile',
  dns: 'infrastructure',
  firmware: 'linux',
  'google-domains': 'infrastructure',
  heroku: 'infrastructure',
  http: 'javascript',
  i18n: 'angular',
  ionic: 'mobile',
  'lit-html': 'javascript',
  nixos: 'linux',
  nx: 'monorepo',
  react: 'javascript',
  rspack: 'tooling',
  rxjs: 'javascript',
  'service-worker': 'javascript',
  'software-development': 'open-source',
  'souveraineté-numérique': 'open-source',
  ssd: 'linux',
  'state-management': 'javascript',
  troubleshooting: 'linux',
  typescript: 'tooling',
  vite: 'tooling',
  vuejs: 'javascript',
  'web-components': 'javascript',
};

/** Keeps the URLs of former pages working. */
function redirects() {
  const entries = [
    // The Uses page was replaced by Open source.
    ['/uses', '/open-source/'],
    // Tags merged into broader categories.
    ...Object.entries(retiredTags).map(([oldTag, category]) => [
      `/tags/${oldTag}`,
      `/blog/tags/${category}/`,
    ]),
  ];

  for (const id of readdirSync('content/blog')) {
    const { frontmatter } = parseFrontmatter(
      readFileSync(`content/blog/${id}/index.mdx`, 'utf8')
    );
    if (frontmatter.draft) continue;
    // Posts and tag pages used to live at the root.
    entries.push([`/${id}`, `/blog/${id}/`]);
    for (const tag of frontmatter.tags ?? []) {
      const slug = slugifyTag(tag);
      entries.push([`/tags/${slug}`, `/blog/tags/${slug}/`]);
    }
  }

  return Object.fromEntries(entries);
}

export default defineConfig({
  site: site.url,
  publicDir: './static',
  redirects: redirects(),
  prefetch: { prefetchAll: true },
  devToolbar: { enabled: false },
  integrations: [mdx(), react(), sitemap(), selfHostImages()],
  markdown: {
    // Highlighted by remarkShiki
    syntaxHighlight: false,
    processor: unified({
      gfm: true,
      // See remarkSmartypants
      smartypants: false,
      // In this order: each one works on the output of the previous ones.
      remarkPlugins: [
        remarkUnwrapImages,
        remarkStaticTweet,
        remarkYouTube,
        [
          remarkMermaid,
          {
            mermaidConfig: {
              theme: 'base',
              look: 'handDrawn',
              themeVariables: {
                // Neutral colors optimized for CSS inversion in dark mode
                primaryColor: '#e8f4f8',
                primaryTextColor: '#1a1a1a',
                primaryBorderColor: '#666666',
                lineColor: '#666666',
                secondaryColor: '#f5f5f5',
                tertiaryColor: '#eeeeee',
                background: '#ffffff',
                mainBkg: '#ffffff',
                secondBkg: '#f8f8f8',
                mainContrastColor: '#ffffff',
                darkTextColor: '#1a1a1a',
                textColor: '#1a1a1a',
                labelTextColor: '#1a1a1a',
                border1: '#666666',
                border2: '#666666',
              },
            },
          },
        ],
        remarkGitHubLinks,
        remarkShiki,
        remarkSmartypants,
        remarkHeadingAnchors,
        remarkRawHtml,
      ],
      rehypePlugins: [rehypeExcerpt],
    }),
  },
  vite: {
    css: {
      // `import * as styles`, with `.toc-link` as `styles.tocLink`
      modules: { localsConvention: 'camelCaseOnly' },
    },
  },
});
