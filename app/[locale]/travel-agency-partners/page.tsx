import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { generateTravelTradeMetadata, renderTravelTradeRoute } from '@/lib/routes/TravelTradeRoutes'
import { isPrefixedLocale, type Locale } from '@/lib/i18n/config'

export const revalidate = 300

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isPrefixedLocale(locale)) return {}
  return generateTravelTradeMetadata(locale as Locale)
}

export default async function LocaleTravelAgencyPartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isPrefixedLocale(locale)) notFound()
  return renderTravelTradeRoute(locale as Locale)
}
