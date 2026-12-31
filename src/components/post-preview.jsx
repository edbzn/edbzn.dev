import React from 'react';
import { Link } from './link';
import { formatDate } from '../utils/format-date';
import { LanguageIndicator } from './language-indicator';
import { slugifyTag } from '../utils/slugify-tag';
import * as styles from './post-preview.module.css';

/** One post of a list: title, description, then date and tags. */
export const PostPreview = ({ post }) => {
  return (
    <article className={styles.article}>
      <header>
        <h3
          className={styles.title}
          style={{
            marginTop: 0,
            marginBottom: 0,
            fontFamily: 'var(--font-sans)',
          }}
        >
          <Link className={styles.titleLink} to={post.path} title={post.title}>
            {post.title}
          </Link>
        </h3>
      </header>
      <p
        className={styles.description}
        dangerouslySetInnerHTML={{ __html: post.description }}
      />
      <footer className={styles.meta}>
        {post.draft ? (
          <span>
            <span role="img" aria-label="emoji" alt="wip">
              🚧
            </span>{' '}
            Draft
          </span>
        ) : (
          <span>{formatDate(post.date, 'MMMM DD')}</span>
        )}
        {post.tags.map((tag) => (
          <Link
            key={tag}
            className={styles.tagLink}
            to={`/blog/tags/${slugifyTag(tag)}`}
          >
            #{slugifyTag(tag)}
          </Link>
        ))}
        <LanguageIndicator lang={post.lang} plain />
      </footer>
    </article>
  );
};

/**
 * Posts grouped by year, newest first, with the year as a small label above
 * each group. Expects posts sorted by date.
 */
export const PostList = ({ posts }) => {
  const groups = [];
  for (const post of posts) {
    const year = post.date.getUTCFullYear();
    const last = groups[groups.length - 1];
    if (last?.year === year) {
      last.posts.push(post);
    } else {
      groups.push({ year, posts: [post] });
    }
  }
  return groups.map((group) => (
    <section key={group.year} className={styles.yearGroup}>
      <h2 className={styles.year}>{group.year}</h2>
      {group.posts.map((post) => (
        <PostPreview key={post.id} post={post} />
      ))}
    </section>
  ));
};
