import Image from 'next/image'

import type { Media } from '@/payload-types'

export const isMedia = (value: unknown): value is Media =>
  typeof value === 'object' && value !== null && 'url' in value

export function PayloadImage({
  media,
  sizes,
  priority,
}: {
  media: unknown
  sizes: string
  priority?: boolean
}) {
  if (!isMedia(media) || !media.url) return null

  return (
    <Image
      src={media.url}
      alt={media.alt ?? ''}
      fill
      sizes={sizes}
      style={{ objectFit: 'cover' }}
      priority={priority}
    />
  )
}
