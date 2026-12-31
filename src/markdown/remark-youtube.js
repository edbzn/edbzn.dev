import { visit } from 'unist-util-visit';
import { cached } from '../lib/cache.js';

const VIDEO_URL = /^https:\/\/www\.youtube\.com\/watch\?v=([\w-]+)$/;
const DAY = 24 * 60 * 60 * 1000;

const escapeAttribute = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** The title, read out by screen readers. */
const getTitle = (url) =>
  cached(`youtube-${url}`, 30 * DAY, async () => {
    const res = await fetch(
      `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`,
      { signal: AbortSignal.timeout(10_000) }
    );
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()).title;
  });

/**
 * Renders `oembed: https://www.youtube.com/watch?v=<id>` inline code, alone in
 * its paragraph, as a responsive player.
 */
export const remarkYouTube = () => async (tree) => {
  const targets = [];

  visit(tree, 'paragraph', (node) => {
    const [child] = node.children;
    if (node.children.length !== 1 || child.type !== 'inlineCode') return;
    const url = child.value.match(/^oembed:\s*(\S+)$/)?.[1];
    const id = url?.match(VIDEO_URL)?.[1];
    if (id) {
      targets.push({ node, url, id });
    }
  });

  await Promise.all(
    targets.map(async ({ node, url, id }) => {
      const title = (await getTitle(url)) ?? 'YouTube video';
      node.type = 'html';
      node.value =
        `<div class="video-embed"><iframe loading="lazy" ` +
        `src="https://www.youtube.com/embed/${id}?feature=oembed" ` +
        `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ` +
        `referrerpolicy="strict-origin-when-cross-origin" allowfullscreen ` +
        `title="${escapeAttribute(title)}"></iframe></div>`;
      delete node.children;
    })
  );
};
