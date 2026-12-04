/**
 * Go-live switch. The site is kept out of search engines until SITE_INDEXABLE=true is set
 * in Vercel (Production environment) and the site is redeployed. Preview deployments
 * stay hidden even then.
 */
export const indexable =
  process.env.SITE_INDEXABLE === "true" && (process.env.VERCEL_ENV === undefined || process.env.VERCEL_ENV === "production");
