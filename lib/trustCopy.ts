import type { Locale } from '@/lib/i18n/config'

/**
 * Trust copy shared by business pages, booking blocks and the About page (2026-12-18).
 * Goal: every listing says how (and whether) My Phu Quoc checked it, and every paid
 * booking link is disclosed. Non-EN/KO strings are AI translations — send to ChatGPT QA.
 */

type L10n = Record<Locale, string>

export const pick = (map: L10n, locale: Locale) => map[locale] || map.en

/** Anchor of the "How we check listings" section on the About page. */
export const HOW_WE_CHECK_ANCHOR = 'how-we-check'

export type CheckLevel = 'team' | 'sources' | 'public'

/** Maps businesses.verification_status to a public check level. */
export function checkLevelFor(verificationStatus: unknown): CheckLevel {
  if (verificationStatus === 'verified') return 'team'
  if (verificationStatus === 'ai_checked') return 'sources'
  return 'public'
}

export const CHECK_LEVEL_LABEL: Record<CheckLevel, L10n> = {
  team: {
    en: 'Checked by the My Phu Quoc team',
    ko: '마이푸꾸옥 팀이 직접 확인',
    zh: '已由 My Phu Quoc 团队核实',
    ru: 'Проверено командой My Phu Quoc',
    ja: 'My Phu Quoc チームが確認済み',
    hi: 'My Phu Quoc टीम द्वारा जाँचा गया',
    vi: 'Đã được đội ngũ My Phu Quoc kiểm tra',
  },
  sources: {
    en: 'Cross-checked with Google Maps and official channels',
    ko: '구글 지도·공식 채널과 대조 확인',
    zh: '已与 Google 地图及官方渠道交叉核对',
    ru: 'Сверено с Google Картами и официальными каналами',
    ja: 'Google マップと公式チャネルで照合済み',
    hi: 'Google मैप्स और आधिकारिक चैनलों से मिलान किया गया',
    vi: 'Đã đối chiếu với Google Maps và kênh chính thức',
  },
  public: {
    en: 'Not yet checked by our team · compiled from public data',
    ko: '아직 팀 확인 전 · 공개 자료 기준',
    zh: '尚未经团队核实 · 根据公开资料整理',
    ru: 'Ещё не проверено командой · по открытым данным',
    ja: 'チーム未確認 · 公開データに基づく',
    hi: 'टीम द्वारा अभी जाँचा नहीं गया · सार्वजनिक डेटा पर आधारित',
    vi: 'Chưa được đội ngũ kiểm tra · tổng hợp từ dữ liệu công khai',
  },
}

export const CHECK_LEVEL_ICON: Record<CheckLevel, string> = { team: '✅', sources: '☑️', public: '○' }

export const HOW_WE_CHECK_LINK: L10n = {
  en: 'How we check listings',
  ko: '확인 방법 보기',
  zh: '我们如何核实信息',
  ru: 'Как мы проверяем',
  ja: '確認方法について',
  hi: 'हम कैसे जाँचते हैं',
  vi: 'Cách chúng tôi kiểm tra',
}

export const CHECKED_ON: L10n = {
  en: 'Checked',
  ko: '확인일',
  zh: '核实日期',
  ru: 'Дата проверки',
  ja: '確認日',
  hi: 'जाँच तिथि',
  vi: 'Ngày kiểm tra',
}

/** Shown next to every paid booking link block. */
export const AFFILIATE_NOTE: L10n = {
  en: 'Some booking links are affiliate links: My Phu Quoc may earn a commission when you book, at no extra cost to you. This never decides what we list or recommend.',
  ko: '일부 예약 링크는 제휴 링크입니다. 이 링크로 예약하면 마이푸꾸옥이 수수료를 받을 수 있으며, 고객이 내는 금액은 같습니다. 수수료는 게재·추천 여부에 영향을 주지 않습니다.',
  zh: '部分预订链接为联盟链接：通过链接预订时，My Phu Quoc 可能获得佣金，您支付的价格不变。佣金不会影响我们收录或推荐的内容。',
  ru: 'Некоторые ссылки на бронирование партнёрские: при бронировании My Phu Quoc может получить комиссию, для вас цена не меняется. Это никогда не влияет на то, что мы публикуем и рекомендуем.',
  ja: '一部の予約リンクはアフィリエイトリンクです。リンク経由で予約すると My Phu Quoc が手数料を受け取る場合がありますが、お客様の料金は変わりません。掲載や推薦の判断には影響しません。',
  hi: 'कुछ बुकिंग लिंक एफ़िलिएट लिंक हैं: इनसे बुक करने पर My Phu Quoc को कमीशन मिल सकता है, आपकी कीमत वही रहती है। इससे यह तय नहीं होता कि हम क्या दिखाते या सुझाते हैं।',
  vi: 'Một số liên kết đặt chỗ là liên kết liên kết (affiliate): My Phu Quoc có thể nhận hoa hồng khi bạn đặt, giá của bạn không đổi. Điều này không quyết định nội dung chúng tôi đăng hay giới thiệu.',
}

/** About page: "How we check listings" section. */
export const HOW_WE_CHECK_SECTION: Record<Locale, { title: string; intro: string; levels: [string, string][]; rules: string[] }> = {
  en: {
    title: 'How we check listings',
    intro: 'Every business page shows how its details were checked and when. There are three levels:',
    levels: [
      ['✅ Checked by the My Phu Quoc team', 'Our travel desk in Sunset Town confirmed the details (hours, prices, contact) by visiting or contacting the business.'],
      ['☑️ Cross-checked with sources', 'Details were matched against Google Maps and the business’s official channels, but our team has not confirmed them yet.'],
      ['○ Not yet checked', 'Compiled from public data such as Google Maps and OpenStreetMap. Please confirm before you visit.'],
    ],
    rules: [
      'Businesses cannot pay to be marked as checked or recommended.',
      'Found a mistake? Email us and we correct it once confirmed.',
    ],
  },
  ko: {
    title: '업체 정보 확인 방법',
    intro: '모든 업체 페이지에 정보를 어떻게, 언제 확인했는지 표시합니다. 확인 단계는 세 가지입니다.',
    levels: [
      ['✅ 마이푸꾸옥 팀이 직접 확인', '선셋타운에 있는 마이푸꾸옥 여행 데스크가 방문하거나 연락해서 영업시간, 가격, 연락처를 확인했습니다.'],
      ['☑️ 자료와 대조 확인', '구글 지도와 업체 공식 채널의 정보와 맞춰 보았지만, 아직 팀이 직접 확인하지는 않았습니다.'],
      ['○ 아직 확인 전', '구글 지도, OpenStreetMap 같은 공개 자료를 모은 정보입니다. 방문 전에 한 번 더 확인해 주세요.'],
    ],
    rules: [
      '업체가 돈을 내고 확인 표시나 추천을 받을 수 없습니다.',
      '잘못된 정보를 발견하면 이메일로 알려 주세요. 확인되는 대로 고칩니다.',
    ],
  },
  zh: {
    title: '我们如何核实商家信息',
    intro: '每个商家页面都会标明信息的核实方式和日期，共分三个等级：',
    levels: [
      ['✅ 已由 My Phu Quoc 团队核实', '我们位于日落小镇的旅游服务台通过到访或联系商家，确认了营业时间、价格和联系方式。'],
      ['☑️ 已与资料交叉核对', '信息已与 Google 地图及商家官方渠道比对，但团队尚未亲自确认。'],
      ['○ 尚未核实', '根据 Google 地图、OpenStreetMap 等公开资料整理，到访前请再次确认。'],
    ],
    rules: ['商家无法付费获得“已核实”或“推荐”标记。', '发现错误请发邮件告知，核实后我们会尽快更正。'],
  },
  ru: {
    title: 'Как мы проверяем информацию',
    intro: 'На странице каждого заведения указано, как и когда проверены данные. Уровней три:',
    levels: [
      ['✅ Проверено командой My Phu Quoc', 'Наша турстойка в Сансет-Тауне подтвердила часы работы, цены и контакты, посетив заведение или связавшись с ним.'],
      ['☑️ Сверено с источниками', 'Данные сверены с Google Картами и официальными каналами заведения, но наша команда ещё не подтвердила их.'],
      ['○ Ещё не проверено', 'Собрано из открытых данных (Google Карты, OpenStreetMap). Пожалуйста, уточняйте перед визитом.'],
    ],
    rules: ['Заведения не могут заплатить за отметку «проверено» или «рекомендуем».', 'Нашли ошибку? Напишите нам — исправим после проверки.'],
  },
  ja: {
    title: '掲載情報の確認方法',
    intro: 'すべての店舗ページに、情報をいつ・どのように確認したかを表示しています。確認レベルは3段階です。',
    levels: [
      ['✅ My Phu Quoc チームが確認済み', 'サンセットタウンにある当トラベルデスクが訪問または連絡し、営業時間・料金・連絡先を確認しました。'],
      ['☑️ 情報源と照合済み', 'Google マップや店舗の公式チャネルと照合済みですが、チームによる直接確認はまだです。'],
      ['○ 未確認', 'Google マップや OpenStreetMap などの公開データをまとめた情報です。訪問前にご確認ください。'],
    ],
    rules: ['店舗が料金を払って「確認済み」や「おすすめ」の表示を得ることはできません。', '誤りを見つけたらメールでお知らせください。確認後に修正します。'],
  },
  hi: {
    title: 'हम जानकारी कैसे जाँचते हैं',
    intro: 'हर व्यवसाय पेज पर लिखा होता है कि जानकारी कैसे और कब जाँची गई। इसके तीन स्तर हैं:',
    levels: [
      ['✅ My Phu Quoc टीम द्वारा जाँचा गया', 'सनसेट टाउन में हमारे ट्रैवल डेस्क ने व्यवसाय पर जाकर या संपर्क करके समय, कीमतें और संपर्क विवरण पक्का किया।'],
      ['☑️ स्रोतों से मिलान किया गया', 'जानकारी Google मैप्स और व्यवसाय के आधिकारिक चैनलों से मिलाई गई, पर टीम ने अभी खुद पक्का नहीं किया।'],
      ['○ अभी जाँचा नहीं गया', 'Google मैप्स और OpenStreetMap जैसे सार्वजनिक डेटा से संकलित। जाने से पहले पुष्टि करें।'],
    ],
    rules: ['व्यवसाय पैसे देकर "जाँचा गया" या "सुझाया गया" का निशान नहीं ले सकते।', 'कोई गलती दिखे तो ईमेल करें, पुष्टि होते ही हम सुधार देते हैं।'],
  },
  vi: {
    title: 'Cách chúng tôi kiểm tra thông tin',
    intro: 'Mỗi trang cơ sở đều ghi rõ thông tin được kiểm tra thế nào và khi nào. Có ba mức:',
    levels: [
      ['✅ Đã được đội ngũ My Phu Quoc kiểm tra', 'Quầy du lịch của chúng tôi tại Sunset Town đã xác nhận giờ mở cửa, giá và liên hệ bằng cách đến hoặc liên lạc với cơ sở.'],
      ['☑️ Đã đối chiếu nguồn', 'Thông tin đã được đối chiếu với Google Maps và kênh chính thức của cơ sở, nhưng đội ngũ chưa trực tiếp xác nhận.'],
      ['○ Chưa kiểm tra', 'Tổng hợp từ dữ liệu công khai như Google Maps, OpenStreetMap. Vui lòng xác nhận trước khi đến.'],
    ],
    rules: ['Cơ sở không thể trả tiền để được đánh dấu "đã kiểm tra" hay "đề xuất".', 'Phát hiện sai sót? Hãy email cho chúng tôi, chúng tôi sẽ sửa sau khi xác nhận.'],
  },
}
