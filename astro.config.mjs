// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['astro:toolbar:internal'],
      entries: ['src/**/*.{js,ts,jsx,tsx,astro}'],
    },
  },
});
