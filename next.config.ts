import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "10.47.215.97",
    "*.local",
  ],
  ...(isGithubPages
    ? {
        output: "export",
        basePath: "/man-power",
        assetPrefix: "/man-power/",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
        },
      }),
  poweredByHeader: false,
};

export default nextConfig;
