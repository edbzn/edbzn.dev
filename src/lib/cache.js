import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const CACHE_DIR = path.resolve('node_modules/.cache/edbzn.dev');

const fileOf = (key) =>
  path.join(
    CACHE_DIR,
    `${createHash('sha1').update(key).digest('hex').slice(0, 16)}.json`
  );

// The same data is used by several pages and posts: share requests within the
// process, so everything rendered by one build agrees.
const pending = new Map();

async function load(key, ttl, fetchData) {
  const file = fileOf(key);
  let entry = null;
  try {
    entry = JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    /* not cached yet */
  }

  if (entry && Date.now() - entry.fetchedAt < ttl) {
    return entry.data;
  }

  try {
    const data = await fetchData();
    await fs.mkdir(CACHE_DIR, { recursive: true });
    await fs.writeFile(file, JSON.stringify({ fetchedAt: Date.now(), data }));
    return data;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(
      `[remote data] ${key}: ${reason}, ` +
        (entry ? 'using cached copy' : 'rendering without it')
    );
    return entry?.data ?? null;
  }
}

/**
 * Data fetched at build time, kept on disk for `ttl` milliseconds. When the
 * fetch fails the stale copy is used, or null when there is none: a remote
 * service being down never fails the build.
 */
export function cached(key, ttl, fetchData) {
  if (!pending.has(key)) {
    const request = load(key, ttl, fetchData).then((data) => {
      // Let a later render retry, e.g. after a network blip in development
      if (data === null) {
        pending.delete(key);
      }
      return data;
    });
    pending.set(key, request);
  }
  return pending.get(key);
}
