import { FOR_BUSINESSES_OPEN } from '@/lib/siteFlags'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { createPublicClient } from '@/lib/supabase/public'
import { Logo } from '@/components/Logo'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { SocialIcons } from '@/components/SocialIcons'
import { BusinessReviews, BusinessInstagram } from '@/components/BusinessEnrichment'
import { BusinessMenuSection } from '@/components/BusinessMenuSection'
import { EnrichedBusinessAccordions } from '@/components/EnrichedBusinessAccordions'
import diningCultureGuidesJson from '@/data/dining-culture-guides.json'
import { PracticalInfoCard } from '@/components/PracticalInfoCard'
import { FoodGuideSection } from '@/components/FoodGuideSection'
import { CategoryKnowledgeSection } from '@/components/CategoryKnowledgeSection'
import { GoogleReviewAnalysisCard } from '@/components/GoogleReviewAnalysisCard'
import { getFoodGuideForBusiness } from '@/lib/foodKnowledge'
import { getKnowledgeGuideForBusiness } from '@/lib/categoryKnowledge'
import { analyzeGoogleReviews } from '@/lib/googleReviewAnalyzer'
import { BusinessCover } from '@/components/BusinessCover'
import { getCoverPhoto } from '@/lib/coverPhotos'
import { loadMenuForPlace } from '@/lib/menus'
import businessesRegistry from '@/data/businesses-registry.json'
import khemBusinesses from '@/data/khem-beach-businesses.json'
import { categoryLabel, nearbyBadgeText, formatLocalizedAddress, HIDDEN_BUSINESS_SLUGS, isHiddenBusiness } from '@/lib/directory'
import { JsonLd } from '@/components/JsonLd'
import { businessTitle } from '@/lib/seo/meta'
import { businessJsonLd } from '@/lib/seo/businessJsonld'
import { getHotelPriceRangeForBusiness, HotelPriceBadge } from '@/lib/hotels' 
import { stockGalleryFor } from '@/lib/stockImages'
import { imageUrl } from '@/lib/imageUrl'
import { formatOpeningHoursRows } from '@/lib/businessHours'
import { businessAvailableLocales, isBusinessTranslated } from '@/lib/i18n/businessTranslation'
import { getZoneAssignment, sunsetTownHubLinkLabel, type MainZoneSlug } from '@/lib/zones'
import {
  buildAlternates,
  dateLocaleFor,
  localePath,
  localeUrl,
  ogLocaleFor,
  type Locale,
} from '@/lib/i18n/config'
import {
  getDictionary,
  getPhotoBadgeText,
  selectBusinessDescription,
  displayBusinessName,
  translateBadge,
  translateTerm,
} from '@/lib/i18n/dictionaries'

function defaultImages(category: string, subcategory: string | null, tags: string[] | null) {
  return stockGalleryFor(category, subcategory, tags)
}


const PHOTO_SOURCE_LABEL: Record<string, string> = {
  ko: '사진 출처:',
  en: 'Photo Source:',
  vi: 'Nguồn ảnh:',
  zh: '照片来源：',
  ru: 'Источник фото: ',
  ja: '写真の出典：',
  hi: 'फ़ोटो स्रोत: ',
}

const PHOTO_SOURCE_TARGET: Record<string, string> = {
  ko: 'Google Maps',
  en: 'Google Maps',
  vi: 'Google Maps',
  zh: 'Google Maps',
  ru: 'Google Maps',
  ja: 'Google Maps',
  hi: 'Google Maps',
}

const PHOTO_REQUEST_LINK: Record<string, string> = {
  ko: '사진 삭제·수정 요청',
  en: 'Request photo removal or update',
  vi: 'Yêu cầu gỡ bỏ hoặc chỉnh sửa ảnh',
  zh: '申请删除或修改照片',
  ru: 'Запросить удаление или изменение фото',
  ja: '写真の削除・修正依頼',
  hi: 'फ़ोटो हटाने या बदलने का अनुरोध',
}

const DELETED_SLUG_REDIRECTS: Record<string, string> = {
  'sunset-place-4': '/directory/dining',
  'sunset-place-8': '/directory/wellness',
  'sunset-place-9': '/business/solana-spa-sunset-town-phu-quoc',
  'the-nice-hotel-phu-quoc-fireworks-ocean-view': '/hotels',
  'th-luxury-hotel': '/hotels',
  'crystal-apartment-hillside-phu-quoc-sunset-town-firework': '/hotels',
  'dido-carthage-apartment-sunset-town-phu-quoc-island': '/hotels',
}

export async function generateBusinessMetadata(
  slug: string,
  locale: Locale = 'en'
): Promise<Metadata> {
  if (DELETED_SLUG_REDIRECTS[slug] || HIDDEN_BUSINESS_SLUGS.has(slug)) {
    return {}
  }
  const supabase = createPublicClient()
  let b: any = null
  let dbError = false
  try {
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle()
    if (error) {
      dbError = true
    } else {
      b = data
    }
  } catch {
    dbError = true
  }
  // Supabase에 데이터가 없거나 에러인 경우 로컬 선셋타운 JSON fallback 사용
  if (!b) {
    b =
      (businessesRegistry as any[]).find(
        (x) => x.slug === slug && (!x.status || x.status === 'published')
      ) || null
  }
  // 켐비치 업체는 Supabase에 없으므로 khemBusinesses에서 published 상태인 업체 조회
  if (!b) {
    b = (khemBusinesses as any[]).find((x) => x.slug === slug && x.status === 'published') || null
  }
  if (!b || isHiddenBusiness(b)) return {}

  const regItem =
    (businessesRegistry as any[]).find((x) => x.slug === b.slug) ||
    (khemBusinesses as any[]).find((x) => x.slug === b.slug)
  if (regItem) {
    b = {
      ...b,
      public_name: regItem.public_name ?? b.public_name,
      name_en: regItem.name_en ?? b.name_en,
      name_local: regItem.name_local ?? b.name_local,
      zone: regItem.zone ?? b.zone,
      status: regItem.status ?? b.status,
      category: regItem.category ?? b.category,
      subcategory: regItem.subcategory ?? b.subcategory,
      address: regItem.address ?? b.address,
      description_ko: regItem.description_ko ?? b.description_ko,
      description_en: regItem.description_en ?? b.description_en,
      description_zh: regItem.description_zh ?? b.description_zh,
      description_ru: regItem.description_ru ?? b.description_ru,
      description_ja: regItem.description_ja ?? b.description_ja,
      description_hi: regItem.description_hi ?? b.description_hi,
      description_vi: regItem.description_vi ?? b.description_vi,
      website_url: regItem.website_url ?? b.website_url,
      opening_hours: regItem.opening_hours ?? b.opening_hours,
      price_level: 'price_level' in regItem ? regItem.price_level : b.price_level,
      lat: regItem.lat ?? b.lat,
      lng: regItem.lng ?? b.lng,
      google_place_id: regItem.google_place_id ?? b.google_place_id,
      google_maps_name: regItem.google_maps_name ?? b.google_maps_name,
      google_rating: regItem.google_rating ?? b.google_rating,
      google_review_count: regItem.google_review_count ?? b.google_review_count,
      rating_check_date: regItem.rating_check_date ?? b.rating_check_date,
      google_review_analysis:
        'google_review_analysis' in regItem ? regItem.google_review_analysis : b.google_review_analysis,
      review_summary: 'review_summary' in regItem ? regItem.review_summary : b.review_summary,
      tags: regItem.tags ?? b.tags,
      badges:
        Array.isArray(regItem.badges) && regItem.badges.length > 0
          ? regItem.badges
          : b.badges,
      is_featured: regItem.is_featured ?? b.is_featured,
      aliases: regItem.aliases ?? b.aliases,
      amenities:
        regItem.amenities && Object.keys(regItem.amenities).length > 0
          ? { ...(b.amenities || {}), ...regItem.amenities }
          : b.amenities,
      services:
        Array.isArray(regItem.services) && regItem.services.length > 0
          ? regItem.services
          : b.services,
      highlights:
        Array.isArray(regItem.highlights) && regItem.highlights.length > 0
          ? regItem.highlights
          : b.highlights,
      gallery_urls:
        Array.isArray(regItem.gallery_urls) && regItem.gallery_urls.length > 0
          ? regItem.gallery_urls
          : b.gallery_urls,
      media_note: regItem.media_note ?? b.media_note,
      photo_permission: regItem.photo_permission ?? b.photo_permission,
      image_credits: regItem.image_credits ?? b.image_credits,
    }
  }
  if (isHiddenBusiness(b)) return {}

  const rawDesc = selectBusinessDescription(b, locale)
  const description = rawDesc
    ? rawDesc.slice(0, 150) + (rawDesc.length > 150 ? '...' : '')
    : `${categoryLabel(b.category, locale)} - ${formatLocalizedAddress(b.address, locale) || 'Phu Quoc'}`

  const coverPhoto = getCoverPhoto(slug)
  const ogImage = coverPhoto
    ? coverPhoto.image_url.startsWith('http')
      ? coverPhoto.image_url
      : localeUrl(locale, coverPhoto.image_url)
    : undefined
  const barePath = `/business/${b.slug}`
  const canonicalUrl = localeUrl(locale, barePath)
  const availableLocales = businessAvailableLocales(b)
  const isUntranslatedFallback = !isBusinessTranslated(b, locale)
  const alternates = buildAlternates(barePath, availableLocales)
  const businessName = displayBusinessName(b, locale)
  const isKhem = b.zone === 'khem-beach' || (b.id && String(b.id).startsWith('khem-'))
  const pageTitle = businessTitle(
    businessName,
    categoryLabel(b.category, locale),
    locale,
    Boolean(isKhem)
  )

  return {
    title: { absolute: pageTitle },
    description,
    robots: isUntranslatedFallback
      ? { index: false, follow: true }
      : { index: true, follow: true },
    alternates: {
      canonical: canonicalUrl,
      languages: alternates.languages,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalUrl,
      locale: ogLocaleFor(isUntranslatedFallback ? 'en' : locale),
      images: ogImage ? [ogImage] : undefined,
    },
  }
}

function splitBusinessTitle(name: string) {
  if (!name) return { primary: '', secondary: null }
  const match = name.match(/^(.*?)\s*[\(\（](.*?)[\)\）]$/)
  if (match && match[1].trim() && match[2].trim()) {
    return {
      primary: match[1].trim(),
      secondary: match[2].trim(),
    }
  }
  return {
    primary: name,
    secondary: null,
  }
}

export async function renderBusinessRoute(slug: string, locale: Locale = 'en') {
  if (slug === 'sunset-place-9') {
    permanentRedirect(localePath(locale, '/business/solana-spa-sunset-town-phu-quoc'))
  }
  if (DELETED_SLUG_REDIRECTS[slug]) {
    redirect(localePath(locale, DELETED_SLUG_REDIRECTS[slug]))
  }
  const dict = getDictionary(locale)
  const supabase = createPublicClient()
  let b: any = null
  let dbError = false
  try {
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle()
    if (error) {
      dbError = true
    } else {
      b = data
    }
  } catch {
    dbError = true
  }
  // Supabase에 데이터가 없거나 에러인 경우 로컬 선셋타운 JSON fallback 사용
  if (!b) {
    b =
      (businessesRegistry as any[]).find(
        (x) => x.slug === slug && (!x.status || x.status === 'published')
      ) || null
  }
  // 켐비치 업체는 Supabase에 없으므로 khemBusinesses에서 published 상태인 업체 조회
  if (!b) {
    b = (khemBusinesses as any[]).find((x) => x.slug === slug && x.status === 'published') || null
  }
  // 로컬 선셋타운 레지스트리 데이터 보강 (Supabase DB 미실행 상태에서도 Agoda 예약 링크, 정품 사진 노출)
  const regItemForEnrich = (businessesRegistry as any[]).find((x) => x.slug === slug)
  if (b && regItemForEnrich) {
    if (regItemForEnrich.subcategory) b.subcategory = regItemForEnrich.subcategory
    if ('price_level' in regItemForEnrich) b.price_level = regItemForEnrich.price_level
    if (regItemForEnrich.description_ko) b.description_ko = regItemForEnrich.description_ko
    if (regItemForEnrich.description_en) b.description_en = regItemForEnrich.description_en
    if (regItemForEnrich.description_vi) b.description_vi = regItemForEnrich.description_vi
    if (regItemForEnrich.agoda_url && !b.agoda_url) b.agoda_url = regItemForEnrich.agoda_url
    if (regItemForEnrich.website_url && regItemForEnrich.website_url.includes('agoda.com') && (!b.website_url || !b.website_url.includes('agoda.com'))) {
      b.website_url = regItemForEnrich.website_url
    }
    if (regItemForEnrich.gallery_urls && regItemForEnrich.gallery_urls.length > 0 && (!b.gallery_urls || b.gallery_urls.length === 0 || b.gallery_urls[0]?.includes('googleusercontent'))) {
      b.gallery_urls = regItemForEnrich.gallery_urls
    }
    if (b.category === 'hotels' || b.category === 'hotel') {
      if (regItemForEnrich.public_name) b.public_name = regItemForEnrich.public_name
      if (regItemForEnrich.google_maps_name) b.google_maps_name = regItemForEnrich.google_maps_name
    }
  }
  if (!b || isHiddenBusiness(b) || b.slug === 'sunset-place-4' || b.slug === 'sunset-place-8' || b.id === 'local-sunset-139' || b.id === 'local-sunset-240') {
    if (DELETED_SLUG_REDIRECTS[slug]) {
      redirect(localePath(locale, DELETED_SLUG_REDIRECTS[slug]))
    }
    notFound()
  }

  const regItem =
    (businessesRegistry as any[]).find((x) => x.slug === b.slug) ||
    (khemBusinesses as any[]).find((x) => x.slug === b.slug)
  if (regItem) {
    b = {
      ...b,
      public_name: regItem.public_name ?? b.public_name,
      name_en: regItem.name_en ?? b.name_en,
      name_local: regItem.name_local ?? b.name_local,
      zone: regItem.zone ?? b.zone,
      status: regItem.status ?? b.status,
      category: regItem.category ?? b.category,
      subcategory: regItem.subcategory ?? b.subcategory,
      address: regItem.address ?? b.address,
      description_ko: regItem.description_ko ?? b.description_ko,
      description_en: regItem.description_en ?? b.description_en,
      description_zh: regItem.description_zh ?? b.description_zh,
      description_ru: regItem.description_ru ?? b.description_ru,
      description_ja: regItem.description_ja ?? b.description_ja,
      description_hi: regItem.description_hi ?? b.description_hi,
      description_vi: regItem.description_vi ?? b.description_vi,
      website_url: regItem.website_url ?? b.website_url,
      opening_hours: regItem.opening_hours ?? b.opening_hours,
      price_level: 'price_level' in regItem ? regItem.price_level : b.price_level,
      lat: regItem.lat ?? b.lat,
      lng: regItem.lng ?? b.lng,
      google_place_id: regItem.google_place_id ?? b.google_place_id,
      google_maps_name: regItem.google_maps_name ?? b.google_maps_name,
      google_rating: regItem.google_rating ?? b.google_rating,
      google_review_count: regItem.google_review_count ?? b.google_review_count,
      rating_check_date: regItem.rating_check_date ?? b.rating_check_date,
      google_review_analysis:
        'google_review_analysis' in regItem ? regItem.google_review_analysis : b.google_review_analysis,
      review_summary: 'review_summary' in regItem ? regItem.review_summary : b.review_summary,
      tags: regItem.tags ?? b.tags,
      badges:
        Array.isArray(regItem.badges) && regItem.badges.length > 0
          ? regItem.badges
          : b.badges,
      is_featured: regItem.is_featured ?? b.is_featured,
      aliases: regItem.aliases ?? b.aliases,
      amenities:
        regItem.amenities && Object.keys(regItem.amenities).length > 0
          ? { ...(b.amenities || {}), ...regItem.amenities }
          : b.amenities,
      services:
        Array.isArray(regItem.services) && regItem.services.length > 0
          ? regItem.services
          : b.services,
      highlights:
        Array.isArray(regItem.highlights) && regItem.highlights.length > 0
          ? regItem.highlights
          : b.highlights,
      gallery_urls:
        Array.isArray(regItem.gallery_urls) && regItem.gallery_urls.length > 0
          ? regItem.gallery_urls
          : b.gallery_urls,
      media_note: regItem.media_note ?? b.media_note,
      photo_permission: regItem.photo_permission ?? b.photo_permission,
      image_credits: regItem.image_credits ?? b.image_credits,
    }
  }
  if (isHiddenBusiness(b)) notFound()

  const photos = (b.gallery_urls || []).length
    ? b.gallery_urls
    : defaultImages(b.category, b.subcategory, b.tags)
  const hours = formatOpeningHoursRows(b.opening_hours, locale)
  const badgeText = getPhotoBadgeText(b.media_note, locale, photos[0])
  const nearbyText = nearbyBadgeText(b.address, b.tags, b.badges, locale)
  const isKhem = b.zone === 'khem-beach' || (b.id && String(b.id).startsWith('khem-'))
  const zoneAssignment =
    getZoneAssignment(b.id ? String(b.id) : '') ||
    (b.google_place_id ? getZoneAssignment(String(b.google_place_id)) : null) ||
    (regItem?.id ? getZoneAssignment(String(regItem.id)) : null)
  const effectiveZone: MainZoneSlug | null = isKhem
    ? 'khem-beach'
    : b.zone === 'sunset-town' || zoneAssignment?.zone === 'sunset-town'
    ? 'sunset-town'
    : null
  const isSunsetTown = effectiveZone === 'sunset-town'
  const isNameOnly = b.display_mode === 'name_only'
  const catLabel =
    isKhem && b.category === 'bars'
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
      : categoryLabel(b.category, locale)
  const subLabel = b.subcategory
    ? translateTerm(b.subcategory, locale)
    : translateTerm('General', locale)
  const localizedDescription = isNameOnly
    ? locale === 'ko'
      ? '상세 정보 준비 중'
      : locale === 'vi'
      ? 'Đang cập nhật chi tiết'
      : locale === 'zh'
      ? '详细信息准备中'
      : locale === 'ja'
      ? '詳細情報準備中'
      : locale === 'ru'
      ? 'Информация готовится'
      : 'Details coming soon'
    : selectBusinessDescription(b, locale) || dict.business.detailsPreparing
  const placeIdMatch = b.google_maps_url
    ? b.google_maps_url.match(/place_id:([A-Za-z0-9_-]+)/) ||
      b.google_maps_url.match(/place_id=([A-Za-z0-9_-]+)/)
    : null
  const googlePlaceId = b.google_place_id || (placeIdMatch ? placeIdMatch[1] : null)
  // 구글 place_id가 없는 업체는 업체 주소(slug) 키로 등록된 메뉴를 쓴다
  const menuData = loadMenuForPlace(googlePlaceId, locale) ?? loadMenuForPlace(b.slug, locale);
  const businessDisplayName = displayBusinessName(b, locale)

  const isDiningOrFood =
    !isNameOnly &&
    (b.category === 'dining' ||
      b.category === 'food' ||
      b.category === 'cafe' ||
      b.category === 'bars' ||
      (b.category === 'beaches' && b.subcategory !== 'beach'))

  const isStockOrFallbackUrl = (u?: string | null) =>
    !u || u.startsWith('/stock/') || u.startsWith('/categories/')
  const coverEntry = getCoverPhoto(b.slug)
  const hasRealVenuePhotos =
    (Array.isArray(b.gallery_urls) &&
      b.gallery_urls.some((u: string) => !isStockOrFallbackUrl(u))) ||
    Boolean(coverEntry?.image_url && !isStockOrFallbackUrl(coverEntry.image_url))

  const foodGuide = isDiningOrFood ? getFoodGuideForBusiness(b, menuData) : null
  const categoryGuide = !isNameOnly && !isDiningOrFood && !isKhem ? getKnowledgeGuideForBusiness(b, menuData) : null
  const reviewAnalysis = !isNameOnly ? analyzeGoogleReviews(b, locale) : null

  const isHotel = b.category === 'hotel' || b.category === 'hotels'
  const hotelPriceRange = isHotel ? getHotelPriceRangeForBusiness(b) : undefined

  const realPhotoUrl =
    (Array.isArray(b.gallery_urls)
      ? b.gallery_urls.find((u: string) => !isStockOrFallbackUrl(u))
      : undefined) ||
    (coverEntry?.image_url && !isStockOrFallbackUrl(coverEntry.image_url)
      ? coverEntry.image_url
      : undefined)

  const jsonLdSource = regItem
    ? {
        ...b,
        phone: b.phone || regItem.phone,
        google_maps_url: b.google_maps_url || regItem.google_maps_url,
        website_url: b.website_url || regItem.website_url,
        facebook_url: b.facebook_url || (regItem as any).facebook_url,
        instagram_url: b.instagram_url || regItem.instagram_url,
        tiktok_url: b.tiktok_url || (regItem as any).tiktok_url,
        hours: b.hours || (regItem as any).hours,
        opening_hours: b.opening_hours || (regItem as any).opening_hours,
        price_level: b.price_level ?? (regItem as any).price_level,
      }
    : b

  const jsonLd = businessJsonLd({
    b: jsonLdSource,
    locale,
    name: businessDisplayName,
    description: !isNameOnly ? selectBusinessDescription(b, locale) || undefined : undefined,
    imageUrl: realPhotoUrl,
    priceRange: hotelPriceRange,
    categoryLabel: catLabel,
    homeLabel: dict.nav.home,
  })

  return (
    <main className="businessDetailPage">
      <JsonLd data={jsonLd} />
      <SiteHeader locale={locale} />
      <section className="shell businessDetail">
        {(() => {
          if ((b.gallery_urls || []).length > 0) {
            const isHotelAgoda =
              (b.category === 'hotels' || b.category === 'hotel') &&
              (b.agoda_url || (b.website_url && b.website_url.includes('agoda.com')))
            const sourceHref = isHotelAgoda
              ? b.agoda_url || b.website_url
              : b.google_maps_url ||
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.google_maps_name || b.public_name)}`
            const sourceText = isHotelAgoda ? 'Agoda' : 'Google Maps'

            return (
              <div className="galleryContainer">
                <div className="photoGallery">
                  {b.gallery_urls.slice(0, 8).map((p: string, i: number) => (
                    <div key={i} className={i === 0 ? 'galleryTile main' : 'galleryTile'}>
                      <img
                        src={imageUrl(p, i === 0 ? 1400 : 760, i === 0 ? 76 : 70)}
                        alt={`${businessDisplayName} image ${i + 1}`}
                        loading={i === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                      {badgeText && <span>{badgeText}</span>}
                    </div>
                  ))}
                </div>
                <div className="galleryCreditsFooter">
                  <span>
                    {locale === 'ko'
                      ? '사진 출처:'
                      : locale === 'zh'
                      ? '图片来源:'
                      : locale === 'ja'
                      ? '写真出典:'
                      : locale === 'ru'
                      ? 'Источник фото:'
                      : locale === 'hi'
                      ? 'फोटो स्रोत:'
                      : locale === 'vi'
                      ? 'Nguồn ảnh:'
                      : 'Photo source:'}
                  </span>{' '}
                  <a
                    href={sourceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="galleryCreditItem"
                  >
                    {sourceText} ↗
                  </a>
                  {FOR_BUSINESSES_OPEN && (
                    <>
                    <span style={{ opacity: 0.5, margin: '0 6px' }}>·</span>
                    <Link
                      href={localePath(
                        locale,
                        `/for-businesses?public_name=${encodeURIComponent(b.public_name)}&slug=${encodeURIComponent(b.slug)}#claim`
                      )}
                      style={{ textDecoration: 'underline', color: 'inherit' }}
                    >
                      {PHOTO_REQUEST_LINK[locale] || PHOTO_REQUEST_LINK.en}
                    </Link>
                    </>
                  )}
                </div>
              </div>
            )
          }

          const coverPhoto = getCoverPhoto(b.slug)
          if (coverPhoto) {
            const isHotelAgoda =
              (b.category === 'hotels' || b.category === 'hotel') &&
              (b.agoda_url || (b.website_url && b.website_url.includes('agoda.com')))
            const sourceHref = isHotelAgoda
              ? b.agoda_url || b.website_url
              : coverPhoto.source_page_url ||
                b.google_maps_url ||
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.google_maps_name || b.public_name)}`
            const sourceText = isHotelAgoda ? 'Agoda' : 'Google Maps'

            return (
              <div style={{ marginBottom: '28px' }}>
                <div
                  className="officialCoverHero"
                  style={{
                    borderRadius: '16px',
                    overflow: 'hidden',
                    position: 'relative',
                    maxHeight: '440px',
                    backgroundColor: '#18181b',
                  }}
                >
                  <img
                    src={coverPhoto.image_url}
                    alt={businessDisplayName}
                    style={{
                      width: '100%',
                      height: '380px',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div
                  style={{
                    marginTop: '10px',
                    fontSize: '12px',
                    color: 'var(--ink-muted, #71717a)',
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '6px',
                  }}
                >
                  <span>{PHOTO_SOURCE_LABEL[locale] || PHOTO_SOURCE_LABEL.en}</span>
                  <a
                    href={sourceHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'underline', color: 'inherit' }}
                  >
                    {sourceText} ↗
                  </a>
                  {FOR_BUSINESSES_OPEN && (
                    <>
                    <span style={{ opacity: 0.5 }}>·</span>
                    <Link
                      href={localePath(
                        locale,
                        `/for-businesses?public_name=${encodeURIComponent(b.public_name)}&slug=${encodeURIComponent(b.slug)}#claim`
                      )}
                      style={{ textDecoration: 'underline', color: 'inherit' }}
                    >
                      {PHOTO_REQUEST_LINK[locale] || PHOTO_REQUEST_LINK.en}
                    </Link>
                    </>
                  )}
                </div>
              </div>
            )
          }

          return (
            <div style={{ marginBottom: '28px' }}>
              <BusinessCover
                name={businessDisplayName}
                googleName={b.google_maps_name}
                category={b.category}
                subcategory={b.subcategory}
                aspectRatio="hero"
              />
            </div>
          )
        })()}
        <div className="businessTitleRow">
          <div>
            <span className="eyebrow">
              {isKhem ? catLabel : `${catLabel} · ${subLabel}`}
              {nearbyText ? ` · ${nearbyText}` : ''}
            </span>
            <div className="businessDetailBadges">
              {(b.badges || []).map((x: string) => (
                <span key={x} className={`businessBadge badge${x.toLowerCase()}`}>
                  {translateBadge(x, locale)}
                </span>
              ))}
              {nearbyText &&
                !(b.badges || []).some((x: string) => x.toLowerCase().includes('nearby')) && (
                  <span className="businessBadge badgenearby">{nearbyText}</span>
                )}
            </div>
            {(() => {
              const { primary, secondary } = splitBusinessTitle(businessDisplayName)
              return (
                <div className="businessTitleGroup">
                  <h1 className="businessPrimaryTitle">{primary}</h1>
                  {secondary && <p className="businessSecondaryTitle">{secondary}</p>}
                </div>
              )
            })()}
            <div className="ratingLine">
              {!isNameOnly && b.google_rating ? (
                <>
                  <strong>★ {Number(b.google_rating).toFixed(1)}</strong>
                  {b.google_review_count ? (
                    <span>
                      {dict.business.reviewsCount(
                        Number(b.google_review_count).toLocaleString()
                      )}
                    </span>
                  ) : null}
                  {b.rating_check_date ? (
                    <span className="ratingCheckDate">
                      ({locale === 'ko'
                        ? `${b.rating_check_date} 기준`
                        : locale === 'zh'
                        ? `截至 ${b.rating_check_date}`
                        : locale === 'ja'
                        ? `${b.rating_check_date} 時点`
                        : locale === 'ru'
                        ? `по сост. на ${b.rating_check_date}`
                        : locale === 'hi'
                        ? `${b.rating_check_date} तक`
                        : locale === 'vi'
                        ? `tính đến ${b.rating_check_date}`
                        : `as of ${b.rating_check_date}`})
                    </span>
                  ) : null}
                </>
              ) : null}
              {hotelPriceRange && <HotelPriceBadge priceRange={hotelPriceRange} />}
              <span>{formatLocalizedAddress(b.address, locale)}</span>
            </div>
            {!isNameOnly && (
              <div className="tagList businessTags">
                {(() => {
                  const seen = new Set<string>()
                  const tagsToRender = (b.tags || []).map((x: string) => translateTerm(x, locale)).filter((t: string) => {
                    if (!t) return false
                    if (seen.has(t)) return false
                    seen.add(t)
                    return true
                  })
                  return tagsToRender.map((t: string) => <span key={t}>{t}</span>)
                })()}
              </div>
            )}
            {/* Hotel Action Buttons: Agoda Booking & Google Maps */}
            {(b.category === 'hotels' || b.agoda_url) && (
              <div className="hotelHeroActions">
                {(b.agoda_url || (b.website_url && b.website_url.includes('agoda.com'))) && (
                  <a
                    href={b.agoda_url || b.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hotelHeroAgodaBtn"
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
                <a
                  href={b.google_maps_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.google_maps_name || b.public_name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hotelHeroMapBtn"
                >
                  <span aria-hidden="true">🗺️</span>
                  <span>{dict.business.viewOnGoogleMaps || (locale === 'vi' ? 'Xem trên Google Maps' : 'View on Google Maps')}</span>
                </a>
              </div>
            )}
          </div>
          {!isNameOnly && (
            <SocialIcons
              website={b.website_url}
              facebook={b.facebook_url}
              instagram={b.instagram_url}
              tiktok={b.tiktok_url}
              businessId={b.id}
            />
          )}
        </div>
        {!isNameOnly && !hasRealVenuePhotos && b.media_note && (
          <div className="mediaDisclosure">
            <strong>{dict.business.photoNoteTitle}</strong>{' '}
            <span>{dict.business.photoNoteDesc}</span>
          </div>
        )}
        <div className="businessColumns">
          <div className="businessMainContent" style={{ minWidth: 0, flex: 1, display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {/* 1. About this place */}
            <article className="detailCard">
              <h2>{dict.business.aboutPlace}</h2>
              <p className="detailLead">{localizedDescription}</p>
              {!isNameOnly && (
                <>
                  {Array.isArray(b.highlights) && b.highlights.length > 0 && (
                    <>
                      <h3>{dict.business.whyConsider}</h3>
                      <ul className="featureList">
                        {b.highlights.map((x: string) => (
                          <li key={x}>{translateTerm(x, locale)}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {Array.isArray(b.services) && b.services.length > 0 && (
                    <>
                      <h3>
                        {b.category === 'food' || b.category === 'cafe' || b.category === 'dining'
                          ? dict.business.menuExperience
                          : b.category === 'workout'
                          ? dict.business.trainingClasses
                          : dict.business.servicesExperience}
                      </h3>
                      <div className="tagList">
                        {b.services.map((x: string) => (
                          <span key={x}>{translateTerm(x, locale)}</span>
                        ))}
                      </div>
                    </>
                  )}
                  {b.editor_note && (
                    <section className="editorsNote">
                      <span className="eyebrow">{dict.business.editorsNoteEyebrow}</span>
                      <h3>{dict.business.fromOurVisit}</h3>
                      <p>{b.editor_note}</p>
                      <small>
                        {b.editor_name || dict.business.editorDefaultName}
                        {b.editor_visited_at
                          ? ` · ${dict.business.visitedPrefix} ${new Date(
                              `${b.editor_visited_at}T00:00:00`
                            ).toLocaleDateString(dateLocaleFor(locale), {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}`
                          : ''}
                      </small>
                    </section>
                  )}
                  {b.amenities &&
                    typeof b.amenities === 'object' &&
                    Object.keys(b.amenities).length > 0 && (
                      <>
                        <h3>{dict.business.amenities}</h3>
                        <div className="amenityGrid">
                          {Object.entries(b.amenities).map(([k, v]) => (
                            <div key={k}>
                              <strong>{translateTerm(k.replaceAll('_', ' '), locale)}</strong>
                              <span>{translateTerm(String(v), locale)}</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  {(() => {
                    const isKo = locale === 'ko'
                    const rawFacilities = !isKo && b.facilities_en ? b.facilities_en : b.facilities
                    if (!rawFacilities || rawFacilities === '미확인') return null

                    const KOREAN_FACILITY_KEYS: Record<string, string> = {
                      accommodations: '객실',
                      pools: '수영장',
                      dining_and_bars: '식당·바',
                      spa_and_wellness: '스파·웰니스',
                      fitness_and_activities: '피트니스·액티비티',
                      beach_facilities: '해변 시설',
                      beach_access: '해변 접근성',
                      transport_and_shuttle: '교통·셔틀',
                      notices_and_status: '공지·운영 상태',
                      equipment: '장비 대여',
                    }

                    if (typeof rawFacilities === 'object' && Object.keys(rawFacilities).length > 0) {
                      const validEntries = Object.entries(rawFacilities).filter(([, fv]: [string, any]) => {
                        if (!fv || fv === '미확인') return false
                        if (typeof fv === 'object' && fv !== null && fv.detail === '미확인') return false
                        return true
                      })

                      if (validEntries.length === 0) return null

                      return (
                        <div className="facilitiesSection">
                          <h3>{isKo ? '주요 시설 및 편의정보' : 'Key Facilities & Services'}</h3>
                          <div className="facilitiesCardList">
                            {validEntries.map(([fk, fv]: [string, any]) => {
                              const fTitle = isKo
                                ? (KOREAN_FACILITY_KEYS[fk] || fk.replace(/_/g, ' '))
                                : fk
                                    .replace(/_/g, ' ')
                                    .replace(/\b\w/g, (c) => c.toUpperCase())
                              const fText =
                                typeof fv === 'object' && fv !== null
                                  ? fv.detail || JSON.stringify(fv)
                                  : String(fv)
                              const fSource =
                                typeof fv === 'object' && fv !== null ? fv.source_url : null
                              return (
                                <div key={fk} className="facilityItem">
                                  <strong className="facilityKey">{fTitle}</strong>
                                  <p className="facilityDetail">{fText}</p>
                                  {fSource && fSource !== '미확인' && (
                                    <a
                                      href={fSource}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="facilitySourceLink"
                                    >
                                      {isKo ? '공식 안내 페이지 ↗' : 'Official Page ↗'}
                                    </a>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    }

                    if (typeof rawFacilities === 'string' && rawFacilities.trim() !== '미확인') {
                      return (
                        <div className="facilitiesSection">
                          <h3>{isKo ? '편의시설' : 'Facilities'}</h3>
                          <p className="facilitySimpleText">{rawFacilities}</p>
                        </div>
                      )
                    }

                    return null
                  })()}
                </>
              )}
            </article>

            {/* 2. Menu & Enriched Accordions (업종별 맞춤 아코디언) */}
            {(() => {
              const enrichedPhotos =
                Array.isArray(b.gallery_urls) && b.gallery_urls.length > 0 ? b.gallery_urls : []
              const shouldShowAccordions =
                !isNameOnly && (isDiningOrFood || Boolean(menuData) || enrichedPhotos.length > 0)

              if (shouldShowAccordions) {
                const explicitGuide = isDiningOrFood
                  ? (diningCultureGuidesJson as Record<string, any>)[b.slug]
                  : null
                const fallbackGuide =
                  isDiningOrFood && foodGuide
                    ? {
                        food_style: { ko: foodGuide.eyebrow, en: foodGuide.eyebrow },
                        culture_story: { ko: foodGuide.introText, en: foodGuide.introText },
                        sauce_guide: null,
                        sauce_details: null,
                        eating_tips: foodGuide.sections.map((s) => ({
                          title_ko: s.ko?.subheading || s.title,
                          title_en: s.en?.subheading || s.title,
                          desc_ko: s.ko?.paragraphs?.[0] || '',
                          desc_en: s.en?.paragraphs?.[0] || '',
                        })),
                      }
                    : null

                const cultureGuide = isDiningOrFood ? explicitGuide || fallbackGuide : null

                return (
                  <EnrichedBusinessAccordions
                    business={b}
                    menuData={menuData}
                    locale={locale}
                    cultureGuide={cultureGuide}
                    photos={enrichedPhotos}
                    isDiningOrFood={isDiningOrFood}
                  />
                )
              }

              return null
            })()}

            {!isDiningOrFood && categoryGuide && (
              <CategoryKnowledgeSection
                eyebrow={categoryGuide.eyebrow}
                title={categoryGuide.title}
                introText={categoryGuide.introText}
                sections={categoryGuide.sections}
                locale={locale}
              />
            )}

            {/* 4. Google Reviews Analysis: Pros & Cons (구글맵 리뷰 분석 장단점 시각화) */}
            {reviewAnalysis && (
              <GoogleReviewAnalysisCard
                analysis={reviewAnalysis}
                businessName={businessDisplayName}
                googleMapsUrl={b.google_maps_url}
                locale={locale}
              />
            )}

            {/* 5. Reviews & Community */}
            {!isNameOnly && <BusinessReviews b={b} locale={locale} />}

            {isSunsetTown && (
              <aside
                className="detailCard"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                  padding: '16px 20px',
                }}
              >
                <Link
                  href={localePath(locale, '/zones/sunset-town')}
                  style={{
                    fontWeight: 700,
                    color: '#0B7A8A',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>{sunsetTownHubLinkLabel(locale)}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </aside>
            )}
          </div>

          {/* Right Column: Practical information (Good Life 100% style) */}
          <PracticalInfoCard
            business={b}
            locale={locale}
            hours={hours}
            nearbyText={nearbyText}
          />
        </div>
      </section>
      {!isNameOnly && <BusinessInstagram b={b} locale={locale} />}
    </main>
  )
}
