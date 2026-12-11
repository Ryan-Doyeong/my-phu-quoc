import { localeUrl, type Locale } from '@/lib/i18n/config'
import { absUrl, breadcrumbJsonLd, clean, graph, inLanguage } from '@/lib/seo/jsonld'
import { buildGoogleMapsUrl, isValidGooglePlaceId } from '@/lib/mapsLink'

const CUISINE: Record<string, string> = {
  korean: 'Korean',
  vietnamese: 'Vietnamese',
  seafood: 'Seafood',
  western: 'Western',
  international: 'International',
  japanese: 'Japanese',
  indian: 'Indian',
  chinese: 'Chinese',
  russian: 'Russian',
  vegetarian: 'Vegetarian',
  street_food: 'Street Food',
}

export function schemaTypeFor(category: string, subcategory?: string | null): string {
  const cat = (category || '').toLowerCase()
  const sub = (subcategory || '').toLowerCase()
  switch (cat) {
    case 'dining':
      return 'Restaurant'
    case 'bars':
      return sub.includes('cafe') || sub.includes('coffee') ? 'CafeOrCoffeeShop' : 'BarOrPub'
    case 'wellness':
      return 'DaySpa'
    case 'shopping':
      return 'Store'
    case 'banking':
      return sub === 'atm' || sub.includes('atm') ? 'AutomatedTeller' : 'FinancialService'
    default:
      return 'LocalBusiness'
  }
}

export function parseBusinessOpeningHours(b: any): string[] | undefined {
  const parsed: string[] = []
  if (b?.opening_hours && typeof b.opening_hours === 'object' && !Array.isArray(b.opening_hours)) {
    for (const [key, val] of Object.entries(b.opening_hours)) {
      if (!val) continue
      const k = key.trim()
      const v = String(val).trim()
      let candidate = ''

      if (k.toLowerCase() === 'raw') {
        candidate = v
      } else {
        const lowerK = k.toLowerCase()
        let schemaDay = ''
        if (lowerK.startsWith('mo')) schemaDay = 'Mo'
        else if (lowerK.startsWith('tu')) schemaDay = 'Tu'
        else if (lowerK.startsWith('we')) schemaDay = 'We'
        else if (lowerK.startsWith('th')) schemaDay = 'Th'
        else if (lowerK.startsWith('fr')) schemaDay = 'Fr'
        else if (lowerK.startsWith('sa')) schemaDay = 'Sa'
        else if (lowerK.startsWith('su')) schemaDay = 'Su'

        candidate = schemaDay ? `${schemaDay} ${v}` : `${k} ${v}`
      }

      if (/^(Mo|Tu|We|Th|Fr|Sa|Su)/.test(candidate) && /\d{1,2}:\d{2}/.test(candidate)) {
        // "Mo 11:00-16:00, 17:00-23:00" → one entry per range (schema.org openingHours format)
        const m = candidate.match(/^((?:Mo|Tu|We|Th|Fr|Sa|Su)\S*)\s+(.*)$/)
        const ranges = m ? m[2].split(/\s*,\s*/).filter((r) => /\d{1,2}:\d{2}/.test(r)) : []
        if (m && ranges.length > 1) ranges.forEach((r) => parsed.push(`${m[1]} ${r}`))
        else parsed.push(candidate)
      }
    }
  }

  if (parsed.length === 0 && typeof b?.hours === 'string') {
    const raw = b.hours.trim()
    if (raw && !/미확인|check-in|체크인/i.test(raw)) {
      if (/^(24시간|연중무휴|24\s*hours)/i.test(raw)) {
        parsed.push('Mo-Su 00:00-24:00')
      } else {
        const stripped = raw.replace(/\([^)]*\)/g, '').trim()
        const re = /(\d{1,2}:\d{2})\s*[-–~]\s*(\d{1,2}:\d{2})/g
        let m: RegExpExecArray | null
        while ((m = re.exec(stripped)) !== null) {
          parsed.push(`Mo-Su ${m[1]}-${m[2]}`)
        }
      }
    }
  }

  return parsed.length > 0 ? parsed : undefined
}

function resolvePriceRange(priceLevel: unknown, fallback?: string): string | undefined {
  if (typeof fallback === 'string' && fallback.trim()) return fallback.trim()
  if (typeof priceLevel === 'string' && priceLevel.trim()) return priceLevel.trim()
  if (typeof priceLevel === 'number' && Number.isFinite(priceLevel) && priceLevel >= 1 && priceLevel <= 5) {
    return '$'.repeat(Math.round(priceLevel))
  }
  return undefined
}

/** Split a raw address string into a PostalAddress. Strips Vietnam / 베트남 and the locality tail. */
export function buildPostalAddress(raw?: string | null) {
  if (!raw) return undefined
  const addr = raw.replace(/베트남/g, '').replace(/\(.*?\)\s*$/, '').trim()
  const parts = addr.split(',').map((p) => p.trim()).filter(Boolean)
  let postalCode: string | undefined
  while (parts.length > 1) {
    const last = parts[parts.length - 1]
    const m = last.match(/(\d{5,6})\s*$/)
    if (/^(vietnam|việt nam)$/i.test(last)) { parts.pop(); continue }
    if (/^(an giang|kiên giang|kien giang|phú quốc|phu quoc|tp\.?\s*phú quốc|thành phố phú quốc|đặc khu phú quốc)(\s+\d{5,6})?$/i.test(last)) {
      if (m) postalCode = m[1]
      parts.pop()
      continue
    }
    break
  }
  const streetAddress = parts.join(', ')
  if (!streetAddress) return undefined
  return {
    '@type': 'PostalAddress',
    streetAddress,
    addressLocality: 'Phu Quoc',
    addressRegion: 'An Giang',
    postalCode,
    addressCountry: 'VN',
  }
}

export function businessJsonLd(opts: {
  b: any
  locale: Locale
  name: string
  description?: string
  imageUrl?: string | null
  openingHours?: string[]
  priceRange?: string
  categoryLabel: string
  homeLabel: string
}) {
  const { b, locale, name } = opts
  const pageUrl = localeUrl(locale, `/business/${b.slug}`)
  const rawLat = b.lat ?? b.latitude
  const rawLng = b.lng ?? b.longitude
  const lat = rawLat != null && rawLat !== '' ? Number(rawLat) : NaN
  const lng = rawLng != null && rawLng !== '' ? Number(rawLng) : NaN
  const hasGeo = Number.isFinite(lat) && Number.isFinite(lng)
  const sameAs = Array.from(
    new Set(
      [b.google_maps_url, b.website_url, b.facebook_url, b.instagram_url, b.tiktok_url].filter(
        (u): u is string => typeof u === 'string' && /^https?:\/\//i.test(u.trim())
      ).map((u) => u.trim())
    )
  )
  const cuisine = b.category === 'dining' ? CUISINE[String(b.subcategory || '').toLowerCase()] : undefined
  const openingHours = opts.openingHours ?? parseBusinessOpeningHours(b)
  const priceRange = resolvePriceRange(b.price_level, opts.priceRange)
  const node = {
    '@type': schemaTypeFor(b.category, b.subcategory),
    '@id': `${pageUrl}#business`,
    name,
    description: opts.description,
    url: pageUrl,
    image: absUrl(opts.imageUrl),
    telephone: b.phone || undefined,
    address: buildPostalAddress(b.address),
    geo: hasGeo ? { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } : undefined,
    priceRange,
    // place_id가 확인된 업체는 화면의 지도 버튼과 같은 링크를 쓴다(DB의 옛 지도 주소가 다른 매장을 가리키는 경우 방지)
    hasMap: isValidGooglePlaceId(b.google_place_id)
      ? buildGoogleMapsUrl(b) ?? undefined
      : typeof b.google_maps_url === 'string' && /^https?:\/\//i.test(b.google_maps_url) ? b.google_maps_url : undefined,
    openingHours,
    servesCuisine: cuisine,
    sameAs,
    inLanguage: inLanguage(locale),
  }
  return graph(
    node,
    breadcrumbJsonLd([
      { name: opts.homeLabel, url: localeUrl(locale, '/') },
      { name: opts.categoryLabel, url: localeUrl(locale, `/directory/${b.category}`) },
      { name, url: pageUrl },
    ])
  )
}

export { clean }
