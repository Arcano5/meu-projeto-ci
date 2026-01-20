import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/meu-projeto-ci",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
