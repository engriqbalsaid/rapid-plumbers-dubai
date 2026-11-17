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
    ];
  },
};

export default nextConfig;
