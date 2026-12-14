// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  vite: {
    optimizeDeps: {
      exclude: ['astro:toolbar:internal'],
      entries: ['src/**/*.{js,ts,jsx,tsx,astro}'],
    },
  },
});
