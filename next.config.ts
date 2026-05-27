import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable Turbopack for faster builds (5x faster than SWC)
  experimental: {
    turbopack: {
      resolveAlias: {
        "@": "./",
      },
    },
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },

  // Enable SWR caching for better performance
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },

  // Disable source maps in production for faster builds
  productionBrowserSourceMaps: false,

  // Enable compression
  compress: true,

  // Generate ETags for static files
  generateEtags: true,

  // PoweredBy header (security)
  poweredByHeader: false,

  // React strict mode for development
  reactStrictMode: true,

  // SWC minification
  swcMinify: true,

  // Internationalization
  i18n: {
    locales: ["pt-BR"],
    defaultLocale: "pt-BR",
  },
};

export default nextConfig;
