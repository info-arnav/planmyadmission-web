import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getDraftPageBySlug, getPageBySlug } from '@/utilities/getPage'
import { RefreshOnSave } from './RefreshOnSave'

export async function PayloadPage({ slug }: { slug: string }) {
  const { isEnabled: isDraft } = await draftMode()
  const page = isDraft ? await getDraftPageBySlug(slug) : await getPageBySlug(slug)

  if (!page) notFound()

  return (
    <>
      {isDraft && <RefreshOnSave />}
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
