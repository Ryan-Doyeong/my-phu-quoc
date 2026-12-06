import bizDescTranslations from '@/data/i18n/translations/biz_desc.json'
import { LOCALES, type Locale } from '@/lib/i18n/config'

const BIZ_DESC_MAP = bizDescTranslations as Record<string, Partial<Record<Locale, string>>>
const HANGUL_REGEX = /[\uac00-\ud7a3]/

function norm(value: unknown): string {
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : ''
}

export interface TranslatableBusiness {
  slug?: string | null
  public_name?: string | null
  name?: string | null
  name_en?: string | null
  name_local?: string | null
  google_maps_name?: string | null
  description_en?: string | null
  description_ko?: string | null
  description_zh?: string | null
  description_ru?: string | null
  description_ja?: string | null
  description_hi?: string | null
  description_vi?: string | null
  [key: string]: unknown
}

/**
 * 업체 상세 페이지가 해당 언어(locale)로 실제 번역되어 있는지 판별한다.
 * - 영어('en'): 기본 언어이므로 항상 true.
 * - 그 외 언어:
 *   1) 해당 언어의 설명(translations/biz_desc.json 또는 description_<locale>)이 비어 있지 않고 description_en과 다를 때 true
 *   2) 또는 해당 언어의 이름(name_<locale>, 한국어는 한글이 포함된 public_name)이 비어 있지 않고 영어 이름과 다를 때 true
 */
export function isBusinessTranslated(
  b: TranslatableBusiness | null | undefined,
  locale: Locale
): boolean {
  if (!b) return false
  if (locale === 'en') return true

  const enDesc = norm(b.description_en)
  const slug = norm(b.slug)

  // 1) 설명 번역 여부 확인 (zh/ru/ja/hi/vi는 biz_desc.json 우선, 그 다음 description_<locale>)
  const dictDesc =
    slug && (locale === 'zh' || locale === 'ru' || locale === 'ja' || locale === 'hi' || locale === 'vi')
      ? norm(BIZ_DESC_MAP[slug]?.[locale])
      : ''
  const fieldDesc = norm(b[`description_${locale}`])
  const localizedDesc = dictDesc || fieldDesc
  if (localizedDesc && localizedDesc !== enDesc) {
    return true
  }

  // 2) 이름 번역 여부 확인
  const enName = norm(b.name_en || b.name_local || b.google_maps_name)
  const fieldName = norm(b[`name_${locale}`])
  if (fieldName && fieldName !== enName) {
    return true
  }
  if (locale === 'ko') {
    const koName = norm(b.public_name || b.name)
    if (koName && HANGUL_REGEX.test(koName) && koName !== enName) {
      return true
    }
  }

  return false
}

/**
 * 업체에 실제 번역이 존재하는 활성 언어 목록 (사이트맵·hreflang·메타데이터 공용)
 * 영어('en')는 항상 포함되며, 활성 LOCALES(vi 제외) 순서로 반환한다.
 */
export function businessAvailableLocales(
  b: TranslatableBusiness | null | undefined
): Locale[] {
  if (!b) return ['en']
  const out: Locale[] = []
  for (const loc of LOCALES) {
    if (isBusinessTranslated(b, loc)) {
      out.push(loc)
    }
  }
  return out.length > 0 ? out : ['en']
}
