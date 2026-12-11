import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'
import { revalidateTag } from 'next/cache'

const safeRevalidate = (tag: string) => {
  try {
    revalidateTag(tag, { expire: 0 })
  } catch {
    // revalidateTag only runs inside a Next.js request context; ignored during seed/scripts
  }
}

export const revalidatePage: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req: { payload },
}) => {
  if (doc._status === 'published') {
    payload.logger.info(`Revalidating page /${doc.slug}`)
    safeRevalidate('pages')
    safeRevalidate(`page-${doc.slug}`)
  }
  if (previousDoc?._status === 'published' && doc._status !== 'published') {
    safeRevalidate('pages')
    safeRevalidate(`page-${previousDoc.slug}`)
  }
  return doc
}

export const revalidatePageDelete: CollectionAfterDeleteHook = ({ doc, req: { payload } }) => {
  payload.logger.info(`Revalidating deleted page /${doc?.slug}`)
  safeRevalidate('pages')
  if (doc?.slug) safeRevalidate(`page-${doc.slug}`)
  return doc
}

export const revalidateTagged =
  (collection: string): CollectionAfterChangeHook =>
  ({ doc, previousDoc, req: { payload } }) => {
    if (doc._status === 'published') {
      payload.logger.info(`Revalidating ${collection}/${doc.slug ?? doc.id}`)
      safeRevalidate(collection)
      if (doc.slug) safeRevalidate(`${collection}-${doc.slug}`)
    }
    if (previousDoc?._status === 'published' && previousDoc.slug && previousDoc.slug !== doc.slug) {
      safeRevalidate(`${collection}-${previousDoc.slug}`)
    }
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      safeRevalidate(collection)
      if (previousDoc.slug) safeRevalidate(`${collection}-${previousDoc.slug}`)
    }
    return doc
  }

export const revalidateTaggedDelete =
  (collection: string): CollectionAfterDeleteHook =>
  ({ doc, req: { payload } }) => {
    payload.logger.info(`Revalidating deleted ${collection}/${doc?.slug ?? doc?.id}`)
    safeRevalidate(collection)
    if (doc?.slug) safeRevalidate(`${collection}-${doc.slug}`)
    return doc
  }

export const revalidateGlobal =
  (tag: string): GlobalAfterChangeHook =>
  ({ doc }) => {
    safeRevalidate(tag)
    safeRevalidate('pages')
    return doc
  }
