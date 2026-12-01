import type { Metadata } from 'next'
import { EmergencyLandingPage } from '@/components/EmergencyLandingPage'
import { JsonLd } from '@/components/JsonLd'
import {
  buildAlternates,
  localeUrl,
  ogLocaleFor,
  type Locale,
} from '@/lib/i18n/config'
import { EMERGENCY_DESCRIPTION, EMERGENCY_TITLE, withKeyword } from '@/lib/seo/meta'
import { emergencyJsonLd } from '@/lib/seo/emergencyJsonld'

export function generateEmergencyMetadata(locale: Locale = 'en'): Metadata {
  const path = '/emergency'
  const title = EMERGENCY_TITLE[locale] || EMERGENCY_TITLE.en
  const description = withKeyword(EMERGENCY_DESCRIPTION[locale] || EMERGENCY_DESCRIPTION.en, locale)
  const canonical = localeUrl(locale, path)
  const alternates = buildAlternates(path)

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: alternates.languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'My Phu Quoc',
      locale: ogLocaleFor(locale),
      type: 'website',
    },
  }
}

export function renderEmergencyRoute(locale: Locale = 'en') {
  return (
    <>
      <JsonLd data={emergencyJsonLd(locale)} />
      <EmergencyLandingPage locale={locale} />
    </>
  )
}
