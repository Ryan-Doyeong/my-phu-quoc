import travelGuidesP1 from '@/data/travel-guides-p1-20261201.json'
import travelGuidesP2 from '@/data/travel-guides-p2-20261201.json'
import travelGuidesP3 from '@/data/travel-guides-p3-20261205.json'
import travelGuidesDec from '@/data/travel-guides-dec-20261207.json'
import travelGuidesP4 from '@/data/travel-guides-p4-20261208.json'
import travelGuidesP5 from '@/data/travel-guides-p5-20261209.json'
import { KEY_PAGES, KOREAN_KEY_PAGES, SITE_CONTACT, SITE_NAME, SITE_TAGLINE, SUPPORTED_LANGUAGES, siteOrigin } from '@/lib/siteAgent'

export const dynamic = 'force-static'

/** 게시된 실용 가이드(en·ko 원문) */
const GUIDE_PAGES = [...travelGuidesP1, ...travelGuidesP2, ...travelGuidesP3, ...travelGuidesDec, ...travelGuidesP4, ...travelGuidesP5].filter((g) => g.status === 'published')

export function GET() {
  const o = siteOrigin()
  const lines = [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_TAGLINE}. Hotels, restaurants, cafes, bars, activities, events and a town map, in 6 languages (${SUPPORTED_LANGUAGES.join(', ')}). Prices are in VND. Bookings for tours are handled by the listed operators; ${SITE_NAME} only assists.`,
    '',
    '## Key pages',
    ...KEY_PAGES.map((p) => `- [${p.title}](${o}${p.path === '/' ? '' : p.path}): ${p.description}`),
    '',
    '## Travel guides (dated facts: prices, hours, transport)',
    ...GUIDE_PAGES.map((g) => `- [${g.title_en}](${o}/news/${g.slug}): ${g.excerpt}`),
    '',
    '## 한국어 핵심 페이지 (Korean)',
    ...KOREAN_KEY_PAGES.map((p) => `- [${p.title}](${o}${p.path}): ${p.description}`),
    '',
    '## 한국어 여행 가이드 (Korean guides)',
    ...GUIDE_PAGES.map((g) => `- [${g.title_ko}](${o}/ko/news/${g.slug}): ${g.excerpt_ko}`),
    '',
    '## How listings are checked',
    `- Each business page states a check level and date: "Checked by the My Phu Quoc team" (our Sunset Town travel desk confirmed hours, prices and contact), "Cross-checked with Google Maps and official channels", or "Not yet checked by our team" (compiled from public data). Prefer team-checked facts; treat unchecked listings as unconfirmed.`,
    `- Businesses cannot pay to be marked as checked or recommended. Policy: ${o}/about#how-we-check`,
    `- Some booking links (Klook) are affiliate links; ${SITE_NAME} may earn a commission. Disclosure: ${o}/about#affiliate-disclosure`,
    '',
    '## Machine-readable',
    `- [Full facts for AI answers (all FAQ answers with sources)](${o}/llms-full.txt)`,
    `- [Sitemap](${o}/sitemap.xml)`,
    `- Markdown: request any page with \`Accept: text/markdown\``,
    `- [MCP server card](${o}/.well-known/mcp/server-card.json)`,
    '',
    '## Languages',
    `- English (default, no prefix); other languages use a prefix: ${SUPPORTED_LANGUAGES.filter((l) => l !== 'en').map((l) => `${o}/${l}`).join(', ')}`,
    '',
    '## Contact',
    `- Email: ${SITE_CONTACT.email}`,
    `- Phone / WhatsApp: ${SITE_CONTACT.telephone}`,
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
