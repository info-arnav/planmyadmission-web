import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RefreshOnSave } from '@/components/RefreshOnSave'
import {
  getDraftPageBySlug,
  getPageMetadata,
  getPageBySlug,
  getPublishedPageSlugs,
} from '@/utilities/getPage'

export async function generateStaticParams() {
  const slugs = await getPublishedPageSlugs()
  const fixedRoutes = new Set(['home', 'about', 'career'])
  return slugs.filter((slug) => !fixedRoutes.has(slug)).map((slug) => ({ slug: slug.split('/') }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const { slug } = await params
  const path = slug.join('/')
  return getPageMetadata(path)
}

export default async function DynamicPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params
  const path = slug.join('/')
  const { isEnabled: isDraft } = await draftMode()
  const page = isDraft ? await getDraftPageBySlug(path) : await getPageBySlug(path)

  if (!page) notFound()

  return (
    <>
      {isDraft && <RefreshOnSave />}
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
