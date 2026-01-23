/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",

  basePath: "/meu-projeto-ci",
  assetPrefix: "/meu-projeto-ci/",

  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
