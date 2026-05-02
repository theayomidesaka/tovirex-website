import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drive.google.com",
      },
    ],
  },
  devIndicators: {
    position: 'bottom-right',
  },
  allowedDevOrigins: [
    'http://192.168.0.153:3000',
    'http://192.168.0.153:3001',
    '192.168.0.153'
  ],
};

export default nextConfig;
