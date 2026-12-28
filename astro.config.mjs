// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dirección pública actual (Netlify). Si se conecta un dominio propio, cambiarla aquí y en public/robots.txt.
  site: 'https://jesusalmanza.netlify.app',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-MX' } },
    }),
  ],
  devToolbar: { enabled: false },
  vite: {
    // Lightning CSS (minificador de Vite y de Tailwind) funde `animation` y `animation-timeline` en una sola
    // declaración que ningún navegador acepta, y apaga en producción toda animación ligada al scroll.
    plugins: [tailwindcss({ optimize: false })],
    build: { cssMinify: 'esbuild' },
  },
});
