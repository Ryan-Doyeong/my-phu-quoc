import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { generateFaqMetadata, renderFaqRoute } from '@/lib/routes/FaqRoute'
import { isFaqLocale } from '@/lib/seo/travelFaqData'
import { isPrefixedLocale } from '@/lib/i18n/config'

export const revalidate = 300

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isPrefixedLocale(locale) || !isFaqLocale(locale)) return {}
  return generateFaqMetadata(locale)
}

/** FAQ 허브는 가이드 원문이 있는 en·ko만 제공한다. 그 외 언어는 영어 페이지로 보낸다. */
export default async function LocaleFaqPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isPrefixedLocale(locale)) notFound()
  if (!isFaqLocale(locale)) permanentRedirect('/faq')
  return renderFaqRoute(locale)
}
