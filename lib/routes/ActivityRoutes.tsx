import type { Metadata } from 'next'
import { ActivitiesLandingPage } from '@/components/ActivitiesLandingPage'
import {
  buildAlternates,
  localeUrl,
  ogLocaleFor,
  type Locale,
} from '@/lib/i18n/config'
import { ACTIVITIES_DESCRIPTION, ACTIVITIES_TITLE, withKeyword } from '@/lib/seo/meta'

export function generateActivitiesMetadata(locale: Locale = 'en'): Metadata {
  const path = '/activities'
  const title = ACTIVITIES_TITLE[locale] || ACTIVITIES_TITLE.en
  const description = withKeyword(ACTIVITIES_DESCRIPTION[locale] || ACTIVITIES_DESCRIPTION.en, locale)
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

export function renderActivitiesRoute(locale: Locale = 'en') {
  return <ActivitiesLandingPage locale={locale} />
}
