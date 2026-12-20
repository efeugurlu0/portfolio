import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portfolio.efeugurlu-0666.workers.dev',
  build: {
    // Sıkı CSP için: CSS ve JS her zaman ayrı dosya, sayfaya gömülü kod yok.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
