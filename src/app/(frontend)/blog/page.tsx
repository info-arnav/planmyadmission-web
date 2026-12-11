import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Pagination } from '@/components/Pagination'
import { Reveal } from '@/components/motion/Reveal'
import type { Media, Post } from '@/payload-types'
import { getPublishedPage } from '@/utilities/getContent'
import { PostKicker } from './PostKicker'
import styles from './styles.module.css'

const PER_PAGE = 9

const isMedia = (m: unknown): m is Media => typeof m === 'object' && m !== null && 'url' in m

export const metadata: Metadata = {
  title: 'Blog',
  alternates: { canonical: '/blog' },
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>
}) {
  const { page: pageParam } = await searchParams
  const currentPage = Math.max(1, Number(pageParam) || 1)

  const { docs, page, totalPages } = await getPublishedPage({
    collection: 'posts',
    page: currentPage,
    limit: PER_PAGE,
    sort: '-publishedAt',
  })
  const posts = docs as Post[]
  const isFirstPage = page <= 1
  const lead = isFirstPage ? (posts[0] ?? null) : null
  const rest = isFirstPage ? posts.slice(1) : posts

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <Reveal>
            <p className={styles.eyebrow}>Blog</p>
            <h1 className={styles.title}>
              Ideas worth <span className={styles.grad}>shipping</span>
            </h1>
            <p className={styles.lede}>
              Field notes on AI, Salesforce, and commerce from the people building it.
            </p>
          </Reveal>
        </div>
      </section>

      {posts.length === 0 ? (
        <div className={styles.wrap}>
          <p className={styles.empty}>The first posts are coming soon.</p>
        </div>
      ) : (
        <>
          {lead && (
            <div className={styles.wrap}>
              <Reveal delay={0.08}>
                <Link className={styles.lead} href={`/blog/${lead.slug}`}>
                  <div>
                    <PostKicker post={lead} />
                    <h2>{lead.title}</h2>
                    {lead.excerpt && <p className={styles.leadExcerpt}>{lead.excerpt}</p>}
                    <span className={styles.readlink}>
                      Read article
                      <span className={styles.u} aria-hidden />
                      <span className={styles.arr} aria-hidden>
                        →
                      </span>
                    </span>
                  </div>
                  <LeadMedia post={lead} />
                </Link>
              </Reveal>
            </div>
          )}

          <section className={styles.list}>
            <div className={styles.wrap}>
              {rest.map((post, index) => (
                <Reveal key={post.id} delay={(index % 4) * 0.06}>
                  <Link className={styles.row} href={`/blog/${post.slug}`}>
                    <div className={styles.main}>
                      <PostKicker post={post} />
                      <h3>
                        <span className={styles.uline}>{post.title}</span>
                      </h3>
                      {post.excerpt && <p className={styles.ex}>{post.excerpt}</p>}
                    </div>
                    <div className={styles.aside}>
                      <RowThumb post={post} />
                      <span className={styles.arrbtn} aria-hidden>
                        <ArrowUpRight size={20} strokeWidth={1.7} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
              <Pagination basePath="/blog" page={page} totalPages={totalPages} />
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function LeadMedia({ post }: { post: Post }) {
  const media = isMedia(post.heroImage) ? post.heroImage : null
  if (!media?.url) return <div className={styles.leadMedia} />
  return (
    <div className={styles.leadMedia}>
      <Image
        className={styles.image}
        src={media.url}
        alt={media.alt || post.title}
        fill
        priority
        sizes="(max-width: 900px) 100vw, 40vw"
      />
    </div>
  )
}

function RowThumb({ post }: { post: Post }) {
  const media = isMedia(post.heroImage) ? post.heroImage : null
  if (!media?.url) return <span className={styles.thumb} />
  return (
    <span className={styles.thumb}>
      <Image
        className={styles.image}
        src={media.url}
        alt={media.alt || post.title}
        fill
        sizes="(max-width: 900px) 100vw, 120px"
      />
    </span>
  )
}
