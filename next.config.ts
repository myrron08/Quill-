import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.DOCKER === "1" ? "standalone" : undefined,
};

export default nextConfig;
