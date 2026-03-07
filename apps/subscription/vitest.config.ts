import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: [path.resolve(__dirname, "./src/__tests__/setup.ts")],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@livia/ui/inputs": path.resolve(__dirname, "../../packages/ui/src/inputs"),
      "@livia/ui/layout": path.resolve(__dirname, "../../packages/ui/src/layout"),
      "@livia/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@livia/tokens": path.resolve(__dirname, "../../packages/tokens/src"),
      "@livia/shared": path.resolve(__dirname, "../../packages/shared/src"),
    },
  },
});
