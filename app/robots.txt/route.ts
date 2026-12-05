import { CONTENT_SIGNAL, siteOrigin } from '@/lib/siteAgent'

export const dynamic = 'force-static'

const DISALLOW = [
  '/admin',
  '/editor',
  '/login',
  '/account',
  '/auth',
  '/api',
  '/md',
  '/partners',
  '/for-businesses',
  '/*/partners',
  '/*/for-businesses',
]

/** Next 의 MetadataRoute.Robots 는 Content-Signal 을 지원하지 않아 robots.txt 를 직접 생성한다. */
/**
 * ChatGPT 검색·답변용 OpenAI 크롤러를 명시적으로 허용한다 (2026-12-05).
 * - OAI-SearchBot: ChatGPT 검색 결과·출처 인용용 색인 크롤러 (OpenAI 공식 안내: 허용해야 검색 노출 가능)
 * - ChatGPT-User: 사용자가 ChatGPT 안에서 링크를 열 때의 방문
 * robots.txt 규칙상 자기 이름의 그룹이 있으면 그 봇은 `*` 그룹을 무시하므로, 비공개 경로 Disallow 를 그룹마다 반복한다.
 * GPTBot(모델 학습용)은 별도 그룹 없이 `*` 규칙 + Content-Signal(ai-train=no)을 그대로 따른다.
 */
const AI_SEARCH_AGENTS = ['OAI-SearchBot', 'ChatGPT-User']

function group(agent: string, withSignal = false): string[] {
  return [
    `User-Agent: ${agent}`,
    ...(withSignal ? [`Content-Signal: ${CONTENT_SIGNAL}`] : []),
    'Allow: /',
    ...DISALLOW.map((p) => `Disallow: ${p}`),
    '',
  ]
}

export function GET() {
  const body = [
    ...group('*', true),
    ...AI_SEARCH_AGENTS.flatMap((a) => group(a)),
    `Sitemap: ${siteOrigin()}/sitemap.xml`,
    '',
  ].join('\n')
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
