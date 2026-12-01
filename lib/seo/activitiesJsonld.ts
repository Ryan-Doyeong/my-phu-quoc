import { MARMORIS_YACHT_TOURS, type L as YachtL } from '@/lib/activities/marmorisYacht'
import { PARTNER_INFO, PARTNER_TOURS, type L as PartnerL } from '@/lib/activities/partnerTours'
import { PARTNER_TOUR_DETAILS_KO, getPartnerTourPhoto } from '@/lib/activities/partnerTourDetails'
import { localeUrl, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { absUrl, breadcrumbJsonLd, graph, inLanguage } from '@/lib/seo/jsonld'

// ActivityPartnerToursSection.tsx 의 비공개 목록과 동일하게 유지해 화면 미노출 투어 제외
const HIDDEN_PARTNER_TOUR_IDS = new Set<string>([
  'johns-glamping-trip',
  'johns-land-tour-5',
  'redriver-red-1',
  'redriver-red-2',
  'redriver-trip-1',
  'redriver-trip-2',
  'redriver-land-2',
])

const REDRIVER_TOUR_PHOTOS: Record<string, string> = {
  'redriver-fishing': '/activities/partner/redriver/fishing.webp',
  'redriver-red-4': '/activities/partner/redriver/sunset-squid.webp',
  'redriver-red-10': '/activities/partner/redriver/red10.webp',
  'redriver-redspecial': '/activities/partner/redriver/islands-1.webp',
  'redriver-red-1': '/activities/partner/redriver/islands-2.webp',
  'redriver-red-2': '/activities/partner/redriver/islands-3.webp',
  'redriver-red-3': '/activities/partner/redriver/islands-4.webp',
  'redriver-red-7': '/activities/partner/redriver/islands-5.webp',
  'redriver-trip-1': '/activities/partner/redriver/islands-6.webp',
  'redriver-trip-2': '/activities/partner/redriver/islands-7.webp',
}

const ACTIVITIES_LABEL: Record<Locale, string> = {
  ko: '액티비티',
  en: 'Activities',
  zh: '活动体验',
  ru: 'Экскурсии и развлечения',
  ja: 'アクティビティ',
  hi: 'एक्टिविटीज़',
  vi: 'Hoạt động & Trải nghiệm',
}

function pickLocalized(l: YachtL | PartnerL | undefined, locale: Locale): string {
  if (!l) return ''
  return l[locale] || l.en
}

export function activitiesJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const url = localeUrl(locale, '/activities')
  const label = ACTIVITIES_LABEL[locale] || ACTIVITIES_LABEL.en

  const yachtTrips = MARMORIS_YACHT_TOURS.map((t) => {
    const offers = t.classes
      .filter((c) => Number.isFinite(c.priceVnd) && c.priceVnd > 0)
      .map((c) => ({
        '@type': 'Offer',
        name: pickLocalized(c.name, locale),
        price: c.priceVnd,
        priceCurrency: 'VND',
        url: `${url}#yacht-tours`,
      }))
    return {
      '@type': 'TouristTrip',
      name: pickLocalized(t.title, locale),
      description: pickLocalized(t.flow, locale) || t.facts.map((f) => pickLocalized(f, locale)).join(' · '),
      image: absUrl(t.images?.[0]),
      url: `${url}#yacht-tours`,
      inLanguage: inLanguage(locale),
      provider: { '@type': 'Organization', name: t.operator },
      offers: offers.length > 0 ? offers : undefined,
    }
  })

  const visiblePartnerTours = PARTNER_TOURS.filter((t) => !HIDDEN_PARTNER_TOUR_IDS.has(t.id))
  const partnerTrips = visiblePartnerTours.map((t) => {
    const detail = PARTNER_TOUR_DETAILS_KO[t.id]
    const photo =
      detail && detail.photoCount > 0
        ? getPartnerTourPhoto(t.id, 1)
        : REDRIVER_TOUR_PHOTOS[t.id]
    const offers = t.variants
      .filter((v) => Number.isFinite(v.adultVnd) && v.adultVnd > 0)
      .map((v) => ({
        '@type': 'Offer',
        name: pickLocalized(v.label, locale),
        price: v.adultVnd,
        priceCurrency: 'VND',
        url: `${url}#partner-tours`,
      }))
    const operatorName = pickLocalized(PARTNER_INFO[t.operator]?.name, locale)
    return {
      '@type': 'TouristTrip',
      name: pickLocalized(t.title, locale),
      description: pickLocalized(t.summary, locale),
      image: absUrl(photo),
      url: `${url}#partner-tours`,
      inLanguage: inLanguage(locale),
      provider: operatorName ? { '@type': 'Organization', name: operatorName } : undefined,
      offers: offers.length > 0 ? offers : undefined,
    }
  })

  const allTrips = [...yachtTrips, ...partnerTrips]

  return graph(
    {
      '@type': 'ItemList',
      name: label,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: allTrips.length,
      itemListElement: allTrips.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item,
      })),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: label, url },
    ])
  )
}
