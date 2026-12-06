import type { Locale } from '@/lib/i18n/config'

const DAY_KEYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] as const
type DayKey = (typeof DAY_KEYS)[number]

const DAY_NAMES: Record<string, Record<DayKey, string>> = {
  en: { Mo: 'Mon', Tu: 'Tue', We: 'Wed', Th: 'Thu', Fr: 'Fri', Sa: 'Sat', Su: 'Sun' },
  ko: { Mo: '월', Tu: '화', We: '수', Th: '목', Fr: '금', Sa: '토', Su: '일' },
  vi: { Mo: 'T2', Tu: 'T3', We: 'T4', Th: 'T5', Fr: 'T6', Sa: 'T7', Su: 'CN' },
  zh: { Mo: '周一', Tu: '周二', We: '周三', Th: '周四', Fr: '周五', Sa: '周六', Su: '周日' },
  ru: { Mo: 'Пн', Tu: 'Вт', We: 'Ср', Th: 'Чт', Fr: 'Пт', Sa: 'Сб', Su: 'Вс' },
  ja: { Mo: '月', Tu: '火', We: '水', Th: '木', Fr: '金', Sa: '土', Su: '日' },
  hi: { Mo: 'सोम', Tu: 'मंगल', We: 'बुध', Th: 'गुरु', Fr: 'शुक्र', Sa: 'शनि', Su: 'रवि' },
}

const DAILY: Record<string, string> = {
  en: 'Daily', ko: '매일', vi: 'Hằng ngày', zh: '每天', ru: 'Ежедневно', ja: '毎日', hi: 'रोज़ाना',
}
const CLOSED: Record<string, string> = {
  en: 'Closed', ko: '휴무', vi: 'Nghỉ', zh: '休息', ru: 'Выходной', ja: '定休日', hi: 'बंद',
}
const OPEN_24: Record<string, string> = {
  en: 'Open 24 hours', ko: '24시간', vi: 'Mở cửa 24 giờ', zh: '24小时营业', ru: 'Круглосуточно', ja: '24時間営業', hi: '24 घंटे खुला',
}

function dayKeyOf(k: string): DayKey | null {
  const l = k.trim().toLowerCase()
  for (const d of DAY_KEYS) if (l.startsWith(d.toLowerCase())) return d
  return null
}

function displayValue(v: string, locale: Locale): string {
  const t = v.trim()
  if (/^closed$/i.test(t)) return CLOSED[locale] || CLOSED.en
  if (/^00:00\s*-\s*24:00$/.test(t)) return OPEN_24[locale] || OPEN_24.en
  return t
}

/**
 * Turns a per-day opening_hours object ({ Mo: '09:00-22:00', ... }) into display rows,
 * grouping consecutive days that share the same hours ("Daily", "Mon–Fri" ...).
 * Objects that are not keyed by weekday are returned as-is (e.g. { raw: '...' }).
 */
export function formatOpeningHoursRows(v: any, locale: Locale): [string, string][] | null {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null
  const entries = Object.entries(v).filter(([, x]) => x) as [string, any][]
  if (!entries.length) return null

  const byDay = new Map<DayKey, string>()
  for (const [k, x] of entries) {
    const d = dayKeyOf(k)
    if (!d || k.toLowerCase() === 'raw') return entries.map(([a, b]) => [a, String(b)])
    byDay.set(d, String(x))
  }

  const names = DAY_NAMES[locale] || DAY_NAMES.en
  const present = DAY_KEYS.filter((d) => byDay.has(d))
  if (present.length === 7 && new Set(present.map((d) => byDay.get(d))).size === 1) {
    return [[DAILY[locale] || DAILY.en, displayValue(byDay.get('Mo')!, locale)]]
  }

  const rows: [string, string][] = []
  let i = 0
  while (i < DAY_KEYS.length) {
    const d = DAY_KEYS[i]
    if (!byDay.has(d)) { i++; continue }
    const val = byDay.get(d)!
    let j = i
    while (j + 1 < DAY_KEYS.length && byDay.get(DAY_KEYS[j + 1]) === val) j++
    const label = j > i ? `${names[d]}–${names[DAY_KEYS[j]]}` : names[d]
    rows.push([label, displayValue(val, locale)])
    i = j + 1
  }
  return rows.length ? rows : null
}
