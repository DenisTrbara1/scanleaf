import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/dokumen-indonesia",
        destination: "/multilanguage-documents",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
