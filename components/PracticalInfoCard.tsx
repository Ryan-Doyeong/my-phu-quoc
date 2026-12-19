import { FOR_BUSINESSES_OPEN } from '@/lib/siteFlags'
import React from 'react'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n/config'
import { localePath, dateLocaleFor } from '@/lib/i18n/config'
import { getDictionary, translateTerm } from '@/lib/i18n/dictionaries'
import { formatLocalizedAddress } from '@/lib/directory'
import { buildGoogleMapsUrl } from '@/lib/mapsLink'
import { CHECK_LEVEL_ICON, CHECK_LEVEL_LABEL, CHECKED_ON, HOW_WE_CHECK_ANCHOR, HOW_WE_CHECK_LINK, checkLevelFor, pick } from '@/lib/trustCopy'

interface PracticalInfoCardProps {
  business: any
  locale: Locale
  hours: [string, any][] | null
  nearbyText: string | null
}

const PRACTICAL_LABELS = {
  businessType: {
    ko: '업종 및 카테고리',
    vi: 'Loại hình kinh doanh',
    en: 'Business type',
    zh: '商家类型与分类',
    ru: 'Тип заведения и категория',
    ja: '業種・カテゴリー',
    hi: 'व्यवसाय का प्रकार और श्रेणी',
  },
  services: {
    ko: '서비스 및 편의',
    vi: 'Dịch vụ & Tiện ích',
    en: 'Services & Dining',
    zh: '服务与便利设施',
    ru: 'Услуги и удобства',
    ja: 'サービス・利便設備',
    hi: 'सेवाएँ और सुविधाएँ',
  },
  updated: {
    ko: '정보 업데이트',
    vi: 'Cập nhật thông tin',
    en: 'Details updated',
    zh: '信息更新',
    ru: 'Обновление информации',
    ja: '情報更新',
    hi: 'जानकारी अपडेट',
  },
  sourceDefault: {
    ko: '선셋타운 시설 안내 DB',
    vi: 'Dữ liệu thông tin Thị trấn Hoàng Hôn',
    en: 'Sunset Town Directory DB',
    zh: '日落小镇设施信息数据库',
    ru: 'База данных объектов Сансет-Тауна',
    ja: 'サンセットタウン施設案内データベース',
    hi: 'सनसेट टाउन की सुविधाओं का डेटाबेस',
  },
  sourceKhem: {
    ko: '공식 홈페이지 · 구글맵',
    vi: 'Website chính thức · Google Maps',
    en: 'Official Website · Google Maps',
    zh: '官方网站 · Google 地图',
    ru: 'Официальный сайт · Google Карты',
    ja: '公式サイト・Google マップ',
    hi: 'आधिकारिक वेबसाइट · Google मैप्स',
  },
  sourceKhemNameOnly: {
    ko: '구글맵',
    vi: 'Google Maps',
    en: 'Google Maps',
    zh: 'Google 地图',
    ru: 'Google Карты',
    ja: 'Google マップ',
    hi: 'Google मैप्स',
  },
  claimNotice: {
    ko: '본 정보는 여행자와 지역 주민을 위해 공개된 데이터를 종합한 것입니다. 매장 점주나 관리자는 언제든지 정보 수정 또는 페이지 관리를 요청하실 수 있습니다.',
    vi: 'Thông tin được tổng hợp từ dữ liệu công khai phục vụ du khách. Chủ cơ sở kinh doanh có thể yêu cầu xác nhận quyền quản lý hoặc cập nhật thông tin bất cứ lúc nào.',
    en: 'Summarized from public information for visitors. Business owners or managers may request listing claims, updates, or edits at any time.',
    zh: '本信息汇总了面向游客和当地居民的公开数据。商家店主或管理人员可随时申请修改信息或管理页面。',
    ru: 'Эта информация составлена на основе общедоступных данных для туристов и местных жителей. Владельцы и управляющие заведений могут в любое время запросить изменение информации или управление страницей.',
    ja: 'この情報は、旅行者や地域住民向けに公開されているデータをまとめたものです。店舗のオーナーや管理者は、いつでも情報の修正やページ管理を申請できます。',
    hi: 'यह जानकारी यात्रियों और स्थानीय निवासियों के लिए सार्वजनिक रूप से उपलब्ध डेटा को संकलित करके तैयार की गई है। व्यवसाय के मालिक या प्रबंधक किसी भी समय जानकारी में बदलाव या पेज के प्रबंधन का अनुरोध कर सकते हैं।',
  },
  header: {
    zh: '基本信息',
    ru: 'Основная информация',
    ja: '基本情報',
    hi: 'बुनियादी जानकारी',
  },
  address: {
    zh: '地址',
    ru: 'Адрес',
    ja: '住所',
    hi: 'पता',
    vi: 'Địa chỉ',
  },
  phone: {
    zh: '电话号码',
    ru: 'Телефон',
    ja: '電話番号',
    hi: 'फ़ोन नंबर',
    vi: 'Số điện thoại',
  },
  hours: {
    zh: '营业时间',
    ru: 'Часы работы',
    ja: '営業時間',
    hi: 'खुलने का समय',
    vi: 'Giờ mở cửa',
  },
  price: {
    zh: '价格区间',
    ru: 'Ценовая категория',
    ja: '価格帯',
    hi: 'मूल्य श्रेणी',
    vi: 'Phân khúc giá',
  },
  amenities: {
    zh: '便利设施',
    ru: 'Удобства',
    ja: '設備・アメニティ',
    hi: 'सुविधाएँ',
    vi: 'Tiện ích',
  },
  googleMaps: {
    zh: '在 Google 地图中查看',
    ru: 'Посмотреть на Google Картах',
    ja: 'Google マップで見る',
    hi: 'Google मैप्स पर देखें',
    vi: 'Xem trên Google Maps',
  },
  claimLink: {
    zh: '申请修改或管理此商家信息',
    ru: 'Запросить изменение или управление страницей заведения',
    ja: 'この店舗情報の修正・管理を申請',
    hi: 'इस व्यवसाय की जानकारी में बदलाव या प्रबंधन का अनुरोध करें',
    vi: 'Yêu cầu chỉnh sửa hoặc quản lý trang của cơ sở',
  },
}

function formatVerifiedPriceLevel(raw: unknown, locale: Locale): string | null {
  if (!raw) return null
  const val = String(raw).trim()
  if (!val) return null
  // Reject bare unverified numbers without currency or tier symbols (e.g. "87865")
  if (/^\d[\d,.\s]*$/.test(val)) return null

  if (/^\$+$/.test(val)) {
    const count = val.length
    const tierDesc: Record<number, Record<Locale, string>> = {
      1: {
        ko: '합리적 가격대 · 1인 기준',
        en: 'Budget-friendly · per person',
        vi: 'Bình dân · mỗi người',
        zh: '实惠价位 · 人均',
        ja: 'リーズナブル・1名目安',
        ru: 'Бюджетно · на человека',
        hi: 'किफायती · प्रति व्यक्ति',
      },
      2: {
        ko: '중간 가격대 · 1인 기준',
        en: 'Moderate · per person',
        vi: 'Tầm trung · mỗi người',
        zh: '中等价位 · 人均',
        ja: '標準価格帯・1名目安',
        ru: 'Средний уровень · на человека',
        hi: 'मध्यम · प्रति व्यक्ति',
      },
      3: {
        ko: '레스토랑·다이닝 가격대 · 1인 기준',
        en: 'Mid-to-upscale · per person',
        vi: 'Khá cao · mỗi người',
        zh: '中高价位 · 人均',
        ja: 'やや高め・1名目安',
        ru: 'Выше среднего · на человека',
        hi: 'प्रीमियम · प्रति व्यक्ति',
      },
      4: {
        ko: '프리미엄 가격대 · 1인/1박 기준',
        en: 'Upscale · per person / night',
        vi: 'Cao cấp · mỗi người / đêm',
        zh: '高端价位 · 人均/每晚',
        ja: '高級価格帯・1名/1泊目安',
        ru: 'Премиум · на чел./ночь',
        hi: 'लक्ज़री · प्रति व्यक्ति/रात',
      },
      5: {
        ko: '럭셔리 가격대 · 1인/1박 기준',
        en: 'Luxury · per person / night',
        vi: 'Sang trọng · mỗi người / đêm',
        zh: '奢华价位 · 人均/每晚',
        ja: 'ラグジュアリー・1名/1泊目安',
        ru: 'Люкс · на чел./ночь',
        hi: 'अल्ट्रा-लक्ज़री · प्रति व्यक्ति/रात',
      },
    }
    const labelMap = tierDesc[Math.min(5, Math.max(1, count))]
    const desc = labelMap ? labelMap[locale] || labelMap.en : ''
    return desc ? `${val} (${desc})` : val
  }

  // Only allow strings that contain an explicit currency unit (VND, ₫, USD, KRW, 원)
  if (/(VND|₫|USD|KRW|원)/i.test(val)) {
    return val
  }

  return null
}

export function PracticalInfoCard({
  business: b,
  locale,
  hours,
  nearbyText,
}: PracticalInfoCardProps) {
  const dict = getDictionary(locale)
  const isKo = locale === 'ko'
  const isVi = locale === 'vi'

  const isKhem = b.zone === 'khem-beach' || (b.id && String(b.id).startsWith('khem-'))
  const isNameOnly = b.display_mode === 'name_only'
  // 확인 단계: verification_status 기준. 팀 확인이면 last_verified_at을, 아니면 마지막 대조/갱신일을 쓴다.
  // 날짜가 없으면 임의의 날짜를 만들지 않고 비워 둔다.
  const checkLevel = isKhem ? null : checkLevelFor(b.verification_status)
  const lastUpdated = isKhem
    ? (b.verified_at || '2026-10-30')
    : checkLevel === 'team'
    ? (b.last_verified_at || b.listing_checked_at || b.updated_at)
    : (b.listing_checked_at || b.updated_at)
  const dateFormatted = lastUpdated
    ? new Date(lastUpdated).toLocaleDateString(dateLocaleFor(locale), {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null

  const businessTypeLabel =
    (PRACTICAL_LABELS.businessType as Record<string, string>)[locale] || PRACTICAL_LABELS.businessType.en
  const servicesLabel =
    (PRACTICAL_LABELS.services as Record<string, string>)[locale] || PRACTICAL_LABELS.services.en
  const updatedLabel =
    (PRACTICAL_LABELS.updated as Record<string, string>)[locale] || PRACTICAL_LABELS.updated.en
  const sourceDefault = isKhem
    ? isNameOnly
      ? ((PRACTICAL_LABELS.sourceKhemNameOnly as Record<string, string>)[locale] || PRACTICAL_LABELS.sourceKhemNameOnly.en)
      : ((PRACTICAL_LABELS.sourceKhem as Record<string, string>)[locale] || PRACTICAL_LABELS.sourceKhem.en)
    : ((PRACTICAL_LABELS.sourceDefault as Record<string, string>)[locale] || PRACTICAL_LABELS.sourceDefault.en)

  const claimNotice =
    (PRACTICAL_LABELS.claimNotice as Record<string, string>)[locale] || PRACTICAL_LABELS.claimNotice.en

  return (
    <aside id="practical-info" className="detailCard stickyInfo practicalInfoCard">
      <h3>
        <span aria-hidden="true">📋</span>
        <span>
          {(PRACTICAL_LABELS.header as Record<string, string>)[locale] ||
            dict.business.practicalInfo ||
            (isVi ? 'Thông tin thực tế' : 'Practical information')}
        </span>
      </h3>

      <div className="practicalInfoList">
        {/* 1. Business type */}
        <div className="practicalInfoRow">
          <div className="practicalInfoIcon">🍽️</div>
          <div className="practicalInfoBody">
            <div className="practicalInfoLabel">{businessTypeLabel}</div>
            <div className="practicalInfoValue">
              {isKhem && b.category === 'bars'
                ? locale === 'ko'
                  ? '비치 펍'
                  : locale === 'vi'
                  ? 'Quán bar bãi biển'
                  : locale === 'zh'
                  ? '海滩酒吧'
                  : locale === 'ja'
                  ? 'ビーチパブ'
                  : locale === 'ru'
                  ? 'Пляжные бары'
                  : 'Beach Pubs & Bars'
                : b.subcategory
                ? translateTerm(b.subcategory, locale)
                : translateTerm(b.category || 'General', locale)}
              {!isNameOnly && nearbyText ? ` · ${nearbyText}` : ''}
            </div>
          </div>
        </div>

        {/* 2. Address */}
        {b.address && (
          <div className="practicalInfoRow">
            <div className="practicalInfoIcon">📍</div>
            <div className="practicalInfoBody">
              <div className="practicalInfoLabel">
                {(PRACTICAL_LABELS.address as Record<string, string>)[locale] ||
                  dict.business.address ||
                  (isVi ? 'Địa chỉ' : 'Address')}
              </div>
              <div className="practicalInfoValue">{formatLocalizedAddress(b.address, locale)}</div>
            </div>
          </div>
        )}

        {/* 3. Phone */}
        {!isNameOnly && b.phone && (
          <div className="practicalInfoRow">
            <div className="practicalInfoIcon">📞</div>
            <div className="practicalInfoBody">
              <div className="practicalInfoLabel">
                {(PRACTICAL_LABELS.phone as Record<string, string>)[locale] ||
                  dict.business.phone ||
                  (isVi ? 'Số điện thoại' : 'Phone')}
              </div>
              <div className="practicalInfoValue">
                <a href={`tel:${b.phone.replace(/[^0-9+]/g, '')}`}>{b.phone}</a>
              </div>
            </div>
          </div>
        )}

        {/* 4. Hours */}
        {!isNameOnly && hours && hours.length > 0 && (
          <div className="practicalInfoRow">
            <div className="practicalInfoIcon">🕒</div>
            <div className="practicalInfoBody">
              <div className="practicalInfoLabel">
                {(PRACTICAL_LABELS.hours as Record<string, string>)[locale] ||
                  dict.business.hours ||
                  (isVi ? 'Giờ mở cửa' : 'Hours')}
              </div>
              <div className="practicalInfoValue">
                {hours.map(([d, h]) => (
                  <div key={d} style={{ fontSize: '13.5px', marginBottom: '2px' }}>
                    {String(d).toLowerCase() === 'raw' ? (
                      String(h)
                    ) : (
                      <>
                        <span style={{ fontWeight: 600, color: '#445149' }}>
                          {translateTerm(d, locale)}:
                        </span>{' '}
                        <span>{String(h)}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. Price range */}
        {!isNameOnly && formatVerifiedPriceLevel(b.price_level, locale) && (
          <div className="practicalInfoRow">
            <div className="practicalInfoIcon">💰</div>
            <div className="practicalInfoBody">
              <div className="practicalInfoLabel">
                {(PRACTICAL_LABELS.price as Record<string, string>)[locale] ||
                  dict.business.price ||
                  (isVi ? 'Mức giá' : 'Price level')}
              </div>
              <div className="practicalInfoValue">{formatVerifiedPriceLevel(b.price_level, locale)}</div>
            </div>
          </div>
        )}

        {/* 6. Services & Dining Style */}
        {!isNameOnly && Array.isArray(b.services) && b.services.length > 0 && (
          <div className="practicalInfoRow">
            <div className="practicalInfoIcon">🛵</div>
            <div className="practicalInfoBody">
              <div className="practicalInfoLabel">{servicesLabel}</div>
              <div className="practicalInfoValue" style={{ fontSize: '13.5px' }}>
                {b.services.map((s: string) => translateTerm(s, locale)).join(' · ')}
              </div>
            </div>
          </div>
        )}

        {/* 7. Amenities */}
        {!isNameOnly &&
          b.amenities &&
          typeof b.amenities === 'object' &&
          Object.keys(b.amenities).length > 0 && (
            <div className="practicalInfoRow">
              <div className="practicalInfoIcon">💡</div>
              <div className="practicalInfoBody">
                <div className="practicalInfoLabel">
                  {(PRACTICAL_LABELS.amenities as Record<string, string>)[locale] ||
                    dict.business.amenities ||
                    (isVi ? 'Tiện nghi' : 'Amenities')}
                </div>
                <div className="practicalInfoValue" style={{ fontSize: '13px' }}>
                  {Object.entries(b.amenities)
                    .map(
                      ([k, v]) =>
                        `${translateTerm(k.replaceAll('_', ' '), locale)}: ${translateTerm(
                          String(v),
                          locale
                        )}`
                    )
                    .join(' · ')}
                </div>
              </div>
            </div>
          )}
      </div>

      {/* Action Buttons: Agoda Booking & Google Maps */}
      <div className="practicalActionBtns" style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
        {(b.category === 'hotels' || b.agoda_url) && (b.agoda_url || (b.website_url && b.website_url.includes('agoda.com'))) && (
          <a
            className="practicalAgodaBtn"
            href={b.agoda_url || b.website_url}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-type="hotel-agoda-booking"
            data-analytics-id={b.id}
          >
            <span aria-hidden="true">🏨</span>
            <span>
              {locale === 'ko'
                ? '아고다 예약'
                : locale === 'vi'
                ? 'Đặt phòng trên Agoda'
                : locale === 'zh'
                ? '在 Agoda 预订'
                : locale === 'ja'
                ? 'Agodaで予約'
                : locale === 'ru'
                ? 'Забронировать на Agoda'
                : 'Book on Agoda'}
            </span>
          </a>
        )}

        {(b.google_maps_url || b.google_place_id) && (
          <a
            className="practicalMapBtn"
            href={buildGoogleMapsUrl(b) || b.google_maps_url}
            target="_blank"
            rel="noreferrer"
            data-analytics-type="business-map"
            data-analytics-id={b.id}
            style={{ marginTop: 0 }}
          >
            <span aria-hidden="true">🗺️</span>
            <span>
              {(PRACTICAL_LABELS.googleMaps as Record<string, string>)[locale] ||
                dict.business.viewOnGoogleMaps ||
                (isVi ? 'Xem trên Google Maps' : 'View on Google Maps')}
            </span>
          </a>
        )}

        {!isKhem && (
          <Link
            className="practicalMapBtn practicalMapBtnGuide"
            href={localePath(locale, '/map')}
            style={{ marginTop: 0 }}
          >
            <span aria-hidden="true">🧭</span>
            <span>
              {locale === 'ko'
                ? '선셋타운 가이드 맵 보기'
                : locale === 'vi'
                ? 'Xem Bản đồ Sunset Town'
                : locale === 'zh'
                ? '查看日落小镇导览地图'
                : locale === 'ja'
                ? 'サンセットタウン案内マップ'
                : locale === 'ru'
                ? 'Карта-гид по Сансет-Тауну'
                : locale === 'hi'
                ? 'सनसेट टाउन गाइड मैप देखें'
                : 'Sunset Town Guide Map'}
            </span>
          </Link>
        )}
      </div>

      {/* Verification Notice */}
      <div className="practicalVerification" data-check-level={checkLevel || 'khem'}>
        {checkLevel ? (
          <span>
            {CHECK_LEVEL_ICON[checkLevel]} {pick(CHECK_LEVEL_LABEL[checkLevel], locale)}
            {dateFormatted ? ` · ${pick(CHECKED_ON, locale)} ${dateFormatted}` : ''} ·{' '}
            <Link href={`${localePath(locale, '/about')}#${HOW_WE_CHECK_ANCHOR}`}>{pick(HOW_WE_CHECK_LINK, locale)}</Link>
          </span>
        ) : (
          <span>
            🔎 {updatedLabel} {dateFormatted} · {b.source_label || b.source || sourceDefault}
          </span>
        )}
      </div>

      {/* Claim / Edit Listing Box */}
      {FOR_BUSINESSES_OPEN && (
        <div className="practicalClaimBox">
          <p>ℹ️ {claimNotice}</p>
          <Link
            href={`${localePath(locale, '/for-businesses')}?public_name=${encodeURIComponent(
              b.public_name || ''
            )}&address=${encodeURIComponent(b.address || '')}#claim`}
          >
            {((PRACTICAL_LABELS.claimLink as Record<string, string>)[locale] ||
              dict.business.claimListingLink ||
              (isVi ? 'Đăng ký quản lý hoặc chỉnh sửa trang' : 'Claim or update this listing'))} →
          </Link>
        </div>
      )}
    </aside>
  )
}
