import type { MetadataRoute } from "next";
import { indexable } from "@/lib/launch";

export const dynamic = "force-static";

/** Before launch: disallow everything. With SITE_INDEXABLE=true (production): allow all but the form API. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: indexable ? { userAgent: "*", allow: "/", disallow: "/api/" } : { userAgent: "*", disallow: "/" },
    sitemap: "https://imgengi.com/sitemap.xml",
  };
}
