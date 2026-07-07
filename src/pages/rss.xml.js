import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

// RSS feed for /writing. Any new essay .mdx appears here automatically.
export async function GET(context) {
  const posts = (await getCollection('writing', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: "stephanie's garden — writing",
    description:
      'Essays, harvested from three pages of longhand most mornings. Nothing here is precious; it can always be regrown.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.subtitle,
      pubDate: post.data.date,
      link: `/writing/${post.id}/`,
    })),
    customData: `<language>en-us</language>`,
  });
}
