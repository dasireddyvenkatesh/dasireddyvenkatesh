import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Azure Static Web Apps
  output: "export",

  // Disable Cache Components/PPR for static export
  cacheComponents: false,

  devIndicators: false,

  // Required for static image export
  images: {
    unoptimized: true,
  },

  // Preserve the existing Turbopack CSS configuration
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
