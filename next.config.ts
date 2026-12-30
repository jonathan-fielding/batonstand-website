import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// The site is served from the root of https://www.batonstand.dev, so assets use root paths.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // The docs are MDX pages under src/app/docs.
  pageExtensions: ["ts", "tsx", "mdx"],
};

// Plugins are named as strings so Turbopack can pass them to the loader.
const withMDX = createMDX({
  options: {
    remarkPlugins: [["remark-gfm", {}]],
    rehypePlugins: [["rehype-slug", {}]],
  },
});

export default withMDX(nextConfig);
