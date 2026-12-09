import type { Locale } from '@/lib/i18n/config'
import { TRAVEL_TRADE_PATH } from '@/lib/travelTradeNav'

/**
 * 해외 여행사용 단체 일정 예시 페이지 — /travel-agency-partners/group-itineraries
 * 2026-12-09: 여행사 파트너 모집 페이지(#172) 다음 단계. 일정 본문은 data/group-itineraries-20261209.json
 * (안티 초안 → Claude 검수, 모든 시간·운영 사실에 출처 URL). 가격·인원 한도 등 확인 안 된 숫자는 넣지 않는다.
 * 자기 소개에 DMC·랜드사·ground handling 표현 금지(베트남 국제여행업 허가 없음).
 * zh/ja/ru/hi 는 AI 번역(원어민 미검수).
 */
export const GROUP_ITINERARIES_PATH = `${TRAVEL_TRADE_PATH}/group-itineraries`

export interface GroupItinerariesCopy {
  metaTitle: string
  metaDesc: string
  breadcrumb: string
  eyebrow: string
  h1: string
  lead: string
  ctaEmail: string
  ctaPartners: string
  tocTitle: string
  dayLabel: (n: number) => string
  tipLabel: string
  bestForLabel: string
  checklistTitle: string
  checklistIntro: string
  faqTitle: string
  sourcesTitle: string
  sourcesNote: string
  contactTitle: string
  contactBody: string
  emailSubject: string
  emailBody: string
}

const en: GroupItinerariesCopy = {
  metaTitle: 'Phu Quoc Group Tour Itineraries for Travel Agencies (Sample Programs) | My Phu Quoc',
  metaDesc:
    'Three sample group programs for Phu Quoc: 3N4D South Island, 4N5D South + North, and a Sunset Town incentive evening with a Tuesday alternative. Timed around cable car breaks, show days and transfer times.',
  breadcrumb: 'Group itineraries',
  eyebrow: 'For travel agencies & group organisers',
  h1: 'Phu Quoc group itineraries: sample programs for travel agencies',
  lead:
    'Three program shapes our Sunset Town travel desk team uses as a starting point for group quotes. Every time slot is planned around real operating rules (cable car midday pause, Kiss of the Sea Tuesday closure, cross-island drive times), and each program is adjusted to your flight times, group profile and season.',
  ctaEmail: 'Request a group quote',
  ctaPartners: 'Partner overview',
  tocTitle: 'Sample programs',
  dayLabel: (n) => `Day ${n}`,
  tipLabel: 'Group tip',
  bestForLabel: 'Best for',
  checklistTitle: 'Group operations checklist for Phu Quoc',
  checklistIntro: 'The timing rules we check before confirming any group schedule.',
  faqTitle: 'Questions about group programs',
  sourcesTitle: 'Sources for times and operating rules',
  sourcesNote: 'Times were checked on 2026-12-09 and can change; we re-confirm them with each operator before your group arrives.',
  contactTitle: 'Send us your group brief',
  contactBody:
    'Share travel dates, headcount, hotel zone preference and flight times. We reply with a draft schedule and an itemised written quote in VND.',
  emailSubject: 'Group program request – Phu Quoc',
  emailBody:
    'Agency name:\nTravel dates:\nNumber of guests:\nFlights (arrival / departure):\nPreferred program (3N4D South / 4N5D South + North / Incentive evening / custom):\nHotel zone (Sunset Town / Khem Beach / other):\nNotes:\n',
}

const ko: GroupItinerariesCopy = {
  metaTitle: '여행사용 푸꾸옥 단체 일정 예시 3종 (남부 3박4일·남북부 4박5일·인센티브 저녁) | 마이푸꾸옥',
  metaDesc:
    '푸꾸옥 단체 일정 예시: 남부 집중 3박4일, 남부+북부 4박5일, 선셋타운 인센티브 저녁 프로그램(화요일 대안 포함). 케이블카 점심 중단, 공연 휴무일, 이동 시간을 반영했습니다.',
  breadcrumb: '단체 일정 예시',
  eyebrow: '해외 여행사·단체 담당자용',
  h1: '푸꾸옥 단체 일정 예시: 여행사를 위한 샘플 프로그램 3종',
  lead:
    '선셋타운 여행 데스크 팀이 단체 견적의 출발점으로 쓰는 일정 3종입니다. 모든 시간대는 실제 운영 규칙(케이블카 점심 운행 중단, 키스 오브 더 씨 화요일 휴무, 남북 이동 시간)에 맞춰 짰고, 항공 시간·단체 성격·계절에 맞춰 조정합니다.',
  ctaEmail: '단체 견적 요청',
  ctaPartners: '파트너 안내',
  tocTitle: '일정 예시',
  dayLabel: (n) => `${n}일차`,
  tipLabel: '단체 운영 팁',
  bestForLabel: '추천 단체',
  checklistTitle: '푸꾸옥 단체 운영 체크리스트',
  checklistIntro: '단체 일정을 확정하기 전에 저희가 확인하는 시간 규칙입니다.',
  faqTitle: '단체 일정 자주 묻는 질문',
  sourcesTitle: '시간·운영 정보 출처',
  sourcesNote: '2026-12-09 확인 기준이며 바뀔 수 있습니다. 단체 도착 전 각 운영사에 다시 확인합니다.',
  contactTitle: '단체 정보를 보내 주세요',
  contactBody: '여행 날짜, 인원, 선호 숙소 지역, 항공 시간을 알려 주시면 일정 초안과 항목별 VND 서면 견적으로 답드립니다.',
  emailSubject: '푸꾸옥 단체 일정 문의',
  emailBody:
    '여행사명:\n여행 날짜:\n인원:\n항공편(도착/출발):\n희망 일정(남부 3박4일 / 남부+북부 4박5일 / 인센티브 저녁 / 맞춤):\n숙소 지역(선셋타운 / 켐비치 / 기타):\n요청 사항:\n',
}

const zh: GroupItinerariesCopy = {
  metaTitle: '富国岛团队行程示例（旅行社用）：南部3晚4天·南北4晚5天·奖励旅游晚间 | My Phu Quoc',
  metaDesc:
    '富国岛团队行程示例：南部3晚4天、南部+北部4晚5天、日落小镇奖励旅游晚间方案（含周二替代方案）。已按缆车午休、演出休演日和交通时间安排。',
  breadcrumb: '团队行程示例',
  eyebrow: '面向海外旅行社与团队负责人',
  h1: '富国岛团队行程：旅行社参考方案3种',
  lead:
    '这是日落小镇旅行服务台团队制作团队报价时使用的三种行程框架。每个时段都按照实际运营规则安排（缆车午间停运、Kiss of the Sea 周二休演、南北往返车程），并根据航班时间、团队类型和季节调整。',
  ctaEmail: '索取团队报价',
  ctaPartners: '合作介绍',
  tocTitle: '行程示例',
  dayLabel: (n) => `第${n}天`,
  tipLabel: '团队提示',
  bestForLabel: '适合',
  checklistTitle: '富国岛团队运营检查清单',
  checklistIntro: '确认团队行程前我们核对的时间规则。',
  faqTitle: '团队行程常见问题',
  sourcesTitle: '时间与运营信息来源',
  sourcesNote: '以2026-12-09核实为准，可能变动；团队抵达前我们会再次向各运营方确认。',
  contactTitle: '发送团队需求',
  contactBody: '请告知出行日期、人数、希望的住宿区域和航班时间，我们将回复行程草案及以越南盾（VND）列明的分项书面报价。',
  emailSubject: '富国岛团队行程咨询',
  emailBody:
    '旅行社名称：\n出行日期：\n人数：\n航班（抵达/离开）：\n希望的行程（南部3晚4天 / 南部+北部4晚5天 / 奖励旅游晚间 / 定制）：\n住宿区域（日落小镇 / 凯姆海滩 / 其他）：\n备注：\n',
}

const ja: GroupItinerariesCopy = {
  metaTitle: '旅行会社向けフーコック団体旅程モデル3種（南部3泊4日・南北4泊5日・インセンティブ夜） | My Phu Quoc',
  metaDesc:
    'フーコック島の団体旅程モデル：南部3泊4日、南部＋北部4泊5日、サンセットタウンのインセンティブ夜プログラム（火曜日の代替案付き）。ロープウェイの昼休止、ショー休演日、移動時間を反映。',
  breadcrumb: '団体旅程モデル',
  eyebrow: '海外旅行会社・団体ご担当者様向け',
  h1: 'フーコック島の団体旅程：旅行会社向けモデルプログラム3種',
  lead:
    'サンセットタウンの旅行デスクチームが団体見積もりの出発点として使う3つの旅程です。各時間帯は実際の運営ルール（ロープウェイの昼休止、Kiss of the Sea の火曜休演、南北の移動時間）に合わせて組み、航空便・団体の特性・季節に合わせて調整します。',
  ctaEmail: '団体見積もりを依頼',
  ctaPartners: 'パートナー案内',
  tocTitle: 'モデルプログラム',
  dayLabel: (n) => `${n}日目`,
  tipLabel: '団体運営のポイント',
  bestForLabel: 'おすすめ',
  checklistTitle: 'フーコック団体運営チェックリスト',
  checklistIntro: '団体日程を確定する前に確認している時間のルールです。',
  faqTitle: '団体旅程に関するよくある質問',
  sourcesTitle: '時間・運営情報の出典',
  sourcesNote: '2026-12-09時点の確認内容で、変更される場合があります。団体到着前に各運営会社へ再確認します。',
  contactTitle: '団体概要をお送りください',
  contactBody: '旅行日程、人数、希望の宿泊エリア、航空便の時間をお知らせください。旅程案とVND建ての項目別見積書でご返信します。',
  emailSubject: 'フーコック団体旅程のお問い合わせ',
  emailBody:
    '旅行会社名：\n旅行日程：\n人数：\n航空便（到着／出発）：\n希望の旅程（南部3泊4日／南部＋北部4泊5日／インセンティブ夜／カスタム）：\n宿泊エリア（サンセットタウン／ケムビーチ／その他）：\n備考：\n',
}

const ru: GroupItinerariesCopy = {
  metaTitle: 'Групповые программы по Фукуоку для турагентств: 3/4 юг, 4/5 юг + север, вечер инсентив | My Phu Quoc',
  metaDesc:
    'Примеры групповых программ на Фукуоке: 3 ночи / 4 дня на юге, 4 ночи / 5 дней юг + север и вечер инсентив в Сансет-Тауне с вариантом на вторник. С учётом перерыва канатной дороги, выходных шоу и времени в пути.',
  breadcrumb: 'Групповые программы',
  eyebrow: 'Для турагентств и организаторов групп',
  h1: 'Групповые программы на Фукуоке: примеры для турагентств',
  lead:
    'Три схемы программ, с которых команда нашей туристической стойки в Сансет-Тауне начинает расчёт для групп. Каждый временной блок учитывает реальные правила работы (дневной перерыв канатной дороги, выходной Kiss of the Sea по вторникам, время переезда юг–север) и подстраивается под рейсы, состав группы и сезон.',
  ctaEmail: 'Запросить расчёт для группы',
  ctaPartners: 'О партнёрстве',
  tocTitle: 'Примеры программ',
  dayLabel: (n) => `День ${n}`,
  tipLabel: 'Совет для группы',
  bestForLabel: 'Подходит для',
  checklistTitle: 'Чек-лист для групп на Фукуоке',
  checklistIntro: 'Правила по времени, которые мы проверяем перед подтверждением программы.',
  faqTitle: 'Вопросы о групповых программах',
  sourcesTitle: 'Источники по времени и правилам работы',
  sourcesNote: 'Проверено 2026-12-09, данные могут меняться; перед приездом группы мы повторно уточняем их у операторов.',
  contactTitle: 'Отправьте данные группы',
  contactBody:
    'Укажите даты, число гостей, предпочтительный район проживания и время рейсов. Мы ответим черновиком программы и письменным постатейным расчётом в VND.',
  emailSubject: 'Запрос групповой программы – Фукуок',
  emailBody:
    'Агентство:\nДаты поездки:\nКоличество гостей:\nРейсы (прилёт / вылет):\nПрограмма (юг 3/4 / юг + север 4/5 / вечер инсентив / индивидуально):\nРайон проживания (Сансет-Таун / пляж Кхем / другое):\nПримечания:\n',
}

const hi: GroupItinerariesCopy = {
  metaTitle: 'ट्रैवल एजेंसियों के लिए फू क्वोक ग्रुप यात्रा कार्यक्रम (3 नमूना प्रोग्राम) | My Phu Quoc',
  metaDesc:
    'फू क्वोक के ग्रुप यात्रा नमूने: दक्षिण 3 रात/4 दिन, दक्षिण + उत्तर 4 रात/5 दिन, और सनसेट टाउन इंसेंटिव शाम (मंगलवार विकल्प सहित)। केबल कार ब्रेक, शो बंद दिन और यात्रा समय के अनुसार।',
  breadcrumb: 'ग्रुप यात्रा कार्यक्रम',
  eyebrow: 'ट्रैवल एजेंसियों और ग्रुप आयोजकों के लिए',
  h1: 'फू क्वोक ग्रुप यात्रा कार्यक्रम: ट्रैवल एजेंसियों के लिए 3 नमूना प्रोग्राम',
  lead:
    'ये तीन प्रोग्राम हमारी सनसेट टाउन ट्रैवल डेस्क टीम ग्रुप कोटेशन की शुरुआत के लिए इस्तेमाल करती है। हर समय-खंड वास्तविक संचालन नियमों (केबल कार का दोपहर ब्रेक, मंगलवार को Kiss of the Sea बंद, दक्षिण–उत्तर यात्रा समय) के अनुसार बनाया गया है और आपकी उड़ानों, ग्रुप और मौसम के अनुसार बदला जाता है।',
  ctaEmail: 'ग्रुप कोटेशन माँगें',
  ctaPartners: 'पार्टनर जानकारी',
  tocTitle: 'नमूना प्रोग्राम',
  dayLabel: (n) => `दिन ${n}`,
  tipLabel: 'ग्रुप टिप',
  bestForLabel: 'किसके लिए',
  checklistTitle: 'फू क्वोक ग्रुप संचालन चेकलिस्ट',
  checklistIntro: 'किसी भी ग्रुप शेड्यूल की पुष्टि से पहले हम ये समय नियम जाँचते हैं।',
  faqTitle: 'ग्रुप प्रोग्राम से जुड़े सवाल',
  sourcesTitle: 'समय और संचालन जानकारी के स्रोत',
  sourcesNote: '2026-12-09 को जाँचा गया; समय बदल सकते हैं। ग्रुप के आने से पहले हम हर ऑपरेटर से दोबारा पुष्टि करते हैं।',
  contactTitle: 'अपने ग्रुप की जानकारी भेजें',
  contactBody: 'यात्रा तिथियाँ, मेहमानों की संख्या, पसंदीदा होटल क्षेत्र और उड़ान समय बताएँ। हम शेड्यूल का मसौदा और VND में मदवार लिखित कोटेशन भेजेंगे।',
  emailSubject: 'ग्रुप प्रोग्राम अनुरोध – फू क्वोक',
  emailBody:
    'एजेंसी का नाम:\nयात्रा तिथियाँ:\nमेहमानों की संख्या:\nउड़ानें (आगमन / प्रस्थान):\nपसंदीदा प्रोग्राम (दक्षिण 3N4D / दक्षिण + उत्तर 4N5D / इंसेंटिव शाम / कस्टम):\nहोटल क्षेत्र (सनसेट टाउन / खेम बीच / अन्य):\nटिप्पणी:\n',
}

const COPY: Partial<Record<Locale, GroupItinerariesCopy>> = { en, ko, zh, ja, ru, hi }

export function getGroupItinerariesCopy(locale: Locale): GroupItinerariesCopy {
  return COPY[locale] || en
}
