import { SITE_URL } from '@/lib/supabase/config'
import { CONTACT_CONFIG } from '@/lib/contactConfig'
import { HREFLANG, localeUrl, type Locale } from '@/lib/i18n/config'
import { BRAND_ALTERNATE_NAMES, SAME_AS_PROFILES, SITE_CONTACT, SITE_DESK, SUPPORTED_LANGUAGES } from '@/lib/siteAgent'

type Json = Record<string, unknown>

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const PHU_QUOC_PLACE = { '@type': 'Place', name: 'Phu Quoc, Vietnam' }

export function absUrl(u?: string | null): string | undefined {
  if (!u) return undefined
  if (/^https?:\/\//i.test(u)) return u
  return `${SITE_URL}${u.startsWith('/') ? '' : '/'}${u}`
}

export function inLanguage(locale: Locale): string {
  return HREFLANG[locale] || 'en'
}

/** Drop undefined / null / empty-string / empty-array fields so output stays clean. */
export function clean<T>(value: T): T {
  if (Array.isArray(value)) return value.map(clean).filter((v) => v !== undefined) as unknown as T
  if (value && typeof value === 'object') {
    const out: Json = {}
    for (const [k, v] of Object.entries(value as Json)) {
      const c = clean(v)
      if (c === undefined || c === null || c === '') continue
      if (Array.isArray(c) && c.length === 0) continue
      out[k] = c
    }
    return out as T
  }
  return value
}

export function organizationRef(): Json {
  return { '@type': 'Organization', '@id': ORG_ID, name: 'My Phu Quoc', url: SITE_URL }
}

export function deskPostalAddress(): Json {
  return {
    '@type': 'PostalAddress',
    streetAddress: `${SITE_DESK.streetAddress}, ${SITE_DESK.addressDetail}`,
    addressLocality: SITE_DESK.locality,
    addressRegion: SITE_DESK.region,
    postalCode: SITE_DESK.postalCode,
    addressCountry: SITE_DESK.country,
  }
}

/** 오프라인 여행 데스크 (TravelAgency). 문의 페이지에 출력. */
export function travelDeskJsonLd(): Json {
  return clean({
    '@type': 'TravelAgency',
    '@id': `${SITE_URL}/contact#travel-desk`,
    name: SITE_DESK.name,
    url: SITE_URL,
    telephone: SITE_CONTACT.telephone,
    email: SITE_CONTACT.email,
    address: deskPostalAddress(),
    geo: { '@type': 'GeoCoordinates', latitude: SITE_DESK.latitude, longitude: SITE_DESK.longitude },
    hasMap: SITE_DESK.mapsUrl,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: SITE_DESK.opens,
      closes: SITE_DESK.closes,
    },
    areaServed: { '@type': 'Place', name: 'Phu Quoc, Vietnam' },
    parentOrganization: { '@id': ORG_ID },
  })
}

export function organizationJsonLd(): Json {
  return clean({
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'My Phu Quoc',
    alternateName: BRAND_ALTERNATE_NAMES,
    url: SITE_URL,
    logo: `${SITE_URL}/apple-icon.png`,
    description:
      'Independent travel guide to Sunset Town and southern Phu Quoc, Vietnam: hotels, dining, activities, events and a town map in 6 languages.',
    email: SITE_CONTACT.email,
    telephone: SITE_CONTACT.telephone,
    address: deskPostalAddress(),
    areaServed: { '@type': 'Place', name: 'Sunset Town, Phu Quoc, Vietnam' },
    knowsLanguage: SUPPORTED_LANGUAGES,
    // 확인 원칙·제휴 공개 (2026-12-18): AI와 검색엔진이 편집 원칙을 찾을 수 있게
    publishingPrinciples: `${SITE_URL}/about#how-we-check`,
    correctionsPolicy: `${SITE_URL}/about#how-we-check`,
    ownershipFundingInfo: `${SITE_URL}/about#affiliate-disclosure`,
    sameAs: SAME_AS_PROFILES,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONTACT.telephone,
      email: SITE_CONTACT.email,
      contactType: 'customer service',
      availableLanguage: ['English', 'Korean', 'Chinese', 'Russian', 'Japanese', 'Hindi'],
    },
  })
}

export function websiteJsonLd(locale: Locale): Json {
  return clean({
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'My Phu Quoc',
    alternateName: BRAND_ALTERNATE_NAMES,
    url: SITE_URL,
    inLanguage: inLanguage(locale),
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  })
}

export function faqJsonLd(items: { q: string; a: string }[], locale: Locale): Json | null {
  if (!items.length) return null
  return {
    '@type': 'FAQPage',
    inLanguage: inLanguage(locale),
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  }
}

/** Wrap several nodes in a single @graph script. */
export function graph(...nodes: (Json | null | undefined)[]): Json {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean).map((n) => clean(n as Json)) }
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  }
}

export function serviceJsonLd(opts: {
  name: string
  description: string
  url: string
  image?: string
  locale: Locale
  serviceType?: string
}): Json {
  return clean({
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: absUrl(opts.image),
    serviceType: opts.serviceType,
    inLanguage: inLanguage(opts.locale),
    provider: organizationRef(),
    areaServed: 'Sunset Town, Phu Quoc',
    availableChannel: [
      { '@type': 'ServiceChannel', name: 'WhatsApp', serviceUrl: CONTACT_CONFIG.whatsappUrl },
    ],
  })
}

export function pageUrl(locale: Locale, barePath: string): string {
  return localeUrl(locale, barePath)
}
