import { unstable_cache } from 'next/cache'
import type { CollectionSlug } from 'payload'

import { getPayload } from './getPayload'

type BySlugOptions = {
  collection: CollectionSlug
  slug: string
  depth?: number
}

export const getDocBySlug = ({ collection, slug, depth = 2 }: BySlugOptions) =>
  unstable_cache(
    async () => {
      const payload = await getPayload()
      const result = await payload.find({
        collection,
        where: { slug: { equals: slug } },
        limit: 1,
        depth,
      })
      return result.docs[0] ?? null
    },
    [collection, 'doc', slug],
    { tags: [collection, `${collection}-${slug}`] },
  )()

export async function getDraftDocBySlug({ collection, slug, depth = 2 }: BySlugOptions) {
  const payload = await getPayload()
  const result = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    draft: true,
    limit: 1,
    depth,
  })
  return result.docs[0] ?? null
}

type PageOptions = {
  collection: CollectionSlug
  page?: number
  limit: number
  depth?: number
  sort?: string
}

export const getPublishedPage = ({
  collection,
  page = 1,
  limit,
  depth = 1,
  sort = '-createdAt',
}: PageOptions) =>
  unstable_cache(
    async () => {
      const payload = await getPayload()
      const result = await payload.find({
        collection,
        where: { _status: { equals: 'published' } },
        page,
        limit,
        depth,
        sort,
      })
      return {
        docs: result.docs,
        page: result.page ?? page,
        totalPages: result.totalPages,
      }
    },
    [collection, 'page', String(page), String(limit), sort],
    { tags: [collection] },
  )()

export const getNextPost = (slug: string, publishedAt?: string | null) =>
  unstable_cache(
    async () => {
      const payload = await getPayload()
      if (publishedAt) {
        const older = await payload.find({
          collection: 'posts',
          where: {
            and: [
              { _status: { equals: 'published' } },
              { publishedAt: { less_than: publishedAt } },
            ],
          },
          sort: '-publishedAt',
          limit: 1,
          depth: 1,
        })
        if (older.docs[0]) return older.docs[0]
      }
      const latest = await payload.find({
        collection: 'posts',
        where: {
          and: [{ _status: { equals: 'published' } }, { slug: { not_equals: slug } }],
        },
        sort: '-publishedAt',
        limit: 1,
        depth: 1,
      })
      return latest.docs[0] ?? null
    },
    ['posts', 'next', slug],
    { tags: ['posts'] },
  )()

export async function getPublishedSlugs(collection: CollectionSlug) {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection,
      where: { _status: { equals: 'published' } },
      limit: 500,
      depth: 0,
      select: { slug: true },
    })
    return result.docs
      .map((d) => (d as { slug?: string }).slug)
      .filter((s): s is string => Boolean(s))
  } catch {
    return []
  }
}
