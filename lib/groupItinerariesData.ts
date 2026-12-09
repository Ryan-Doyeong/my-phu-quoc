import type { Locale } from '@/lib/i18n/config'
import raw from '@/data/group-itineraries-20261209.json'

/** data/group-itineraries-20261209.json 을 언어별로 꺼내 쓰는 도우미. 번역 누락 시 영어로 폴백. */
type Dict = Record<string, unknown>
const LANGS = ['en', 'ko', 'zh', 'ja', 'ru', 'hi'] as const

function pick(o: Dict, base: string, locale: Locale): string {
  const key = (l: string) => (base ? `${base}_${l}` : l)
  const v = o[key(locale)] ?? o[key('en')]
  return typeof v === 'string' ? v : ''
}

export interface GroupBlock {
  time: string
  text: string
  tip: string
}
export interface GroupDay {
  day: number
  title: string
  blocks: GroupBlock[]
}
export interface GroupProgram {
  id: string
  title: string
  summary: string
  bestFor: string
  days: GroupDay[]
}
export interface GroupFact {
  id: string
  claim: string
  url: string
}

interface RawData {
  programs: (Dict & { id: string; days: (Dict & { day: number; blocks: (Dict & { time: string })[] })[] })[]
  checklist: Dict[]
  faqs: Dict[]
  facts: { id: string; claim_en: string; source_url: string }[]
}
const data = raw as unknown as RawData

export function getGroupPrograms(locale: Locale): GroupProgram[] {
  return data.programs.map((p) => ({
    id: p.id,
    title: pick(p, 'title', locale),
    summary: pick(p, 'summary', locale),
    bestFor: pick(p, 'best_for', locale),
    days: p.days.map((d) => ({
      day: d.day,
      title: pick(d, 'title', locale),
      blocks: d.blocks.map((b) => ({ time: b.time, text: pick(b, '', locale), tip: pick(b, 'tip', locale) })),
    })),
  }))
}

export function getGroupChecklist(locale: Locale): string[] {
  return data.checklist.map((c) => pick(c, '', locale)).filter(Boolean)
}

export function getGroupFaqs(locale: Locale): { q: string; a: string }[] {
  return data.faqs.map((f) => ({ q: pick(f, 'q', locale), a: pick(f, 'a', locale) })).filter((f) => f.q && f.a)
}

/** 출처 목록(중복 URL 제거). 사이트 내부 링크는 제외하지 않고 그대로 둔다. */
export function getGroupSources(): GroupFact[] {
  const seen = new Set<string>()
  const out: GroupFact[] = []
  for (const f of data.facts) {
    if (!f.source_url || seen.has(f.source_url)) continue
    seen.add(f.source_url)
    out.push({ id: f.id, claim: f.claim_en, url: f.source_url })
  }
  return out
}

export const GROUP_ITINERARY_LANGS = LANGS
