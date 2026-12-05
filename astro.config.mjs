// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://gaurbage.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // /about only redirects to the homepage; keep redirects out of the sitemap
      filter: (page) => !/\/about\/?$/.test(page),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed'
      },
      wrap: true
    }
  }
});
