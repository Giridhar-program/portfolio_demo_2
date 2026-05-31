import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // If deploying to a project page (e.g. https://username.github.io/repository-name),
  // uncomment the line below and replace 'repository-name' with your GitHub repository name:
  // basePath: "/repository-name",
};

export default nextConfig;
