import type { Media } from '@/payload-types'

const isMedia = (m: unknown): m is Media => typeof m === 'object' && m !== null && 'url' in m

export function ogImages(media: unknown) {
  if (isMedia(media) && media.url) {
    return [{ url: media.url, width: media.width ?? 1376, height: media.height ?? 768 }]
  }
  return []
}
