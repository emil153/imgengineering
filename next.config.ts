import type { NextConfig } from "next";
import { legacyRedirects } from "./src/content/redirects";

/**
 * Server build only: the quote form needs a Route Handler (/api/quote), so static export is not used.
 * Prototype previews are captured from the running server instead.
 */

const nextConfig: NextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // 301s from the old imgengi.com URLs (see src/content/redirects.ts).
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      // The *.vercel.app address must never compete with imgengi.com in search results.
      { source: "/:path*", has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
};

export default nextConfig;
