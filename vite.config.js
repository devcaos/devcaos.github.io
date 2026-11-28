import { defineConfig } from "vite";
import { resolve } from "node:path";

// Two static pages: Spanish at `/` and English at `/en/`.
export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        en: resolve(import.meta.dirname, "en/index.html"),
      },
    },
  },
});
