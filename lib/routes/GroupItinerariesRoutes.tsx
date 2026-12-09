import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { GroupItinerariesPage } from '@/components/GroupItinerariesPage'
import { buildAlternates, localeUrl, ogLocaleFor, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { absUrl, breadcrumbJsonLd, clean, faqJsonLd, graph, inLanguage, ORG_ID, travelDeskJsonLd, WEBSITE_ID } from '@/lib/seo/jsonld'
import { getGroupItinerariesCopy, GROUP_ITINERARIES_PATH } from '@/lib/groupItinerariesCopy'
import { getGroupFaqs, getGroupPrograms } from '@/lib/groupItinerariesData'
import { TRAVEL_TRADE_PATH, travelTradeNavLabel } from '@/lib/travelTradeNav'

const HERO_IMAGE = '/hero/02_kiss_bridge_aerial_1280.webp'

export function generateGroupItinerariesMetadata(locale: Locale = 'en'): Metadata {
  const c = getGroupItinerariesCopy(locale)
  const canonical = localeUrl(locale, GROUP_ITINERARIES_PATH)
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: { canonical, languages: buildAlternates(GROUP_ITINERARIES_PATH).languages },
    openGraph: {
      title: c.metaTitle,
      description: c.metaDesc,
      url: canonical,
      siteName: 'My Phu Quoc',
      locale: ogLocaleFor(locale),
      type: 'website',
      images: [{ url: HERO_IMAGE, width: 1280, alt: c.h1 }],
    },
  }
}

function groupItinerariesJsonLd(locale: Locale) {
  const c = getGroupItinerariesCopy(locale)
  const dict = getDictionary(locale)
  const url = localeUrl(locale, GROUP_ITINERARIES_PATH)
  const desk = travelDeskJsonLd()
  const deskId = desk['@id'] as string
  const programs = getGroupPrograms(locale)

  return graph(
    clean({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: c.metaTitle,
      description: c.metaDesc,
      inLanguage: inLanguage(locale),
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORG_ID },
      primaryImageOfPage: absUrl(HERO_IMAGE),
      dateModified: '2026-12-09',
      mainEntity: { '@id': `${url}#programs` },
    }),
    {
      '@type': 'ItemList',
      '@id': `${url}#programs`,
      name: c.h1,
      numberOfItems: programs.length,
      itemListElement: programs.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: clean({
          '@type': 'TouristTrip',
          '@id': `${url}#${p.id}`,
          url: `${url}#${p.id}`,
          name: p.title,
          description: p.summary,
          inLanguage: inLanguage(locale),
          touristType: ['Group travel', 'Corporate and incentive groups'],
          provider: { '@id': deskId },
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: p.days.length,
            itemListElement: p.days.map((d, j) => ({
              '@type': 'ListItem',
              position: j + 1,
              name: d.title,
            })),
          },
        }),
      })),
    },
    desk,
    faqJsonLd(getGroupFaqs(locale), locale),
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: travelTradeNavLabel(locale), url: localeUrl(locale, TRAVEL_TRADE_PATH) },
      { name: c.breadcrumb, url },
    ]),
  )
}

export function renderGroupItinerariesRoute(locale: Locale = 'en') {
  return (
    <>
      <JsonLd data={groupItinerariesJsonLd(locale)} />
      <GroupItinerariesPage locale={locale} />
    </>
  )
}
