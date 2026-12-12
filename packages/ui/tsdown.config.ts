import { defineConfig } from "tsdown"

export default defineConfig({
  clean: ["dist"],
  copy: [
    { from: "src/baseline", to: "dist" },
    /* Only the CSS assets: .ts files in src/colors are compiled, not copied. */
    { from: "src/colors/accent", to: "dist/colors" },
    { from: "src/colors/index.css", to: "dist/colors" },
    { from: "src/colors/color-scheme.css", to: "dist/colors" },
    { from: "src/colors/neutral", to: "dist/colors" },
    { from: "src/colors/semantic", to: "dist/colors" },
    { from: "src/tailwind-colors", to: "dist" },
    { from: "src/tailwind-tokenless", to: "dist" },
  ],
  css: {
    /* Every component's CSS module is extracted into one file: the ./components export. */
    fileName: "components.css",
    modules: {
      generateScopedName: "[name]_[local]_[hash]",
    },
    splitting: false,
  },
  dts: {
    build: true,
  },
  entry: ["src/components/index.ts"],
  format: "esm",
  outDir: "dist/components",
  platform: "browser",
  unbundle: true,
})
