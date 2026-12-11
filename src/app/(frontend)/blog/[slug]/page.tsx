import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { JsonLd } from '@/components/JsonLd'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import type { Media, Post } from '@/payload-types'
import { articleSchema } from '@/seo/schema/article'
import {
  getDocBySlug,
  getDraftDocBySlug,
  getNextPost,
  getPublishedSlugs,
} from '@/utilities/getContent'
import { getSiteGlobals } from '@/utilities/getGlobals'
import { ogImages } from '@/utilities/ogImage'
import { PostKicker } from '../PostKicker'
import styles from './styles.module.css'

const isMedia = (m: unknown): m is Media => typeof m === 'object' && m !== null && 'url' in m

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs('posts')
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = (await getDocBySlug({ collection: 'posts', slug })) as Post | null
  if (!doc) return {}
  return {
    title: doc.meta?.title || doc.title,
    description: doc.meta?.description || doc.excerpt || undefined,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { images: ogImages(doc.heroImage) },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { isEnabled: isDraft } = await draftMode()
  const doc = (
    isDraft
      ? await getDraftDocBySlug({ collection: 'posts', slug })
      : await getDocBySlug({ collection: 'posts', slug })
  ) as Post | null

  if (!doc) notFound()

  const hero = isMedia(doc.heroImage) ? doc.heroImage : null
  const next = (await getNextPost(slug, doc.publishedAt)) as Post | null
  const nextHero = next && isMedia(next.heroImage) ? next.heroImage : null
  const { settings } = await getSiteGlobals()

  return (
    <article className={styles.page}>
      <JsonLd data={articleSchema(doc, settings.siteName)} />
      {isDraft && <RefreshOnSave />}

      <header className={styles.head}>
        <div className={styles.wrap}>
          <PostKicker post={doc} />
          <h1>{doc.title}</h1>
          {doc.excerpt && <p className={styles.lede}>{doc.excerpt}</p>}
          {hero && (
            <div className={styles.heroMedia}>
              <Image
                className={styles.heroImg}
                src={hero.url ?? ''}
                alt={hero.alt ?? doc.title}
                fill
                priority
                sizes="(max-width: 1180px) 100vw, 1180px"
              />
            </div>
          )}
        </div>
      </header>

      {doc.content && (
        <section className={styles.body}>
          <div className={styles.wrap}>
            <div className={`${styles.inner} ${styles.prose}`}>
              <LexicalRichText data={doc.content} />
            </div>
          </div>
        </section>
      )}

      {next && (
        <section className={styles.next}>
          <div className={styles.wrap}>
            <div className={styles.inner}>
              <p className={styles.nextLabel}>Read next</p>
              <Link className={styles.nrow} href={`/blog/${next.slug}`}>
                <div>
                  <PostKicker post={next} />
                  <h3>
                    <span className={styles.uline}>{next.title}</span>
                  </h3>
                </div>
                <div className={styles.aside}>
                  {nextHero?.url && (
                    <span className={styles.thumb}>
                      <Image
                        className={styles.thumbImg}
                        src={nextHero.url}
                        alt={nextHero.alt || next.title}
                        fill
                        sizes="150px"
                      />
                    </span>
                  )}
                  <span className={styles.arrbtn} aria-hidden>
                    <ArrowUpRight size={20} strokeWidth={1.7} />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
