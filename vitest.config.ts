// Unit and component tests (`npm test`): jsdom stands in for the browser.
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
    setupFiles: ["tests/setup.ts"],
    restoreMocks: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      // The globe worker's entry only runs in a browser (e2e/home.spec.ts, e2e/offline.spec.ts).
      exclude: ["src/app/**/{robots,sitemap}.ts", "src/lib/globe/globe.worker.ts"],
      reporter: ["text-summary", "json-summary", "lcov", "html"],
    },
  },
});
