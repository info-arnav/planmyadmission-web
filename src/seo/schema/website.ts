import { serverURL } from '../serverURL'

export function websiteSchema(name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url: serverURL,
  }
}
