import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/studio/archive",
        destination: "/archive",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
