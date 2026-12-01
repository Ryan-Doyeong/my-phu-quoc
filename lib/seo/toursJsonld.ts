import { getBuggyCourseCopy } from '@/lib/buggyCourseCopy'
import { BOOKING_SERVICE_COPY } from '@/lib/i18n/bookingServiceCopy'
import { localeUrl, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { getSouthCourseCopy } from '@/lib/southCourseCopy'
import { VEHICLE_FARES, type VehicleRouteKey } from '@/lib/vehiclePricing'
import { getVehiclePricingCopy } from '@/lib/vehiclePricingCopy'
import { absUrl, breadcrumbJsonLd, graph, inLanguage } from '@/lib/seo/jsonld'

export function buggyTourJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const copy = BOOKING_SERVICE_COPY[locale] ?? BOOKING_SERVICE_COPY.en
  const primary = copy.buggyTour
  const course = getBuggyCourseCopy(locale)
  const url = localeUrl(locale, '/buggy-tour')

  // 버기 투어는 사이트에 공시 가격이 없으므로 offers 생략
  const trips = [
    {
      '@type': 'TouristTrip',
      name: primary.title,
      description: primary.body,
      image: absUrl('/banners/phu_quoc_buggy_tour_v5.webp'),
      url,
      inLanguage: inLanguage(locale),
      itinerary: {
        '@type': 'ItemList',
        name: course.title,
        numberOfItems: course.stops.length,
        itemListElement: course.stops.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: s.title,
          description: s.desc,
        })),
      },
    },
  ]

  return graph(
    {
      '@type': 'ItemList',
      name: primary.title,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: trips.length,
      itemListElement: trips.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item,
      })),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: primary.title, url },
    ])
  )
}

const SOUTH_ROUTE_KEYS: VehicleRouteKey[] = [
  'airportToSouth',
  'southToAirport',
  'southToCenterOneWay',
  'southToCenterRoundTrip',
  'southToNorthOneWay',
  'southToNorthRoundTrip',
  'southSightseeingTour',
]

const NORTH_ROUTE_KEYS: VehicleRouteKey[] = [
  'airportToNorth',
  'northToAirport',
  'northToCenter',
  'northToSouthOneWay',
  'northToSouthRoundTrip',
]

export function taxiTourJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const copy = BOOKING_SERVICE_COPY[locale] ?? BOOKING_SERVICE_COPY.en
  const primary = copy.carTour
  const vp = getVehiclePricingCopy(locale)
  const southCourse = getSouthCourseCopy(locale)
  const url = localeUrl(locale, '/taxi-tour')
  const heroImg = absUrl('/banners/phu_quoc_taxi_tour_v5.webp')

  const buildRouteTrip = (routeKey: VehicleRouteKey, region: 'south' | 'north') => {
    const offers = VEHICLE_FARES.flatMap((table) => {
      const amount = table[region][routeKey]
      if (!amount || !Number.isFinite(amount)) return []
      return [
        {
          '@type': 'Offer',
          name: vp.seatsLabel(table.seats),
          price: amount,
          priceCurrency: 'VND',
          url: routeKey === 'southSightseeingTour' ? `${url}#south-course` : `${url}#transfer-service`,
        },
      ]
    })

    const isSightseeing = routeKey === 'southSightseeingTour'
    return {
      '@type': 'TouristTrip',
      name: vp.routes[routeKey],
      description: isSightseeing ? southCourse.note : vp.subtitle,
      image: heroImg,
      url: isSightseeing ? `${url}#south-course` : `${url}#transfer-service`,
      inLanguage: inLanguage(locale),
      offers: offers.length > 0 ? offers : undefined,
    }
  }

  const trips = [
    ...SOUTH_ROUTE_KEYS.map((k) => buildRouteTrip(k, 'south')),
    ...NORTH_ROUTE_KEYS.map((k) => buildRouteTrip(k, 'north')),
  ]

  return graph(
    {
      '@type': 'ItemList',
      name: primary.title,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: trips.length,
      itemListElement: trips.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item,
      })),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: primary.title, url },
    ])
  )
}
