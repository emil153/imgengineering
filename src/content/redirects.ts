/**
 * Permanent redirects from the old imgengi.com to the new pages.
 * Source: old sitemap https://imgengi.com/sitemap.xml (54 URLs, read 4 Dec 2026) + the known 22 € offer page.
 * No Search Console access, so traffic per URL is unknown: every old URL gets the closest new page.
 * The old site had /bg/ and /en/ versions; the new site is Bulgarian only, so both go to the same page.
 * Specific rules first; the catch-alls at the end only apply when nothing above matched.
 */
export type RedirectRule = { source: string; destination: string };

/** Old path (without /bg or /en prefix) → new page. */
const map: [string, string][] = [
  ["/", "/"],
  ["/s/about-us/", "/za-nas/"],
  ["/s/partners/", "/za-nas/"],
  ["/s/contacts/", "/kontakti/"],
  ["/s/terms-and-conditions/", "/poveritelnost/"],
  ["/s/service-maintenance/", "/uslugi/serviz-i-poddrazhka/"],
  ["/services/", "/uslugi/"],
  ["/services/heating/", "/uslugi/otoplenie/"],
  ["/services/gas-installations/", "/uslugi/gazifikatsiya/"],
  ["/services/design/", "/uslugi/ovk-proektirane/"],
  ["/services/ventilation-air-conditioning/", "/uslugi/ventilatsiya/"],
  ["/services/construction/", "/uslugi/"],
  ["/services/delivery-installation/", "/uslugi/"],
  ["/media/", "/polezno/"],
  ["/media/stilni-dizajnerski-konvektori-art-u-na-galleti/", "/uslugi/otoplenie/"],
  ["/media/podovo-otoplenie-ot-22-eur-na-m2/", "/oferti/podovo-otoplenie/"],
  // Old named project pages: the new projects section has no matching pages yet (projects rework pending).
  // When the rework recreates a project, point its old URL to the new page.
  ["/projects/", "/proekti/"],
  ["/projects/Postbank-Daikin-EWYQ630F-XS-chiller/", "/proekti/"],
  ["/projects/unicreditbulbank-pleven-ventilacia-klimatizacia-galletti/", "/proekti/"],
  ["/projects/Metro-klimatizacia-hladilna-tehnika/", "/proekti/"],
  ["/projects/boyana-resort-village-gazifikacia/", "/proekti/"],
  ["/projects/hotel-hranov-castle/", "/proekti/"],
  ["/projects/complex-ariana-restaurant-edno-vreme/", "/proekti/"],
  ["/projects/complex-vitosha-tulip-gazifikacia/", "/proekti/"],
  ["/projects/mango-the-mall-hvac/", "/proekti/"],
  ["/projects/children-items-kiddo/", "/proekti/"],
  ["/projects/hm-stara-zagora-ventilaci-klimatizacia/", "/proekti/"],
  ["/projects/next-level-park-center-sofia-HVAC/", "/proekti/"],
];

export const legacyRedirects: RedirectRule[] = [
  ...map.flatMap(([from, to]) => [
    { source: `/bg${from}`, destination: to },
    { source: `/en${from}`, destination: to },
  ]),
  // Catch-alls for old pages not in the sitemap (old media articles etc.).
  { source: "/bg/projects/:path*", destination: "/proekti/" },
  { source: "/en/projects/:path*", destination: "/proekti/" },
  { source: "/bg/media/:path*", destination: "/polezno/" },
  { source: "/en/media/:path*", destination: "/polezno/" },
  { source: "/bg/:path*", destination: "/" },
  { source: "/en/:path*", destination: "/" },
];
