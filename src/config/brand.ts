const configuredLogo = import.meta.env.VITE_BRAND_LOGO_PATH?.trim() ?? ''

/** Optional owner-supplied logo path under public/. No replacement logo is bundled. */
export const BRAND_LOGO_PATH =
  configuredLogo.startsWith('/') &&
  !configuredLogo.startsWith('//') &&
  !configuredLogo.includes('..') &&
  !/^\/\/(?:https?:)/i.test(configuredLogo)
    ? configuredLogo
    : ''
