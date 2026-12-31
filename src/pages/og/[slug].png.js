import { renderOgImage } from '../../lib/og-image';
import { getPosts } from '../../lib/posts';
import { site } from '../../site.config';
import { ogImageSlug } from '../../utils/og-image-path';
import { slugifyTag } from '../../utils/slugify-tag';

/** Social preview image of every page (1200×630), linked by the Seo component. */
export async function getStaticPaths() {
  const posts = await getPosts();
  const tags = [...new Set(posts.flatMap((post) => post.tags))];

  const pages = [
    { pathname: '/', title: 'About me' },
    { pathname: '/blog/', title: 'All posts' },
    { pathname: '/open-source/', title: 'Open source' },
    { pathname: '/404/', title: 'Page Not Found' },
    ...tags.map((tag) => ({
      pathname: `/blog/tags/${slugifyTag(tag)}/`,
      title: `${tag} posts`,
      tags: [tag],
    })),
  ].map((page) => ({ ...page, description: site.description, kind: 'page' }));

  const articles = posts.map((post) => ({
    pathname: post.path,
    title: post.title,
    description: post.description,
    tags: post.tags,
    kind: 'article',
  }));

  return [...pages, ...articles].map((entry) => ({
    params: { slug: ogImageSlug(entry.pathname) },
    props: entry,
  }));
}

export async function GET({ props }) {
  return new Response(await renderOgImage(props), {
    headers: { 'Content-Type': 'image/png' },
  });
}
