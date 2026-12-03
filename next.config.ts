import type { NextConfig } from "next";

const backendUrl = process.env.NEXT_PUBLIC_BASE_URL
  ? new URL(process.env.NEXT_PUBLIC_BASE_URL)
  : null;

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.0.111'],
  images: {
    remotePatterns: [
      ...(backendUrl
        ? [{
            protocol: backendUrl.protocol.replace(':', '') as 'http' | 'https',
            hostname: backendUrl.hostname,
            port: backendUrl.port,
          }]
        : []),
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'ichef.bbci.co.uk',
      },
    ],
  },
};

export default nextConfig;
