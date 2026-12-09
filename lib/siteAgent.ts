/**
 * 에이전트(AI) 친화 설정 — 단일 출처
 * robots.txt Content-Signal, llms.txt, JSON-LD, WebMCP, MCP 서버/카드가 함께 사용한다.
 */
import { SITE_URL } from '@/lib/supabase/config'
import { CONTACT_CONFIG } from '@/lib/contactConfig'

export const SITE_NAME = 'My Phu Quoc'
export const SITE_TAGLINE = 'Independent travel guide to Sunset Town & southern Phu Quoc, Vietnam'

export const SITE_CONTACT = {
  email: 'ddunddun8484@gmail.com',
  telephone: '+84907994188', // E.164 (= CONTACT_CONFIG.phoneNumber 0907994188)
  telephoneDisplay: CONTACT_CONFIG.phoneFormatted,
  whatsappUrl: CONTACT_CONFIG.whatsappUrl,
} as const

/**
 * 오프라인 서비스 데스크 (구글 비즈니스 프로필과 이름·주소·전화·시간을 똑같이 유지할 것).
 * The Room Hotel(65 Đường Venice) 로비에 있는 마이푸꾸옥 여행 데스크. 응대 매일 08:00~21:00.
 */
export const SITE_DESK = {
  name: 'My Phu Quoc Travel Desk',
  streetAddress: '65 Đường Venice',
  addressDetail: 'The Room Hotel lobby',
  locality: 'Phú Quốc',
  region: 'An Giang',
  postalCode: '92513',
  country: 'VN',
  latitude: 10.0320914,
  longitude: 104.0043098,
  opens: '08:00',
  closes: '21:00',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=10.0320914%2C104.0043098',
} as const

/** 한 줄 주소 (화면 표시용) */
export const SITE_DESK_ADDRESS_LINE = `${SITE_DESK.streetAddress} (${SITE_DESK.addressDetail}), Sunset Town, ${SITE_DESK.locality}, ${SITE_DESK.region} ${SITE_DESK.postalCode}, Vietnam`

/**
 * Content-Signal (https://contentsignals.org): search / ai-input / ai-train
 * 기본값: 검색·AI 답변 인용은 허용, AI 학습은 거부. (정책 결정은 사이트 운영자 몫)
 */
export const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=no'

/**
 * 공식 SNS·디렉터리 프로필 URL (JSON-LD sameAs).
 * 확인된 마이푸꾸옥 공식 계정만 넣을 것 — 미확인 URL을 추측해서 넣지 않는다.
 */
export const SAME_AS_PROFILES: string[] = ['https://www.instagram.com/my_phu_quoc/']

export const KEY_PAGES: { path: string; title: string; description: string }[] = [
  { path: '/', title: 'Home', description: 'Overview of Sunset Town and Khem Beach travel info' },
  { path: '/zones/sunset-town', title: 'Sunset Town guide', description: 'Zone guide, map and top attractions of Sunset Town' },
  { path: '/zones/khem-beach', title: 'Khem Beach guide', description: 'Resorts and beach pubs on Khem Beach' },
  { path: '/sunset-town-shows', title: 'Sunset Town shows', description: 'Kiss of the Sea, Symphony of the Sea, and nightly fireworks show guide' },
  { path: '/hotels', title: 'Hotels', description: 'Curated Sunset Town and Khem Beach hotels with price tiers and Agoda booking links' },
  { path: '/directory/dining', title: 'Dining', description: 'Restaurants in Sunset Town with menus' },
  { path: '/directory/bars', title: 'Cafes & bars', description: 'Cafes, bars and beach pubs' },
  { path: '/activities', title: 'Activities', description: 'Yacht, hopping and partner tours with listed VND prices' },
  { path: '/faq', title: 'Phu Quoc travel FAQ', description: 'Short, dated answers to the most-asked Phu Quoc questions, each linked to its source guide' },
  { path: '/itineraries', title: 'Itineraries', description: 'Curated South Phu Quoc travel itineraries for couples, families, and groups' },
  { path: '/map', title: 'Town map', description: 'Interactive Sunset Town map with 12 key attractions' },
  { path: '/emergency', title: 'Emergency guide', description: 'Hospitals, clinics, pharmacies, and Vietnam emergency numbers near Sunset Town' },
  { path: '/news', title: 'News', description: 'Phu Quoc news' },
  { path: '/events', title: 'Events', description: 'Sunset Town events and shows' },
  { path: '/travel-agency-partners', title: 'Travel agency partners (B2B)', description: 'For travel agencies and tour operators: group schedules in Phu Quoc, itemised VND quotes, on-site care from our Sunset Town travel desk' },
  { path: '/travel-agency-partners/group-itineraries', title: 'Group itineraries for travel agencies', description: 'Sample Phu Quoc group programs (3N4D South, 4N5D South + North, Sunset Town incentive evening) timed around cable car breaks, show closures and transfer times' },
  { path: '/about', title: 'About', description: 'About My Phu Quoc, editorial principles' },
  { path: '/contact', title: 'Contact', description: 'Email, phone and WhatsApp' },
  { path: '/terms', title: 'Terms & disclaimer', description: 'Terms of use and booking disclaimer' },
]

export const KOREAN_KEY_PAGES: { path: string; title: string; description: string }[] = [
  { path: '/ko', title: '홈 (한국어)', description: '푸꾸옥 선셋타운·켐비치 남부 여행 종합 가이드 홈' },
  { path: '/ko/zones/sunset-town', title: '선셋타운 가이드', description: '푸꾸옥 선셋타운 구역 소개·주요 명소·이동 팁' },
  { path: '/ko/sunset-town-shows', title: '선셋타운 쇼·불꽃놀이', description: '키스 오브 더 씨·심포니 오브 더 씨·불꽃쇼 공연 일정과 관람 안내' },
  { path: '/ko/hotels', title: '호텔·리조트', description: '선셋타운·켐비치 호텔·리조트 가격대 비교 및 예약 링크' },
  { path: '/ko/directory/dining', title: '맛집·식당', description: '선셋타운·켐비치 해산물·베트남 요리·한식 식당과 메뉴 안내' },
  { path: '/ko/activities', title: '액티비티·투어', description: '푸꾸옥 남부 호핑투어·프라이빗 요트·혼똠섬 케이블카 가격 비교' },
  { path: '/ko/faq', title: '푸꾸옥 여행 자주 묻는 질문', description: '공연 시간·케이블카·공항 이동·환전·숙소 등 자주 묻는 질문의 짧은 답과 출처 가이드' },
  { path: '/ko/itineraries', title: '추천 여행 일정', description: '커플·가족·친구 여행 스타일별 푸꾸옥 남부 추천 코스' },
  { path: '/ko/map', title: '선셋타운 지도', description: '키스브릿지·시계탑·케이블카역 등 선셋타운 12대 명소 인터랙티브 지도' },
  { path: '/ko/emergency', title: '병원·약국·응급 안내', description: '선셋타운·안터이 병원·의원·약국 위치와 베트남 응급 연락처 안내' },
  { path: '/ko/travel-agency-partners', title: '해외 여행사 파트너 모집', description: '해외 여행사·랜드사 대상 푸꾸옥 단체 일정 조율, 항목별 VND 견적, 선셋타운 여행 데스크의 현지 케어' },
  { path: '/ko/travel-agency-partners/group-itineraries', title: '여행사용 단체 일정 예시', description: '푸꾸옥 남부 3박4일·남부+북부 4박5일·선셋타운 인센티브 저녁 프로그램, 케이블카·공연 휴무·이동 시간 반영' },
  { path: '/ko/news', title: '푸꾸옥 뉴스·가이드', description: '푸꾸옥 현지 뉴스·생활 가이드·최신 소식' },
]

export const SUPPORTED_LANGUAGES = ['en', 'ko', 'zh', 'ru', 'ja', 'hi']

export function siteOrigin(): string {
  return SITE_URL.replace(/\/+$/, '')
}
