import { defineConfig, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  base: "/AariaUI-Demo/",
  // @vitejs/plugin-react resolves the hoisted root vite types while this app uses its own vite 5; the plugin is compatible at runtime.
  plugins: [react() as unknown as PluginOption],
  server: {
    port: 3000,
    open: false,
  },
  resolve: {
    alias: {
      "@wf-controls/data": path.resolve(__dirname, "packages/data/dist/index.js"),
      "@wf-controls/core": path.resolve(__dirname, "packages/core/dist/index.js"),
      "@wf-controls/styles": path.resolve(__dirname, "packages/styles/css"),
      "@wf-controls/react": path.resolve(__dirname, "packages/react/dist/index.js"),
      "@wf-controls/license": path.resolve(__dirname, "node_modules/@wf-controls/license/dist/index.js"),
      "@wf-controls/pro-data": path.resolve(__dirname, "packages/core/dist/index.js"),
      "@wf-controls/pro-data-react": path.resolve(__dirname, "packages/react/dist/index.js"),
    },
  },
});
