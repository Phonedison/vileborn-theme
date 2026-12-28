import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    target: "es2022",
    outDir: "dist",
    emptyOutDir: true,
    lib: {
      entry: "src/main.ts",
      formats: ["es"],
      fileName: () => "vileborn-theme.mjs",
      cssFileName: "vileborn-theme",
    },
    sourcemap: true,
  },
});
