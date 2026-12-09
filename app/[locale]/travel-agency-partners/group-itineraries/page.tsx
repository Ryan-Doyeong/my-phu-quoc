import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { generateGroupItinerariesMetadata, renderGroupItinerariesRoute } from '@/lib/routes/GroupItinerariesRoutes'
import { isPrefixedLocale, type Locale } from '@/lib/i18n/config'

export const revalidate = 300

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isPrefixedLocale(locale)) return {}
  return generateGroupItinerariesMetadata(locale as Locale)
}

export default async function LocaleGroupItinerariesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isPrefixedLocale(locale)) notFound()
  return renderGroupItinerariesRoute(locale as Locale)
}
