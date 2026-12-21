import { defineConfig } from 'astro/config';

export default defineConfig({
  // workers.dev Türkiye'de SNI engelli → birincil adres GitHub Pages.
  site: 'https://efeugurlu0.github.io',
  build: {
    // Sıkı CSP için: CSS ve JS her zaman ayrı dosya, sayfaya gömülü kod yok.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
