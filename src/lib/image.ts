/** External product images are disabled by default; only HTTPS Unsplash URLs can be enabled. */
export const REMOTE_IMAGES = import.meta.env.VITE_REMOTE_IMAGES === 'true'

const isApprovedRemoteImage = (url: string) =>
  /^https:\/\/images\.unsplash\.com\//i.test(url)

/** Public/local paths are allowed; remote images must be explicitly enabled and HTTPS-hosted. */
export function canLoadImage(url?: string): url is string {
  if (!url || url.trim() !== url) return false
  if (/^(?:javascript:|data:|blob:|\/\/)/i.test(url)) return false
  if (/^https?:\/\//i.test(url)) return REMOTE_IMAGES && isApprovedRemoteImage(url)
  return url.startsWith('/') && !url.split('/').includes('..')
}

export function imgSrc(url: string, width: number): string {
  if (!isApprovedRemoteImage(url)) return url
  const base = url.split('?')[0]
  return `${base}?w=${width}&auto=format&fit=crop&q=80`
}

export function imgSrcSet(url: string, widths: number[] = [320, 480, 640, 900]): string | undefined {
  if (!isApprovedRemoteImage(url)) return undefined
  return widths.map(w => `${imgSrc(url, w)} ${w}w`).join(', ')
}
