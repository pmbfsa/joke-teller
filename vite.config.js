import { defineConfig } from 'vite';
import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  base: './',
  plugins: [
    sitemap({
      hostname: 'https://example.com',
      outDir: 'docs',
    }),
  ],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
});
