import type { Locale } from '@/lib/i18n/config'

export interface PillarLinkItem {
  label: string
  barePath: string
}

export interface PillarSection {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
  links: PillarLinkItem[]
}

export interface PillarFaqItem {
  q: string
  a: string
}

export interface SunsetTownPillarContent {
  eyebrow: string
  introTitle: string
  introNote: string
  tocTitle: string
  relatedLinksLabel: string
  sections: PillarSection[]
  faqHeading: string
  faqs: PillarFaqItem[]
}

export const SUNSET_TOWN_SEO: Partial<Record<Locale, { title: string; description: string }>> = {
  ko: {
    title: '푸꾸옥 선셋타운 완벽 가이드: 불꽃놀이 시간·키스브릿지·케이블카·맛집·숙소 | 마이푸꾸옥',
    description:
      '푸꾸옥 선셋타운 완벽 가이드: 불꽃놀이·공연 시간(19:30·21:00), 키스브릿지, 혼똔 케이블카 요금·운행시간, 맛집 12곳, 숙소, 환전·ATM, 부이페스트 야시장과 반나절·하루 동선 총정리.',
  },
  en: {
    title: 'Sunset Town Phu Quoc Guide: Fireworks Time, Kiss Bridge, Cable Car, Food & Hotels',
    description:
      'Complete Sunset Town Phu Quoc guide: fireworks and show times (19:30 & 21:00), Kiss Bridge, Hon Thom Cable Car tickets and hours, dining, hotels, exchange and ATMs, VUI-Fest night market, and itineraries.',
  },
}

const KO_PILLAR: SunsetTownPillarContent = {
  eyebrow: 'SUNSET TOWN COMPLETE GUIDE · 2026-12 기준',
  introTitle: '선셋타운 여행 전 한 번에 보는 핵심 정보',
  introNote:
    '이 가이드는 마이푸꾸옥에 축적된 공식 안내(2026-11~12 확인), 현장 메뉴판 실측 데이터, 그리고 실제 여행자 후기를 바탕으로 정리했습니다. 운영 시간과 요금은 시즌과 기상 상황에 따라 바뀔 수 있으므로 방문 전 공식 채널에서 최종 확인하세요.',
  tocTitle: '목차 바로가기',
  relatedLinksLabel: '관련 상세 가이드',
  sections: [
    {
      id: 'location-access',
      heading: '선셋타운은 어디인가·가는 법(공항에서)',
      paragraphs: [
        '선셋타운(Thị trấn Hoàng Hôn)은 베트남 푸꾸옥 남부 안터이(An Thới) 해안에 조성된 지중해풍 해안 타운입니다. 켐비치(Bãi Khem)와 함께 푸꾸옥 남부 여행의 양대 거점을 이루며, 켐비치 리조트 단지와는 차량으로 약 10분 거리입니다. 반대로 사파리와 테마파크가 있는 북부(그랜드월드·빈원더스)와는 차로 약 1시간 30분 떨어져 있어 숙소와 일정을 권역별로 묶어 잡는 것이 이동 피로를 줄이는 핵심입니다.',
        '푸꾸옥 국제공항(PQC)에서 선셋타운 안터이역까지 거리는 약 20km이며, 차량으로 20~35분 정도 걸립니다(선 파라다이스 랜드 공식 가이드 기준 25~35분, 현지 안내 기준 20~30분). 저녁 공연 시작 전후에는 진입 도로가 다소 붐빌 수 있어 30분 안팎으로 여유를 잡는 편이 안전합니다.',
        '공항에서 선셋타운으로 바로 연결되는 직행 VinBus는 없습니다. VinBus 17·19·20번 노선은 공항과 즈엉동, 북부 그랜드월드 방면 위주로 운행하며, 선월드 혼똔 무료 셔틀버스(0 VND) 역시 공항 직행이 아니라 즈엉동과 롱비치 리조트 일대를 거쳐 선셋타운으로 들어오는 노선입니다. 따라서 공항 도착 후 바로 이동하려면 그랩(Grab)·Xanh SM·일반 택시(현지 안내 기준 편도 약 250,000~350,000 VND) 또는 사전 예약 공항 픽업 차량(마이푸꾸옥 게시 고정 요금 기준 4인승 300,000 VND, 7인승 410,000 VND, 16인승 760,000 VND)을 이용하는 것이 가장 확실합니다.',
      ],
      bullets: [
        '공항→선셋타운 거리·시간: 약 20km / 차량 20~35분 (직행 버스 없음)',
        '이동 수단: 그랩·Xanh SM·택시(약 250,000~350,000 VND) 또는 사전 픽업(4인승 300,000 VND~)',
        '선셋타운 내부 거리 산책과 주요 해안 산책로는 무료로 개방됩니다.',
      ],
      links: [
        { label: '푸꾸옥 공항에서 선셋타운 가는 법 상세 가이드', barePath: '/news/phu-quoc-airport-to-sunset-town' },
        { label: '선셋타운 12대 명소 인터랙티브 지도', barePath: '/map' },
        { label: '선셋타운 갈 만한가? 실제 여행자 후기 분석', barePath: '/news/phu-quoc-sunset-town-worth-visiting-review-guide' },
      ],
    },
    {
      id: 'fireworks-shows',
      heading: '불꽃놀이·공연 시간',
      paragraphs: [
        '선셋타운을 저녁에 방문해야 하는 가장 큰 이유는 바다 위에서 펼쳐지는 두 가지 야간 공연과 불꽃놀이입니다. 2026-11-07 공식 안내 기준으로 첫 번째 공연인 심포니 오브 더 씨(Symphony of the Sea)는 선셋 비치 관람석에서 매일 19:30~20:10에 진행됩니다. 이어서 멀티미디어 공연과 해상 불꽃놀이 피날레가 결합된 키스 오브 더 씨(Kiss of the Sea)가 21:00에 시작합니다(시설 안내 기준 21:00~21:30, 약 21:25경 해상 불꽃놀이 피날레).',
        '두 공연 사이에는 약 50분의 간격(20:10~21:00)이 있어 한 저녁에 두 쇼를 모두 관람하거나, 중간 시간에 가볍게 저녁 식사와 부이페스트 야시장 산책을 끼워 넣기 좋습니다. 다만 키스 오브 더 씨는 매주 화요일 정기 휴연(공식 확인 기준)이므로 화요일 일정을 잡을 때는 반드시 날짜별 운영 여부를 확인해야 합니다.',
        '공연 티켓 기준 가격은 공식 안내상 심포니 오브 더 씨 예매 포털 온라인가 640,000 VND(정가 660,000 VND, 2026-11-06 확인), 키스 오브 더 씨 단품 950,000 VND(현장 정가 1,000,000 VND, 신장 100cm 미만 무료) 수준입니다. 여행자 후기에서는 공연 시작 30분 전 미리 도착해 자리를 잡고, 소리나 조명에 민감하다면 맨 앞줄보다 중후반 중앙 약간 측면 좌석을 선택하는 팁이 반복적으로 언급됩니다. 공연 직후에는 택시·그랩 호출이 몰릴 수 있어 숙소 복귀 차량을 미리 조율해 두는 편이 수월합니다.',
      ],
      bullets: [
        '심포니 오브 더 씨: 매일 19:30~20:10 (선셋 비치 관람석, 2026-11-07 공식 확인)',
        '키스 오브 더 씨: 21:00 시작·불꽃놀이 포함 (매주 화요일 휴연, 2026-11-07 공식 확인)',
        '공연 시간은 시즌·운영상 변경될 수 있으므로 방문 당일 Sun World 공식 예매처에서 재확인하세요.',
      ],
      links: [
        { label: '선셋타운 불꽃놀이·공연 시간표 허브', barePath: '/sunset-town-shows' },
        { label: '키스 오브 더 씨 불꽃쇼 관람 팁 & 동선', barePath: '/news/kiss-of-the-sea-fireworks-viewing-tips' },
      ],
    },
    {
      id: 'kiss-bridge',
      heading: '키스브릿지',
      paragraphs: [
        '키스브릿지(Cầu Hôn)는 선셋타운 해안 위로 뻗은 두 다리 끝단이 약 30cm 간격을 두고 마주 서도록 설계된 상징적인 보행교입니다. 선셋타운 거리 자체는 무료로 걸을 수 있지만, 키스브릿지 상부 데크에 입장하려면 유료 티켓이 필요하며 신장 100cm 미만 어린이는 무료입니다.',
        '단독 입장료는 2026년 공개 출처마다 시간대·권종 기준이 다르게 안내됩니다. 선월드 공식 예매 사이트에서는 2026-12-19 기준 100,000 VND부터 판매되고 있습니다. 그 밖에 Pullman 푸꾸옥(2026-10)은 16:00 이전·19:00 이후 50,000 VND, 16:00~19:00 일몰 시간대 100,000 VND로, 2026년 5월 Sun World 공식 가이드에서는 성인(140cm 이상) 200,000 VND·어린이(100~140cm) 150,000 VND, Sun Paradise Land 가이드에서는 일반 약 100,000 VND 및 일몰·공연 특화권 약 660,000 VND로 안내된 바 있습니다. 또한 Kiss of the Sea 쇼 티켓이나 혼똔 케이블카 당일 티켓에 키스브릿지 입장이 증정·포함되는 프로모션이 운영되므로, 이미 쇼나 케이블카를 예매할 계획이라면 단독권을 중복 구매하기 전에 포함 혜택을 먼저 확인하세요.',
        '운영 시간은 매일 07:00~23:00이며 화요일에도 다리 자체는 정상 개방됩니다. 단, 야간 공연 준비와 안전 통제로 인해 남쪽 날개(South wing)는 20:40~21:45 사이에 일시 폐쇄됩니다(북쪽 날개는 07:00~23:00 개방, Pullman 2026-10 기준). 일몰 사진이 목적이라면 16:30~18:30 사이에 여유 있게 입장하는 것이 가장 안정적입니다.',
      ],
      links: [
        { label: '키스브릿지 입장료 3개 출처 비교 & 통제 시간 가이드', barePath: '/news/kiss-bridge-tickets-opening-hours' },
        { label: '선셋타운 12대 핵심 명소 지도에서 위치 보기', barePath: '/map' },
      ],
    },
    {
      id: 'hon-thom-cable-car',
      heading: '혼똔 케이블카',
      paragraphs: [
        '선월드 혼똔 케이블카는 편도 길이 7,899.9m(약 7.9km)로 세계 최장 3선식 해상 케이블카 기네스 기록을 보유한 남부 대표 액티비티입니다. 탑승장인 안터이역(Ga Ánh Dương)이 선셋타운 단지 내부에 있어 선셋타운 숙소에서 도보로 접근할 수 있으며, 편도 소요 시간은 약 15분입니다.',
        '2026-12 확인 기준 표준 왕복 티켓은 신장 기준으로 성인(140cm 이상) 850,000 VND, 어린이(100~140cm 미만) 700,000 VND, 100cm 미만 무료입니다. 표준권에는 케이블카 왕복뿐 아니라 혼똔섬의 아쿠아토피아 워터파크와 엑조티카 빌리지 입장이 기본 포함됩니다. 워터파크를 제외한 케이블카 단독 저가 티켓은 2026년 공식 요금표에서 별도로 확인되지 않으며, 망고 레스토랑 런치 뷔페를 묶은 콤보는 성인 약 1,150,000 VND·어린이 약 900,000 VND 수준입니다(2026-10 공식 가이드 기준).',
        '일정 계획에서 가장 주의할 점은 점심 운행 중단과 막차 마감입니다. Sun World 공식 홈페이지(2026-12-01 확인) 기준 운행 시간은 09:30~11:30과 13:30~17:00으로, 낮 11:30~13:30에는 2시간 동안 케이블카가 멈춥니다(일부 출처는 오전 09:00 개시 표기). 혼똔섬에서 돌아오는 마지막 하행 탑승 마감은 17:00이며, 섬 내부 엑조티카 공원·해변은 09:30~16:45, 아쿠아토피아는 09:45~16:45까지 운영합니다. 16:00 이후에는 복귀 줄이 길어지기 쉬우므로 15:30~16:15 사이에 하행 탑승을 준비하면 선셋타운 일몰과 저녁 공연까지 매끄럽게 이어집니다.',
      ],
      links: [
        { label: '혼똔 케이블카 2026 요금·점심 중단·막차 총정리', barePath: '/news/hon-thom-cable-car-tickets-hours-2026' },
      ],
    },
    {
      id: 'dining-tips',
      heading: '맛집 고르는 법',
      paragraphs: [
        '마이푸꾸옥 선셋타운 식당 디렉터리에는 해산물, 베트남 요리, 한식, 이탈리안·그리스·양식, 인도 요리 등 50곳의 공개 매장이 등록되어 있습니다. 식당가는 크게 혼똔 케이블카 탑승장 인근 베니스 거리(Venice), 해안 전망이 트인 아말피(Amalfi)·포지타노(Positano) 거리, 단체 홀이 많은 뉴 대로(New Blvd), 그리고 야간 먹거리가 모인 부이페스트 야시장(VUI-Fest) 권역으로 나뉩니다.',
        '가격대는 업종과 메뉴 구성에 따라 폭이 넓습니다. 사이트 실측 데이터와 예상 가격대 기준 베트남 요리·쌀국수 매장은 40,000~499,000 VND(예: 포틴 푸꾸옥 쌀국수 75,000₫~), 해산물 식당은 30,000~790,000 VND(활해산물 싯가 별도, 예: 투안 끼에우 2 고이 까 짝 150,000₫·더 갱스 선셋 해산물 볶음밥 156,600₫), 한식은 100,000~450,000 VND(예: 선셋분식 김밥 100,000₫·김치찌개 160,000₫), 가족·캐주얼 양식은 85,000~690,000 VND(예: 메디테란 피자 219,000₫~289,000₫, 케이브맨 폭립 하프 랙 378,000₫) 범위입니다.',
        '식당을 고를 때는 세 가지를 먼저 확인하세요. 첫째, 메뉴판 하단에 부가세(VAT)와 서비스료가 포함인지 별도인지 확인합니다(메디테란은 세금·서비스료 포함 표기, 케이브맨은 음식 8%·주류 10% 부가세 별도 가능). 둘째, 활해산물은 주문 전 무게와 kg당 단가를 미리 확인합니다. 셋째, 야시장 노점과 소규모 식당은 VND 현금 결제가 기본이며, 저녁 공연을 볼 예정이라면 18:00~19:30 이른 저녁 또는 두 공연 사이 20:10~21:00 시간대에 맞춰 식사 장소를 잡는 것이 편합니다.',
      ],
      links: [
        { label: '푸꾸옥 선셋타운 맛집 추천 12곳 (실측 VND 가격 정리)', barePath: '/news/sunset-town-best-restaurants' },
        { label: '선셋타운·켐비치 식당 전체 디렉터리', barePath: '/directory/dining' },
      ],
    },
    {
      id: 'hotels',
      heading: '숙소',
      paragraphs: [
        '선셋타운은 낮에는 비교적 조용하고 해 질 녘부터 활기가 도는 구조라, 숙소를 어디에 잡느냐에 따라 체감 만족도가 크게 달라집니다. 실제 여행자 후기를 보면 선셋타운 내 바다 전망·발코니 객실에 머문 경우 키스브릿지와 케이블카 탑승장을 도보로 오가고, 객실 발코니에서 야간 불꽃놀이를 편하게 감상했다는 장점이 반복해서 꼽힙니다.',
        '마이푸꾸옥에는 선셋타운 호텔 36곳이 등록되어 있으며, 2026년 11월 아고다 가격 조사 기준 가성비 부티크 호텔은 1박 약 $30~$100대(예: 로마 호텔 약 $30~, 타임즈 코너 소렌토 약 $50~, 더 룸 호텔 약 $60~, 르 보뇌르 약 $70~), 오션뷰·상급 부티크와 리조트급은 약 $150~$300대(예: 베니스 호텔 약 $150~, 라 페스타 푸꾸옥 큐리오 컬렉션 바이 힐튼 약 $300~)까지 선택지가 다양합니다.',
        '만약 낮 시간 백사장 해변 휴양과 수영장 리조트를 중시한다면 차량 10분 거리의 켐비치 리조트(프리미어 레지던스 약 $200~, JW 메리어트 약 $600~, 뉴월드 푸꾸옥 리조트 약 $700~ 등, 2026-11 조사 기준)에 묵으면서 저녁에만 선셋타운으로 이동하는 조합도 인기가 높습니다. 3박 5일 일정이라면 호텔을 세 곳 이상 자주 옮기기보다 북부 1곳 + 남부(선셋타운 또는 켐비치) 1곳, 혹은 남부 연박으로 동선을 단순화하는 편이 후기 만족도가 높습니다.',
      ],
      links: [
        { label: '선셋타운·켐비치 호텔 한눈에 비교하기', barePath: '/hotels' },
        { label: '선셋타운 갈 만한가? 숙박 후기와 체크리스트', barePath: '/news/phu-quoc-sunset-town-worth-visiting-review-guide' },
      ],
    },
    {
      id: 'exchange-atm',
      heading: '환전·ATM',
      paragraphs: [
        '푸꾸옥에서 환전할 때 가장 중요한 기준은 원화(KRW)보다 미국 달러(USD) 또는 트래블 체크카드를 활용하는 것입니다. Vietcombank 2026-12-01 14:17 공식 고시 환율 기준 달러 현찰 매입-매도 스프레드는 약 1.57%(매입 25,690 VND / 매도 26,100 VND)인 반면, 원화 현찰 스프레드는 약 17.05%(현찰 매입 16.93 VND / 매도 20.41 VND)로 차이가 매우 큽니다. 공항 도착장 환전소는 시내 대비 환율이 불리하므로 소액만 처리하고, 본격적인 환전이나 인출은 선셋타운에서 진행하는 편이 유리합니다.',
        '리조트, 국제 호텔, Sun World 테마파크, 대형 마트와 주요 식당은 Visa·Mastercard 결제가 가능하지만, 부이페스트 야시장·노점·소규모 식당은 VND 현금이 필수입니다. 베트남에서는 법적으로 달러 직접 결제가 불가하며, 카드 단말기나 ATM에서 원화·달러(DCC)로 결제하면 추가 환전 손실이 발생하므로 반드시 VND를 선택하세요. 소규모 매장은 2~3%(일부 2~4%) 카드 수수료를 붙일 수 있습니다.',
        '선셋타운 공개 등록 지점으로는 환전소 4곳(머니 익스체인지, EXMoney, G&G, 솔 코지)과 ATM 3곳(BIDV, MB Bank, VietinBank)이 있으며, 켐비치 JW 메리어트 인근에 Vietcombank·BIDV ATM이 있습니다. 해외카드 ATM 수수료는 은행별 공식 공시표가 없어 2026년 교차 자료(Vietcombank 50,000~66,000 VND, BIDV 3% 최소 50,000 VND 또는 50,000~60,000 VND 등)를 참고하되 인출 직전 기기 화면 안내를 반드시 확인하세요.',
      ],
      links: [
        { label: '푸꾸옥 환전 가이드: 원화 vs 달러·ATM 수수료 비교', barePath: '/news/sunset-town-money-exchange-atm' },
        { label: '선셋타운 환전소·ATM 위치 디렉터리', barePath: '/directory/banking' },
      ],
    },
    {
      id: 'night-market-shopping',
      heading: '야시장·쇼핑',
      paragraphs: [
        '부이페스트 야시장(VUI-Fest Bazaar)은 선셋타운 해안 산책로를 따라 조성된 야간 마켓으로, 길거리 해산물 구이·꼬치·음료 부스와 기념품 상점이 모여 있습니다. 심포니 오브 더 씨(20:10경 종료)와 키스 오브 더 씨(21:00 시작) 사이 50분 동안 가볍게 둘러보거나, 21:30 불꽃놀이 종료 후 산책 코스로 묶어 방문하는 여행자가 많습니다.',
        '야시장 노점은 정찰 메뉴판이 없는 품목이 있거나 점포별 가격 편차가 크므로 주문 전 가격을 직접 확인하는 것이 좋습니다. 또한 여행자 후기에 따르면 야시장 방문 시간을 30분만 짧게 잡으면 아쉽다는 의견이 많았고, 우기(5~10월)에는 비가 내릴 경우 앉아서 먹을 자리가 부족할 수 있어 우산과 실내 대체 식당을 함께 염두에 두는 편이 좋습니다.',
        '생수, 간식, 커피·후추·견과류 같은 선물 쇼핑은 선셋타운 내부에 등록된 18곳의 쇼핑·마트 매장을 활용하면 편리합니다. 토니 마트 24시(TONY MART 24h), SSMART 24H 같은 24시간 편의 마트와 베트남 셀렉트(Vietnam Select), 탈라 마트(THALA MART) 등에서 야시장과 가격을 비교해 필요한 물품을 구매할 수 있습니다.',
      ],
      links: [
        { label: '선셋타운 12대 명소 지도에서 부이페스트 위치 확인', barePath: '/map' },
        { label: '선셋타운 식당·야시장 주변 맛집 전체 보기', barePath: '/directory/dining' },
      ],
    },
    {
      id: 'itineraries',
      heading: '반나절·하루 동선',
      paragraphs: [
        '선셋타운은 낮 시간대(특히 한낮 12:00~15:30)에 문을 닫은 상점이 많고 햇볕이 강해 한적한 편입니다. 여행자 후기에서도 낮보다 오후 늦게부터 밤까지 집중하는 일정을 권장합니다. 시간 여유에 따라 아래 두 가지 기본 동선 중 하나를 선택해 일정을 조율해 보세요.',
        '반나절 저녁 집중 동선(약 5~6시간): 16:00~16:30 선셋타운 도착 → 지중해풍 골목과 포토존을 빠르게 둘러보는 약 45분 선셋타운 버기 투어(콜로세움·개선문·드래곤 계단·밀란 스카이 게이트·진주 광장 등) 또는 도보 산책 → 17:15~18:15 키스브릿지 일몰 감상 → 18:15~19:15 해안 식당가 이른 저녁 → 19:30~20:10 심포니 오브 더 씨 → 20:10~20:50 부이페스트 야시장 산책·간식 → 21:00 키스 오브 더 씨 및 불꽃놀이(화요일 휴연 주의).',
        '하루 종일 남부 완전 정복 동선: 09:30~10:30 안터이역에서 혼똔 케이블카 탑승(11:30~13:30 점심 운행 중단 전 이동) → 혼똔섬 아쿠아토피아 워터파크·엑조티카 빌리지·해변 체험 → 15:30~16:15 하행 케이블카 복귀(최종 탑승 마감 17:00 전 여유 이동) → 선셋타운 카페·숙소 휴식 → 17:30 키스브릿지 일몰 → 저녁 식사 후 야간 공연과 불꽃놀이 관람. 물놀이 대신 해변 휴식을 원한다면 오전에 켐비치(차량 10분)에서 쉬고 16:30에 선셋타운으로 넘어오는 조합도 무리가 없습니다.',
      ],
      links: [
        { label: '선셋타운 버기 투어 코스(약 45분) 보기', barePath: '/buggy-tour' },
        { label: '혼똔 케이블카 운행시간·막차 확인', barePath: '/news/hon-thom-cable-car-tickets-hours-2026' },
        { label: '선셋타운 공연 시간표 확인', barePath: '/sunset-town-shows' },
      ],
    },
  ],
  faqHeading: '자주 묻는 질문 (FAQ)',
  faqs: [
    {
      q: '푸꾸옥 선셋타운 입장료는 무료인가요?',
      a: '네, 선셋타운 거리와 해안 산책로 자체는 무료로 입장할 수 있습니다. 다만 키스브릿지 다리 상부 진입, 혼똔 케이블카, 심포니 오브 더 씨 및 키스 오브 더 씨 공연 관람은 각각 별도 유료 티켓(또는 포함 콤보)이 필요합니다.',
    },
    {
      q: '선셋타운 불꽃놀이는 몇 시에 하고 쉬는 날이 있나요?',
      a: '2026-11-07 공식 안내 기준 심포니 오브 더 씨는 매일 19:30~20:10, 불꽃놀이가 포함된 키스 오브 더 씨는 21:00에 시작하며(시설 안내 기준 약 21:25경 해상 불꽃놀이 피날레) 매주 화요일은 휴연입니다. 운영 시간은 변경될 수 있으므로 방문 전 Sun World 공식 예매처에서 확인하세요.',
    },
    {
      q: '푸꾸옥 공항에서 선셋타운까지 직행 버스가 있나요?',
      a: '공항에서 선셋타운으로 바로 가는 직행 VinBus나 무료 셔틀은 없습니다. 거리 약 20km(차량 20~35분) 구간은 그랩·Xanh SM·택시(현지 안내 약 250,000~350,000 VND) 또는 사전 예약 공항 픽업(4인승 300,000 VND~)을 이용해야 합니다.',
    },
    {
      q: '혼똔 케이블카 점심 운행 중단 시간과 막차는 몇 시인가요?',
      a: '2026-12-01 공식 확인 기준 혼똔 케이블카는 09:30~11:30, 13:30~17:00에 운행하며 낮 11:30~13:30에는 2시간 운행을 중단합니다. 혼똔섬에서 안터이역으로 돌아오는 마지막 탑승 마감은 17:00이며, 섬 안 워터파크·놀이시설은 16:45에 마감합니다.',
    },
    {
      q: '화요일에 선셋타운에 가면 키스브릿지나 케이블카도 쉬나요?',
      a: '아니요. 화요일 정기 휴연 대상은 키스 오브 더 씨 야간 공연입니다. 키스브릿지는 화요일에도 매일 07:00~23:00 개방되며, 혼똔 케이블카와 심포니 오브 더 씨 역시 정기 휴무일 없이 매일 운영합니다(기상·점검 시 변동 가능).',
    },
    {
      q: '선셋타운에서 환전할 때 원화와 달러 중 무엇이 유리한가요?',
      a: 'Vietcombank 2026-12-01 14:17 고시 기준 달러 현찰 스프레드는 약 1.57%인 반면 원화 현찰 스프레드는 약 17.05%입니다. 달러 현찰을 준비해 선셋타운 환전소에서 바꾸거나, 트래블 체크카드·Wise로 ATM에서 VND를 인출하는 편이 손실이 훨씬 적습니다.',
    },
    {
      q: '선셋타운과 켐비치는 얼마나 떨어져 있고 어떻게 이동하나요?',
      a: '선셋타운과 켐비치는 차량으로 약 10분 거리입니다. 택시나 그랩으로 이동할 수 있으며, 시간대에 따라 그랩 배차가 지연될 수 있어 공연 직후 이동 시에는 여유를 두거나 사전 차량을 이용하는 편이 안전합니다.',
    },
  ],
}

const EN_PILLAR: SunsetTownPillarContent = {
  eyebrow: 'SUNSET TOWN COMPLETE GUIDE · VERIFIED 2026-12',
  introTitle: 'Everything You Need to Plan Your Sunset Town Visit',
  introNote:
    'This guide compiles official Sun World and Vietcombank information verified in November–December 2026, measured restaurant menus, and real traveler reviews on My Phu Quoc. Schedules and fares may change seasonally, so confirm live details on official channels before visiting.',
  tocTitle: 'Jump to a Section',
  relatedLinksLabel: 'Detailed Guides & Tools',
  sections: [
    {
      id: 'location-access',
      heading: 'Where Is Sunset Town & How to Get There from Phu Quoc Airport',
      paragraphs: [
        'Sunset Town (Thị trấn Hoàng Hôn) is a Mediterranean-inspired coastal district in An Thoi at the southern tip of Phu Quoc Island, Vietnam. Together with Khem Beach—about 10 minutes away by car—it forms the southern hub of the island. By contrast, northern attractions like Grand World and VinWonders sit roughly 1 hour and 30 minutes away by car, so grouping southern sights around Sunset Town saves substantial travel time.',
        'Phu Quoc International Airport (PQC) is approximately 20 km from An Thoi Station in Sunset Town, and the drive takes around 20 to 35 minutes depending on traffic (25–35 minutes per the Sun Paradise Land official guide; 20–30 minutes per local notes). There is no direct VinBus from the airport to Sunset Town—VinBus routes 17, 19, and 20 serve the airport, Duong Dong, and northern Phu Quoc—and the free Sun World shuttle links Duong Dong and Long Beach resorts rather than the airport.',
        'To travel straight from the airport to Sunset Town, take Grab, Xanh SM, or a metered taxi (unofficial local estimate of about 250,000–350,000 VND one way) or book a fixed-rate private transfer (My Phu Quoc lists 300,000 VND for a 4-seater, 410,000 VND for a 7-seater, and 760,000 VND for a 16-seater per vehicle). Walking through Sunset Town streets and promenades is completely free.',
      ],
      bullets: [
        'Distance & drive time from PQC Airport: ~20 km / 20–35 minutes (no direct airport bus)',
        'Transfer options: Grab/taxi (~250,000–350,000 VND) or fixed pickup (from 300,000 VND for a 4-seater)',
        'Khem Beach is about 10 minutes away by car; northern Phu Quoc is about 90 minutes away.',
      ],
      links: [
        { label: 'Phu Quoc Airport to Sunset Town Transport Guide', barePath: '/news/phu-quoc-airport-to-sunset-town' },
        { label: 'Sunset Town Illustrated Map & 12 Landmarks', barePath: '/map' },
        { label: 'Is Sunset Town Worth Visiting? Traveler Review Guide', barePath: '/news/phu-quoc-sunset-town-worth-visiting-review-guide' },
      ],
    },
    {
      id: 'fireworks-shows',
      heading: 'Fireworks Time & Nightly Show Schedule',
      paragraphs: [
        'Sunset Town comes alive after dark with two major seaside productions. Based on official Sun World information last checked on 2026-11-07, Symphony of the Sea runs daily from 19:30 to 20:10 at the Sunset Beach seating area, while Kiss of the Sea—the signature multimedia show with a maritime fireworks finale—starts at 21:00 (21:00–21:30 with fireworks around 21:25 per our venue listing) and is closed every Tuesday.',
        'Because there is roughly a 50-minute break between Symphony of the Sea (ending around 20:10) and Kiss of the Sea (starting at 21:00), you can easily watch both shows in one evening with time to grab dinner or stroll the night market in between. Published ticket benchmarks are 640,000 VND online (660,000 VND gate, checked 2026-11-06) for Symphony of the Sea and 950,000 VND in Sun World guides (1,000,000 VND gate, free under 100 cm) for Kiss of the Sea.',
        'Traveler reviews recommend arriving 30 minutes early, choosing middle-to-back rows slightly off-center if you are sensitive to loud audio or bright lights, and arranging return transport before the show ends since taxi and Grab demand spikes immediately afterward.',
      ],
      bullets: [
        'Symphony of the Sea: 19:30–20:10 daily (Sunset Beach seating area; verified 2026-11-07)',
        'Kiss of the Sea + Fireworks: 21:00 start, closed every Tuesday (verified 2026-11-07)',
      ],
      links: [
        { label: 'Sunset Town Fireworks Time & Show Schedule Hub', barePath: '/sunset-town-shows' },
        { label: 'Kiss of the Sea Fireworks Viewing Tips', barePath: '/news/kiss-of-the-sea-fireworks-viewing-tips' },
      ],
    },
    {
      id: 'kiss-bridge',
      heading: 'Kiss Bridge (Cầu Hôn): Tickets, Sunset Views & Show Closures',
      paragraphs: [
        'Kiss Bridge is Sunset Town’s iconic pedestrian bridge made of two sweeping spans that nearly meet over the sea, separated by a 30 cm gap. While Sunset Town’s streets are free, stepping onto the bridge deck requires a paid ticket (free for children under 100 cm tall).',
        'Standalone ticket pricing differs across recent 2026 sources—the official Sun World booking site sells it from 100,000 VND (checked 2026-12-19), Pullman Phu Quoc (October 2026) lists 50,000 VND off-peak (before 16:00 and after 19:00) and 100,000 VND for the 16:00–19:00 sunset slot, and Sun World’s May 2026 guide lists 200,000 VND for adults and 150,000 VND for children. However, official Sun World guides note that Kiss Bridge admission is frequently bundled or gifted with Kiss of the Sea or same-day Hon Thom Cable Car tickets, so check your combo inclusions before buying separately.',
        'Kiss Bridge opens daily from 07:00 to 23:00, including Tuesdays. During evening show preparations, the North wing stays open 07:00–23:00, while the South wing closes temporarily from 20:40 to 21:45 (per Pullman’s October 2026 guide). Arrive between 16:30 and 18:30 for the clearest sunset light.',
      ],
      links: [
        { label: 'Kiss Bridge Tickets, 3-Source Price Comparison & Hours', barePath: '/news/kiss-bridge-tickets-opening-hours' },
        { label: 'Find Kiss Bridge on the Sunset Town Map', barePath: '/map' },
      ],
    },
    {
      id: 'hon-thom-cable-car',
      heading: 'Hon Thom Cable Car: Tickets, Midday Break & Last Ride',
      paragraphs: [
        'Holding the Guinness World Record as the longest three-rope sea-crossing cable car at 7,899.9 meters (~7.9 km), the Sun World Hon Thom Cable Car departs directly from An Thoi Station (Ga Ánh Dương) inside Sunset Town. The scenic ride over southern islands takes about 15 minutes each way.',
        'As of December 2026, standard round-trip tickets are priced by height at 850,000 VND for adults (140 cm+), 700,000 VND for children (100–139 cm), and free under 100 cm. Standard fares include Aquatopia Water Park and Exotica Village admission by default—no cheaper cable-car-only fare is listed on 2026 official Sun World tables. A combo adding the Mango Restaurant lunch buffet is approximately 1,150,000 VND for adults and 900,000 VND for children.',
        'Plan carefully around the two-hour midday break: Sun World’s live schedule (checked 2026-12-01) lists operating hours of 09:30–11:30 and 13:30–17:00, pausing from 11:30 to 13:30 (some sources cite 09:00 morning opening). Island attractions close at 16:45 (Exotica & beach 09:30–16:45; Aquatopia 09:45–16:45) and the last return boarding from Hon Thom closes at 17:00. Queues often build after 16:00, so heading back between 15:30 and 16:15 leaves comfortable time for sunset back in Sunset Town.',
      ],
      links: [
        { label: 'Hon Thom Cable Car Tickets & Hours 2026 Guide', barePath: '/news/hon-thom-cable-car-tickets-hours-2026' },
      ],
    },
    {
      id: 'dining-tips',
      heading: 'How to Choose Restaurants & Dining in Sunset Town',
      paragraphs: [
        'Our Sunset Town dining directory lists 50 published venues across seafood, Vietnamese, Korean, Western/Italian, Indian, and casual dining. Key clusters include Venice Street near the cable car station, sea-facing Amalfi and Positano streets, New Boulevard for spacious dining halls, and VUI-Fest Night Market for open-air stalls.',
        'Based on menu prices My Phu Quoc has checked and estimated ranges, Vietnamese eateries typically run 40,000–499,000 VND (e.g., Phở Thìn Phú Quốc beef pho from 75,000₫), seafood spots 30,000–790,000 VND plus live seafood at market rate (e.g., Thuan Kieu 2 herring salad 150,000₫; The Gangs Sunset fried rice 156,600₫), Korean venues 100,000–450,000 VND (e.g., Sunset Bunsik gimbap 100,000₫), and family casual restaurants 85,000–690,000 VND (e.g., MEDITERRAN pizza 219,000₫–289,000₫ tax included; Caveman Smoked Ribs half rack 378,000₫).',
        'Before ordering, check whether VAT and service charges are included (MEDITERRAN includes tax and service, while Caveman may add 8% food VAT and 10% alcohol VAT), verify live seafood weight, and bring VND cash for night market stalls and small eateries.',
      ],
      links: [
        { label: '12 Sunset Town Restaurants with Verified VND Prices', barePath: '/news/sunset-town-best-restaurants' },
        { label: 'Browse All Sunset Town & Khem Beach Dining', barePath: '/directory/dining' },
      ],
    },
    {
      id: 'hotels',
      heading: 'Where to Stay: Sunset Town Hotels vs. Khem Beach Resorts',
      paragraphs: [
        'Staying overnight inside Sunset Town puts you within walking distance of the cable car station, Kiss Bridge, and night market—and sea-facing rooms with balconies frequently earn praise in traveler reviews for letting guests watch fireworks comfortably from their room.',
        'My Phu Quoc lists 36 Sunset Town hotels. Per our November 2026 Agoda price survey (standard room estimates with estimated tax), boutique hotels start around $30–$100 per night (such as Roma Hotel ~$30~, Times Corner Sorrento ~$50~, The Room Hotel ~$60~), while upscale sea-view properties and resorts range around $150–$300+ (such as Venice Hotel ~$150~ and La Festa Phu Quoc, Curio Collection by Hilton ~$300~).',
        'If your priority is a natural white-sand beach and resort pools during the day, consider staying 10 minutes away at Khem Beach (Premier Residences ~$200~, JW Marriott ~$600~, New World Phu Quoc ~$700~) and visiting Sunset Town in the evening. On a 3-night or 5-day trip, limiting stays to one or two bases avoids tiring cross-island transfers.',
      ],
      links: [
        { label: 'Compare Sunset Town & Khem Beach Hotels', barePath: '/hotels' },
        { label: 'Traveler Review Insights on Staying in Sunset Town', barePath: '/news/phu-quoc-sunset-town-worth-visiting-review-guide' },
      ],
    },
    {
      id: 'exchange-atm',
      heading: 'Money Exchange, ATMs & Card vs. Cash Tips',
      paragraphs: [
        'Official Vietcombank rates checked on 2026-12-01 14:17 show a dramatic spread difference: roughly 1.57% for USD cash (buy 25,690 / sell 26,100 VND) versus about 17.05% for KRW cash (buy 16.93 / sell 20.41 VND). Bringing USD cash for local exchange booths or withdrawing VND via mid-market fintech/travel cards (such as Wise or Hana Travlog) significantly reduces conversion loss compared with changing KRW cash or airport counters.',
        'Visa and Mastercard work widely at hotels, resorts, theme parks, supermarkets, and larger restaurants, whereas night market stalls and small eateries require VND cash. Direct USD payment is not legally permitted in Vietnam; always choose VND (never DCC) on card terminals and ATMs, and note that small shops may add a 2–4% card surcharge.',
        'Published listings inside Sunset Town include 4 exchange booths (Money Exchange Sunset Town, EXMoney, G&G, Sol Cosy) and 3 ATMs (BIDV, MB Bank, VietinBank), plus a Vietcombank & BIDV ATM near the JW Marriott entrance at Khem Beach. Because Vietnamese banks do not publish official foreign-card ATM fee schedules online, confirm the fee displayed on screen before withdrawing.',
      ],
      links: [
        { label: 'Phu Quoc Money Exchange & ATM Fee Guide', barePath: '/news/sunset-town-money-exchange-atm' },
        { label: 'Sunset Town Currency Exchange & ATM Directory', barePath: '/directory/banking' },
      ],
    },
    {
      id: 'night-market-shopping',
      heading: 'VUI-Fest Night Market & Local Shopping',
      paragraphs: [
        'VUI-Fest Bazaar stretches along Sunset Town’s seafront with street-food stalls, grilled seafood, drinks, and souvenir booths. Visitors frequently pair VUI-Fest with the 50-minute interval between Symphony of the Sea (20:10) and Kiss of the Sea (21:00) or stroll there after the fireworks.',
        'Because prices are not standardized across night market stalls, check menu boards or confirm prices before ordering. Traveler reviews also recommend allowing more than 30 minutes to explore without rushing and keeping an indoor backup plan during the rainy season (May–October), when outdoor seating can be limited.',
        'For snacks, water, coffee, Phu Quoc pepper, and gifts, Sunset Town has 18 listed shopping venues including 24-hour convenience marts (Tony Mart 24h, SSMART 24H) and local supermarkets (Vietnam Select, Thala Mart) where you can easily compare prices.',
      ],
      links: [
        { label: 'Locate VUI-Fest Night Market on the Town Map', barePath: '/map' },
        { label: 'Explore Nearby Sunset Town Restaurants', barePath: '/directory/dining' },
      ],
    },
    {
      id: 'itineraries',
      heading: 'Half-Day & Full-Day Sunset Town Itineraries',
      paragraphs: [
        'Because many Sunset Town shops stay quiet in midday heat and open fully toward late afternoon, traveler reviews consistently recommend centering your visit around sunset and evening.',
        'Half-Day Evening Plan (~5–6 hours): Arrive around 16:00–16:30 → take a 45-minute Sunset Town Buggy Tour (covering An Thoi Roman Colosseum, Arc de Triomphe, Dragon Stairs, Milan Sky Gate, and Pearl Square) or explore the pastel alleys on foot → walk Kiss Bridge for sunset (17:00–18:30) → eat an early dinner (18:15–19:15) → watch Symphony of the Sea (19:30–20:10) → browse VUI-Fest Night Market (20:10–20:50) → finish with Kiss of the Sea and fireworks at 21:00 (closed Tuesdays).',
        'Full-Day South Island Plan: Board the Hon Thom Cable Car in the morning (09:30–11:30, before the 11:30–13:30 midday pause) → spend midday at Aquatopia Water Park and Exotica Village → take the return cable car around 15:30–16:15 (before the 17:00 final cutoff) → recharge at a Sunset Town cafe or hotel → enjoy Kiss Bridge at sunset, dinner, and both evening shows. Prefer a quiet beach morning instead? Spend the day at Khem Beach (10 minutes away) and head to Sunset Town by 16:30.',
      ],
      links: [
        { label: 'Sunset Town Buggy Tour (~45-Min Course)', barePath: '/buggy-tour' },
        { label: 'Hon Thom Cable Car Schedule & Tickets', barePath: '/news/hon-thom-cable-car-tickets-hours-2026' },
        { label: 'Evening Show Schedule Hub', barePath: '/sunset-town-shows' },
      ],
    },
  ],
  faqHeading: 'Frequently Asked Questions (FAQ)',
  faqs: [
    {
      q: 'Is Sunset Town Phu Quoc free to enter?',
      a: 'Yes. Walking through Sunset Town streets, squares, and the seafront promenade is free. Separate tickets (or bundled combos) are only required for walking onto Kiss Bridge, riding the Hon Thom Cable Car, and watching Symphony of the Sea or Kiss of the Sea.',
    },
    {
      q: 'What time are the fireworks in Sunset Town and are there any closed days?',
      a: 'As of 2026-11-07 official information, Symphony of the Sea runs daily 19:30–20:10, and Kiss of the Sea (which includes the fireworks finale around 21:25 per venue details) starts at 21:00 and is closed every Tuesday. Always verify live schedules on Sun World before visiting.',
    },
    {
      q: 'Is there a direct bus from Phu Quoc Airport to Sunset Town?',
      a: 'No direct VinBus or free shuttle runs from Phu Quoc Airport to Sunset Town. For the ~20 km (20–35 minute) trip, use Grab, Xanh SM, a metered taxi (~250,000–350,000 VND), or a pre-booked transfer (from 300,000 VND for a 4-seater).',
    },
    {
      q: 'When is the Hon Thom Cable Car midday break and last return ride?',
      a: 'Per Sun World’s schedule verified 2026-12-01, the cable car operates 09:30–11:30 and 13:30–17:00, pausing for two hours from 11:30 to 13:30. Island attractions close at 16:45 and the last return boarding from Hon Thom closes at 17:00.',
    },
    {
      q: 'Are Kiss Bridge and the Hon Thom Cable Car open on Tuesdays?',
      a: 'Yes. Tuesday closure applies to the Kiss of the Sea evening show. Kiss Bridge opens daily 07:00–23:00 (South wing closes 20:40–21:45 for show prep), and both the Hon Thom Cable Car and Symphony of the Sea operate daily unless paused for weather or maintenance.',
    },
    {
      q: 'Should I carry cash or credit cards in Sunset Town?',
      a: 'Carry both. Visa and Mastercard are widely accepted at resorts, theme parks, supermarkets, and larger restaurants, while VUI-Fest night market stalls and small eateries require VND cash. Always select VND (never DCC) on terminals and ATMs.',
    },
    {
      q: 'How far is Sunset Town from Khem Beach?',
      a: 'Sunset Town and Khem Beach are about 10 minutes apart by car via taxi or Grab. Because ride-hailing wait times can rise right after evening fireworks, allow extra time or arrange return transport in advance.',
    },
  ],
}

export function getSunsetTownPillar(locale: Locale): SunsetTownPillarContent | null {
  if (locale === 'ko') return KO_PILLAR
  if (locale === 'en') return EN_PILLAR
  return null
}
