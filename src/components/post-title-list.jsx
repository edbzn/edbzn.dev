import React from 'react';
import { Link } from './link';
import { formatDate } from '../utils/format-date';
import * as styles from './post-title-list.module.css';

/**
 * Compact list of posts: title and date only. Used on the home page, where
 * the full previews (description, tags) would compete with the rest.
 * The year is shown once, on the first post of each year.
 */
export const PostTitleList = ({ posts }) => (
  <ul className={styles.list}>
    {posts.map((post, index) => {
      const { title, draft } = post;
      const year = post.date.getUTCFullYear();
      const isFirstOfYear =
        index === 0 || posts[index - 1].date.getUTCFullYear() !== year;
      return (
        <li key={post.id} className={styles.item}>
          <span className={styles.year} aria-hidden={!isFirstOfYear}>
            {isFirstOfYear ? year : ''}
          </span>
          <div className={styles.row}>
            <span className={styles.date}>
              {draft ? (
                'Draft'
              ) : (
                <>
                  {formatDate(post.date, 'MMM DD')}
                  <span className={styles.dateYear}>, {year}</span>
                </>
              )}
            </span>
            <Link className={styles.link} to={post.path} title={title}>
              {title}
            </Link>
          </div>
        </li>
      );
    })}
  </ul>
);
