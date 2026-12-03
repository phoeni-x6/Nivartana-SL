import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "okdasvnzxootmbzyicrq.supabase.co",
      },
    ],
  },
};

export default nextConfig;