import type { Locale } from '@/lib/i18n/config'

type L = Record<string, string>
const pick = (m: L, locale: Locale) => m[locale] || m.en

/** Target keyword family: "Sunset Town Phu Quoc" per locale. */
export const SUNSET_KEYWORD: L = {
  en: 'Sunset Town Phu Quoc',
  ko: '푸꾸옥 선셋타운',
  zh: '富国岛日落小镇',
  ja: 'フーコック サンセットタウン',
  ru: 'Сансет Таун Фукуок',
  hi: 'सनसेट टाउन फू क्वोक',
  vi: 'Sunset Town Phú Quốc',
}
export const sunsetKeyword = (locale: Locale) => pick(SUNSET_KEYWORD, locale)

export const BRAND: L = { en: 'My Phu Quoc', ko: '마이푸꾸옥', zh: 'My Phu Quoc', ru: 'My Phu Quoc', ja: 'My Phu Quoc', hi: 'My Phu Quoc', vi: 'My Phu Quoc' }
export const brandName = (locale: Locale) => pick(BRAND, locale)

export const HOME_TITLE: L = {
  en: 'Sunset Town Phu Quoc Guide 2026 – Map, Fireworks, Hotels, Buggy Tour | My Phu Quoc',
  ko: '마이푸꾸옥 – 푸꾸옥 선셋타운 가이드 2026: 지도·불꽃놀이·호텔·맛집·버기 투어',
  zh: '富国岛日落小镇指南2026 – 地图·烟花·酒店·观光车 | My Phu Quoc',
  ru: 'Сансет Таун Фукуок 2026 – карта, салют, отели, багги | My Phu Quoc',
  ja: 'フーコック サンセットタウン案内2026 – 地図・花火・ホテル・バギー | My Phu Quoc',
  hi: 'सनसेट टाउन फू क्वोक गाइड 2026 – नक्शा, आतिशबाजी, होटल | My Phu Quoc',
  vi: 'Cẩm nang Sunset Town Phú Quốc 2026 – Bản đồ, pháo hoa, khách sạn, tour buggy | My Phu Quoc',
}

export const HOME_DESCRIPTION: L = {
  en: 'My Phu Quoc is a local guide to Sunset Town Phu Quoc: map, Kiss Bridge, fireworks and show times, hotels, dining and buggy tours in one place.',
  ko: '마이푸꾸옥은 푸꾸옥 선셋타운 현지 가이드입니다. 지도, 키스브릿지, 불꽃놀이·공연 시간표, 호텔, 맛집, 버기 투어를 한곳에서 확인하세요.',
  zh: 'My Phu Quoc 富国岛日落小镇本地指南：地图、亲吻桥、烟花与演出时间、酒店、美食与观光车游览，一站查看。',
  ru: 'My Phu Quoc — местный гид по Сансет Таун Фукуок: карта, Мост поцелуев, время салюта и шоу, отели, рестораны и багги-туры.',
  ja: 'My Phu Quocはフーコック サンセットタウンの現地ガイド。地図、キスブリッジ、花火・ショーの時間、ホテル、グルメ、バギーツアーをまとめて紹介。',
  hi: 'My Phu Quoc सनसेट टाउन फू क्वोक की लोकल गाइड: नक्शा, किस ब्रिज, आतिशबाजी और शो का समय, होटल, रेस्तरां और बग्गी टूर।',
  vi: 'My Phu Quoc – cẩm nang Sunset Town Phú Quốc: bản đồ, Cầu Hôn (Kiss Bridge), giờ pháo hoa và show diễn, khách sạn, ăn uống và tour buggy.',
}

export const MAP_TITLE: L = {
  en: 'Sunset Town Phu Quoc Map – 12 Landmarks, Kiss Bridge & Cable Car | My Phu Quoc',
  ko: '푸꾸옥 선셋타운 지도 – 12대 명소·키스브릿지·케이블카 | 마이푸꾸옥',
  zh: '富国岛日落小镇地图 – 12大景点·亲吻桥·缆车 | My Phu Quoc',
  ru: 'Карта Сансет Таун Фукуок – 12 мест, Мост поцелуев | My Phu Quoc',
  ja: 'フーコック サンセットタウン地図 – 12大名所・キスブリッジ | My Phu Quoc',
  hi: 'सनसेट टाउन फू क्वोक नक्शा – 12 प्रमुख स्थल | My Phu Quoc',
  vi: 'Bản đồ Sunset Town Phú Quốc – 12 địa danh, Cầu Hôn & cáp treo | My Phu Quoc',
}
export const MAP_DESCRIPTION: L = {
  en: 'Illustrated Sunset Town Phu Quoc map: Kiss Bridge, Clock Tower, cable car station, Vui-Fest Bazaar and 12 key landmarks with tips.',
  ko: '푸꾸옥 선셋타운 일러스트 지도: 키스브릿지, 시계탑, 케이블카역, 부이페스트 야시장 등 12대 명소와 관람 팁.',
  zh: '富国岛日落小镇手绘地图：亲吻桥、钟楼、缆车站、Vui-Fest夜市等12大景点位置与游览贴士。',
  ru: 'Карта Сансет Таун Фукуок: Мост поцелуев, часовая башня, канатная дорога, Vui-Fest и 12 главных мест с советами.',
  ja: 'フーコック サンセットタウンのイラストマップ：キスブリッジ、時計塔、ロープウェイ駅など12大名所をご案内。',
  hi: 'सनसेट टाउन फू क्वोक का सचित्र नक्शा: किस ब्रिज, क्लॉक टावर, केबल कार स्टेशन और 12 प्रमुख स्थल।',
  vi: 'Bản đồ minh họa Sunset Town Phú Quốc với Cầu Hôn (Kiss Bridge), Tháp Đồng Hồ, ga cáp treo, chợ đêm Vui-Fest Bazaar và 12 địa danh nổi bật kèm thông tin hữu ích.',
}

export const HOME_FAQ_Q: Record<'distance' | 'fireworks' | 'cable' | 'bridge', L> = {
  distance: {
    en: 'How far is Sunset Town from Khem Beach?',
    ko: '선셋타운에서 켐비치까지 얼마나 걸리나요?',
    zh: '日落小镇到Khem Beach（坎海滩）有多远？',
    ru: 'Сколько ехать от Сансет Тауна до Khem Beach?',
    ja: 'サンセットタウンからケムビーチまでの所要時間は？',
    hi: 'सनसेट टाउन से Khem Beach कितनी दूर है?',
    vi: 'Sunset Town cách Khem Beach bao xa?',
  },
  fireworks: {
    en: 'When is the Sunset Town fireworks show?',
    ko: '선셋타운 불꽃쇼는 언제 하나요?',
    zh: '日落小镇的烟花秀什么时候举行？',
    ru: 'Когда проходит шоу с салютом в Сансет Тауне?',
    ja: 'サンセットタウンの花火ショーはいつ？',
    hi: 'सनसेट टाउन में आतिशबाजी शो कब होता है?',
    vi: 'Màn trình diễn pháo hoa ở Sunset Town diễn ra khi nào?',
  },
  cable: {
    en: 'How long is the Hon Thom cable car?',
    ko: '혼똠섬 케이블카는 얼마나 긴가요?',
    zh: '香岛缆车有多长？',
    ru: 'Какова длина канатной дороги на Хон Тхом?',
    ja: 'ホントム島ケーブルカーの長さは？',
    hi: 'होन थॉम केबल कार कितनी लंबी है?',
    vi: 'Tuyến cáp treo Hòn Thơm dài bao nhiêu?',
  },
  bridge: {
    en: 'What is Kiss Bridge in Sunset Town?',
    ko: '선셋타운 키스브릿지는 어떤 곳인가요?',
    zh: '日落小镇的亲吻桥是什么？',
    ru: 'Что такое Мост поцелуев в Сансет Тауне?',
    ja: 'サンセットタウンのキスブリッジとは？',
    hi: 'सनसेट टाउन का किस ब्रिज क्या है?',
    vi: 'Cầu Hôn (Kiss Bridge) ở Sunset Town là gì?',
  },
}

/** Hard-limit a meta description to ~155 chars on a word/char boundary. */
export function clip(text: string, max = 155): string {
  const t = (text || '').replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  return t.slice(0, max - 1).replace(/[\s,.;:、，。]+\S*$/, '') + '…'
}

/** Ensure the keyword appears in a description. */
export function withKeyword(desc: string, locale: Locale, max = 155): string {
  const kw = sunsetKeyword(locale)
  const d = (desc || '').trim()
  if (d.includes(kw)) return clip(d, max)
  return clip(`${kw} – ${d}`, max)
}

export const ZONE_TITLE: Record<'sunset-town' | 'khem-beach', L> = {
  'sunset-town': {
    en: 'Sunset Town Phu Quoc Guide – Kiss Bridge, Fireworks, Dining | My Phu Quoc',
    ko: '푸꾸옥 선셋타운 가이드 – 키스브릿지·불꽃쇼·맛집 | 마이푸꾸옥',
    zh: '富国岛日落小镇指南 – 亲吻桥·烟花·美食 | My Phu Quoc',
    ru: 'Сансет Таун Фукуок – Мост поцелуев, салют, кафе | My Phu Quoc',
    ja: 'フーコック サンセットタウン案内 – キスブリッジ・花火 | My Phu Quoc',
    hi: 'सनसेट टाउन फू क्वोक गाइड – किस ब्रिज, आतिशबाजी | My Phu Quoc',
    vi: 'Cẩm nang Sunset Town Phú Quốc – Cầu Hôn, pháo hoa, ăn uống | My Phu Quoc',
  },
  'khem-beach': {
    en: 'Khem Beach Phu Quoc Guide – Resorts, Beach & Dining | My Phu Quoc',
    ko: '푸꾸옥 켐비치 가이드 – 리조트·해변·맛집 | 마이푸꾸옥',
    zh: '富国岛Khem海滩指南 – 度假村·海滩·美食 | My Phu Quoc',
    ru: 'Пляж Кхем Фукуок – курорты, пляж, кафе | My Phu Quoc',
    ja: 'フーコック ケムビーチ案内 – リゾート・ビーチ・グルメ | My Phu Quoc',
    hi: 'खेम बीच फू क्वोक गाइड – रिसॉर्ट, बीच, रेस्तरां | My Phu Quoc',
    vi: 'Cẩm nang Khem Beach Phú Quốc – Khu nghỉ dưỡng, bãi biển, ăn uống | My Phu Quoc',
  },
}

export const ZONE_KEYWORD: Record<'sunset-town' | 'khem-beach', L> = {
  'sunset-town': SUNSET_KEYWORD,
  'khem-beach': {
    en: 'Khem Beach Phu Quoc',
    ko: '푸꾸옥 켐비치',
    zh: '富国岛Khem海滩',
    ru: 'Пляж Кхем Фукуок',
    ja: 'フーコック ケムビーチ',
    hi: 'खेम बीच फू क्वोक',
    vi: 'Khem Beach Phú Quốc',
  },
}

/** Generic keyword-led description fallback for pages that have none. */
export function withZoneKeyword(desc: string, slug: 'sunset-town' | 'khem-beach', locale: Locale, max = 155): string {
  const kw = pick(ZONE_KEYWORD[slug], locale)
  const d = (desc || '').trim()
  if (d.includes(kw) || (slug === 'sunset-town' && d.includes('Sunset Town')) || (slug === 'khem-beach' && /Khem|켐비치/.test(d))) return clip(d, max)
  return clip(`${kw} – ${d}`, max)
}

export const HOTELS_TITLE: Record<'sunset-town' | 'khem-beach', L> = {
  'sunset-town': {
    en: 'Sunset Town Phu Quoc Hotels & Resorts – Compare Stays | My Phu Quoc',
    ko: '푸꾸옥 선셋타운 호텔·리조트 비교 | 마이푸꾸옥',
    zh: '富国岛日落小镇酒店与度假村一览 | My Phu Quoc',
    ru: 'Отели и курорты Сансет Таун Фукуок – сравнение | My Phu Quoc',
    ja: 'フーコック サンセットタウンのホテル・リゾート比較 | My Phu Quoc',
    hi: 'सनसेट टाउन फू क्वोक होटल व रिसॉर्ट – तुलना | My Phu Quoc',
    vi: 'Khách sạn & khu nghỉ dưỡng Sunset Town Phú Quốc – So sánh nơi lưu trú | My Phu Quoc',
  },
  'khem-beach': {
    en: 'Khem Beach Phu Quoc Resorts & Hotels – Compare Stays | My Phu Quoc',
    ko: '푸꾸옥 켐비치 리조트·호텔 비교 | 마이푸꾸옥',
    zh: '富国岛Khem海滩度假村与酒店一览 | My Phu Quoc',
    ru: 'Курорты и отели пляжа Кхем Фукуок – сравнение | My Phu Quoc',
    ja: 'フーコック ケムビーチのリゾート・ホテル比較 | My Phu Quoc',
    hi: 'खेम बीच फू क्वोक रिसॉर्ट व होटल – तुलना | My Phu Quoc',
    vi: 'Khu nghỉ dưỡng & khách sạn Khem Beach Phú Quốc – So sánh nơi lưu trú | My Phu Quoc',
  },
}

export const TOUR_TITLE: Record<'buggy' | 'taxi', L> = {
  buggy: {
    en: 'Sunset Town Buggy Tour Phu Quoc – Fixed Courses | My Phu Quoc',
    ko: '푸꾸옥 선셋타운 버기 투어 | 마이푸꾸옥',
    zh: '富国岛日落小镇观光电瓶车游览 | My Phu Quoc',
    ru: 'Багги-тур по Сансет Тауну, Фукуок | My Phu Quoc',
    ja: 'フーコック サンセットタウン バギーツアー | My Phu Quoc',
    hi: 'सनसेट टाउन बग्गी टूर, फू क्वोक | My Phu Quoc',
    vi: 'Tour xe buggy Sunset Town Phú Quốc – Các lộ trình cố định | My Phu Quoc',
  },
  taxi: {
    en: 'Vehicle Tour Phu Quoc – Private Car & Custom Route | My Phu Quoc',
    ko: '푸꾸옥 차량 투어 – 전용 차량·맞춤 코스 | 마이푸꾸옥',
    zh: '富国岛出租车包车游览 | My Phu Quoc',
    ru: 'Тур на такси по Фукуоку | My Phu Quoc',
    ja: 'フーコック タクシーツアー | My Phu Quoc',
    hi: 'फू क्वोक टैक्सी टूर | My Phu Quoc',
    vi: 'Tour xe riêng Phú Quốc – Xe riêng & lộ trình tùy chỉnh | My Phu Quoc',
  },
}

/** Directory list title: "{category} in Sunset Town Phu Quoc & Khem Beach | My Phu Quoc" per locale. */
export function directoryTitle(label: string, locale: Locale): string {
  switch (locale) {
    case 'ko': return `푸꾸옥 선셋타운·켐비치 ${label} | 마이푸꾸옥`
    case 'zh': return `富国岛日落小镇·Khem海滩${label} | My Phu Quoc`
    case 'ru': return `${label}: Сансет Таун и Кхем, Фукуок | My Phu Quoc`
    case 'ja': return `フーコック サンセットタウン・ケムビーチの${label} | My Phu Quoc`
    case 'hi': return `${label}: सनसेट टाउन और खेम बीच, फू क्वोक | My Phu Quoc`
    case 'vi': return `${label}: Sunset Town và Bãi Khem, Phú Quốc | My Phu Quoc`
    default: return `${label} in Sunset Town Phu Quoc & Khem Beach | My Phu Quoc`
  }
}

export const NEWS_TITLE: L = {
  en: 'Sunset Town Phu Quoc News, Events & Local Guides | My Phu Quoc',
  ko: '푸꾸옥 선셋타운 뉴스·생활 가이드 | 마이푸꾸옥',
  zh: '富国岛日落小镇新闻与生活指南 | My Phu Quoc',
  ru: 'Сансет Таун Фукуок: новости и гиды | My Phu Quoc',
  ja: 'フーコック サンセットタウン ニュース・ガイド | My Phu Quoc',
  hi: 'सनसेट टाउन फू क्वोक समाचार व गाइड | My Phu Quoc',
  vi: 'Tin tức, sự kiện & cẩm nang địa phương Sunset Town Phú Quốc | My Phu Quoc',
}

export const ACTIVITIES_TITLE: L = {
  en: 'Phu Quoc South Activities & Tours with Prices: Island Hopping, Yachts, Cable Car | My Phu Quoc',
  ko: '푸꾸옥 남부 액티비티·투어 가격 비교: 호핑투어·요트·케이블카 | 마이푸꾸옥',
  zh: '富国岛南部活动与行程价格比较：跳岛游·游艇·跨海缆车 | My Phu Quoc',
  ru: 'Экскурсии и развлечения на юге Фукуока с ценами: острова, яхты, канатная дорога | My Phu Quoc',
  ja: 'フーコック南部アクティビティ・ツアー料金比較：ホッピング・ヨット・ケーブルカー | My Phu Quoc',
  hi: 'दक्षिण फू क्वोक गतिविधियाँ और टूर कीमतें: आइलैंड हॉपिंग, यॉट, केबल कार | My Phu Quoc',
  vi: 'Hoạt động & Tour Nam Phú Quốc kèm giá: Tour đảo, du thuyền, cáp treo | My Phu Quoc',
}

export const ACTIVITIES_DESCRIPTION: L = {
  en: 'Compare Sunset Town Phu Quoc & south island activities with VND prices: 3-island & 4-island hopping, private yachts, Hon Thom cable car and fishing.',
  ko: '푸꾸옥 선셋타운·남부 액티비티와 투어 VND 공시가 비교: 남부 3섬·4섬 호핑투어, 프라이빗 요트, 혼똠섬 케이블카, 낚시 투어 안내.',
  zh: '富国岛日落小镇及南部活动与行程越南盾价格比较：3岛·4岛跳岛浮潜、私人游艇、香岛跨海缆车与海钓体验。',
  ru: 'Сансет Таун Фукуок и южные экскурсии с ценами в VND: снорклинг на 3–4 островах, аренда яхт, канатная дорога на Хон Тхом и рыбалка.',
  ja: 'フーコック サンセットタウン・南部のアクティビティ料金比較（VND）：3島・4島ホッピング、貸切ヨット、ホントム島ケーブルカー、釣りツアー。',
  hi: 'सनसेट टाउन फू क्वोक और दक्षिण द्वीप की गतिविधियाँ VND कीमतों के साथ: 3-4 द्वीप हॉपिंग, प्राइवेट यॉट, हॉन थॉम केबल कार और फ़िशिंग टूर।',
  vi: 'So sánh giá VND các hoạt động và tour tại Sunset Town Phú Quốc: tour 3-4 đảo, du thuyền riêng, cáp treo Hòn Thơm và câu cá.',
}

export const EMERGENCY_TITLE: L = {
  en: 'Sunset Town Phu Quoc Hospitals, Pharmacies & Emergency Contacts | My Phu Quoc',
  ko: '푸꾸옥 선셋타운 병원·약국·응급 연락처 안내 | 마이푸꾸옥',
  zh: '富国岛日落小镇医院·药房·紧急联系方式指南 | My Phu Quoc',
  ru: 'Больницы, аптеки и экстренные контакты в Сансет Таун Фукуок | My Phu Quoc',
  ja: 'フーコック サンセットタウンの病院・薬局・緊急連絡先案内 | My Phu Quoc',
  hi: 'सनसेट टाउन फू क्वोक अस्पताल, फ़ार्मेसी और आपातकालीन संपर्क | My Phu Quoc',
  vi: 'Bệnh viện, nhà thuốc & liên hệ khẩn cấp tại Sunset Town Phú Quốc | My Phu Quoc',
}

export const EMERGENCY_DESCRIPTION: L = {
  en: 'Sunset Town Phu Quoc & An Thoi emergency guide: 115 ambulance, 113 police, 114 fire, nearby hospitals, clinics, pharmacies, phone numbers and map pins.',
  ko: '푸꾸옥 선셋타운·안터이 병원·의원·약국 위치와 전화번호, 베트남 응급번호(115 구급·113 경찰·114 소방) 및 푸꾸옥 주요 병원 안내.',
  zh: '富国岛日落小镇与安泰医院、诊所、药房地址和电话，以及越南紧急号码（115急救·113报警·114火警）与主要医院信息。',
  ru: 'Сансет Таун Фукуок и Ан Тхой: экстренные номера (115 скорая, 113 полиция, 114 пожарная), ближайшие больницы, клиники, аптеки и контакты.',
  ja: 'フーコック サンセットタウン・アントイの病院・クリニック・薬局の場所と電話番号、ベトナム緊急番号（115救急・113警察・114消防）案内。',
  hi: 'सनसेट टाउन फू क्वोक व आन थोई के अस्पताल, क्लिनिक, फ़ार्मेसी और वियतनाम आपातकालीन नंबर (115 एम्बुलेंस, 113 पुलिस, 114 फायर) की जानकारी।',
  vi: 'Hướng dẫn khẩn cấp tại Sunset Town Phú Quốc & An Thới: số 115 cấp cứu, 113 công an, 114 cứu hỏa, bệnh viện, phòng khám và nhà thuốc gần nhất.',
}

/** Keep the real description first and append the keyword if it is missing (total <= max). */
export function withKeywordSuffix(desc: string, keyword: string, max = 155): string {
  const d = (desc || '').replace(/\s+/g, ' ').trim()
  if (!d) return clip(keyword, max)
  if (d.includes(keyword)) return clip(d, max)
  const suffix = ` – ${keyword}`
  if (d.length + suffix.length <= max) return d + suffix
  return clip(d, max - suffix.length) + suffix
}

/** "{name} – {category} in Sunset Town Phu Quoc | My Phu Quoc" per locale. */
export function businessTitle(name: string, category: string, locale: Locale, isKhem: boolean): string {
  const place = isKhem ? pick(ZONE_KEYWORD['khem-beach'], locale) : pick(SUNSET_KEYWORD, locale)
  // 업체명에 이미 지역명(선셋타운·켐비치)이 들어 있으면 반복하지 않는다.
  if (/sunset\s*town|선셋\s*타운|khem|켐\s*비치|bãi khem/i.test(name)) {
    const brand = locale === 'ko' ? '마이푸꾸옥' : 'My Phu Quoc'
    return `${name} – ${category} | ${brand}`
  }
  switch (locale) {
    case 'ko': return `${name} – ${place} ${category} | 마이푸꾸옥`
    case 'zh': return `${name} – ${place}${category} | My Phu Quoc`
    case 'ru': return `${name} – ${category}, ${place} | My Phu Quoc`
    case 'ja': return `${name} – ${place}の${category} | My Phu Quoc`
    case 'hi': return `${name} – ${place} में ${category} | My Phu Quoc`
    case 'vi': return `${name} – ${category}, ${place} | My Phu Quoc`
    default: return `${name} – ${category} in ${place} | My Phu Quoc`
  }
}
