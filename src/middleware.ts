import { NextRequest, NextResponse } from 'next/server'
import {
  isEnglishPath,
  isLegacyEnglishSlug,
  toInternalPath,
} from '@/utils/localePaths/localePaths'

export const LOCALE_HEADER = 'x-locale'

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  // URLs antigas em inglês sem prefixo (/research) -> /en/research
  if (!isEnglishPath(pathname) && isLegacyEnglishSlug(pathname)) {
    const url = request.nextUrl.clone()
    url.pathname = `/en${pathname}`
    return NextResponse.redirect(url, 308)
  }

  const requestHeaders = new Headers(request.headers)

  if (isEnglishPath(pathname)) {
    requestHeaders.set(LOCALE_HEADER, 'en-US')
    const url = request.nextUrl.clone()
    url.pathname = toInternalPath(pathname)
    url.search = search
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } })
  }

  requestHeaders.set(LOCALE_HEADER, 'pt-BR')
  return NextResponse.next({ request: { headers: requestHeaders } })
}

export const config = {
  matcher: ['/((?!api|_next|images|videos|.*\\..*).*)'],
}
