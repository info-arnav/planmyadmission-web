import type { SiteSetting } from '@/payload-types'
import { absoluteURL, serverURL } from '../serverURL'

export function organizationSchema(settings: SiteSetting) {
  const sameAs = (settings.socialLinks ?? []).map((s) => s.url).filter(Boolean)
  const logo =
    typeof settings.defaultMeta?.image === 'object' && settings.defaultMeta.image?.url
      ? absoluteURL(settings.defaultMeta.image.url)
      : undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.siteName,
    url: serverURL,
    ...(logo ? { logo } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  }
}
