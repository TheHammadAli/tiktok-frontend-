import { defineConfig } from "vite";

// Your component lives in app.js with JSX. Tell esbuild to parse .js as JSX
// (automatic runtime, so no need to import React in every file).
export default defineConfig({
  esbuild: { loader: "jsx", jsx: "automatic", include: /\.jsx?$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { ".js": "jsx" } } },
});
