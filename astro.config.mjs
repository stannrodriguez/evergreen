// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// The site is deployed at this URL. Update it if the domain changes; it feeds
// canonical/OG tags, the sitemap, and the RSS feed.
export default defineConfig({
  site: 'https://stephaniesgarden.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    // No syntax highlighting theme flourishes — keep it a field notebook.
    shikiConfig: { theme: 'github-light', wrap: true },
  },
});
