import type { MetadataRoute } from 'next'
import type { CollectionSlug } from 'payload'

import { serverURL } from '@/seo/serverURL'
import { getPayload } from '@/utilities/getPayload'

const abs = (path: string) => `${serverURL}${path || '/'}`

type SitemapDoc = { slug?: string | null; updatedAt?: string | null }

async function publishedDocs(collection: CollectionSlug): Promise<SitemapDoc[]> {
  const payload = await getPayload()
  const res = await payload.find({
    collection,
    where: { _status: { equals: 'published' } },
    limit: 1000,
    depth: 0,
    select: { slug: true, updatedAt: true },
  })
  return res.docs as SitemapDoc[]
}

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = ['/', '/blog'].map((path) => ({
    url: abs(path),
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.7,
  }))

  const [pages, posts] = await Promise.all([publishedDocs('pages'), publishedDocs('posts')])

  const entries = (docs: SitemapDoc[], base: string): MetadataRoute.Sitemap =>
    docs
      .filter((d) => d.slug && d.slug !== 'home')
      .map((d) => ({
        url: abs(`${base}/${d.slug}`),
        lastModified: d.updatedAt ?? undefined,
        changeFrequency: 'weekly',
        priority: 0.6,
      }))

  return [...staticRoutes, ...entries(pages, ''), ...entries(posts, '/blog')]
}
