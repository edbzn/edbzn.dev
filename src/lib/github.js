import { site } from '../site.config.js';
import { cached } from './cache.js';

const API_URL = 'https://api.github.com';
const DAY = 24 * 60 * 60 * 1000;

// Once the rate limit is hit, every other request would fail as well: skip
// them until the limit resets and use the cached copies instead.
let rateLimitedUntil = 0;

/** Set `GITHUB_TOKEN` to raise the rate limit. */
export async function fetchGitHub(path) {
  if (Date.now() < rateLimitedUntil) {
    throw new Error('rate limit exceeded');
  }

  /** @type {Record<string, string>} */
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  const res = await fetch(API_URL + path, {
    headers,
    signal: AbortSignal.timeout(10_000),
  });

  if (
    (res.status === 403 || res.status === 429) &&
    res.headers.get('x-ratelimit-remaining') === '0'
  ) {
    const reset = Number(res.headers.get('x-ratelimit-reset')) * 1000;
    rateLimitedUntil = reset || Date.now() + 60_000;
    throw new Error('rate limit exceeded, set GITHUB_TOKEN to raise it');
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

/**
 * Stats of a repository, fetched at build time so they ship in the HTML
 * instead of being requested by every visitor. Null when GitHub is
 * unreachable and nothing is cached (the cards show placeholders).
 */
export const getGitHubRepo = (name) =>
  cached(`github-repo-${name}`, DAY, async () => {
    const repo = await fetchGitHub(`/repos/${name}`);
    const license = repo.license?.spdx_id;
    return {
      name,
      description: repo.description,
      language: repo.language,
      stargazersCount: repo.stargazers_count,
      forksCount: repo.forks_count,
      licenseSpdxId: license && license !== 'NOASSERTION' ? license : null,
    };
  });

/**
 * The latest commit authored on each of the `count` public repositories most
 * recently contributed to, leaving out owned repositories and forks (which
 * carry copies of the same commits). Newest first.
 */
export async function getLatestContributions(count = 5) {
  const { username } = site.github;
  const commits = await cached(`github-commits-${username}`, DAY, async () => {
    const query = `author:${username} is:public -user:${username}`;
    const { items } = await fetchGitHub(
      `/search/commits?q=${encodeURIComponent(query)}` +
        `&sort=author-date&order=desc&per_page=100`
    );
    const latestPerRepo = new Map();
    for (const item of items) {
      const repo = item.repository.full_name;
      if (!item.repository.fork && !latestPerRepo.has(repo)) {
        latestPerRepo.set(repo, item);
      }
    }
    return [...latestPerRepo.values()].map((item) => ({
      sha: item.sha,
      repo: item.repository.full_name,
      // First line only: the subject
      message: item.commit.message.split('\n')[0],
      date: item.commit.author.date,
      url: item.html_url,
    }));
  });

  return (commits ?? [])
    .slice(0, count)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}
