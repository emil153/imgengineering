/**
 * 301 redirects from the old imgengi.com (WordPress) to the new pages.
 * Built from the old sitemap + Search Console export (to complete before launch).
 * Paths are matched without the domain; keep trailing slashes as on the old site.
 * Specific rules first; the catch-all rules at the end only apply when nothing above matched.
 */
export type RedirectRule = { source: string; destination: string };

export const legacyRedirects: RedirectRule[] = [
  // Known from the client (3 Nov 2026)
  { source: "/en/media/podovo-otoplenie-ot-22-eur-na-m2/", destination: "/oferti/podovo-otoplenie/" },

  // Catch-all: the new site has no English version; old English pages go to the closest Bulgarian page above, otherwise home.
  { source: "/en/", destination: "/" },
  { source: "/en/:path*", destination: "/" },
];
