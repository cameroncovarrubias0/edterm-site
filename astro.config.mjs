// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://edterm.com',
  trailingSlash: 'never',
  // Emit /reasoning-layer.html (not /reasoning-layer/index.html) so Vercel cleanUrls serves /reasoning-layer.
  build: { format: 'file' },
  integrations: [
    sitemap({
      // Hidden pages are never listed: /pitch and /wisdom-paper.
      filter: (page) => !/\/(pitch|wisdom-paper)(\.html)?$/.test(page),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
