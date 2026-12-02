import type { NextConfig } from "next";

// The site is served from the root of https://www.batonstand.dev, so assets use root paths.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
