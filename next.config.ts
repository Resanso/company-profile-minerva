import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Optional build output folder, so a production build can run beside `next dev` (which owns .next). */
  distDir: process.env.NEXT_DIST_DIR || ".next",

  /* Security Headers */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  /*
   * Retired URLs. Redirects run before proxy.ts, so locale-less paths are
   * matched here too. Use Case 01 (engine & APU stand tracking) never went
   * ahead; its page and the old /integratex page point to the forklift PoC.
   */
  async redirects() {
    return [
      { source: "/integratex", destination: "/en/projects/integratex-forklift-safety", permanent: true },
      { source: "/:lang(en|id)/integratex", destination: "/:lang/projects/integratex-forklift-safety", permanent: true },
      // Sector list follows the Dec 2026 company profile.
      { source: "/:lang(en|id)/industries/mining-smelting", destination: "/:lang/industries/mining-metals", permanent: true },
      { source: "/:lang(en|id)/industries/fmcg", destination: "/:lang/industries/manufacturing", permanent: true },
      // MINERVA capability pages were replaced by the ARGUS / FLUX sections.
      { source: "/:lang(en|id)/product/:id", destination: "/:lang/minerva", permanent: true },
      {
        source: "/:lang(en|id)/projects/integratex-asset-tracking",
        destination: "/:lang/projects/integratex-forklift-safety",
        permanent: true,
      },
    ];
  },

  /* Image Optimization */
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  /* Performance Optimizations */
  compress: true,
  poweredByHeader: false,

  /* Experimental Features */
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-slot'],
  },
};

export default nextConfig;
