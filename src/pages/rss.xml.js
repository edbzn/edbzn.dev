import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { site } from '../site.config';

export async function GET() {
  const posts = await getPosts();
  return rss({
    title: "edbzn.dev's RSS Feed",
    description: site.description,
    site: site.url,
    items: posts.map((post) => ({
      title: post.title,
      description: post.excerpt,
      content: post.excerpt,
      // Also the guid: changing it would show every post as new again
      link: post.path,
      pubDate: post.date,
    })),
  });
}
