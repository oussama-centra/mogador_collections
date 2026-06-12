import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  experimental: {
    cpus: 2,
    staticGenerationMaxConcurrency: 2,
    staticGenerationMinPagesPerWorker: 50,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/destinations", destination: "/fr/destinations", permanent: false },
      { source: "/hotels", destination: "/fr/hotels", permanent: false },
      { source: "/hotels/:path*", destination: "/fr/hotels/:path*", permanent: false },
      { source: "/experiences", destination: "/fr/experiences", permanent: false },
      { source: "/offers", destination: "/fr/offers", permanent: false },
      { source: "/mice", destination: "/fr/mice", permanent: false },
      { source: "/loyalty", destination: "/fr/loyalty", permanent: false },
      { source: "/magazine", destination: "/fr/magazine", permanent: false },
      { source: "/magazine/:path*", destination: "/fr/magazine/:path*", permanent: false },
      { source: "/contact", destination: "/fr/contact", permanent: false },
    ];
  },
};

export default withNextIntl(nextConfig);
