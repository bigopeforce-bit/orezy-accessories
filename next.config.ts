import type { NextConfig } from "next";

const BASE_PATH = "/orezy-accessories";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only — prerender the whole boutique at build time.
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
