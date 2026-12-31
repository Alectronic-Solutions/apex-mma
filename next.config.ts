import type { NextConfig } from "next";

// GitHub Pages serves this repo under /apex-mma. Cloudflare previews serve it from the root.
const basePath = process.env.CF_PAGES ? "" : "/apex-mma";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
