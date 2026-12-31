// @ts-check

import { visit } from 'unist-util-visit';
import { cached } from '../lib/cache.js';
import { renderTweet, renderUnavailableTweet } from './static-tweet-render.js';

/**
 * Renders tweets referenced as `oembed: https://x.com/<user>/status/<id>`
 * inline code into static, themeable HTML at build time.
 *
 * Unlike the official embed, nothing runs in the browser: no widgets.js on
 * every page, no iframe, and the card follows the site theme through CSS
 * variables (see .tweet in src/styles/main.css).
 */

const TWEET_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:twitter|x)\.com\/(\w+)\/status(?:es)?\/(\d+)/;

const PREFIXES = ['oembed', 'tweet'];

const SYNDICATION_URL = 'https://cdn.syndication.twimg.com/tweet-result';

// Counts and avatars drift over time; refresh cached data after a week and
// fall back to the stale copy when Twitter is unreachable.
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

/** Token expected by the syndication endpoint (same as react-tweet). */
const getToken = (id) =>
  ((Number(id) / 1e15) * Math.PI).toString(6 ** 2).replace(/(0+|\.)/g, '');

async function fetchTweet(id) {
  const url = new URL(SYNDICATION_URL);
  url.searchParams.set('id', id);
  url.searchParams.set('lang', 'en');
  url.searchParams.set('token', getToken(id));

  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!data || data.__typename !== 'Tweet') {
    throw new Error(`tweet is unavailable (${data?.__typename ?? 'empty'})`);
  }
  return data;
}

/** Returns the tweet URL of an `oembed: <url>` inline code node, if any. */
function matchTweet(node) {
  if (node?.type !== 'inlineCode') {
    return null;
  }

  const separator = node.value.indexOf(':');
  if (separator === -1) {
    return null;
  }

  const prefix = node.value.slice(0, separator).trim();
  const url = node.value.slice(separator + 1).trim();
  const match = PREFIXES.includes(prefix) && url.match(TWEET_URL);

  return match ? { url, screenName: match[1], id: match[2] } : null;
}

export const remarkStaticTweet = () => async (tree) => {
  /** @type {{ node: any, tweet: { url: string, screenName: string, id: string } }[]} */
  const targets = [];

  visit(tree, (node) => {
    // A tweet alone in its paragraph replaces the whole paragraph, otherwise
    // the <figure> would end up inside a <p> and the browser would re-parent
    // it, breaking hydration.
    if (node.type === 'paragraph' && node.children.length === 1) {
      const tweet = matchTweet(node.children[0]);
      if (tweet) {
        targets.push({ node, tweet });
        return 'skip';
      }
    }

    const tweet = matchTweet(node);
    if (tweet) {
      targets.push({ node, tweet });
    }
  });

  await Promise.all(
    targets.map(async ({ node, tweet }) => {
      const data = await cached(`tweet-${tweet.id}`, CACHE_TTL_MS, () =>
        fetchTweet(tweet.id)
      );

      node.type = 'html';
      node.value = data ? renderTweet(data) : renderUnavailableTweet(tweet);
      delete node.children;
    })
  );
};
