import React from 'react';
import { Link } from './link';
import { slugifyTag } from '../utils/slugify-tag';
import * as styles from './tag-index.module.css';

/**
 * [slug, post count] of every tag used by the given posts, most used first.
 */
export const countTags = (posts) => {
  const counts = new Map();
  for (const post of posts) {
    for (const tag of post.tags) {
      const slug = slugifyTag(tag);
      counts.set(slug, (counts.get(slug) ?? 0) + 1);
    }
  }
  return [...counts].sort(
    ([a, countA], [b, countB]) => countB - countA || a.localeCompare(b)
  );
};

/**
 * Every tag used by the given posts with its post count, most used first.
 * The tag of the current page (if any) is highlighted.
 *
 * Goes in the `rail` of a `layout` block along with the page content (see BlogIndex.astro):
 * below the wide breakpoint the tags render as pills above the content; on
 * wide screens they move into the right margin as a sticky side block, like
 * the post table of contents (pure CSS).
 */
export const TagIndex = ({ posts, activeTag }) => {
  const tags = countTags(posts);
  if (tags.length === 0) return null;

  const activeSlug = activeTag ? slugifyTag(activeTag) : null;

  return (
    <nav className={styles.wrapper} aria-label="Tags">
      <p className={styles.title}>Tags</p>
      <ul className={styles.list}>
        <li>
          <Link
            to="/blog"
            className={`${styles.tag} ${activeSlug ? '' : styles.active}`}
            aria-current={activeSlug ? undefined : 'page'}
          >
            All
            <span className={styles.count}>{posts.length}</span>
          </Link>
        </li>
        {tags.map(([slug, count]) => {
          const isActive = slug === activeSlug;
          return (
            <li key={slug}>
              <Link
                to={`/blog/tags/${slug}`}
                className={`${styles.tag} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                #{slug}
                <span className={styles.count}>{count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
