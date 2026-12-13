import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/proxy'
import {
  LOCALE_COOKIE_NAME,
  LEGACY_LOCALE_COOKIE_NAME,
  isPrefixedLocale,
  isValidLocale,
  localePath,
  stripLocalePrefix,
  detectPreferredLocale,
} from '@/lib/i18n/config'

const AUTH_PREFIXES = [
  '/admin',
  '/editor',
  '/account',
  '/login',
  '/auth',
  '/api/auth',
  '/api/admin',
]

const BOT_UA_REGEX =
  /bot|crawler|spider|slurp|googlebot|bingbot|yandex|baiduspider|duckduckbot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|discordbot|applebot|semrushbot|ahrefsbot|mj12bot|petalbot|gptbot|claudebot|perplexitybot|yeti|daumoa|naver/i

// Ryan 지시 (2026-10-26 2단계): 타오디엔 확정 외지 이벤트 3건 영구 삭제 -> HTTP 410 (홈 리다이렉트 금지)
const PERMANENTLY_DELETED_EVENT_SLUGS = [
  'spooky-halloween-mask-making-kids-thao-dien',
  'sample-thao-dien-weekend-farmers-craft-market',
  'sample-riverside-morning-yoga-breathwork-session',
]

export async function proxy(request: NextRequest) {
  const forwarded = request.headers.get('x-forwarded-proto')
  const host = request.headers.get('host') || ''
  const isLocalhost = host.startsWith('localhost') || host.startsWith('127.0.0.1')
  if (process.env.NODE_ENV === 'production' && forwarded === 'http' && host && !isLocalhost) {
    const url = request.nextUrl.clone()
    url.protocol = 'https:'
    url.host = host
    return NextResponse.redirect(url, 308)
  }

  const { pathname, searchParams } = request.nextUrl

  // 에이전트가 Accept: text/markdown 으로 요청하면 Markdown 렌더 라우트로 rewrite
  if (request.method === 'GET' && !pathname.startsWith('/md') && !pathname.startsWith('/api')) {
    const accept = request.headers.get('accept') || ''
    const mdPos = accept.indexOf('text/markdown')
    const htmlPos = accept.indexOf('text/html')
    if (mdPos !== -1 && (htmlPos === -1 || mdPos < htmlPos)) {
      const url = request.nextUrl.clone()
      url.pathname = pathname === '/' ? '/md' : `/md${pathname}`
      return NextResponse.rewrite(url)
    }
  }

  // 0-a) Permanently deleted out-of-region events -> HTTP 410 Gone
  for (const deletedSlug of PERMANENTLY_DELETED_EVENT_SLUGS) {
    if (pathname.includes(`/events/${deletedSlug}`)) {
      return new NextResponse('410 Gone - This event has been permanently removed.', {
        status: 410,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      })
    }
  }

  // 0-b) Broken redirect chains & slug typos -> single-hop 301 Permanent Redirect to 200 destination
  if (pathname.includes('sunset-house-phu-quoc-buggy-sevices')) {
    const url = request.nextUrl.clone()
    if (pathname.startsWith('/tw/')) {
      url.pathname = '/zh/taxi-tour'
    } else if (pathname.startsWith('/vi/') || pathname.startsWith('/en/')) {
      url.pathname = '/taxi-tour'
    } else {
      const { locale: targetLocale } = stripLocalePrefix(pathname)
      url.pathname = localePath(targetLocale, '/taxi-tour')
    }
    return NextResponse.redirect(url, 301)
  }
  if (pathname.includes('l-a-hillside-aparment-sunset-town-phu-quoc')) {
    const url = request.nextUrl.clone()
    if (pathname.startsWith('/tw/')) {
      url.pathname = '/zh/hotels'
    } else if (pathname.startsWith('/vi/') || pathname.startsWith('/en/')) {
      url.pathname = '/hotels'
    } else {
      const { locale: targetLocale } = stripLocalePrefix(pathname)
      url.pathname = localePath(targetLocale, '/hotels')
    }
    return NextResponse.redirect(url, 301)
  }
  if (pathname === '/vi/business/mia-phu-quoc' || pathname === '/vi/business/mia-phu-quoc/') {
    const url = request.nextUrl.clone()
    url.pathname = '/directory/bars'
    return NextResponse.redirect(url, 301)
  }
  if (pathname === '/vi/business/coconut-spa-cafe' || pathname === '/vi/business/coconut-spa-cafe/') {
    const url = request.nextUrl.clone()
    url.pathname = '/directory/wellness'
    return NextResponse.redirect(url, 301)
  }
  if (pathname === '/business/sunset-place-9' || pathname.endsWith('/business/sunset-place-9')) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.replace(/\/business\/sunset-place-9$/, '/business/solana-spa-sunset-town-phu-quoc')
    if (url.pathname.startsWith('/en/')) {
      url.pathname = url.pathname.slice(3)
    }
    return NextResponse.redirect(url, 301)
  }

  // 1) Unnecessary /en prefix -> unprefixed English path (301)
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const barePath = pathname === '/en' ? '/' : pathname.slice(3) || '/'
    const url = request.nextUrl.clone()
    url.pathname = barePath
    if (url.searchParams.has('lang')) {
      const qLang = url.searchParams.get('lang')?.toLowerCase()
      url.searchParams.delete('lang')
      if (isPrefixedLocale(qLang)) {
        url.pathname = localePath(qLang, barePath)
      }
    }
    return NextResponse.redirect(url, 301)
  }

  // 1-b) (2026-11-18) /vi 및 /vi/* 임시 숨김 -> 동일 경로의 기본 영어 페이지(/ 또는 /<경로>)로 301 리다이렉트 (12-10 307→301)
  if (pathname === '/vi' || pathname.startsWith('/vi/')) {
    const barePath = pathname === '/vi' ? '/' : pathname.slice(3) || '/'
    const url = request.nextUrl.clone()
    url.pathname = barePath
    if (url.searchParams.get('lang')?.toLowerCase() === 'vi') {
      url.searchParams.delete('lang')
    }
    // 2026-12-10: 307(임시) → 301(영구). 307이면 구글이 /vi URL을 색인에 계속 남겨 site: 결과에 노출됨.
    return NextResponse.redirect(url, 301)
  }

  // 1-c) Ryan 15차 지시: /partners, /for-businesses 6개 언어 홈으로 임시 리다이렉트 (307)
  {
    const { locale: targetLocale, barePath } = stripLocalePrefix(pathname)
    if (
      barePath === '/partners' ||
      barePath.startsWith('/partners/') ||
      barePath === '/for-businesses' ||
      barePath.startsWith('/for-businesses/')
    ) {
      const url = request.nextUrl.clone()
      url.pathname = localePath(targetLocale, '/')
      url.search = ''
      return NextResponse.redirect(url, 307)
    }
  }

  // 2) Old Phu Quoc-style events URL (/news/events) -> standalone /events board (301)
  {
    const { locale: evLocale, barePath: evPath } = stripLocalePrefix(pathname)
    if (evPath === '/news/events' || evPath === '/news/events/') {
      const url = request.nextUrl.clone()
      url.pathname = localePath(evLocale, '/events')
      return NextResponse.redirect(url, 301)
    }
  }

  // 3) ?lang=<locale> query parameter -> 301 redirect to path-based locale URL (/vi 는 영어로 301)
  const langParam = searchParams.get('lang')?.toLowerCase()
  if (langParam === 'vi') {
    const { barePath } = stripLocalePrefix(pathname)
    const url = request.nextUrl.clone()
    url.pathname = localePath('en', barePath)
    url.searchParams.delete('lang')
    return NextResponse.redirect(url, 301)
  }
  if (isValidLocale(langParam)) {
    const { barePath } = stripLocalePrefix(pathname)
    const url = request.nextUrl.clone()
    url.pathname = localePath(langParam, barePath)
    url.searchParams.delete('lang')
    return NextResponse.redirect(url, 301)
  }

  // 4) Root (/) visit by non-bot browser:
  // - First visit: Accept-Language header detection (zh, ko, ja, ru, hi -> auto redirect; other -> en)
  // - Subsequent visits: User-selected cookie (NEXT_LOCALE / mpq_lang) overrides auto detection
  if (pathname === '/' && searchParams.toString() === '') {
    const ua = request.headers.get('user-agent') || ''
    if (!BOT_UA_REGEX.test(ua)) {
      const cookieLang =
        request.cookies.get(LOCALE_COOKIE_NAME)?.value?.toLowerCase() ||
        request.cookies.get(LEGACY_LOCALE_COOKIE_NAME)?.value?.toLowerCase()

      if (cookieLang) {
        // User explicitly picked a language earlier
        if (isPrefixedLocale(cookieLang)) {
          const url = request.nextUrl.clone()
          url.pathname = `/${cookieLang}`
          return NextResponse.redirect(url, 307)
        }
      } else {
        // First visit: inspect Accept-Language
        const acceptLang = request.headers.get('accept-language')
        const preferred = detectPreferredLocale(acceptLang)
        if (isPrefixedLocale(preferred)) {
          const url = request.nextUrl.clone()
          url.pathname = `/${preferred}`
          return NextResponse.redirect(url, 307)
        }
      }
    }
  }

  // 5) Determine active locale and inject x-gl-locale request header for RootLayout (<html lang={locale}>)
  const { locale } = stripLocalePrefix(pathname)
  const isAuthRoute = AUTH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )

  if (isAuthRoute) {
    return updateSession(request)
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-gl-locale', locale)
  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff|woff2|ttf)$).*)',
  ],
}
