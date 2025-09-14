import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@utils": resolve(__dirname, "src/utils"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        content: resolve(__dirname, "src/content-script.tsx"),
        background: resolve(__dirname, "src/background.ts"),
      },
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "[name].js",
        assetFileNames: "[name].[ext]",
      },
    },

    outDir: "dist",
    emptyOutDir: true,
  },
});
