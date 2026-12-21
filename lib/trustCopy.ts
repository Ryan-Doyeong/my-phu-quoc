import type { Locale } from '@/lib/i18n/config'

/**
 * Trust copy shared by business pages, booking blocks and the About page (2026-12-18).
 * Goal: every listing says how (and whether) My Phu Quoc checked it, and booking links
 * state that the site earns no commission. zh/ru/ja/hi reviewed by ChatGPT 2026-12-21; vi (hidden locale) not reviewed.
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
    hi: 'My Phu Quoc की टीम द्वारा जाँचा गया',
    vi: 'Đã được đội ngũ My Phu Quoc kiểm tra',
  },
  sources: {
    en: 'Cross-checked with Google Maps and official channels',
    ko: '구글 지도·공식 채널과 대조 확인',
    zh: '已通过 Google 地图及官方渠道交叉核对',
    ru: 'Сверено по Google Картам и официальным каналам',
    ja: 'Google マップと公式情報を照合済み',
    hi: 'Google मैप्स और आधिकारिक चैनलों से मिलान किया गया',
    vi: 'Đã đối chiếu với Google Maps và kênh chính thức',
  },
  public: {
    en: 'Not yet checked by our team · compiled from public data',
    ko: '아직 팀 확인 전 · 공개 자료 기준',
    zh: '尚未经团队核实 · 根据公开资料整理',
    ru: 'Ещё не проверено командой · по открытым данным',
    ja: 'チーム未確認 · 公開データに基づく',
    hi: 'टीम ने अभी जाँच नहीं की है · सार्वजनिक डेटा पर आधारित',
    vi: 'Chưa được đội ngũ kiểm tra · tổng hợp từ dữ liệu công khai',
  },
}

export const CHECK_LEVEL_ICON: Record<CheckLevel, string> = { team: '✅', sources: '☑️', public: '○' }

export const HOW_WE_CHECK_LINK: L10n = {
  en: 'How we check listings',
  ko: '확인 방법 보기',
  zh: '我们如何核实商家信息',
  ru: 'Как мы проверяем информацию',
  ja: '掲載情報の確認方法',
  hi: 'हम जानकारी कैसे जाँचते हैं',
  vi: 'Cách chúng tôi kiểm tra',
}

export const CHECKED_ON: L10n = {
  en: 'Checked',
  ko: '확인일',
  zh: '核实日期',
  ru: 'Дата проверки',
  ja: '確認日',
  hi: 'जाँच की तारीख',
  vi: 'Ngày kiểm tra',
}

/** Shown next to booking link blocks. Ryan 2026-12-19: My Phu Quoc earns no commission from any booking link. */
export const AFFILIATE_NOTE: L10n = {
  en: 'My Phu Quoc receives no commission from any booking link. Links go to the provider’s own booking page for your convenience, and no business pays to be listed or recommended.',
  ko: '마이푸꾸옥은 어떤 예약 링크에서도 수수료를 받지 않습니다. 링크는 편의를 위해 업체의 예약 페이지로 연결할 뿐이며, 돈을 받고 게재하거나 추천하는 업체는 없습니다.',
  zh: 'My Phu Quoc 不从任何预订链接收取佣金。提供链接仅为方便您直接前往服务商自己的预订页面，也没有商家付费获得收录或推荐。',
  ru: 'My Phu Quoc не получает комиссию за бронирования по ссылкам. Для вашего удобства ссылки ведут на страницы бронирования самих поставщиков услуг. Ни одно заведение не платит за размещение или рекомендацию.',
  ja: 'My Phu Quoc はどの予約リンクからも紹介手数料を受け取っていません。リンクはお客様の利便性のために事業者自身の予約ページへ案内するもので、掲載やおすすめに対して事業者から料金を受け取ることもありません。',
  hi: 'My Phu Quoc किसी भी बुकिंग लिंक से कमीशन नहीं लेता। लिंक आपकी सुविधा के लिए सीधे सेवा प्रदाता के अपने बुकिंग पेज पर ले जाते हैं। कोई भी व्यवसाय सूची में शामिल होने या सिफारिश पाने के लिए भुगतान नहीं करता।',
  vi: 'My Phu Quoc không nhận hoa hồng từ bất kỳ liên kết đặt chỗ nào. Liên kết chỉ dẫn đến trang đặt chỗ của nhà cung cấp cho tiện, và không cơ sở nào trả tiền để được đăng hay giới thiệu.',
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
      ['✅ 已由 My Phu Quoc 团队核实', '我们在日落小镇的旅游服务台通过实地走访或联系商家，核实了营业时间、价格和联系方式。'],
      ['☑️ 已通过多方资料核对', '信息已与 Google 地图及商家官方渠道核对，但团队尚未直接核实。'],
      ['○ 尚未核实', '根据 Google 地图、OpenStreetMap 等公开资料整理，到访前请确认。'],
    ],
    rules: ['商家无法付费获得“已核实”或“推荐”标记。', '发现错误？请发邮件告知我们，核实后我们会更正。'],
  },
  ru: {
    title: 'Как мы проверяем информацию',
    intro: 'На странице каждого заведения указано, как и когда проверены данные. Есть три уровня проверки:',
    levels: [
      ['✅ Проверено командой My Phu Quoc', 'Наш туристический офис в Сансет-Тауне подтвердил часы работы, цены и контакты, посетив заведение или связавшись с ним.'],
      ['☑️ Сверено с источниками', 'Информация сверена по Google Картам и официальным каналам заведения, но наша команда ещё не подтвердила её.'],
      ['○ Ещё не проверено', 'Информация собрана из открытых источников, таких как Google Карты и OpenStreetMap. Уточните её перед визитом.'],
    ],
    rules: ['Заведения не могут заплатить за отметку «Проверено» или «Рекомендуем».', 'Нашли ошибку? Напишите нам на электронную почту — исправим после проверки.'],
  },
  ja: {
    title: '掲載情報の確認方法',
    intro: '各事業者のページには、情報をいつ・どのように確認したかを表示しています。確認レベルは3段階です。',
    levels: [
      ['✅ My Phu Quoc チームが確認済み', 'サンセットタウンの当トラベルデスクが、現地への訪問または事業者への連絡を通じて、営業時間・料金・連絡先を確認しました。'],
      ['☑️ 情報源と照合済み', 'Google マップや事業者の公式情報と照合済みですが、チームによる直接確認はまだです。'],
      ['○ 未確認', 'Google マップや OpenStreetMap などの公開データをもとにまとめた情報です。訪問前にご確認ください。'],
    ],
    rules: ['事業者が料金を支払って「確認済み」や「おすすめ」の表示を得ることはできません。', '誤りを見つけたらメールでお知らせください。確認後に修正します。'],
  },
  hi: {
    title: 'हम जानकारी कैसे जाँचते हैं',
    intro: 'हर व्यवसाय के पेज पर बताया जाता है कि जानकारी कैसे और कब जाँची गई। जाँच के तीन स्तर हैं:',
    levels: [
      ['✅ My Phu Quoc की टीम द्वारा जाँचा गया', 'सनसेट टाउन में हमारे ट्रैवल डेस्क ने संबंधित व्यवसाय में जाकर या उससे संपर्क करके खुलने-बंद होने के समय, कीमतों और संपर्क विवरण की पुष्टि की।'],
      ['☑️ स्रोतों से मिलान किया गया', 'जानकारी का Google मैप्स और व्यवसाय के आधिकारिक चैनलों से मिलान किया गया है, लेकिन टीम ने अभी खुद इसकी पुष्टि नहीं की है।'],
      ['○ अभी जाँचा नहीं गया', 'Google मैप्स और OpenStreetMap जैसे सार्वजनिक स्रोतों से जुटाई गई जानकारी। जाने से पहले पुष्टि करें।'],
    ],
    rules: ['व्यवसाय पैसे देकर "जाँचा गया" या "सुझाया गया" का लेबल नहीं पा सकते।', 'कोई गलती दिखे तो हमें ईमेल करें। पुष्टि होते ही हम उसे सुधार देंगे।'],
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
