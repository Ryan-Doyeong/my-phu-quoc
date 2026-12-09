import type { Locale } from '@/lib/i18n/config'

/**
 * 해외 여행사·랜드사 대상 파트너 모집(B2B) 페이지 문구 — /travel-agency-partners
 * 2026-12-09 Ryan 요청: 단체 관광객 일정 조율, 합리적 가격, 현지 인력 케어 강조.
 *
 * 작성 원칙
 * - 확인되지 않은 숫자(인원 한도, 요금, 직원 수, 응답 시간, 허가 번호)는 넣지 않는다.
 * - 마이푸꾸옥이 The Room Hotel 로비 여행 데스크에서 직접 일정 조율·예약 확인·현장 케어를 한다는 점을 쓴다
 *   (구글 비즈니스 프로필: 고객 대면 서비스 업체). 단순 '업체 연결/중개'로 읽히는 표현은 쓰지 않는다.
 * - 보트·케이블카처럼 다른 운영사가 운행하는 상품은 그 사실을 밝힌다(이용약관 3항과 일치).
 * - 2026-12-09 Ryan 확인: 인원 제한 없이 협의(80명 단체 진행 경험), 직원 소통 영어, 파트너 조건 단체별 협의,
 *   국제여행업 허가 없음 → 'DMC·랜드사·ground handling' 등 자기 소개 표현 금지(대상 표현으로만 사용), 문의 경로 확정.
 * - ko/en 원문 작성, zh/ja/ru/hi 는 Claude 번역(원어민 미검수).
 */
export { TRAVEL_TRADE_PATH } from '@/lib/travelTradeNav'

export interface TravelTradeCopy {
  metaTitle: string
  metaDesc: string
  navLabel: string
  breadcrumb: string
  eyebrow: string
  h1: string
  lead: string
  ctaEmail: string
  ctaWhatsapp: string
  whoTitle: string
  whoItems: string[]
  whyTitle: string
  whyItems: { title: string; body: string }[]
  servicesTitle: string
  servicesIntro: string
  services: string[]
  servicesNote: string
  processTitle: string
  steps: { title: string; body: string }[]
  deskTitle: string
  deskBody: string
  deskAddressLabel: string
  deskHoursLabel: string
  deskHoursValue: string
  deskMapLabel: string
  faqTitle: string
  faq: { q: string; a: string }[]
  contactTitle: string
  contactBody: string
  emailLabel: string
  phoneLabel: string
  emailSubject: string
  emailBody: string
  whatsappPrefill: string
  serviceName: string
  serviceType: string
}

const en: TravelTradeCopy = {
  metaTitle: 'Phu Quoc Group Tour Partner for Travel Agencies – Sunset Town On-site Care | My Phu Quoc',
  metaDesc:
    'Travel agencies and tour operators: we plan group schedules in Phu Quoc, quote itemised VND prices with no hidden fees, and look after your guests from our Sunset Town desk.',
  navLabel: 'Travel agency partners',
  breadcrumb: 'Travel agency partners',
  eyebrow: 'For travel agencies & tour operators',
  h1: 'Partner with us for your Phu Quoc group tours',
  lead:
    'My Phu Quoc runs a travel desk in the lobby of The Room Hotel in Sunset Town, southern Phu Quoc. We are looking for travel agencies and tour operators abroad who send groups to Phu Quoc. Our team plans the group’s days on the island, confirms every booking, quotes clear prices and looks after your guests in person while they are here.',
  ctaEmail: 'Email a group request',
  ctaWhatsapp: 'Chat on WhatsApp',
  whoTitle: 'Who we work with',
  whoItems: [
    'Travel agencies and tour operators outside Vietnam sending groups to Phu Quoc',
    'Incentive, MICE and company-trip organisers',
    'Organisers of school, family-reunion, club and special-interest groups',
  ],
  whyTitle: 'What your groups get',
  whyItems: [
    {
      title: 'A schedule built for groups',
      body:
        'We plan each day around what really decides a Phu Quoc itinerary: flight times, the evening shows and fireworks in Sunset Town, Hon Thom cable car hours and sea conditions for boat trips. Large groups move between stops without long waits, and we rework the plan on the spot if the weather changes. Groups of any size are welcome: we have looked after groups of 80 guests, and arrangements are agreed according to group size.',
    },
    {
      title: 'Fair, itemised prices',
      body:
        'You receive a written group quote in Vietnamese dong (VND), item by item, before anything is confirmed. Our public rates for buggies, cars and yachts are already listed on this site, and there are no extra charges on the ground beyond the agreed quote. Partner terms for your agency are agreed with you per group.',
    },
    {
      title: 'Local staff who look after your guests',
      body:
        'Our own team at the My Phu Quoc Travel Desk handles the group in Phu Quoc: meeting arrivals, checking pick-up times, keeping the day on schedule and solving problems in person. Our team speaks English with agencies and tour leaders. The desk is open every day from 08:00 to 21:00.',
    },
    {
      title: 'One contact from quote to departure',
      body:
        'Your agency deals with one team from the first request to the last transfer. Guest information on this site is available in six languages (English, Korean, Chinese, Russian, Japanese and Hindi), which helps your guests prepare.',
    },
  ],
  servicesTitle: 'What we arrange and look after',
  servicesIntro: 'We put together the island part of your programme and take care of it on the ground:',
  services: [
    'Airport pick-up and drop-off, and vehicles for day touring',
    'Buggy tours around Sunset Town',
    'Island-hopping boat trips and Hon Thom cable car tickets',
    'Hotel rooms in Sunset Town and Khem Beach',
    'Group meals, with menus and prices checked in advance',
    'Evening show and fireworks timing in Sunset Town',
  ],
  servicesNote:
    'Boat trips and the cable car are run by their licensed operators. We book them, fit them into the schedule and accompany the arrangements on the ground.',
  processTitle: 'How it works',
  steps: [
    { title: 'Send your brief', body: 'Travel dates, group size, guests’ nationality and language, hotel needs and budget range.' },
    { title: 'Get a plan and quote', body: 'We reply with a day-by-day schedule and an itemised quote in VND.' },
    { title: 'Confirm', body: 'We confirm hotels, vehicles, tickets and meals and send you the final schedule.' },
    { title: 'On-site care', body: 'Our desk team looks after the group in Phu Quoc and keeps you updated.' },
  ],
  deskTitle: 'Our travel desk in Sunset Town',
  deskBody: 'Agency staff and tour leaders are welcome to visit or call us. The desk is where our team works every day.',
  deskAddressLabel: 'Address',
  deskHoursLabel: 'Hours',
  deskHoursValue: 'Every day, 08:00–21:00 (Vietnam time, GMT+7)',
  deskMapLabel: 'Open in Google Maps',
  faqTitle: 'Questions from travel agencies',
  faq: [
    {
      q: 'Who can become a My Phu Quoc partner?',
      a: 'Travel agencies, tour operators, incentive and MICE planners, and organisers of school, company or club groups outside Vietnam who bring groups to Phu Quoc.',
    },
    {
      q: 'What can My Phu Quoc arrange for a group in Phu Quoc?',
      a: 'Airport transfers, vehicles for touring, Sunset Town buggy tours, island-hopping and Hon Thom cable car bookings, hotel rooms in Sunset Town and Khem Beach, group meals, and a schedule built around the Sunset Town evening shows.',
    },
    {
      q: 'How are group prices quoted?',
      a: 'Each group gets a written quote in Vietnamese dong (VND), itemised service by service, before confirmation. Nothing is charged on the ground beyond the agreed quote. Partner terms for your agency are agreed with you per group.',
    },
    {
      q: 'How large a group can you look after?',
      a: 'Groups of any size are welcome. We have looked after groups of 80 guests. Vehicles, rooms, meals and terms are arranged and agreed according to the size of each group.',
    },
    {
      q: 'Who looks after the group during the stay?',
      a: 'The My Phu Quoc team at our travel desk in the lobby of The Room Hotel, 65 Đường Venice, Sunset Town. Our team speaks English, and the desk is open every day from 08:00 to 21:00.',
    },
    {
      q: 'How do we start?',
      a: 'Send your travel dates, group size, guests’ nationality and language, hotel needs and budget range by email or WhatsApp. We reply with a draft schedule and quote.',
    },
  ],
  contactTitle: 'Send us a group request',
  contactBody: 'Tell us your dates, group size and what your guests want to see. We will come back with a schedule and a quote.',
  emailLabel: 'Email',
  phoneLabel: 'Phone / WhatsApp / Zalo',
  emailSubject: 'Group tour partnership request – Phu Quoc',
  emailBody:
    'Agency name:\nCountry:\nTravel dates:\nGroup size:\nGuests’ nationality / language:\nHotel needs:\nBudget range:\nOther requests:\n',
  whatsappPrefill: 'Hello My Phu Quoc! We are a travel agency and would like a group tour quote for Phu Quoc. Dates / group size: ',
  serviceName: 'Phu Quoc group tour planning and on-site care for travel agencies',
  serviceType: 'Group tour planning and on-site guest care',
}

const ko: TravelTradeCopy = {
  metaTitle: '해외 여행사·랜드사 파트너 모집 – 푸꾸옥 단체 일정·현지 케어 | 마이 푸꾸옥',
  metaDesc:
    '푸꾸옥 단체 관광객을 보내는 해외 여행사·랜드사를 찾습니다. 단체 맞춤 일정 조율, 항목별 VND 견적(숨은 비용 없음), 선셋타운 데스크 현지 인력의 직접 케어.',
  navLabel: '여행사 파트너 모집',
  breadcrumb: '여행사 파트너 모집',
  eyebrow: '해외 여행사·랜드사 대상',
  h1: '푸꾸옥 단체 관광, 마이푸꾸옥과 함께할 여행사를 찾습니다',
  lead:
    '마이푸꾸옥은 푸꾸옥 남부 선셋타운의 The Room Hotel 로비에서 여행 데스크를 직접 운영하고 있습니다. 푸꾸옥으로 단체 고객을 보내는 해외 여행사와 랜드사를 파트너로 모집합니다. 저희 팀이 섬에서의 일정을 짜고, 모든 예약을 직접 확인하고, 명확한 가격으로 견적을 드리며, 고객이 머무는 동안 현장에서 직접 케어합니다.',
  ctaEmail: '이메일로 단체 문의',
  ctaWhatsapp: 'WhatsApp 상담',
  whoTitle: '이런 분들과 함께합니다',
  whoItems: [
    '푸꾸옥으로 단체를 보내는 해외 여행사·랜드사',
    '인센티브·MICE·기업 단체 여행 기획사',
    '학교·동창회·가족 모임·동호회 등 단체 여행 주최자',
  ],
  whyTitle: '단체 고객이 받는 것',
  whyItems: [
    {
      title: '단체에 맞춘 최적의 일정',
      body:
        '항공 시간, 선셋타운 저녁 공연과 불꽃쇼 시간, 혼똠섬 케이블카 운영 시간, 보트 투어를 좌우하는 바다 상황까지 푸꾸옥 일정을 실제로 결정하는 요소에 맞춰 하루하루를 짭니다. 인원이 많아도 대기 시간을 줄여 움직이고, 날씨가 바뀌면 현장에서 바로 일정을 다시 조정합니다. 인원 제한 없이 상담 가능하며 80명 단체도 진행한 경험이 있습니다. 진행 조건은 인원에 따라 협의합니다.',
    },
    {
      title: '합리적이고 투명한 가격',
      body:
        '확정 전에 베트남 동(VND) 기준 항목별 단체 견적서를 서면으로 드립니다. 버기·차량·요트 일반 요금은 이미 사이트에 공개되어 있고, 합의한 견적 외에 현장에서 추가로 받는 비용은 없습니다. 여행사 파트너 조건은 단체별로 협의해 정합니다.',
    },
    {
      title: '현지 전문 인력의 직접 케어',
      body:
        '마이푸꾸옥 여행 데스크의 저희 팀이 푸꾸옥 현지에서 단체를 직접 챙깁니다. 도착 마중, 픽업 시간 확인, 일정 진행, 현장 문제 해결까지 직접 맡습니다. 여행사·인솔자와는 영어로 소통합니다. 데스크는 매일 08:00~21:00 운영합니다.',
    },
    {
      title: '견적부터 출국까지 한 창구',
      body:
        '첫 문의부터 마지막 공항 이동까지 여행사는 한 팀과만 소통하면 됩니다. 사이트의 여행 정보는 한국어·영어·중국어·러시아어·일본어·힌디어 6개 언어로 제공되어 고객의 사전 준비에도 도움이 됩니다.',
    },
  ],
  servicesTitle: '저희가 준비하고 챙기는 것',
  servicesIntro: '여행 프로그램 중 푸꾸옥 현지 일정을 구성하고 현장에서 직접 챙깁니다.',
  services: [
    '공항 픽업·샌딩, 관광용 차량',
    '선셋타운 버기 투어',
    '호핑투어 보트, 혼똠섬 케이블카 티켓',
    '선셋타운·켐비치 호텔 객실',
    '메뉴와 가격을 미리 확인한 단체 식사',
    '선셋타운 저녁 공연·불꽃쇼 시간에 맞춘 동선',
  ],
  servicesNote:
    '보트 투어와 케이블카는 각 허가 운영사가 운행합니다. 저희는 예약하고, 일정에 맞춰 넣고, 현장에서 진행을 함께 챙깁니다.',
  processTitle: '진행 순서',
  steps: [
    { title: '요청 보내기', body: '여행 날짜, 인원, 고객 국적·사용 언어, 호텔 조건, 예산 범위를 알려 주세요.' },
    { title: '일정·견적 받기', body: '일자별 일정표와 VND 항목별 견적서를 보내 드립니다.' },
    { title: '확정', body: '호텔·차량·티켓·식사를 확정하고 최종 일정표를 보내 드립니다.' },
    { title: '현지 케어', body: '데스크 팀이 푸꾸옥에서 단체를 챙기고 진행 상황을 여행사에 알려 드립니다.' },
  ],
  deskTitle: '선셋타운 여행 데스크',
  deskBody: '여행사 담당자와 인솔자는 언제든 방문하거나 전화 주세요. 저희 팀이 매일 일하는 곳입니다.',
  deskAddressLabel: '주소',
  deskHoursLabel: '운영 시간',
  deskHoursValue: '매일 08:00~21:00 (베트남 시간, GMT+7)',
  deskMapLabel: '구글 지도에서 보기',
  faqTitle: '여행사에서 자주 묻는 질문',
  faq: [
    {
      q: '어떤 업체가 마이푸꾸옥 파트너가 될 수 있나요?',
      a: '푸꾸옥으로 단체를 보내는 해외 여행사, 랜드사, 인센티브·MICE 기획사, 학교·기업·동호회 단체 주최자라면 누구나 가능합니다.',
    },
    {
      q: '마이푸꾸옥은 푸꾸옥에서 단체에게 무엇을 준비해 주나요?',
      a: '공항 이동, 관광용 차량, 선셋타운 버기 투어, 호핑투어와 혼똠섬 케이블카 예약, 선셋타운·켐비치 호텔 객실, 단체 식사, 선셋타운 저녁 공연 시간에 맞춘 일정을 준비합니다.',
    },
    {
      q: '단체 가격은 어떻게 안내하나요?',
      a: '단체마다 확정 전에 베트남 동(VND) 기준 항목별 견적서를 서면으로 드립니다. 합의한 견적 외에 현장에서 추가로 받는 비용은 없습니다. 여행사 파트너 조건은 단체별로 협의해 정합니다.',
    },
    {
      q: '몇 명까지 진행할 수 있나요?',
      a: '인원이 많아도 진행할 수 있으며, 80명 단체를 진행한 경험이 있습니다. 차량·객실·식사와 조건은 단체 인원에 맞춰 협의해 준비합니다.',
    },
    {
      q: '체류 중에는 누가 단체를 챙기나요?',
      a: '선셋타운 65 Đường Venice, The Room Hotel 로비에 있는 마이푸꾸옥 여행 데스크 팀이 직접 챙깁니다. 소통은 영어로 하며, 데스크는 매일 08:00~21:00 운영합니다.',
    },
    {
      q: '어떻게 시작하면 되나요?',
      a: '여행 날짜, 인원, 고객 국적·언어, 호텔 조건, 예산 범위를 이메일이나 WhatsApp으로 보내 주세요. 일정 초안과 견적으로 답해 드립니다.',
    },
  ],
  contactTitle: '단체 문의 보내기',
  contactBody: '날짜, 인원, 고객이 원하는 일정을 알려 주시면 일정표와 견적으로 답해 드립니다.',
  emailLabel: '이메일',
  phoneLabel: '전화 / WhatsApp / Zalo',
  emailSubject: '푸꾸옥 단체 여행 파트너 문의',
  emailBody: '여행사명:\n국가:\n여행 날짜:\n인원:\n고객 국적/언어:\n호텔 조건:\n예산 범위:\n기타 요청:\n',
  whatsappPrefill: '안녕하세요 마이푸꾸옥! 여행사입니다. 푸꾸옥 단체 일정 견적을 받고 싶어요. 날짜 / 인원: ',
  serviceName: '해외 여행사 대상 푸꾸옥 단체 일정 조율·현지 케어',
  serviceType: '단체 여행 일정 조율 및 현지 지원',
}

const zh: TravelTradeCopy = {
  metaTitle: '富国岛团队游合作伙伴招募 – 日落小镇行程安排与现场照顾 | My Phu Quoc',
  metaDesc:
    '诚邀海外旅行社与地接社合作：为团队定制富国岛行程，按项目列明越南盾报价、无隐藏费用，由日落小镇服务台的本地团队全程照顾客人。',
  navLabel: '旅行社合作伙伴',
  breadcrumb: '旅行社合作伙伴',
  eyebrow: '面向海外旅行社与地接社',
  h1: '诚邀旅行社合作，共同服务富国岛团队游客',
  lead:
    'My Phu Quoc 在富国岛南部日落小镇的 The Room Hotel 大堂直接经营一处旅游服务台。我们正在寻找向富国岛输送团队客人的海外旅行社和地接社。我们的团队负责安排岛上每天的行程、逐项确认预订、提供清晰报价，并在客人停留期间亲自现场照顾。',
  ctaEmail: '发送团队询价邮件',
  ctaWhatsapp: 'WhatsApp 咨询',
  whoTitle: '合作对象',
  whoItems: [
    '向富国岛输送团队的海外旅行社与地接社',
    '奖励旅游、MICE 及企业团建策划机构',
    '学校、同学会、家庭聚会、俱乐部等团体的组织者',
  ],
  whyTitle: '团队客人可以得到什么',
  whyItems: [
    {
      title: '为团队优化的行程',
      body:
        '我们根据真正决定富国岛行程的因素来安排每一天：航班时间、日落小镇晚间演出与烟花时间、香岛缆车运营时间，以及影响出海的海况。人数再多也能减少等待，天气变化时现场即时调整。不限团队规模，我们曾接待过 80 人的团队，具体安排根据人数协商。',
    },
    {
      title: '合理透明的价格',
      body:
        '确认之前，我们会提供以越南盾（VND）计价、逐项列明的书面团队报价。观光车、包车和游艇的公开价格已在本网站列出，除约定报价外现场不收取任何额外费用。旅行社合作条件按团队逐一协商确定。',
    },
    {
      title: '本地专业团队亲自照顾',
      body:
        'My Phu Quoc 旅游服务台的团队在富国岛亲自照顾团队：接机、核对接送时间、掌控当天进度并现场解决问题。我们的团队使用英语与旅行社和领队沟通。服务台每天 08:00–21:00 开放。',
    },
    {
      title: '从报价到离岛一个窗口',
      body:
        '从第一次询价到最后一次送机，旅行社只需对接同一个团队。本网站的旅游信息提供英语、韩语、中文、俄语、日语和印地语六种语言，方便客人提前了解。',
    },
  ],
  servicesTitle: '我们安排并照顾的内容',
  servicesIntro: '我们负责组织行程中的富国岛当地部分，并在现场亲自跟进：',
  services: [
    '机场接送及观光用车',
    '日落小镇观光车游览',
    '跳岛游船与香岛缆车门票',
    '日落小镇与 Khem 海滩酒店客房',
    '提前确认菜单与价格的团队餐',
    '配合日落小镇晚间演出与烟花时间的动线',
  ],
  servicesNote: '游船与缆车由各自持证运营方运营。我们负责预订、排入行程并在现场协助跟进。',
  processTitle: '合作流程',
  steps: [
    { title: '发送需求', body: '出行日期、人数、客人国籍与语言、酒店要求及预算范围。' },
    { title: '获取行程与报价', body: '我们回复逐日行程表及以越南盾逐项列明的报价。' },
    { title: '确认', body: '确认酒店、车辆、门票和餐食，并发送最终行程表。' },
    { title: '现场照顾', body: '服务台团队在富国岛照顾团队，并随时向旅行社通报进度。' },
  ],
  deskTitle: '日落小镇旅游服务台',
  deskBody: '欢迎旅行社工作人员和领队来访或致电。这里是我们团队每天工作的地方。',
  deskAddressLabel: '地址',
  deskHoursLabel: '营业时间',
  deskHoursValue: '每天 08:00–21:00（越南时间 GMT+7）',
  deskMapLabel: '在 Google 地图中查看',
  faqTitle: '旅行社常见问题',
  faq: [
    {
      q: '哪些机构可以成为 My Phu Quoc 的合作伙伴？',
      a: '向富国岛输送团队的海外旅行社、地接社、奖励旅游与 MICE 策划机构，以及学校、企业或俱乐部团体的组织者。',
    },
    {
      q: 'My Phu Quoc 可以为富国岛团队安排什么？',
      a: '机场接送、观光用车、日落小镇观光车游览、跳岛游与香岛缆车预订、日落小镇与 Khem 海滩酒店客房、团队餐，以及配合日落小镇晚间演出的行程。',
    },
    {
      q: '团队价格如何报价？',
      a: '每个团队在确认前都会收到以越南盾（VND）计价、逐项列明的书面报价。除约定报价外，现场不收取任何额外费用。旅行社合作条件按团队逐一协商确定。',
    },
    {
      q: '最多可以接待多少人的团队？',
      a: '人数多也可以接待，我们曾接待过 80 人的团队。车辆、客房、餐食及合作条件根据团队人数协商安排。',
    },
    {
      q: '停留期间由谁照顾团队？',
      a: '由位于日落小镇 65 Đường Venice、The Room Hotel 大堂的 My Phu Quoc 旅游服务台团队亲自照顾。团队使用英语沟通，服务台每天 08:00–21:00 开放。',
    },
    {
      q: '如何开始合作？',
      a: '请通过邮件或 WhatsApp 发送出行日期、人数、客人国籍与语言、酒店要求及预算范围，我们会回复行程草案和报价。',
    },
  ],
  contactTitle: '发送团队询价',
  contactBody: '告诉我们日期、人数和客人想去的地方，我们会回复行程表和报价。',
  emailLabel: '电子邮件',
  phoneLabel: '电话 / WhatsApp / Zalo',
  emailSubject: '富国岛团队游合作咨询',
  emailBody: '旅行社名称：\n国家：\n出行日期：\n人数：\n客人国籍/语言：\n酒店要求：\n预算范围：\n其他需求：\n',
  whatsappPrefill: '您好 My Phu Quoc！我们是旅行社，想咨询富国岛团队行程报价。日期 / 人数：',
  serviceName: '面向旅行社的富国岛团队行程安排与当地照顾',
  serviceType: '团队游行程安排与现场照顾',
}

const ja: TravelTradeCopy = {
  metaTitle: 'フーコック団体旅行パートナー募集 – サンセットタウン現地手配・ケア | My Phu Quoc',
  metaDesc:
    '海外の旅行会社・ランドオペレーター様へ：フーコックの団体日程を最適化し、VND建て明細見積り（追加料金なし）、サンセットタウンのデスクから現地スタッフが直接ケアします。',
  navLabel: '旅行会社パートナー',
  breadcrumb: '旅行会社パートナー',
  eyebrow: '海外の旅行会社・ランドオペレーター向け',
  h1: 'フーコックの団体旅行を一緒に手がける旅行会社を募集しています',
  lead:
    'My Phu Quoc は、フーコック南部サンセットタウンの The Room Hotel ロビーで旅行デスクを直接運営しています。フーコックへ団体のお客様を送る海外の旅行会社・ランドオペレーターをパートナーとして募集しています。私たちのチームが島での日程を組み、すべての予約を確認し、わかりやすい料金で見積もり、滞在中はお客様を現地で直接ケアします。',
  ctaEmail: 'メールで団体のご相談',
  ctaWhatsapp: 'WhatsApp で相談',
  whoTitle: '対象となるパートナー',
  whoItems: [
    'フーコックへ団体を送る海外の旅行会社・ランドオペレーター',
    'インセンティブ・MICE・社員旅行の企画会社',
    '学校、同窓会、家族の集まり、サークルなど団体旅行の主催者',
  ],
  whyTitle: '団体のお客様に提供すること',
  whyItems: [
    {
      title: '団体向けに最適化した日程',
      body:
        'フライト時刻、サンセットタウンの夜のショーと花火の時間、ホントム島ロープウェイの運行時間、ボートツアーを左右する海況など、フーコックの日程を実際に決める要素に合わせて一日ずつ組み立てます。大人数でも待ち時間を減らし、天候が変われば現地ですぐに組み直します。人数の多い団体も対応可能で、80名の団体を担当した実績があります。条件は人数に応じてご相談します。',
    },
    {
      title: '適正で明確な料金',
      body:
        '確定前に、ベトナムドン（VND）建てで項目ごとに記載した書面の団体見積りをお送りします。バギー・車両・ヨットの一般料金は本サイトで公開しており、合意した見積り以外に現地で追加料金をいただくことはありません。旅行会社様とのパートナー条件は団体ごとにご相談のうえ決めます。',
    },
    {
      title: '現地スタッフによる直接ケア',
      body:
        'My Phu Quoc 旅行デスクのチームがフーコックで団体を直接お世話します。到着時のお出迎え、送迎時間の確認、当日の進行、現地でのトラブル対応まで担当します。旅行会社様・添乗員様とは英語でやり取りします。デスクは毎日 08:00～21:00 に営業しています。',
    },
    {
      title: '見積りから出発まで一つの窓口',
      body:
        '最初のお問い合わせから最後の送迎まで、旅行会社様は一つのチームとだけやり取りすれば済みます。本サイトの旅行情報は英語・韓国語・中国語・ロシア語・日本語・ヒンディー語の6言語で提供しており、お客様の事前準備にも役立ちます。',
    },
  ],
  servicesTitle: '私たちが手配し、現地でお世話する内容',
  servicesIntro: '旅行プログラムのうちフーコック現地部分を組み立て、現場で直接対応します。',
  services: [
    '空港送迎と観光用車両',
    'サンセットタウンのバギーツアー',
    'アイランドホッピングのボートとホントム島ロープウェイのチケット',
    'サンセットタウン・ケムビーチのホテル客室',
    'メニューと料金を事前に確認した団体食事',
    'サンセットタウンの夜のショー・花火の時間に合わせた動線',
  ],
  servicesNote:
    'ボートツアーとロープウェイは各認可事業者が運航しています。私たちは予約を行い、日程に組み込み、現地での進行を一緒にお世話します。',
  processTitle: 'ご依頼の流れ',
  steps: [
    { title: 'ご要望の送付', body: '旅行日程、人数、お客様の国籍と言語、ホテルの条件、予算の目安をお知らせください。' },
    { title: '日程と見積りの受け取り', body: '日別の行程表と VND 建ての明細見積りをお送りします。' },
    { title: '確定', body: 'ホテル・車両・チケット・食事を確定し、最終行程表をお送りします。' },
    { title: '現地ケア', body: 'デスクのチームがフーコックで団体をお世話し、進行状況を旅行会社様にお伝えします。' },
  ],
  deskTitle: 'サンセットタウンの旅行デスク',
  deskBody: '旅行会社のご担当者様や添乗員様のご来訪・お電話を歓迎します。私たちのチームが毎日働いている場所です。',
  deskAddressLabel: '住所',
  deskHoursLabel: '営業時間',
  deskHoursValue: '毎日 08:00～21:00（ベトナム時間 GMT+7）',
  deskMapLabel: 'Google マップで見る',
  faqTitle: '旅行会社様からのよくある質問',
  faq: [
    {
      q: 'どのような会社が My Phu Quoc のパートナーになれますか？',
      a: 'フーコックへ団体を送る海外の旅行会社、ランドオペレーター、インセンティブ・MICE の企画会社、学校・企業・サークルなど団体の主催者であればどなたでも可能です。',
    },
    {
      q: 'My Phu Quoc はフーコックで団体に何を手配できますか？',
      a: '空港送迎、観光用車両、サンセットタウンのバギーツアー、アイランドホッピングとホントム島ロープウェイの予約、サンセットタウン・ケムビーチのホテル客室、団体食事、サンセットタウンの夜のショーに合わせた日程を手配します。',
    },
    {
      q: '団体料金はどのように案内されますか？',
      a: '団体ごとに、確定前にベトナムドン（VND）建てで項目別に記載した書面の見積りをお送りします。合意した見積り以外に現地で追加料金をいただくことはありません。旅行会社様とのパートナー条件は団体ごとにご相談のうえ決めます。',
    },
    {
      q: '何名まで対応できますか？',
      a: '人数が多くても対応可能で、80名の団体を担当した実績があります。車両・客室・食事と条件は団体の人数に合わせてご相談のうえ手配します。',
    },
    {
      q: '滞在中は誰が団体をお世話しますか？',
      a: 'サンセットタウン 65 Đường Venice、The Room Hotel ロビーにある My Phu Quoc 旅行デスクのチームが直接お世話します。やり取りは英語で行い、デスクは毎日 08:00～21:00 に営業しています。',
    },
    {
      q: 'どのように始めればよいですか？',
      a: '旅行日程、人数、お客様の国籍と言語、ホテルの条件、予算の目安をメールまたは WhatsApp でお送りください。日程案と見積りでお返事します。',
    },
  ],
  contactTitle: '団体のご相談を送る',
  contactBody: '日程、人数、お客様のご希望をお知らせいただければ、行程表と見積りでお返事します。',
  emailLabel: 'メール',
  phoneLabel: '電話 / WhatsApp / Zalo',
  emailSubject: 'フーコック団体旅行パートナーのお問い合わせ',
  emailBody: '旅行会社名：\n国：\n旅行日程：\n人数：\nお客様の国籍/言語：\nホテルの条件：\n予算の目安：\nその他のご要望：\n',
  whatsappPrefill: 'こんにちは My Phu Quoc！旅行会社です。フーコックの団体日程の見積りをお願いします。日程 / 人数：',
  serviceName: '旅行会社向けフーコック団体日程の手配と現地ケア',
  serviceType: '団体旅行の日程手配と現地サポート',
}

const ru: TravelTradeCopy = {
  metaTitle: 'Партнёрство для турагентств: групповые туры на Фукуок – забота о группе в Сансет Тауне | My Phu Quoc',
  metaDesc:
    'Турагентствам и туроператорам: составим программу для группы на Фукуоке, дадим смету в VND по пунктам без скрытых платежей и сами позаботимся о гостях на месте.',
  navLabel: 'Партнёрам-турагентствам',
  breadcrumb: 'Партнёрам-турагентствам',
  eyebrow: 'Для турагентств и туроператоров',
  h1: 'Приглашаем турагентства к сотрудничеству по групповым турам на Фукуок',
  lead:
    'My Phu Quoc сам ведёт туристическую стойку в лобби отеля The Room Hotel в Сансет Тауне на юге Фукуока. Мы ищем зарубежные турагентства и туроператоров, которые отправляют группы на Фукуок. Наша команда составляет программу на острове, лично подтверждает каждое бронирование, даёт понятную смету и заботится о ваших гостях на месте всё время их пребывания.',
  ctaEmail: 'Отправить запрос по email',
  ctaWhatsapp: 'Написать в WhatsApp',
  whoTitle: 'С кем мы работаем',
  whoItems: [
    'Зарубежные турагентства и туроператоры, отправляющие группы на Фукуок',
    'Организаторы инсентив-туров, MICE и корпоративных поездок',
    'Организаторы школьных, семейных, клубных и тематических групп',
  ],
  whyTitle: 'Что получают ваши группы',
  whyItems: [
    {
      title: 'Расписание, удобное для группы',
      body:
        'Мы строим каждый день вокруг того, что действительно определяет программу на Фукуоке: время рейсов, вечерние шоу и салют в Сансет Тауне, часы работы канатной дороги на Хон Тхом и состояние моря для морских прогулок. Даже большая группа перемещается без долгих ожиданий, а при смене погоды мы сразу перестраиваем план на месте. Мы принимаем группы любого размера и уже работали с группой из 80 человек; условия согласуются в зависимости от численности.',
    },
    {
      title: 'Честные цены по пунктам',
      body:
        'До подтверждения вы получаете письменную смету для группы во вьетнамских донгах (VND) с разбивкой по услугам. Наши обычные тарифы на багги, автомобили и яхты уже опубликованы на сайте, а сверх согласованной сметы на месте ничего не взимается. Условия партнёрства для агентства согласуются отдельно для каждой группы.',
    },
    {
      title: 'Местная команда заботится о гостях',
      body:
        'Наша команда со стойки My Phu Quoc Travel Desk сама работает с группой на Фукуоке: встречает гостей, сверяет время трансферов, следит за программой дня и решает вопросы на месте. С агентствами и руководителями групп мы общаемся на английском. Стойка открыта ежедневно с 08:00 до 21:00.',
    },
    {
      title: 'Один контакт от сметы до вылета',
      body:
        'От первого запроса до последнего трансфера агентство общается с одной командой. Информация для туристов на сайте доступна на шести языках (английский, корейский, китайский, русский, японский и хинди), что помогает гостям подготовиться.',
    },
  ],
  servicesTitle: 'Что мы организуем и сопровождаем',
  servicesIntro: 'Мы собираем островную часть вашей программы и сами ведём её на месте:',
  services: [
    'Трансферы из аэропорта и в аэропорт, автомобили для экскурсий',
    'Экскурсии на багги по Сансет Тауну',
    'Морские прогулки по островам и билеты на канатную дорогу Хон Тхом',
    'Номера в отелях Сансет Тауна и пляжа Кхем',
    'Групповое питание с заранее проверенным меню и ценами',
    'Маршрут с учётом времени вечерних шоу и салюта в Сансет Тауне',
  ],
  servicesNote:
    'Морские прогулки и канатную дорогу обслуживают их лицензированные операторы. Мы бронируем их, встраиваем в программу и сопровождаем организацию на месте.',
  processTitle: 'Как мы работаем',
  steps: [
    { title: 'Отправьте запрос', body: 'Даты поездки, размер группы, гражданство и язык гостей, требования к отелю и бюджет.' },
    { title: 'Получите программу и смету', body: 'Мы присылаем программу по дням и смету в VND по пунктам.' },
    { title: 'Подтверждение', body: 'Подтверждаем отели, транспорт, билеты и питание и присылаем итоговую программу.' },
    { title: 'Забота на месте', body: 'Команда стойки сопровождает группу на Фукуоке и держит агентство в курсе.' },
  ],
  deskTitle: 'Наша туристическая стойка в Сансет Тауне',
  deskBody: 'Сотрудники агентств и руководители групп могут прийти к нам или позвонить. Здесь наша команда работает каждый день.',
  deskAddressLabel: 'Адрес',
  deskHoursLabel: 'Часы работы',
  deskHoursValue: 'Ежедневно 08:00–21:00 (время Вьетнама, GMT+7)',
  deskMapLabel: 'Открыть в Google Картах',
  faqTitle: 'Вопросы от турагентств',
  faq: [
    {
      q: 'Кто может стать партнёром My Phu Quoc?',
      a: 'Зарубежные турагентства, туроператоры, организаторы инсентив- и MICE-мероприятий, а также организаторы школьных, корпоративных или клубных групп, которые привозят группы на Фукуок.',
    },
    {
      q: 'Что My Phu Quoc может организовать для группы на Фукуоке?',
      a: 'Трансферы из аэропорта, автомобили для экскурсий, экскурсии на багги по Сансет Тауну, бронирование морских прогулок и канатной дороги Хон Тхом, номера в отелях Сансет Тауна и пляжа Кхем, групповое питание и программу с учётом вечерних шоу в Сансет Тауне.',
    },
    {
      q: 'Как рассчитывается цена для группы?',
      a: 'Каждая группа до подтверждения получает письменную смету во вьетнамских донгах (VND) с разбивкой по услугам. Сверх согласованной сметы на месте ничего не взимается. Условия партнёрства для агентства согласуются отдельно для каждой группы.',
    },
    {
      q: 'Группу какого размера вы можете принять?',
      a: 'Мы работаем и с большими группами и уже принимали группу из 80 человек. Транспорт, номера, питание и условия согласуются в зависимости от численности группы.',
    },
    {
      q: 'Кто заботится о группе во время пребывания?',
      a: 'Команда туристической стойки My Phu Quoc в лобби отеля The Room Hotel, 65 Đường Venice, Сансет Таун. Команда общается на английском, стойка открыта ежедневно с 08:00 до 21:00.',
    },
    {
      q: 'С чего начать?',
      a: 'Отправьте по email или в WhatsApp даты поездки, размер группы, гражданство и язык гостей, требования к отелю и бюджет. Мы ответим черновой программой и сметой.',
    },
  ],
  contactTitle: 'Отправьте запрос для группы',
  contactBody: 'Сообщите даты, размер группы и пожелания гостей — мы пришлём программу и смету.',
  emailLabel: 'Email',
  phoneLabel: 'Телефон / WhatsApp / Zalo',
  emailSubject: 'Запрос о партнёрстве: групповой тур на Фукуок',
  emailBody:
    'Название агентства:\nСтрана:\nДаты поездки:\nРазмер группы:\nГражданство / язык гостей:\nТребования к отелю:\nБюджет:\nДругие пожелания:\n',
  whatsappPrefill: 'Здравствуйте, My Phu Quoc! Мы турагентство и хотим получить смету на групповой тур на Фукуок. Даты / размер группы: ',
  serviceName: 'Организация групповых программ на Фукуоке и сопровождение на месте для турагентств',
  serviceType: 'Организация групповых программ и забота о гостях на месте',
}

const hi: TravelTradeCopy = {
  metaTitle: 'ट्रैवल एजेंसियों के लिए फू क्वोक ग्रुप टूर पार्टनर – सनसेट टाउन ऑन-साइट देखभाल | My Phu Quoc',
  metaDesc:
    'ट्रैवल एजेंसियों और टूर ऑपरेटरों के लिए: फू क्वोक में ग्रुप का कार्यक्रम, VND में मदवार कोटेशन बिना छिपे शुल्क, और सनसेट टाउन डेस्क से हमारी टीम द्वारा मेहमानों की सीधी देखभाल।',
  navLabel: 'ट्रैवल एजेंसी पार्टनर',
  breadcrumb: 'ट्रैवल एजेंसी पार्टनर',
  eyebrow: 'ट्रैवल एजेंसियों और टूर ऑपरेटरों के लिए',
  h1: 'फू क्वोक ग्रुप टूर के लिए हमारे साथ साझेदारी करें',
  lead:
    'My Phu Quoc दक्षिणी फू क्वोक के सनसेट टाउन में The Room Hotel की लॉबी में अपना ट्रैवल डेस्क खुद चलाता है। हम विदेश की उन ट्रैवल एजेंसियों और टूर ऑपरेटरों को पार्टनर बनाना चाहते हैं जो फू क्वोक में ग्रुप भेजते हैं। हमारी टीम द्वीप पर हर दिन का कार्यक्रम बनाती है, हर बुकिंग खुद पक्की करती है, साफ़ कीमतों के साथ कोटेशन देती है और मेहमानों के ठहरने के दौरान मौके पर उनकी देखभाल करती है।',
  ctaEmail: 'ईमेल से ग्रुप अनुरोध भेजें',
  ctaWhatsapp: 'WhatsApp पर बात करें',
  whoTitle: 'हम किनके साथ काम करते हैं',
  whoItems: [
    'फू क्वोक में ग्रुप भेजने वाली विदेशी ट्रैवल एजेंसियाँ और टूर ऑपरेटर',
    'इंसेंटिव, MICE और कंपनी ट्रिप आयोजक',
    'स्कूल, पारिवारिक मिलन, क्लब और विशेष रुचि वाले ग्रुप के आयोजक',
  ],
  whyTitle: 'आपके ग्रुप को क्या मिलता है',
  whyItems: [
    {
      title: 'ग्रुप के लिए सबसे अच्छा शेड्यूल',
      body:
        'हम हर दिन की योजना उन बातों के आधार पर बनाते हैं जो फू क्वोक का कार्यक्रम सच में तय करती हैं: फ़्लाइट का समय, सनसेट टाउन के शाम के शो और आतिशबाज़ी का समय, होन थॉम केबल कार के घंटे और बोट ट्रिप के लिए समुद्र की स्थिति। बड़ा ग्रुप भी बिना लंबे इंतज़ार के आगे बढ़ता है, और मौसम बदलने पर हम मौके पर ही योजना बदल देते हैं। किसी भी आकार के ग्रुप का स्वागत है: हम 80 मेहमानों के ग्रुप की देखभाल कर चुके हैं, और व्यवस्था ग्रुप के आकार के अनुसार तय होती है।',
    },
    {
      title: 'उचित और मदवार कीमतें',
      body:
        'पुष्टि से पहले आपको वियतनामी डोंग (VND) में हर सेवा का अलग-अलग लिखित ग्रुप कोटेशन मिलता है। बग्गी, कार और यॉट के हमारे सामान्य रेट इस साइट पर पहले से दिए हैं, और तय कोटेशन के अलावा मौके पर कोई अतिरिक्त शुल्क नहीं लिया जाता। एजेंसी के साथ साझेदारी की शर्तें हर ग्रुप के लिए आपसी सहमति से तय होती हैं।',
    },
    {
      title: 'स्थानीय टीम खुद देखभाल करती है',
      body:
        'My Phu Quoc Travel Desk की हमारी अपनी टीम फू क्वोक में ग्रुप को संभालती है: आगमन पर स्वागत, पिक-अप समय की जाँच, दिन का कार्यक्रम समय पर चलाना और मौके पर समस्याएँ सुलझाना। एजेंसियों और टूर लीडरों से हमारी टीम अंग्रेज़ी में बात करती है। डेस्क रोज़ 08:00 से 21:00 तक खुला रहता है।',
    },
    {
      title: 'कोटेशन से विदाई तक एक ही संपर्क',
      body:
        'पहले अनुरोध से आखिरी ट्रांसफ़र तक आपकी एजेंसी एक ही टीम से बात करती है। इस साइट पर यात्रियों की जानकारी छह भाषाओं (अंग्रेज़ी, कोरियाई, चीनी, रूसी, जापानी और हिंदी) में उपलब्ध है, जिससे मेहमानों को तैयारी में मदद मिलती है।',
    },
  ],
  servicesTitle: 'हम क्या व्यवस्था करते हैं और संभालते हैं',
  servicesIntro: 'हम आपके कार्यक्रम का फू क्वोक वाला हिस्सा तैयार करते हैं और मौके पर उसे खुद संभालते हैं:',
  services: [
    'एयरपोर्ट पिक-अप और ड्रॉप, घूमने के लिए वाहन',
    'सनसेट टाउन में बग्गी टूर',
    'आइलैंड-हॉपिंग बोट ट्रिप और होन थॉम केबल कार टिकट',
    'सनसेट टाउन और खेम बीच के होटल कमरे',
    'पहले से जाँचे गए मेन्यू और कीमतों के साथ ग्रुप भोजन',
    'सनसेट टाउन के शाम के शो और आतिशबाज़ी के समय के अनुसार रूट',
  ],
  servicesNote:
    'बोट ट्रिप और केबल कार उनके लाइसेंसधारी ऑपरेटर चलाते हैं। हम उन्हें बुक करते हैं, कार्यक्रम में फिट करते हैं और मौके पर व्यवस्था में साथ रहते हैं।',
  processTitle: 'प्रक्रिया',
  steps: [
    { title: 'अपनी ज़रूरत भेजें', body: 'यात्रा की तारीख़ें, ग्रुप का आकार, मेहमानों की राष्ट्रीयता और भाषा, होटल की ज़रूरतें और बजट।' },
    { title: 'कार्यक्रम और कोटेशन पाएँ', body: 'हम दिन-वार कार्यक्रम और VND में मदवार कोटेशन भेजते हैं।' },
    { title: 'पुष्टि', body: 'हम होटल, वाहन, टिकट और भोजन पक्के करते हैं और अंतिम कार्यक्रम भेजते हैं।' },
    { title: 'मौके पर देखभाल', body: 'हमारी डेस्क टीम फू क्वोक में ग्रुप की देखभाल करती है और एजेंसी को अपडेट देती है।' },
  ],
  deskTitle: 'सनसेट टाउन में हमारा ट्रैवल डेस्क',
  deskBody: 'एजेंसी स्टाफ़ और टूर लीडर हमसे मिलने आ सकते हैं या फ़ोन कर सकते हैं। यहीं हमारी टीम रोज़ काम करती है।',
  deskAddressLabel: 'पता',
  deskHoursLabel: 'समय',
  deskHoursValue: 'रोज़ 08:00–21:00 (वियतनाम समय, GMT+7)',
  deskMapLabel: 'Google Maps में खोलें',
  faqTitle: 'ट्रैवल एजेंसियों के सवाल',
  faq: [
    {
      q: 'My Phu Quoc का पार्टनर कौन बन सकता है?',
      a: 'फू क्वोक में ग्रुप लाने वाली विदेशी ट्रैवल एजेंसियाँ, टूर ऑपरेटर, इंसेंटिव और MICE प्लानर, और स्कूल, कंपनी या क्लब ग्रुप के आयोजक।',
    },
    {
      q: 'My Phu Quoc फू क्वोक में ग्रुप के लिए क्या व्यवस्था कर सकता है?',
      a: 'एयरपोर्ट ट्रांसफ़र, घूमने के लिए वाहन, सनसेट टाउन बग्गी टूर, आइलैंड-हॉपिंग और होन थॉम केबल कार बुकिंग, सनसेट टाउन और खेम बीच के होटल कमरे, ग्रुप भोजन, और सनसेट टाउन के शाम के शो के अनुसार कार्यक्रम।',
    },
    {
      q: 'ग्रुप की कीमत कैसे बताई जाती है?',
      a: 'हर ग्रुप को पुष्टि से पहले वियतनामी डोंग (VND) में सेवा-वार लिखित कोटेशन मिलता है। तय कोटेशन के अलावा मौके पर कोई शुल्क नहीं लिया जाता। एजेंसी के साथ साझेदारी की शर्तें हर ग्रुप के लिए आपसी सहमति से तय होती हैं।',
    },
    {
      q: 'आप कितने बड़े ग्रुप की देखभाल कर सकते हैं?',
      a: 'बड़े ग्रुप भी संभव हैं; हम 80 मेहमानों के ग्रुप की देखभाल कर चुके हैं। वाहन, कमरे, भोजन और शर्तें ग्रुप के आकार के अनुसार तय की जाती हैं।',
    },
    {
      q: 'ठहरने के दौरान ग्रुप की देखभाल कौन करता है?',
      a: 'सनसेट टाउन में 65 Đường Venice, The Room Hotel की लॉबी में स्थित My Phu Quoc ट्रैवल डेस्क की टीम। टीम अंग्रेज़ी में बात करती है, और डेस्क रोज़ 08:00 से 21:00 तक खुला रहता है।',
    },
    {
      q: 'शुरुआत कैसे करें?',
      a: 'यात्रा की तारीख़ें, ग्रुप का आकार, मेहमानों की राष्ट्रीयता और भाषा, होटल की ज़रूरतें और बजट ईमेल या WhatsApp पर भेजें। हम कार्यक्रम का मसौदा और कोटेशन भेजेंगे।',
    },
  ],
  contactTitle: 'ग्रुप अनुरोध भेजें',
  contactBody: 'तारीख़ें, ग्रुप का आकार और मेहमान क्या देखना चाहते हैं, बताइए। हम कार्यक्रम और कोटेशन के साथ जवाब देंगे।',
  emailLabel: 'ईमेल',
  phoneLabel: 'फ़ोन / WhatsApp / Zalo',
  emailSubject: 'फू क्वोक ग्रुप टूर साझेदारी अनुरोध',
  emailBody:
    'एजेंसी का नाम:\nदेश:\nयात्रा की तारीख़ें:\nग्रुप का आकार:\nमेहमानों की राष्ट्रीयता / भाषा:\nहोटल की ज़रूरतें:\nबजट:\nअन्य अनुरोध:\n',
  whatsappPrefill: 'नमस्ते My Phu Quoc! हम एक ट्रैवल एजेंसी हैं और फू क्वोक ग्रुप टूर का कोटेशन चाहते हैं। तारीख़ / ग्रुप का आकार: ',
  serviceName: 'ट्रैवल एजेंसियों के लिए फू क्वोक ग्रुप टूर योजना और मौके पर देखभाल',
  serviceType: 'ग्रुप टूर योजना और मौके पर मेहमानों की देखभाल',
}

const COPY: Partial<Record<Locale, TravelTradeCopy>> = { en, ko, zh, ja, ru, hi }

export function getTravelTradeCopy(locale: Locale): TravelTradeCopy {
  return COPY[locale] || en
}
