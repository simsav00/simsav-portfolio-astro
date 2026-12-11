// @ts-check
import { defineConfig } from 'astro/config';
import path from 'path';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  vite: {
    resolve: {
      alias: {
        "@src": path.resolve("./src"),
        "@app": path.resolve("./src"),
        "@assets": path.resolve("./src/assets"),
        "@img": path.resolve("./src/assets/img"),
        "@components": path.resolve("./src/components"),
        "@pages": path.resolve("./src/pages"),
        "@sections": path.resolve("./src/sections"),

        "@context": path.resolve("./src/context"),
        "@api": path.resolve("./src/backend/api"),
        "@services": path.resolve("./src/backend/services"),
      },
    },
  },
});
