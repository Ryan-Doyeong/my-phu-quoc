import { localeUrl, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { generatePlan } from '@/lib/planner/generate'
import type { PlannerInput } from '@/lib/planner/types'
import { getSouthCourseCopy } from '@/lib/southCourseCopy'
import { breadcrumbJsonLd, graph, inLanguage } from '@/lib/seo/jsonld'

const DEFAULT_ITINERARY_INPUT: PlannerInput = {
  nights: 3,
  startDate: '',
  arrival: 'afternoon',
  departure: 'afternoon',
  stayPlan: 'south_only',
  companion: 'couple',
  purposes: ['photo'],
  pace: 'normal',
  adults: 2,
  children: 0,
}

const ITINERARY_BREADCRUMB: Record<Locale, string> = {
  ko: '추천 테마 일정',
  en: 'Trip Planner',
  zh: '旅行行程规划',
  ja: '旅行プラン作成',
  ru: 'Планировщик путешествия',
  hi: 'यात्रा प्लानर',
  vi: 'Lên lịch trình du lịch',
}

const ITINERARY_LIST_NAME: Record<Locale, string> = {
  ko: '푸꾸옥 남부 추천 여행 일정 (선셋타운·켐비치)',
  en: 'South Phu Quoc Recommended Itineraries (Sunset Town & Khem Beach)',
  zh: '富国岛南部推荐行程（日落小镇·凯姆海滩）',
  ja: 'フーコック島南部おすすめモデルコース（サンセットタウン・ケムビーチ）',
  ru: 'Рекомендуемые маршруты по югу Фукуока (Сансет-Таун и пляж Кхем)',
  hi: 'दक्षिण फू क्वोक अनुशंसित यात्रा कार्यक्रम (सनसेट टाउन और खेम बीच)',
  vi: 'Lịch trình gợi ý Nam Phú Quốc (Thị trấn Hoàng Hôn & Bãi Khem)',
}

export function itinerariesJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const lang: 'ko' | 'en' = locale === 'ko' ? 'ko' : 'en'
  const url = localeUrl(locale, '/itineraries')
  const plan = generatePlan(DEFAULT_ITINERARY_INPUT)
  const south = getSouthCourseCopy(locale)

  const courseEntries = [
    ...plan.days.map((day) => {
      const theme = day.theme[lang]
      const stops = day.items.map((it) => it.title[lang]).filter(Boolean).join(' · ')
      return {
        name: `DAY ${day.index + 1} · ${theme}`,
        description: stops,
        url: `${url}#tp-day-${day.index}`,
      }
    }),
    {
      name: south.teaserTitle,
      description: south.teaserText,
      url: `${localeUrl(locale, '/taxi-tour')}#south-course`,
    },
  ]

  return graph(
    {
      '@type': 'ItemList',
      name: ITINERARY_LIST_NAME[locale] || ITINERARY_LIST_NAME.en,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: courseEntries.length,
      itemListElement: courseEntries.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        description: c.description,
        url: c.url,
      })),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: ITINERARY_BREADCRUMB[locale] || ITINERARY_BREADCRUMB.en, url },
    ])
  )
}
