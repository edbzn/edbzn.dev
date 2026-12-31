import React from 'react';
import { Link } from './link';
import { slugifyTag } from '../utils/slugify-tag';
import * as styles from './tags.module.css';

export const Tags = ({ tags, style }) => {
  if (!tags || tags.length === 0) {
    return null;
  }

  return (
    <div
      className={styles.tagsContainer}
      style={{
        ...style,
      }}
    >
      {tags.map((tag) => (
        <Link
          key={slugifyTag(tag)}
          to={`/blog/tags/${slugifyTag(tag)}`}
          className={styles.tag}
        >
          #{slugifyTag(tag)}
        </Link>
      ))}
    </div>
  );
};
