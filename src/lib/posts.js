import { getCollection, render } from 'astro:content';

let posts;

async function loadPosts() {
  // Drafts only show in development
  const entries = await getCollection(
    'blog',
    ({ data }) => import.meta.env.DEV || !data.draft
  );

  const loaded = await Promise.all(
    entries.map(async (entry) => {
      const { remarkPluginFrontmatter } = await render(entry);
      const { excerpt, summary } = remarkPluginFrontmatter;
      return {
        ...entry.data,
        id: entry.id,
        path: `/blog/${entry.id}/`,
        description: entry.data.description ?? summary,
        excerpt,
        entry,
      };
    })
  );
  return loaded.sort((a, b) => b.date - a.date);
}

/** Published posts, newest first. */
export const getPosts = () =>
  import.meta.env.DEV ? loadPosts() : (posts ??= loadPosts());
