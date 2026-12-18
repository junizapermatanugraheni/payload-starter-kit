// src/lib/getMediaUrl.ts
export function getMediaUrl(media: unknown, fallback = ''): string {
  if (!media) return fallback
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media !== null && 'url' in media) {
    const url = (media as { url?: string | null }).url
    return url || fallback
  }
  return fallback
}