import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  // The portfolio used to live at /v3; keep old links working.
  async redirects() {
    return [{ source: "/v3", destination: "/", permanent: true }];
  },
};

export default nextConfig;
