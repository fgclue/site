import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import sanitizeHtml from 'sanitize-html';
import MarkdownIt from 'markdown-it';
const parser = new MarkdownIt();

export async function GET(context) {
  const blog = await getCollection('blog');
  return rss({
    title: 'Clue\'s Blog',
    description: 'New posts every second',
    site: context.site, 
    items: blog.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      content: sanitizeHtml(parser.render(post.body), {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img'])
      }),
      // Compute RSS link from post `id`
      // This example assumes all posts are rendered as `/blog/[id]` routes
      link: `/blog/${post.id}/`,
    })),
    customData: `
      <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
      <language>en-us</language>
      <image>
        <url>${new URL("rss.png", context.site)}</url>
        <title>Clue's Blog</title>
        <link>${context.site}</link>
      </image>
    `,
  });
}