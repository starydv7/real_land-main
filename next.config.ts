import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["localhost", "127.0.0.1", "192.168.1.19", "192.168.1.20", "10.182.126.176"],
  serverExternalPackages: ["maplibre-gl"],
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
