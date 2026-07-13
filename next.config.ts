import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.1.19", "localhost", "192.168.1.20"],
  serverExternalPackages: ["maplibre-gl"],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
