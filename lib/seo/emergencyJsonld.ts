import {
  PRIMARY_EMERGENCY_FACILITIES,
  REFERENCE_MAJOR_HOSPITALS,
  type EmergencyFacility,
  type FacilityKind,
} from '@/lib/emergencyFacilities'
import { localeUrl, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { buildPostalAddress } from '@/lib/seo/businessJsonld'
import { breadcrumbJsonLd, graph, inLanguage } from '@/lib/seo/jsonld'

const EMERGENCY_BREADCRUMB: Record<Locale, string> = {
  ko: '긴급상황',
  en: 'Emergency',
  zh: '紧急情况',
  ja: '緊急時のご案内',
  ru: 'Экстренная помощь',
  hi: 'आपातकालीन सहायता',
  vi: 'Tình huống khẩn cấp',
}

const EMERGENCY_LIST_NAME: Record<Locale, string> = {
  ko: '선셋타운·푸꾸옥 병원·의원·약국 안내',
  en: 'Hospitals, Clinics & Pharmacies in Sunset Town & Phu Quoc',
  zh: '日落小镇与富国岛医院·诊所·药房指南',
  ja: 'サンセットタウン・フーコックの病院・クリニック・薬局案内',
  ru: 'Больницы, клиники и аптеки Сансет-Тауна и Фукуока',
  hi: 'सनसेट टाउन और फू क्वोक के अस्पताल, क्लिनिक और फ़ार्मेसी',
  vi: 'Bệnh viện, Phòng khám & Nhà thuốc tại Sunset Town và Phú Quốc',
}

function facilitySchemaType(kind: FacilityKind): 'Hospital' | 'MedicalClinic' | 'Pharmacy' {
  switch (kind) {
    case 'hospital':
      return 'Hospital'
    case 'pharmacy':
      return 'Pharmacy'
    case 'clinic':
    default:
      return 'MedicalClinic'
  }
}

function facilityNode(f: EmergencyFacility, locale: Locale) {
  const altName = f.formerOrKnownName?.[locale] || f.formerOrKnownName?.en
  return {
    '@type': facilitySchemaType(f.kind),
    name: f.officialName,
    alternateName: altName || undefined,
    telephone: f.phoneDisplay || undefined,
    address: buildPostalAddress(f.address),
    geo: Number.isFinite(f.lat) && Number.isFinite(f.lng)
      ? { '@type': 'GeoCoordinates', latitude: f.lat, longitude: f.lng }
      : undefined,
    hasMap: f.googleMapsPlaceUrl || undefined,
    url: f.officialWebsiteUrl || undefined,
  }
}

export function emergencyJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const url = localeUrl(locale, '/emergency')
  const facilities = [...PRIMARY_EMERGENCY_FACILITIES, ...REFERENCE_MAJOR_HOSPITALS]

  return graph(
    {
      '@type': 'ItemList',
      name: EMERGENCY_LIST_NAME[locale] || EMERGENCY_LIST_NAME.en,
      url,
      inLanguage: inLanguage(locale),
      numberOfItems: facilities.length,
      itemListElement: facilities.map((f, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: facilityNode(f, locale),
      })),
    },
    breadcrumbJsonLd([
      { name: dict.nav.home, url: localeUrl(locale, '/') },
      { name: EMERGENCY_BREADCRUMB[locale] || EMERGENCY_BREADCRUMB.en, url },
    ])
  )
}
