// Site settings. The analytics ids live here, once, in the site's own settings
// module (no lib/site-config.json is used by this Astro site).

export interface PlausibleConfig {
  domain?: string;
  src?: string;
}

export interface CloudflareConfig {
  token?: string;
}

export interface AnalyticsTags {
  /** Google Analytics 4 measurement id, e.g. "G-XXXXXXXXXX". */
  ga4?: string;
  /** Microsoft Clarity project id. */
  clarity?: string;
  /** Google Tag Manager container id, e.g. "GTM-XXXXXXX". */
  gtm?: string;
  /** Cloudflare Web Analytics beacon token. */
  cloudflare?: string | CloudflareConfig;
  /** Plausible configuration (domain for data-domain, optional script src). */
  plausible?: string | PlausibleConfig;
}

export interface SiteConfig {
  analyticsTags: AnalyticsTags;
}

export const siteConfig: SiteConfig = {
  analyticsTags: {
    ga4: 'G-YF8Z7G79M4',
    clarity: 'zrro18ca5p',
    gtm: 'GTM-564VTK76',
  },
};
