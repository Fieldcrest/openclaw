// Qa Lab helper module supports vite behavior.
import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  root: path.resolve(import.meta.dirname),
  base: "./",
  preview: { host: "127.0.0.1" },
  server: { host: "127.0.0.1" },
  plugins: [
    {
      name: "qa-lab-loopback",
      // CLI options are merged before this hook. Keep --host local too.
      config() {
        return { server: { host: "127.0.0.1" }, preview: { host: "127.0.0.1" } };
      },
    },
  ],
  resolve: {
    alias: {
      "openclaw/plugin-sdk/error-runtime": path.resolve(
        import.meta.dirname,
        "../../../packages/normalization-core/src/browser-error-runtime.ts",
      ),
      "openclaw/plugin-sdk/text-utility-runtime": path.resolve(
        import.meta.dirname,
        "../../../packages/normalization-core/src/utf16-slice.ts",
      ),
      "openclaw/plugin-sdk/time-runtime": path.resolve(
        import.meta.dirname,
        "../../../packages/plugin-sdk/src/time-runtime.ts",
      ),
    },
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
});
