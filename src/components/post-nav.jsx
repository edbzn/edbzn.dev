import React from 'react';
import { Link } from './link';
import { rhythm } from '../utils/typography';

const style = {
  title: {
    fontSize: '1.1rem',
    marginBottom: rhythm(0.6),
    fontWeight: 'light',
  },
  ul: {
    listStyle: 'none',
    padding: '0',
    margin: 0,
  },
  nav: {
    margin: rhythm(2.4) + ' auto',
    fontFamily: 'var(--font-sans)',
  },
};

export const PostNav = ({ posts }) => {
  if (posts.length === 0) {
    return null;
  }

  return (
    <nav role="navigation" style={style.nav} className="post-nav">
      <div style={style.title}>Keep reading</div>
      <ul style={style.ul}>
        {posts.map((post, index) => (
          <li key={post.id}>
            <Link
              to={post.path}
              className="text-link text-link--underline"
              style={{
                fontWeight: '900',
                marginTop: index > 0 ? rhythm(0.6) : 0,
              }}
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
