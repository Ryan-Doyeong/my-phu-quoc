import type { Metadata } from 'next'
import { JsonLd } from '@/components/JsonLd'
import { TravelTradePartnersPage } from '@/components/TravelTradePartnersPage'
import { buildAlternates, localeUrl, ogLocaleFor, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { CONTACT_CONFIG } from '@/lib/contactConfig'
import { SITE_CONTACT } from '@/lib/siteAgent'
import {
  absUrl,
  breadcrumbJsonLd,
  clean,
  faqJsonLd,
  graph,
  inLanguage,
  ORG_ID,
  travelDeskJsonLd,
  WEBSITE_ID,
} from '@/lib/seo/jsonld'
import { getTravelTradeCopy, TRAVEL_TRADE_PATH } from '@/lib/travelTradeCopy'

const HERO_IMAGE = '/hero/02_kiss_bridge_aerial_1280.webp'

export function generateTravelTradeMetadata(locale: Locale = 'en'): Metadata {
  const c = getTravelTradeCopy(locale)
  const canonical = localeUrl(locale, TRAVEL_TRADE_PATH)
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDesc,
    alternates: { canonical, languages: buildAlternates(TRAVEL_TRADE_PATH).languages },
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

function travelTradeJsonLd(locale: Locale) {
  const c = getTravelTradeCopy(locale)
  const dict = getDictionary(locale)
  const url = localeUrl(locale, TRAVEL_TRADE_PATH)
  const desk = travelDeskJsonLd()
  const deskId = desk['@id'] as string
  const serviceId = `${url}#service`

  return graph(
    clean({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: c.metaTitle,
      description: c.metaDesc,
      inLanguage: inLanguage(locale),
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': serviceId },
      primaryImageOfPage: absUrl(HERO_IMAGE),
    }),
    clean({
      '@type': 'Service',
      '@id': serviceId,
      name: c.serviceName,
      serviceType: c.serviceType,
      description: c.lead,
      url,
      image: absUrl(HERO_IMAGE),
      inLanguage: inLanguage(locale),
      provider: { '@id': deskId },
      brand: { '@id': ORG_ID },
      areaServed: [
        { '@type': 'Place', name: 'Sunset Town, Phu Quoc, Vietnam' },
        { '@type': 'Place', name: 'Phu Quoc, Vietnam' },
      ],
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Travel agencies, tour operators and group-trip organisers',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: c.servicesTitle,
        itemListElement: c.services.map((s) => ({
          '@type': 'Offer',
          priceCurrency: 'VND',
          itemOffered: { '@type': 'Service', name: s },
        })),
      },
      availableChannel: [
        {
          '@type': 'ServiceChannel',
          name: 'Email',
          serviceUrl: `mailto:${SITE_CONTACT.email}`,
        },
        { '@type': 'ServiceChannel', name: 'WhatsApp', serviceUrl: CONTACT_CONFIG.whatsappUrl },
        { '@type': 'ServiceChannel', name: 'Zalo', serviceUrl: CONTACT_CONFIG.zaloUrl },
        {
          '@type': 'ServiceChannel',
          name: 'Travel desk (The Room Hotel lobby, Sunset Town)',
          serviceLocation: { '@id': deskId },
          servicePhone: { '@type': 'ContactPoint', telephone: SITE_CONTACT.telephone, contactType: 'sales' },
        },
      ],
    }),
    desk,
    faqJsonLd(c.faq, locale),
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: c.breadcrumb, url },
    ]),
  )
}

export function renderTravelTradeRoute(locale: Locale = 'en') {
  return (
    <>
      <JsonLd data={travelTradeJsonLd(locale)} />
      <TravelTradePartnersPage locale={locale} />
    </>
  )
}

