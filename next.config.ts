import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // allow movie posters and backdrops from TMDB image server
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**"
      }
    ]
  }
};

export default nextConfig;
