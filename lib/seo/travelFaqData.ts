/**
 * 푸꾸옥 여행 FAQ 허브(/faq)와 llms-full.txt 의 단일 출처.
 * 새 문장을 만들지 않고, 이미 게시된 가이드·필러·공연 페이지의 FAQ를 모아 재사용한다.
 * (가이드 원문: data/travel-guides-p1/p2-20261201.json, p3-20261205.json, dec-20261207.json, p4-20261208.json — 가격·시간은 각 답변에 기준일 포함)
 */
import travelGuidesP1 from '@/data/travel-guides-p1-20261201.json'
import travelGuidesP2 from '@/data/travel-guides-p2-20261201.json'
import travelGuidesP3 from '@/data/travel-guides-p3-20261205.json'
import travelGuidesDec from '@/data/travel-guides-dec-20261207.json'
import travelGuidesP4 from '@/data/travel-guides-p4-20261208.json'
import travelGuidesP5 from '@/data/travel-guides-p5-20261209.json'
import type { Locale } from '@/lib/i18n/config'
import { getSunsetTownPillar } from '@/lib/seo/sunsetTownPillarData'
import { getShowsHubCopy, SHOWS_CHECKED_DATE } from '@/lib/showsHubCopy'

export type FaqLocale = 'en' | 'ko'
export const FAQ_LOCALES: FaqLocale[] = ['en', 'ko']
export const FAQ_BARE_PATH = '/faq'

export interface TravelFaqItem {
  q: string
  a: string
}

export interface TravelFaqGroup {
  id: string
  label: string
  /** Full guide title (used in llms-full.txt) */
  title: string
  summary?: string
  barePath: string
  linkLabel: string
  updated: string
  items: TravelFaqItem[]
}

interface GuideJson {
  slug: string
  status: string
  updated_at: string
  title_en: string
  title_ko: string
  excerpt: string
  excerpt_ko: string
  faqs: { question: string; answer: string }[]
  faqs_ko: { question: string; answer: string }[]
}

const GUIDES = [
  ...(travelGuidesP1 as GuideJson[]),
  ...(travelGuidesP2 as GuideJson[]),
  ...(travelGuidesP3 as GuideJson[]),
  ...(travelGuidesDec as GuideJson[]),
  ...(travelGuidesP4 as GuideJson[]),
  ...(travelGuidesP5 as GuideJson[]),
].filter(
  (g) => g.status === 'published'
)

/** 여행 동선 순서(준비 → 도착 → 돈 → 숙소 → 명소 → 식사·야간 → 근교 → 쇼핑 → 일정). */
const GUIDE_ORDER: { slug: string; id: string; en: string; ko: string }[] = [
  { slug: 'phu-quoc-weather-best-time-to-visit', id: 'weather', en: 'Weather & best time to visit', ko: '날씨·여행 시기' },
  { slug: 'phu-quoc-visa-free-entry-rules', id: 'visa', en: 'Visa-free entry', ko: '무비자 입국' },
  { slug: 'phu-quoc-esim-sim-card', id: 'esim', en: 'eSIM & SIM cards', ko: 'eSIM·유심' },
  { slug: 'phu-quoc-airport-to-sunset-town', id: 'airport', en: 'Airport to Sunset Town', ko: '공항에서 선셋타운 가기' },
  { slug: 'phu-quoc-grab-taxi-fares-south', id: 'grab-taxi', en: 'Grab & taxi fares', ko: '그랩·택시 요금' },
  { slug: 'sunset-town-buggy-shuttle', id: 'buggy', en: 'Buggy shuttle', ko: '선셋타운 버기' },
  { slug: 'sunset-town-money-exchange-atm', id: 'money', en: 'Money exchange & ATMs', ko: '환전·ATM' },
  { slug: 'phu-quoc-avoid-overcharging', id: 'overcharging', en: 'Avoiding overcharging', ko: '바가지 피하기' },
  { slug: 'sunset-town-hotels-where-to-stay', id: 'hotels', en: 'Where to stay', ko: '숙소·호텔' },
  { slug: 'kiss-bridge-tickets-opening-hours', id: 'kiss-bridge', en: 'Kiss Bridge', ko: '키스브릿지' },
  { slug: 'hon-thom-cable-car-tickets-hours-2026', id: 'cable-car', en: 'Hon Thom cable car', ko: '혼똔 케이블카' },
  { slug: 'hon-thom-aquatopia-water-park', id: 'aquatopia', en: 'Aquatopia water park', ko: '아쿠아토피아 워터파크' },
  { slug: 'hon-thom-island-hopping-tour-guide', id: 'island-hopping', en: 'Island hopping tours', ko: '호핑투어' },
  { slug: 'sunset-town-best-restaurants', id: 'restaurants', en: 'Restaurants', ko: '선셋타운 맛집' },
  { slug: 'sunset-town-night-market-vui-fest', id: 'night-market', en: 'Night market', ko: '야시장' },
  { slug: 'sunset-town-evening-timeline', id: 'evening-timeline', en: 'Sunset Town evening timeline', ko: '선셋타운 시간대별 동선' },
  { slug: 'phu-quoc-south-massage-spa-prices', id: 'massage', en: 'Massage & spa', ko: '마사지·스파' },
  { slug: 'khem-beach-phu-quoc-guide', id: 'khem-beach', en: 'Khem Beach', ko: '켐비치' },
  { slug: 'an-thoi-town-phu-quoc-guide', id: 'an-thoi', en: 'An Thoi town', ko: '안터이 마을' },
  { slug: 'phu-quoc-souvenirs-what-to-buy', id: 'souvenirs', en: 'Souvenirs & shopping', ko: '기념품 쇼핑' },
  { slug: 'phu-quoc-with-kids', id: 'kids', en: 'Phu Quoc with kids', ko: '아이와 함께' },
  { slug: 'phu-quoc-south-itinerary-3-nights', id: 'itinerary', en: '3-night itinerary', ko: '3박5일 일정' },
  { slug: 'sunset-town-christmas-new-year-countdown-2026', id: 'christmas-countdown-2026', en: 'Christmas & NYE Countdown 2026', ko: '크리스마스·연말 카운트다운 2026' },
]

const COPY = {
  en: {
    basics: 'Sunset Town basics',
    basicsTitle: 'Sunset Town Phu Quoc guide',
    shows: 'Shows & fireworks',
    readGuide: 'Read the full guide',
    readBasics: 'Sunset Town guide',
    readShows: 'Show & fireworks schedule',
  },
  ko: {
    basics: '선셋타운 기본 정보',
    basicsTitle: '푸꾸옥 선셋타운 가이드',
    shows: '공연·불꽃쇼',
    readGuide: '가이드 전체 보기',
    readBasics: '선셋타운 가이드',
    readShows: '공연·불꽃쇼 시간표',
  },
} as const

function dedupe(groups: TravelFaqGroup[]): TravelFaqGroup[] {
  const seen = new Set<string>()
  return groups
    .map((g) => ({
      ...g,
      items: g.items.filter((it) => {
        const key = it.q.trim().toLowerCase()
        if (!it.q || !it.a || seen.has(key)) return false
        seen.add(key)
        return true
      }),
    }))
    .filter((g) => g.items.length > 0)
}

export function getTravelFaqGroups(locale: FaqLocale): TravelFaqGroup[] {
  const c = COPY[locale]
  const groups: TravelFaqGroup[] = []

  const shows = getShowsHubCopy(locale)
  groups.push({
    id: 'shows',
    label: c.shows,
    title: shows.h1,
    barePath: '/sunset-town-shows',
    linkLabel: c.readShows,
    updated: SHOWS_CHECKED_DATE,
    items: [
      { q: shows.q1, a: shows.a1 },
      { q: shows.q2, a: shows.a2 },
      { q: shows.q3, a: shows.a3 },
    ],
  })

  const pillar = getSunsetTownPillar(locale)
  if (pillar) {
    groups.push({
      id: 'sunset-town',
      label: c.basics,
      title: c.basicsTitle,
      barePath: '/zones/sunset-town',
      linkLabel: c.readBasics,
      updated: '2026-12-01',
      items: pillar.faqs.map((f) => ({ q: f.q, a: f.a })),
    })
  }

  for (const o of GUIDE_ORDER) {
    const g = GUIDES.find((x) => x.slug === o.slug)
    if (!g) continue
    const faqs = locale === 'ko' ? g.faqs_ko : g.faqs
    groups.push({
      id: o.id,
      label: o[locale],
      title: locale === 'ko' ? g.title_ko : g.title_en,
      summary: locale === 'ko' ? g.excerpt_ko : g.excerpt,
      barePath: `/news/${g.slug}`,
      linkLabel: c.readGuide,
      updated: g.updated_at,
      items: (faqs || []).map((f) => ({ q: f.question, a: f.answer })),
    })
  }

  return dedupe(groups)
}

/** 허브 페이지 dateModified — 모은 답변 중 가장 최근 확인일. */
export function travelFaqUpdated(locale: FaqLocale): string {
  return getTravelFaqGroups(locale)
    .map((g) => g.updated)
    .sort()
    .at(-1) as string
}

export function isFaqLocale(locale: Locale | string): locale is FaqLocale {
  return locale === 'en' || locale === 'ko'
}
