import type { Post } from '@/payload-types'
import { absoluteURL } from '../serverURL'

export function articleSchema(post: Post, publisher: string) {
  const image =
    typeof post.heroImage === 'object' && post.heroImage?.url
      ? absoluteURL(post.heroImage.url)
      : undefined
  const author =
    typeof post.author === 'object' && post.author
      ? post.author.name || post.author.email
      : undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    ...(post.excerpt ? { description: post.excerpt } : {}),
    ...(image ? { image } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    ...(author ? { author: { '@type': 'Person', name: author } } : {}),
    publisher: { '@type': 'Organization', name: publisher },
    mainEntityOfPage: absoluteURL(`/blog/${post.slug}`),
  }
}
