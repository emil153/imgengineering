import type { NextConfig } from "next";
import { legacyRedirects } from "./src/content/redirects";

/**
 * Server build only: the quote form needs a Route Handler (/api/quote), so static export is not used.
 * Prototype previews are captured from the running server instead.
 */

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Self-contained server build for Superhosting (cPanel » Setup Node.js App). Vercel ignores it.
  output: "standalone",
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
      // Only imgengi.com may be indexed: staging (new.imgengi.com), *.vercel.app and any other host get noindex.
      { source: "/:path*", missing: [{ type: "host", value: "imgengi.com" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
};

export default nextConfig;
