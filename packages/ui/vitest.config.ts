import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Pin the default locale for Intl in the forked test workers, so labels like
// "20 November 2026, Friday" don't depend on the machine's language settings.
process.env.LC_ALL = "en-US.UTF-8";
process.env.LANG = "en-US.UTF-8";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    css: false,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/test/**", "src/**/*.test.{ts,tsx}", "src/index.ts"],
      thresholds: { lines: 90, functions: 85, branches: 80, statements: 90 }
    }
  }
});
