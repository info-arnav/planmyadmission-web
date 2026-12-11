import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'

import { getPayload } from '@/utilities/getPayload'

export async function GET(req: NextRequest): Promise<Response> {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get('path')

  if (!path || !path.startsWith('/')) {
    return new Response('Invalid path', { status: 400 })
  }

  const payload = await getPayload()
  const { user } = await payload.auth({ headers: req.headers })

  if (!user) {
    return new Response('You must be logged in to preview drafts', { status: 403 })
  }

  const draft = await draftMode()
  draft.enable()

  redirect(path)
}
