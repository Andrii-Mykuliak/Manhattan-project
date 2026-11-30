import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site from /<repo>/; each lecture is its own page under it.
  base: process.env.GITHUB_ACTIONS ? "/Manhattan-project/" : "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        maps: resolve(__dirname, "maps/index.html"),
        classes: resolve(__dirname, "classes/index.html"),
      },
    },
  },
});
