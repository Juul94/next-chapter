import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["playwright", "playwright-core"],
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
