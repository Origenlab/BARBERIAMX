import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://barberia.mx',
  output: 'static',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/buscar/') })],
  // COD-05: los .js salen a /_astro/ (nada ejecutable incrustado; CSP con script-src 'self').
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: (file) => (file.endsWith('.js') ? false : undefined) } },
});
