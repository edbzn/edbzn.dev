import React from 'react';
import { StarIcon } from './github-repo';
import * as styles from './repo-list.module.css';

/**
 * Grid of small cards under a small heading, a lighter version of the
 * project cards: a name, a two-line text and a meta row (stars). The whole
 * card is the link. Renders nothing when there are no items.
 */
const RepoCards = ({ title, items }) => {
  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <div className={styles.title}>{title}</div>
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.key}>
            <a className={`box ${styles.card}`} href={item.url}>
              <span className={styles.name} title={item.name}>
                {item.name}
              </span>
              {item.text && (
                <span className={styles.text} title={item.text}>
                  {item.text}
                </span>
              )}
              <span className={styles.meta} title={item.metaTitle}>
                {item.meta}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
};

/**
 * Smaller personal projects, most starred first. `repos` are
 * `{ name: 'owner/repo' }` with their stats, when the build could get them
 * (see `getGitHubRepo` in src/lib/github.js).
 */
export const SideProjectList = ({ repos }) => {
  const items = [...repos]
    .sort((a, b) => (b.stargazersCount ?? 0) - (a.stargazersCount ?? 0))
    .map((repo) => ({
      key: repo.name,
      name: repo.name.split('/')[1],
      url: `https://github.com/${repo.name}`,
      text: repo.description,
      meta: (
        <>
          <StarIcon />
          {repo.stargazersCount?.toLocaleString('en-US') ?? '—'}
        </>
      ),
      metaTitle:
        repo.stargazersCount == null ? 'GitHub stats unavailable' : 'Stars',
    }));

  return <RepoCards title="Side projects" items={items} />;
};
