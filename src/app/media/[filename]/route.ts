import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

import { signedMediaURL } from '@/utilities/gcs'

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename: raw } = await params
  const filename = decodeURIComponent(raw)

  if (!filename || filename.includes('/') || filename.includes('..')) {
    return new NextResponse('Not found', { status: 404 })
  }

  try {
    const url = await signedMediaURL(filename)
    const upstream = await fetch(url)
    if (!upstream.ok || !upstream.body) {
      return new NextResponse('Not found', { status: 404 })
    }
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': upstream.headers.get('content-type') ?? 'application/octet-stream',
        'Content-Length': upstream.headers.get('content-length') ?? '',
        'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
      },
    })
  } catch {
    return new NextResponse('Not found', { status: 404 })
  }
}
