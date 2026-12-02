import rss, { pagesGlobToRssItems } from '@astrojs/rss';
import BiitleLogo from "../assets/logobl.png";

export async function GET(context) {
  return rss({
    title: 'Clue\'s Blog',
    description: 'New posts every second',
    site: context.site, 
    url: context.site,
    items: await pagesGlobToRssItems(import.meta.glob('./blog/**/*.md')),
    customData: `
      <language>en-us</language>
      <image>
        <url>${new URL("favicon.ico", context.site)}</url>
        <title>Clue's Blog</title>
        <link>${context.site}</link>
      </image>
    `,
  });
}