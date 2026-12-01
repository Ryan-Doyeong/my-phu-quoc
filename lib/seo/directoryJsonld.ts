import { BANKING_PLACES } from '@/lib/banking'
import { categoryDescription, categoryLabel, type DirectoryCategory } from '@/lib/directory'
import { localeUrl, type Locale } from '@/lib/i18n/config'
import { displayBusinessName, getDictionary } from '@/lib/i18n/dictionaries'
import { breadcrumbJsonLd, graph, inLanguage } from '@/lib/seo/jsonld'
import businessesRegistry from '@/data/businesses-registry.json'

export function directoryJsonLd(opts: {
  category: DirectoryCategory
  locale: Locale
  items: any[]
}) {
  const { category, locale, items } = opts
  const dict = getDictionary(locale)
  const label = categoryLabel(category, locale)
  const description = categoryDescription(category, locale)
  const url = localeUrl(locale, `/directory/${category}`)

  const validItems = items.filter((b) => typeof b?.slug === 'string' && b.slug.trim())

  return graph(
    {
      '@type': 'ItemList',
      name: label,
      description,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: validItems.length,
      itemListElement: validItems.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: displayBusinessName(b, locale),
        url: localeUrl(locale, `/business/${b.slug}`),
      })),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: label, url },
    ])
  )
}

export function bankingDirectoryJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const label = categoryLabel('banking', locale)
  const description = categoryDescription('banking', locale)
  const url = localeUrl(locale, '/directory/banking')

  const slugById = new Map<string, string>()
  for (const b of businessesRegistry as any[]) {
    if (b?.id && b?.slug && (!b.status || b.status === 'published')) {
      slugById.set(String(b.id), String(b.slug))
    }
  }

  const visiblePlaces = BANKING_PLACES.filter((p) => p.status !== 'private')

  return graph(
    {
      '@type': 'ItemList',
      name: label,
      description,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: visiblePlaces.length,
      itemListElement: visiblePlaces.map((p, i) => {
        const slug = slugById.get(p.id)
        return {
          '@type': 'ListItem',
          position: i + 1,
          name: p.name[locale] || p.name.en || p.name.ko,
          url: slug ? localeUrl(locale, `/business/${slug}`) : p.googleMapsUrl,
        }
      }),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: label, url },
    ])
  )
}
