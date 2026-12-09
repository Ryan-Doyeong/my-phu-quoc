import { MetadataRoute } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import {
  DIRECTORY_CATEGORY_KEYS,
  getCategoryPublishedCount,
  getPublishedRegistryBusinesses,
  getRegistryBusinessBySlug,
  HIDDEN_BUSINESS_SLUGS,
} from '@/lib/directory'
import { PUBLISHED_EVENTS } from '@/lib/eventSamples'
import { businessAvailableLocales } from '@/lib/i18n/businessTranslation'
import { storyAvailableLocales } from '@/lib/i18n/dictionaries'
import { LOCALES, buildAlternates, localeUrl, type Locale } from '@/lib/i18n/config'
import { FAQ_BARE_PATH, FAQ_LOCALES, travelFaqUpdated } from '@/lib/seo/travelFaqData'

// Rebuild hourly so newly published stories appear without a redeploy
export const revalidate = 0
export const dynamic = "force-dynamic"

// 정적 허브 마지막 수정일 (요청·빌드마다 현재 시각으로 바뀌지 않도록 고정 날짜 상수 사용)
const DEFAULT_STATIC_LASTMOD = new Date('2026-11-22T00:00:00Z')
const STATIC_PATH_LASTMOD: Record<string, Date> = {
  '/': new Date('2026-11-22T00:00:00Z'),
  '/zones/sunset-town': new Date('2026-11-22T00:00:00Z'),
  '/zones/khem-beach': new Date('2026-11-22T00:00:00Z'),
  '/hotels': new Date('2026-11-22T00:00:00Z'),
  '/sunset-town-shows': new Date('2026-11-22T00:00:00Z'),
  '/taxi-tour': new Date('2026-11-22T00:00:00Z'),
  '/buggy-tour': new Date('2026-11-22T00:00:00Z'),
  '/itineraries': new Date('2026-11-22T00:00:00Z'),
  '/map': new Date('2026-11-15T00:00:00Z'),
  '/emergency': new Date('2026-12-01T00:00:00Z'),
  '/travel-agency-partners': new Date('2026-12-09T00:00:00Z'),
  '/travel-agency-partners/group-itineraries': new Date('2026-12-09T00:00:00Z'),
  '/activities': new Date('2026-11-19T00:00:00Z'),
  '/news': new Date('2026-11-16T00:00:00Z'),
  '/events': new Date('2026-11-19T00:00:00Z'),
  '/about': new Date('2026-10-29T00:00:00Z'),
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    '/',
    '/zones/sunset-town',
    '/zones/khem-beach',
    '/hotels',
    '/sunset-town-shows',
    '/taxi-tour',
    '/buggy-tour',
    '/itineraries',
    '/map',
    '/emergency',
    '/travel-agency-partners',
    '/travel-agency-partners/group-itineraries',
    ...DIRECTORY_CATEGORY_KEYS.filter((key) => key !== 'hotels' && getCategoryPublishedCount(key) > 0).map((key) =>
      key === 'activities' ? '/activities' : `/directory/${key}`
    ),
    '/news',
    '/events',
    '/about',
    // '/partners', // Ryan 지시: 커뮤니티 파트너 숨김 처리로 사이트맵 제외
  ]

  const routes: MetadataRoute.Sitemap = []
  const seenBusinessSlugs = new Set<string>()

  // 1) Static & Category routes exist in all active locales (6 locales; /vi temporarily hidden)
  for (const barePath of staticPaths) {
    const alternates = buildAlternates(barePath, LOCALES)
    const lastModified = STATIC_PATH_LASTMOD[barePath] ?? DEFAULT_STATIC_LASTMOD
    for (const loc of LOCALES) {
      routes.push({
        url: localeUrl(loc, barePath),
        lastModified,
        alternates: {
          languages: alternates.languages,
        },
      })
    }
  }

  // 1-b) FAQ 허브: 가이드 원문이 있는 en·ko만 (다른 언어 주소는 /faq 로 영구 이동)
  {
    const alternates = buildAlternates(FAQ_BARE_PATH, FAQ_LOCALES)
    for (const loc of FAQ_LOCALES) {
      routes.push({
        url: localeUrl(loc, FAQ_BARE_PATH),
        lastModified: new Date(`${travelFaqUpdated(loc)}T00:00:00Z`),
        alternates: { languages: alternates.languages },
      })
    }
  }

  try {
    const supabase = await createPublicClient()

    // 2) Published businesses: ONLY include locales where the business has an actual translation (same pattern as stories)
    const { data: businesses } = await supabase
      .from('businesses')
      .select('*')
      .eq('status', 'published')

    if (businesses) {
      businesses.forEach((b: any) => {
        // 사장님 지시: 호텔 카테고리 개별 업체 상세 페이지 및 개별 액티비티 15곳은 사이트맵에서 제외
        if (b.category === 'hotels' || b.category === 'activities') return
        let bSlug = b.slug
        if (bSlug === "sunset-house-phu-quoc-buggy-sevices") bSlug = "sunset-house-phu-quoc-buggy-services"
        if (bSlug === "l-a-hillside-aparment-sunset-town-phu-quoc") bSlug = "l-a-hillside-apartment-sunset-town-phu-quoc"
        if (bSlug === "sunset-place-9") bSlug = "solana-spa-sunset-town-phu-quoc"
        if (bSlug && !HIDDEN_BUSINESS_SLUGS.has(bSlug)) {
          if (seenBusinessSlugs.has(bSlug)) return
          seenBusinessSlugs.add(bSlug)
          const regItem = getRegistryBusinessBySlug(bSlug)
          const mergedForLocale = regItem
            ? {
                ...b,
                slug: bSlug,
                public_name: regItem.public_name ?? b.public_name,
                name_en: regItem.name_en ?? b.name_en,
                name_local: regItem.name_local ?? b.name_local,
                google_maps_name: regItem.google_maps_name ?? b.google_maps_name,
                description_en: regItem.description_en ?? b.description_en,
                description_ko: regItem.description_ko ?? b.description_ko,
                description_zh: regItem.description_zh ?? b.description_zh,
                description_ru: regItem.description_ru ?? b.description_ru,
                description_ja: regItem.description_ja ?? b.description_ja,
                description_hi: regItem.description_hi ?? b.description_hi,
                description_vi: regItem.description_vi ?? b.description_vi,
              }
            : { ...b, slug: bSlug }
          const barePath = `/business/${bSlug}`
          const lastModified = b.updated_at ? new Date(b.updated_at) : DEFAULT_STATIC_LASTMOD
          const availableLocales = businessAvailableLocales(mergedForLocale)
          const alternates = buildAlternates(barePath, availableLocales)
          for (const loc of availableLocales) {
            routes.push({
              url: localeUrl(loc, barePath),
              lastModified,
              alternates: {
                languages: alternates.languages,
              },
            })
          }
        }
      })
    }

    // 3) Published stories: ONLY include a translated URL if body_<locale> is actually populated!
    // Untranslated fallback pages (/<locale>/news/[slug]) have noindex and MUST NOT be in sitemap or hreflang.
    const { data: stories } = await supabase
      .from('stories')
      .select('*')
      .eq('status', 'published')

    const dbStorySlugs = new Set((stories || []).map((s: any) => s.slug))
    const allStories = [
      ...(stories || []),
      ...PUBLISHED_EVENTS.filter((e) => !dbStorySlugs.has(e.slug)),
    ]

    const DELETED_SLUGS = new Set([
      'spooky-halloween-mask-making-kids-thao-dien',
      'sample-thao-dien-weekend-farmers-craft-market',
      'sample-riverside-morning-yoga-breathwork-session',
      'kiss-of-the-sea-fireworks-guide',
    ])

    // Ensure all published editorial articles are always present in sitemap even if Supabase is offline
    const EDITORIAL_FALLBACKS: any[] = [
      {
        slug: 'sun-signature-gallery-sunset-town-bill-bensley',
        content_type: 'news',
        status: 'published',
        updated_at: '2026-11-03T00:00:00Z',
      },
      {
        slug: 'korean-families-winter-top-destination-agoda-phu-quoc',
        content_type: 'news',
        status: 'published',
        updated_at: '2026-11-03T00:00:00Z',
      },
      {
        slug: 'phu-quoc-south-island-family-pool-villas',
        content_type: 'news',
        status: 'published',
        updated_at: '2026-11-03T00:00:00Z',
      },
      {
        slug: 'vietnam-culture-day-nov-24-sunset-town',
        content_type: 'news',
        status: 'published',
        updated_at: '2026-11-03T00:00:00Z',
      },
      {
        slug: 'phu-quoc-architecture-vietnamese-heritage',
        content_type: 'news',
        status: 'published',
        updated_at: '2026-11-03T00:00:00Z',
      },
      {
        slug: 'hon-thom-cable-car-day-trip',
        content_type: 'guide',
        status: 'published',
        updated_at: '2026-10-26T00:00:00Z',
      },
      {
        slug: 'vui-fest-bazaar-night-market-food',
        content_type: 'guide',
        status: 'published',
        updated_at: '2026-10-26T00:00:00Z',
      },
    ]
    for (const fb of EDITORIAL_FALLBACKS) {
      if (!allStories.some((s) => s.slug === fb.slug)) {
        allStories.push(fb)
      }
    }

    if (allStories.length > 0) {
      allStories.forEach((s: any) => {
        if (DELETED_SLUGS.has(s.slug)) return
        if (s.slug) {
          const barePath = `${s.content_type === 'event' ? '/events' : '/news'}/${s.slug}`
          const lastModified = s.updated_at
            ? new Date(s.updated_at)
            : s.published_at
              ? new Date(s.published_at)
              : DEFAULT_STATIC_LASTMOD
          const availableLocales: Locale[] = storyAvailableLocales(s).filter((loc) => loc !== 'vi')
          const alternates = buildAlternates(barePath, availableLocales)
          for (const loc of availableLocales) {
            routes.push({
              url: localeUrl(loc, barePath),
              lastModified,
              alternates: {
                languages: alternates.languages,
              },
            })
          }
        }
      })
    }
  } catch (error) {
    console.error('Sitemap generation error, falling back to static routes:', error)
  }

  // 2b) 레지스트리(businesses-registry.json, khem-beach-businesses.json) 전용 공개 업체 병합
  // Supabase businesses 테이블에 없는 켐비치·신규 선셋타운 공개 업체를 lib/directory.ts와 동일 기준으로 포함
  for (const b of getPublishedRegistryBusinesses()) {
    if (b.category === 'hotels' || b.category === 'activities') continue
    if (!b.slug || HIDDEN_BUSINESS_SLUGS.has(b.slug) || seenBusinessSlugs.has(b.slug)) continue
    seenBusinessSlugs.add(b.slug)
    const barePath = `/business/${b.slug}`
    const rawDate = b.updated_at || b.verified_at || b.rating_check_date
    const parsedDate = rawDate ? new Date(rawDate) : null
    const lastModified =
      parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : DEFAULT_STATIC_LASTMOD
    const availableLocales = businessAvailableLocales(b)
    const alternates = buildAlternates(barePath, availableLocales)
    for (const loc of availableLocales) {
      routes.push({
        url: localeUrl(loc, barePath),
        lastModified,
        alternates: {
          languages: alternates.languages,
        },
      })
    }
  }

  return routes
}
