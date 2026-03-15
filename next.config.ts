import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zoro-dev.com",
        port: "",
      },
    ],
  },
  output: 'export',
  distDir: 'out',
  basePath: '/landing-ui',
};

export default nextConfig;
