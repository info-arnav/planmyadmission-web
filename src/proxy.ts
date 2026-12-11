import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const ADMIN_HOST = 'cms.planmyadmission.com'

export function proxy(request: NextRequest) {
  const host = request.headers.get('host') ?? ''
  const { pathname } = request.nextUrl

  if (host.startsWith('localhost') || host.startsWith('127.0.0.1')) {
    return NextResponse.next()
  }

  if (host === ADMIN_HOST) {
    if (pathname.startsWith('/api')) {
      const response = NextResponse.next()
      response.headers.set('X-Robots-Tag', 'noindex, nofollow')
      return response
    }
    const url = request.nextUrl.clone()
    if (!pathname.startsWith('/admin')) {
      url.pathname = `/admin${pathname === '/' ? '' : pathname}`
    }
    const response = pathname.startsWith('/admin') ? NextResponse.next() : NextResponse.rewrite(url)
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  if (pathname.startsWith('/admin')) {
    return NextResponse.redirect(`https://${ADMIN_HOST}${pathname.replace(/^\/admin/, '') || '/'}`)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!monitoring|_next/static|_next/image|favicon.ico).*)'],
}
