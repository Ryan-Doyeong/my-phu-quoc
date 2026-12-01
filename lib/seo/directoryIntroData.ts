import type { DirectoryCategory } from '@/lib/directory'
import type { Locale } from '@/lib/i18n/config'

export interface DirectoryIntroLink {
  label: string
  barePath: string
}

export interface DirectoryFaqItem {
  q: string
  a: string
}

export interface DirectorySeoContent {
  eyebrow: string
  heading: string
  paragraphs: string[]
  links: DirectoryIntroLink[]
  faqHeading: string
  faqs: DirectoryFaqItem[]
}

const DINING_KO: DirectorySeoContent = {
  eyebrow: 'SUNSET TOWN DINING GUIDE',
  heading: '푸꾸옥 선셋타운 식당가 구역과 맛집 고르는 팁',
  paragraphs: [
    '선셋타운 식당가는 크게 네 권역으로 나뉩니다. 혼똔 케이블카 탑승장 인근 베니스 거리(Venice)에는 쌀국수와 해산물 매장이 모여 있고, 바다를 마주한 아말피(Amalfi)·포지타노(Positano) 거리는 일몰과 저녁 분위기를 즐기기 좋은 식당과 다이닝 펍이 많습니다. 단체 좌석이 넉넉한 대형 홀은 뉴 대로(New Blvd)·뉴 거리(New St) 쪽에, 가벼운 길거리 먹거리와 구이 부스는 부이페스트 야시장(VUI-Fest) 해안 산책로에 자리합니다.',
    '저장소 실측 메뉴판(Grade A·B)과 예상 가격대(Grade C) 기준 선셋타운 식사 참고 범위는 베트남 요리 40,000~499,000 VND(예: 포틴 푸꾸옥 쌀국수 75,000₫~), 해산물 30,000~790,000 VND(활해산물 싯가 별도), 한식 100,000~450,000 VND(예: 선셋분식 김밥 100,000₫), 가족·캐주얼 양식 85,000~690,000 VND(예: 메디테란 피자 219,000₫~)입니다.',
    '식당을 고를 때는 메뉴판 하단의 부가세(VAT)·서비스료 포함 여부를 먼저 확인하세요(예: 메디테란은 세금·서비스료 포함, 케이브맨 스모크 립은 음식 8%·주류 10% 부가세 별도 가능). 저녁 공연을 함께 볼 계획이라면 심포니 오브 더 씨(19:45) 전 18:00~19:30에 이른 저녁을 먹거나, 두 공연 사이 20:10~21:00 간격을 활용하면 동선이 편합니다.',
  ],
  links: [
    { label: '선셋타운 완벽 가이드(필러)', barePath: '/zones/sunset-town' },
    { label: '푸꾸옥 선셋타운 맛집 추천 12곳', barePath: '/news/sunset-town-best-restaurants' },
    { label: '선셋타운 불꽃놀이·공연 시간표', barePath: '/sunset-town-shows' },
    { label: '푸꾸옥 환전·ATM 가이드', barePath: '/news/sunset-town-money-exchange-atm' },
  ],
  faqHeading: '선셋타운 식당 자주 묻는 질문',
  faqs: [
    {
      q: '선셋타운 식당 가격대에 세금이나 서비스료가 포함되나요?',
      a: '매장마다 다릅니다. 메디테란 선셋타운처럼 세금·서비스료 포함 가격을 표기하는 곳이 있는 반면, 케이브맨 스모크 립처럼 음식 부가세 8%·주류 10%가 별도로 붙을 수 있는 매장도 있으므로 주문 전 메뉴판 하단을 확인하세요.',
    },
    {
      q: '야시장이나 작은 식당에서도 카드로 결제할 수 있나요?',
      a: '실내 대형 식당과 주요 레스토랑은 Visa·Mastercard 결제가 가능하지만, 부이페스트 야시장 노점과 소규모 식당은 VND 현금 결제가 기본입니다. 소규모 업소는 2~3%(일부 2~4%) 카드 수수료를 붙일 수 있어 현금을 함께 준비하는 편이 안전합니다.',
    },
    {
      q: '저녁 공연과 불꽃놀이를 보려면 저녁 식사는 몇 시가 좋나요?',
      a: '심포니 오브 더 씨가 19:45~20:10, 키스 오브 더 씨가 21:00 시작(매주 화요일 휴연, 2026-11-07 공식 확인)입니다. 18:00~19:30에 이른 저녁을 마치거나, 20:10~21:00 사이 약 50분 간격에 간편 식사를 하는 일정이 가장 무난합니다.',
    },
  ],
}

const DINING_EN: DirectorySeoContent = {
  eyebrow: 'SUNSET TOWN DINING GUIDE',
  heading: 'Sunset Town Dining Districts & Tips for Choosing Restaurants',
  paragraphs: [
    'Restaurants in Sunset Town cluster into four easy-to-navigate areas: Venice Street near the Hon Thom Cable Car station for pho and seafood stops, sea-facing Amalfi and Positano streets for sunset terraces and grills, New Boulevard and New Street for spacious dining halls, and VUI-Fest Night Market along the promenade for casual open-air stalls.',
    'Based on My Phu Quoc verified menus (Grade A/B) and estimated ranges (Grade C), typical reference ranges are 40,000–499,000 VND for Vietnamese cuisine (e.g., Phở Thìn Phú Quốc beef pho from 75,000₫), 30,000–790,000 VND for seafood (live seafood at market price), 100,000–450,000 VND for Korean dining (e.g., Sunset Bunsik gimbap 100,000₫), and 85,000–690,000 VND for family casual dining (e.g., MEDITERRAN pizza from 219,000₫).',
    'Before ordering, check the menu footer for VAT and service charge rules (MEDITERRAN includes tax and service, whereas Caveman Smoked Ribs may add 8% food VAT and 10% alcohol VAT) and confirm live seafood weight. To pair dinner smoothly with evening shows, eat early between 18:00 and 19:30 or grab a quick bite during the 20:10–21:00 break between shows.',
  ],
  links: [
    { label: 'Complete Sunset Town Guide', barePath: '/zones/sunset-town' },
    { label: '12 Sunset Town Restaurants Guide', barePath: '/news/sunset-town-best-restaurants' },
    { label: 'Fireworks & Show Schedule', barePath: '/sunset-town-shows' },
    { label: 'Money Exchange & ATM Guide', barePath: '/news/sunset-town-money-exchange-atm' },
  ],
  faqHeading: 'Sunset Town Dining FAQ',
  faqs: [
    {
      q: 'Do Sunset Town restaurant prices include tax and service charges?',
      a: 'Policies vary by venue. Some restaurants such as MEDITERRAN Sunset Town include tax and service charges in listed prices, while others like Caveman Smoked Ribs may add 8% food VAT and 10% alcohol VAT. Check the menu footer before ordering.',
    },
    {
      q: 'Can I pay by credit card at Sunset Town restaurants and night market stalls?',
      a: 'Larger sit-down restaurants widely accept Visa and Mastercard, while VUI-Fest night market stalls and small eateries require VND cash. Some smaller venues add a 2–4% card surcharge, and you should always select VND rather than DCC on card terminals.',
    },
    {
      q: 'What is the best time to eat dinner before the Sunset Town evening shows?',
      a: 'Symphony of the Sea runs 19:45–20:10 daily and Kiss of the Sea starts at 21:00 (closed Tuesdays, verified 2026-11-07). Dining from 18:00 to 19:30 or grabbing a casual meal during the 50-minute interval from 20:10 to 21:00 works smoothly.',
    },
  ],
}

const BARS_KO: DirectorySeoContent = {
  eyebrow: 'SUNSET TOWN CAFES & BARS GUIDE',
  heading: '선셋타운 카페·바 구역 안내와 이용 팁',
  paragraphs: [
    '선셋타운의 카페와 바는 시간대와 목적에 따라 구역을 나눠 고르면 편리합니다. 낮 시간 더위를 피할 커피·베이커리·디저트 매장은 케이블카 안터이역(하이랜드 커피)과 베니스·밀란·포지타노 거리에 밀집해 있으며, 해 질 녘 칵테일과 야경 감상용 라운지·루프탑 바는 아말피 해안(라 페스타 일 살로네·루나 포크·타임즈 코너 스카이 바·씨엘로 루프탑 바)과 부이페스트 야시장(지온 바) 쪽에 집중되어 있습니다. 낮에 해변 분위기의 비치 펍을 찾는다면 차량 약 10분 거리의 켐비치 구역 필터를 함께 확인해 보세요.',
    '저장소 메뉴 레지스트리 기준 일반 로컬·체인 카페와 베이커리·디저트 매장의 음료·디저트 가격대는 대략 29,000~110,000 VND 범위(예: 하이랜드 커피 29,000~65,000 VND, 메종 카이저 65,000~110,000 VND)이며, 커피 워크숍·스페셜티 체험 메뉴는 220,000~450,000 VND까지 확인됩니다. 바·호텔 라운지 주류 및 시그니처 메뉴는 지온 바 130,000~140,000 VND, 루나 포크 260,000~280,000 VND, 일 살로네 120,000~750,000 VND, 씨엘로 루프탑 바 250,000~1,900,000 VND 범위로 매장 성격에 따라 차이가 큽니다.',
    '선셋타운은 낮 동안 영업하지 않는 업소가 섞여 있을 수 있어 낮에는 에어컨이 있는 카페를, 17:00 이후에는 일몰과 불꽃놀이(19:45·21:00 공연 기준) 시간대에 맞춰 해안·루프탑 바를 방문하는 동선이 실속 있습니다. 호텔 내 라운지와 바는 세금·봉사료 표기와 드레스·좌석 조건을 입장 전 확인하세요.',
  ],
  links: [
    { label: '선셋타운 완벽 가이드(필러)', barePath: '/zones/sunset-town' },
    { label: '푸꾸옥 선셋타운 맛집 추천 12곳', barePath: '/news/sunset-town-best-restaurants' },
    { label: '선셋타운 식당 전체 보기', barePath: '/directory/dining' },
    { label: '선셋타운 불꽃놀이·공연 시간표', barePath: '/sunset-town-shows' },
  ],
  faqHeading: '선셋타운 카페·바 자주 묻는 질문',
  faqs: [
    {
      q: '선셋타운 카페 음료와 바 칵테일 가격대는 어느 정도인가요?',
      a: '마이푸꾸옥 등록 메뉴 데이터 기준 일반 카페·디저트 음료는 약 29,000~110,000 VND 수준이며, 바·호텔 라운지는 지온 바 130,000~140,000 VND부터 루나 포크 260,000~280,000 VND, 일 살로네·씨엘로 루프탑 바의 프리미엄 메뉴까지 매장 등급에 따라 폭이 넓습니다.',
    },
    {
      q: '선셋타운 카페나 바에서 불꽃놀이 시간대에 맞춰 방문하려면 언제가 좋나요?',
      a: '심포니 오브 더 씨는 매일 19:45~20:10, 키스 오브 더 씨는 21:00 시작(화요일 휴연, 2026-11-07 공식 확인)입니다. 일몰을 함께 보려면 17:00~18:00 사이에, 공연 사이 휴식이나 애프터 드링크라면 20:10 이후 방문하는 일정이 무난합니다.',
    },
    {
      q: '켐비치 비치 펍과 선셋타운 바는 같은 페이지에서 볼 수 있나요?',
      a: '네, 아래 구역 필터에서 선셋타운과 켐비치를 전환해 함께 비교할 수 있습니다. 두 구역 간 이동은 택시 또는 그랩으로 차량 약 10분 소요됩니다.',
    },
  ],
}

const BARS_EN: DirectorySeoContent = {
  eyebrow: 'SUNSET TOWN CAFES & BARS GUIDE',
  heading: 'Sunset Town Cafes & Bars: Neighborhoods & Tips',
  paragraphs: [
    'Cafes and bars in Sunset Town split naturally by time of day. For daytime air-conditioned coffee, matcha, and pastries, check An Thoi Cable Car Station (Highlands Coffee) and Venice, Milan, and Positano streets (Maison Kayser, Cafe Juliet, and local specialty cafes). For sunset cocktails and night views, head to Amalfi coastal lounges and rooftop bars (iL Salone, Luna Folk, Times Corner Sky Bar, and Cielo) or VUI-Fest Bazaar (Giòn Bar). You can also switch the zone filter below to browse beach pubs at Khem Beach, about 10 minutes away by car.',
    'According to My Phu Quoc menu registry data, standard coffee shops and dessert cafes generally range from 29,000 to 110,000 VND (such as Highlands Coffee 29,000–65,000 VND and Maison Kayser 65,000–110,000 VND), with specialty coffee workshops reaching 220,000–450,000 VND. Bars and hotel lounges span wider tiers, from 130,000–140,000 VND at Giòn Bar and 260,000–280,000 VND at Luna Folk to 120,000–750,000 VND at iL Salone and 250,000–1,900,000 VND at Cielo Rooftop Bar.',
    'Because Sunset Town is quieter during midday hours, visiting an indoor cafe in the afternoon and moving to a sea-facing or rooftop bar around 17:00–18:00 pairs nicely with sunset and the 19:45 or 21:00 evening shows. Always confirm seating terms and tax/service charges at hotel lounges before ordering.',
  ],
  links: [
    { label: 'Complete Sunset Town Guide', barePath: '/zones/sunset-town' },
    { label: '12 Sunset Town Restaurants Guide', barePath: '/news/sunset-town-best-restaurants' },
    { label: 'Browse All Dining Listings', barePath: '/directory/dining' },
    { label: 'Fireworks & Show Schedule', barePath: '/sunset-town-shows' },
  ],
  faqHeading: 'Sunset Town Cafes & Bars FAQ',
  faqs: [
    {
      q: 'What are typical prices at cafes and bars in Sunset Town?',
      a: 'Based on our menu registry, most coffee and pastry cafes fall in the 29,000–110,000 VND range, while bars and hotel lounges range from 130,000–140,000 VND (Giòn Bar) and 260,000–280,000 VND (Luna Folk) up to higher-tier menus at iL Salone and Cielo Rooftop Bar.',
    },
    {
      q: 'When should I visit a bar in Sunset Town to match sunset and fireworks?',
      a: 'Symphony of the Sea runs daily 19:45–20:10 and Kiss of the Sea starts at 21:00 (closed Tuesdays, verified 2026-11-07). Arriving around 17:00–18:00 catches sunset views, while 20:10 onward works well for drinks between or after shows.',
    },
    {
      q: 'Can I compare Sunset Town bars with Khem Beach beach pubs here?',
      a: 'Yes. Use the zone filter below to switch between Sunset Town and Khem Beach listings. The two areas are roughly 10 minutes apart by taxi or Grab.',
    },
  ],
}

export function getDirectorySeoContent(
  category: DirectoryCategory,
  locale: Locale
): DirectorySeoContent | null {
  if (category === 'dining') {
    if (locale === 'ko') return DINING_KO
    if (locale === 'en') return DINING_EN
  }
  if (category === 'bars') {
    if (locale === 'ko') return BARS_KO
    if (locale === 'en') return BARS_EN
  }
  return null
}
