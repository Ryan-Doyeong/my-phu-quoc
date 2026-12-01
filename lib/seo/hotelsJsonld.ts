import { getAllHotels, getBoutiqueTier, getHotelsByArea, type HotelArea, type HotelItem } from '@/lib/hotels'
import { localeUrl, type Locale } from '@/lib/i18n/config'
import { absUrl, breadcrumbJsonLd, graph, inLanguage } from '@/lib/seo/jsonld'

function hotelNode(h: HotelItem, locale: Locale) {
  // Strip the Korean parenthetical zone note, e.g. "(선셋타운 베니스 거리)"
  const address = (h.address || '').replace(/\s*\([^)]*\)\s*$/, '').replace(/,?\s*Vietnam\b/i, '').trim()
  const priceRange = h.priceRange || getBoutiqueTier(h.priceFrom) || (h.priceFrom?.usd ? `~$${h.priceFrom.usd}` : undefined)
  return {
    '@type': 'Hotel',
    name: locale === 'ko' ? (h.name_ko || h.name_en) : (h.name_en || h.name_ko),
    image: absUrl(h.photos?.[0]),
    url: h.agodaUrl || localeUrl(locale, '/hotels'),
    address: address
      ? { '@type': 'PostalAddress', streetAddress: address, addressLocality: 'Phu Quoc', addressRegion: 'An Giang', addressCountry: 'VN' }
      : undefined,
    priceRange,
    checkinTime: h.checkIn,
    checkoutTime: h.checkOut,
  }
}

export function hotelsJsonLd(locale: Locale, area: HotelArea | undefined, listName: string, homeLabel: string) {
  const hotels = area ? getHotelsByArea(area) : getAllHotels()
  const url = localeUrl(locale, '/hotels') + (area === 'khem-beach' ? '?area=khem-beach' : '')
  return graph(
    {
      '@type': 'ItemList',
      name: listName,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: hotels.length,
      itemListElement: hotels.map((h, i) => ({ '@type': 'ListItem', position: i + 1, item: hotelNode(h, locale) })),
    },
    breadcrumbJsonLd([
      { name: homeLabel, url: localeUrl(locale, '/') },
      { name: listName, url },
    ])
  )
}
