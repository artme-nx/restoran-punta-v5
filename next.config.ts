import type { NextConfig } from "next";

// Static export for GitHub Pages (served at /restoran-punta-v5/)
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/restoran-punta-v5" : "",
  images: { unoptimized: true },
};

export default nextConfig;
