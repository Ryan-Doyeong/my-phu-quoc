import { SUNSET_LANDMARKS } from '@/lib/sunsetMapData'
import { localeUrl, type Locale } from '@/lib/i18n/config'
import { absUrl, breadcrumbJsonLd, graph, inLanguage, PHU_QUOC_PLACE } from '@/lib/seo/jsonld'
import { sunsetKeyword } from '@/lib/seo/meta'

export function mapPageJsonLd(locale: Locale, homeLabel: string, description?: string) {
  const url = localeUrl(locale, '/map')
  const destinationName = sunsetKeyword(locale)
  return graph(
    {
      '@type': 'TouristDestination',
      name: destinationName,
      description,
      url,
      inLanguage: inLanguage(locale),
      containedInPlace: PHU_QUOC_PLACE,
      containsPlace: SUNSET_LANDMARKS.map((l) => ({
        '@type': 'TouristAttraction',
        name: l.name[locale] || l.name.en,
        description: l.description[locale] || l.description.en,
        image: absUrl(l.image),
        geo: Number.isFinite(l.lat) && Number.isFinite(l.lng)
          ? { '@type': 'GeoCoordinates', latitude: l.lat, longitude: l.lng }
          : undefined,
        hasMap: l.googleMapsUrl,
      })),
    },
    breadcrumbJsonLd([
      { name: homeLabel, url: localeUrl(locale, '/') },
      { name: destinationName, url },
    ])
  )
}
