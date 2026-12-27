import { NextRequest, NextResponse } from 'next/server'
import { getLocale } from '@/utils/getLocale/getLocale'
import { toInternalPath } from '@/utils/localePaths/localePaths'

export const LOCALE_HEADER = 'x-locale'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const canonicalPath = toInternalPath(pathname)

  if (canonicalPath !== pathname) {
    const url = request.nextUrl.clone()
    url.pathname = canonicalPath
    return NextResponse.redirect(url, 308)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.delete(LOCALE_HEADER)
  requestHeaders.set(LOCALE_HEADER, getLocale(requestHeaders))
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!api|_next|images|videos|.*\\..*).*)'],
}
