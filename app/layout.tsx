import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { headers } from 'next/headers'
import Script from 'next/script'
import './globals.css'
import './sunset-town-custom.css'
import './trip-planner.css'
import './editorial-typography.css'
import { AnalyticsTracker } from '@/components/AnalyticsTracker'
import { SiteFooter } from '@/components/SiteFooter'
import { WebMcpTools } from '@/components/WebMcpTools'
import { SITE_URL } from '@/lib/supabase/config'
import { normalizeLocale } from '@/lib/i18n/config'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-QPLH3MTFRE'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'My Phu Quoc — Sunset Town & Island Travel Guide',
  description: 'MyPhuQuoc.NET — Your curated local guide to Sunset Town, Kiss Bridge, fireworks, dining, and southern Phu Quoc, An Giang.',
  verification: {
    google: '6FfEKv96WlVRG5ro9J6eMUi2LRTki7l5_MkFYm0fhVs',
    other: {
      'naver-site-verification': '32aa92df5f769ac9cff8a514223a35b258451fec',
      // Bing Webmaster Tools 소유권 확인 (ChatGPT 검색은 Bing 색인도 활용). 값은 Bing에서 발급받아 환경변수로 설정.
      ...(process.env.BING_SITE_VERIFICATION
        ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
        : {}),
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
}

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  let lang = 'en'
  try {
    const h = await headers()
    lang = normalizeLocale(h.get('x-gl-locale'))
  } catch {
    lang = 'en'
  }

  return (
    <html lang={lang}>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
        </Script>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&family=Noto+Sans+SC:wght@400;700&family=Noto+Sans+JP:wght@400;700&family=Noto+Sans+KR:wght@400;700&display=swap"
        />
      </head>
      <body>
        <AnalyticsTracker />
        <WebMcpTools />
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
