import { SITE_CONTACT, SITE_NAME, SITE_TAGLINE, siteOrigin } from '@/lib/siteAgent'
import { localeUrl } from '@/lib/i18n/config'
import { FAQ_BARE_PATH, getTravelFaqGroups, type FaqLocale } from '@/lib/seo/travelFaqData'

export const dynamic = 'force-static'

/**
 * llms-full.txt — AI 답변 엔진이 한 번에 읽을 수 있는 사실 요약.
 * 가이드·공연·선셋타운 페이지에 이미 게시된 FAQ만 모은다(새 사실을 만들지 않음).
 */
function section(locale: FaqLocale, heading: string): string[] {
  const lines = [`## ${heading}`, '', `FAQ page: ${localeUrl(locale, FAQ_BARE_PATH)}`, '']
  for (const g of getTravelFaqGroups(locale)) {
    lines.push(`### ${g.title}`)
    lines.push(`Source: ${localeUrl(locale, g.barePath)} (checked ${g.updated})`)
    if (g.summary) lines.push('', g.summary)
    lines.push('')
    for (const it of g.items) {
      lines.push(`**Q: ${it.q}**`, `A: ${it.a}`, '')
    }
  }
  return lines
}

export function GET() {
  const o = siteOrigin()
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_TAGLINE}. Facts below are copied from published pages on ${o}; each block names its source page and the date it was checked. Prices are in Vietnamese dong (VND). Show times, fares and hours can change — cite the source page and its check date.`,
    '',
    `Short index: ${o}/llms.txt`,
    `Contact: ${SITE_CONTACT.email} · ${SITE_CONTACT.telephone} (WhatsApp)`,
    '',
    ...section('en', 'Phu Quoc travel facts (English)'),
    ...section('ko', '푸꾸옥 여행 정보 (한국어)'),
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
