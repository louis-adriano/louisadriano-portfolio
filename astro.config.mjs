// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://louisadriano.com',
  output: 'static',
  integrations: [sitemap()],
});
