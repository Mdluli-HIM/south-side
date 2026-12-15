import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/studio/archive",
        destination: "/archive",
        permanent: true,
      },
      // Stories removed because their images were never added. Temporary
      // redirects so old links land on the heritage page instead of a 404,
      // and the stories can come back later without stale browser caches.
      {
        source: "/studio/:slug(color|nceka|dance|ceremony)",
        destination: "/studio",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
