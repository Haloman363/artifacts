import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Standalone project: don't inherit the hub's postcss.config.js from the parent dir.
  css: { postcss: {} },
  server: {
    port: 5173,
  },
});
