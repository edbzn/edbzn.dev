// @ts-check
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cached } from '../lib/cache.js';

/**
 * Copies the remote images of the built pages (GitHub avatars, pictures of
 * posts on X) next to the site's own and points the pages at the copies, so
 * visitors' browsers send nothing to those services.
 *
 * An image that can't be fetched is replaced by an empty one, never left
 * remote.
 */

const WEEK = 7 * 24 * 60 * 60 * 1000;
const EMPTY_IMAGE =
  'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
const EXTENSIONS = {
  'image/avif': 'avif',
  'image/gif': 'gif',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

// Code samples are escaped, so they hold no `<img`.
const IMG_TAG = /<img\b[^>]*>/g;
const REMOTE_URL = /https?:\/\/[^\s"']+?(?=,?[\s"'])/g;

const decode = (url) => url.replace(/&(amp|#38);/g, '&');

const download = (url) =>
  cached(`image-${url}`, WEEK, async () => {
    const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const type = res.headers.get('content-type')?.split(';')[0] ?? '';
    const extension = EXTENSIONS[type];
    if (!extension) {
      throw new Error(`unexpected type ${type}`);
    }
    const content = Buffer.from(await res.arrayBuffer()).toString('base64');
    return { extension, content };
  });

/** @returns {import('astro').AstroIntegration} */
export const selfHostImages = () => ({
  name: 'self-host-images',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const outDir = path.join(root, '_astro', 'remote');
      await fs.mkdir(outDir, { recursive: true });

      /** @type {Map<string, Promise<string>>} */
      const copies = new Map();
      const copy = (url) => {
        if (!copies.has(url)) {
          copies.set(
            url,
            download(url).then(async (image) => {
              if (!image) return EMPTY_IMAGE;
              const content = Buffer.from(image.content, 'base64');
              const hash = createHash('sha1').update(content).digest('hex');
              const name = `${hash.slice(0, 16)}.${image.extension}`;
              await fs.writeFile(path.join(outDir, name), content);
              return `/_astro/remote/${name}`;
            })
          );
        }
        return copies.get(url);
      };

      const files = (await fs.readdir(root, { recursive: true })).filter(
        (file) => file.endsWith('.html')
      );
      await Promise.all(
        files.map(async (file) => {
          const filePath = path.join(root, file);
          const html = await fs.readFile(filePath, 'utf8');
          const urls = new Set(
            (html.match(IMG_TAG) ?? []).flatMap(
              (tag) => tag.match(REMOTE_URL) ?? []
            )
          );
          if (!urls.size) return;

          const local = new Map(
            await Promise.all(
              [...urls].map(
                async (url) =>
                  /** @type {[string, string]} */ ([
                    url,
                    await copy(decode(url)),
                  ])
              )
            )
          );
          await fs.writeFile(
            filePath,
            html.replace(IMG_TAG, (tag) =>
              tag.replace(REMOTE_URL, (url) => local.get(url) ?? url)
            )
          );
        })
      );
      logger.info(`${copies.size} remote images copied`);
    },
  },
});
