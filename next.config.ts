import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { dangerouslyAllowSVG: true, contentDispositionType: "attachment", contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "cdn-images-1.medium.com",
        pathname: "/**", }, { protocol: "https", hostname: "moj.dl.gov.ng", pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
