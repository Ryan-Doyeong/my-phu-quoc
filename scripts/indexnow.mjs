#!/usr/bin/env node
/**
 * IndexNow 제출 스크립트 (Bing·Yandex·Naver 등 IndexNow 참여 검색엔진에 바뀐 URL을 바로 알림).
 * ChatGPT 검색은 자체 크롤러(OAI-SearchBot)와 함께 Bing 색인도 활용하므로, 새 글·수정 글을 빨리 색인시키는 용도.
 *
 * 키 파일: public/<KEY>.txt (내용 = 키). IndexNow 키는 공개 파일로 두는 것이 정상 방식이다.
 *
 * 사용법 (운영 배포가 끝난 뒤 실행):
 *   node scripts/indexnow.mjs https://myphuquoc.net/ko/news/foo https://myphuquoc.net/news/foo
 *   node scripts/indexnow.mjs --since 2026-12-05          # 사이트맵에서 lastmod가 이 날짜 이후인 URL만
 *   node scripts/indexnow.mjs --since 2026-12-05 --dry-run # 제출 없이 목록만 확인
 *
 * 매번 사이트 전체를 보내지 말고 바뀐 URL만 보낸다.
 */

const HOST = 'myphuquoc.net'
const ORIGIN = `https://${HOST}`
const KEY = '74295ec3a25e2076407669005e8cbade'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_PER_REQUEST = 10000

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const sinceIdx = args.indexOf('--since')
const since = sinceIdx >= 0 ? args[sinceIdx + 1] : null
const explicit = args.filter(
  (a, i) => a.startsWith('http') && !(sinceIdx >= 0 && i === sinceIdx + 1),
)

async function urlsFromSitemap(sinceDate) {
  const res = await fetch(`${ORIGIN}/sitemap.xml`)
  if (!res.ok) throw new Error(`sitemap.xml HTTP ${res.status}`)
  const xml = await res.text()
  const cutoff = new Date(`${sinceDate}T00:00:00Z`).getTime()
  if (Number.isNaN(cutoff)) throw new Error(`--since 날짜 형식 오류: ${sinceDate}`)
  const out = []
  for (const block of xml.split('<url>').slice(1)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim()
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim()
    if (!loc) continue
    if (lastmod && new Date(lastmod).getTime() >= cutoff) out.push(loc)
  }
  return out
}

async function main() {
  let urls = explicit
  if (since) urls = [...urls, ...(await urlsFromSitemap(since))]
  urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST)

  if (urls.length === 0) {
    console.error('제출할 URL이 없습니다. URL을 인자로 주거나 --since YYYY-MM-DD 를 쓰세요.')
    process.exit(1)
  }
  console.log(`제출 대상 ${urls.length}개`)
  urls.slice(0, 20).forEach((u) => console.log('  ' + u))
  if (urls.length > 20) console.log(`  ... 외 ${urls.length - 20}개`)
  if (dryRun) return

  const keyRes = await fetch(`${ORIGIN}/${KEY}.txt`)
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : ''
  if (keyBody !== KEY) {
    throw new Error(`키 파일 확인 실패: ${ORIGIN}/${KEY}.txt (HTTP ${keyRes.status}). 배포 후 다시 실행하세요.`)
  }

  for (let i = 0; i < urls.length; i += MAX_PER_REQUEST) {
    const batch = urls.slice(i, i + MAX_PER_REQUEST)
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: `${ORIGIN}/${KEY}.txt`,
        urlList: batch,
      }),
    })
    // 200 = 접수, 202 = 접수(키 확인 대기). 그 외는 실패.
    console.log(`IndexNow 응답: HTTP ${res.status} (${batch.length}개)`)
    if (res.status !== 200 && res.status !== 202) {
      console.error(await res.text())
      process.exit(1)
    }
  }
}

main().catch((e) => {
  console.error(e.message || e)
  process.exit(1)
})
