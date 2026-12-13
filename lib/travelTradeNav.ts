import type { Locale } from '@/lib/i18n/config'

/** 여행사 파트너 모집(B2B) 페이지 경로·메뉴 이름. 헤더·푸터(클라이언트)에서 쓰므로 본문 문구와 분리. */
export const TRAVEL_TRADE_PATH = '/travel-agency-partners'

export const TRAVEL_TRADE_NAV_LABEL: Partial<Record<Locale, string>> = {
  en: 'Travel agency partners',
  ko: '여행사 파트너 모집',
  zh: '旅行社合作伙伴',
  ja: '旅行会社パートナー',
  ru: 'Партнёрам-турагентствам',
  hi: 'ट्रैवल एजेंसी पार्टनर',
}

export const travelTradeNavLabel = (locale: Locale) =>
  TRAVEL_TRADE_NAV_LABEL[locale] || TRAVEL_TRADE_NAV_LABEL.en!
