import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    // Send www to the canonical non-www domain so there is no duplicate site.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.rapidplumbersdubai.com" }],
        destination: "https://rapidplumbersdubai.com/:path*",
        permanent: true,
      },
      // Old URLs still used as final URLs in the Google Ads water heater
      // campaign; they 404 on the rebuilt site.
      {
        source: "/installation/water-heater",
        destination: "/services/water-heater-installation",
        permanent: true,
      },
      {
        source: "/water-heater/replacement",
        destination: "/services/water-heater-installation",
        permanent: true,
      },
      // Renamed: the old name said 24-7, but call-outs run 8 AM to 8 PM.
      {
        source: "/images/work/emergency-plumber-dubai-24-7.jpg",
        destination: "/images/work/emergency-plumber-dubai.jpg",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
