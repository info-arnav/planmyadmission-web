import type { Category, Post } from '@/payload-types'
import { estimateReadingTime } from '@/utilities/readingTime'
import styles from './PostKicker.module.css'

const isCategory = (c: unknown): c is Category =>
  typeof c === 'object' && c !== null && 'title' in c

const formatDate = (value?: string | null) =>
  value
    ? new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

const categoryOf = (post: Post) =>
  (post.categories ?? [])
    .filter(isCategory)
    .map((c) => c.title)
    .join(' / ')

export function PostKicker({ post }: { post: Post }) {
  const category = categoryOf(post)
  const date = formatDate(post.publishedAt)
  return (
    <div className={styles.kicker}>
      {category && <span className={styles.tag}>{category}</span>}
      {category && date && <span>·</span>}
      {date && <span>{date}</span>}
      <span>·</span>
      <span>{estimateReadingTime(post.content)} min read</span>
    </div>
  )
}
