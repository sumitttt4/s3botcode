import type { NextConfig } from "next";

// A static export: the Cloudflare Worker in /wrangler.jsonc serves out/ as plain files.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  transpilePackages: ["@t3tools/shared"],
};

export default config;
