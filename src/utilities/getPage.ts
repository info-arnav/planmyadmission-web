import { unstable_cache } from 'next/cache'
import type { Metadata } from 'next'

import { getPayload } from './getPayload'

export const getPageBySlug = (slug: string) =>
  unstable_cache(
    async () => {
      const payload = await getPayload()
      const result = await payload.find({
        collection: 'pages',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 2,
      })
      return result.docs[0] ?? null
    },
    ['page', slug],
    { tags: ['pages', `page-${slug}`] },
  )()

export async function getDraftPageBySlug(slug: string) {
  const payload = await getPayload()
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    draft: true,
    limit: 1,
    depth: 2,
  })
  return result.docs[0] ?? null
}

export async function getPageMetadata(slug: string, canonicalPath?: string): Promise<Metadata> {
  const page = await getPageBySlug(slug)
  if (!page) return {}

  return {
    title: page.meta?.title || page.title,
    description: page.meta?.description || undefined,
    alternates: { canonical: canonicalPath ?? `/${slug}` },
  }
}

export async function getPublishedPageSlugs() {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'pages',
      where: { _status: { equals: 'published' } },
      limit: 500,
      depth: 0,
      select: { slug: true },
    })
    return result.docs.map((d) => d.slug).filter((s): s is string => Boolean(s))
  } catch {
    return []
  }
}
