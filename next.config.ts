import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zoro-dev.com",
      },
    ],
    unoptimized: true, // REQUIRED for static export
  },

  output: "export",
  distDir: "out",

  basePath: "/landing-ui",
  assetPrefix: "/landing-ui/",
};

export default nextConfig;