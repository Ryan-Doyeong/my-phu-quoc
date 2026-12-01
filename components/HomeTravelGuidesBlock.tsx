import Link from 'next/link'
import { localePath, type Locale } from '@/lib/i18n/config'
import styles from './HomeTravelGuidesBlock.module.css'

interface GuideCardItem {
  badge: string
  title: string
  desc: string
  barePath: string
  isPillar?: boolean
}

const GUIDES_COPY: Partial<
  Record<
    Locale,
    {
      eyebrow: string
      title: string
      sub: string
      items: GuideCardItem[]
    }
  >
> = {
  ko: {
    eyebrow: 'ESSENTIAL GUIDES',
    title: '선셋타운 여행 가이드',
    sub: '방문 전 가장 많이 찾는 필수 정보 6편을 한곳에 모았습니다.',
    items: [
      {
        badge: '완벽 가이드',
        title: '푸꾸옥 선셋타운 완벽 가이드',
        desc: '불꽃놀이 시간·키스브릿지·케이블카·맛집·숙소·동선 총정리',
        barePath: '/zones/sunset-town',
        isPillar: true,
      },
      {
        badge: '케이블카',
        title: '혼똔 케이블카 요금·운행시간 2026',
        desc: '아쿠아토피아 포함 티켓, 점심 중단, 17:00 막차',
        barePath: '/news/hon-thom-cable-car-tickets-hours-2026',
      },
      {
        badge: '공항 이동',
        title: '푸꾸옥 공항에서 선셋타운 가는 법',
        desc: '거리·소요시간·그랩·픽업 요금·직행 버스 유무',
        barePath: '/news/phu-quoc-airport-to-sunset-town',
      },
      {
        badge: '환전·ATM',
        title: '푸꾸옥 환전 가이드: 원화 vs 달러·ATM',
        desc: '달러·원화 스프레드 비교, 선셋타운 환전소·ATM 위치',
        barePath: '/news/sunset-town-money-exchange-atm',
      },
      {
        badge: '키스브릿지',
        title: '키스브릿지 입장료·운영시간',
        desc: '일몰 시간대 요금 비교, 공연 중 남쪽 날개 통제 시간',
        barePath: '/news/kiss-bridge-tickets-opening-hours',
      },
      {
        badge: '맛집 12곳',
        title: '푸꾸옥 선셋타운 맛집 추천 12곳',
        desc: '해산물·베트남 요리·한식·가족 식당 실측 VND 가격',
        barePath: '/news/sunset-town-best-restaurants',
      },
    ],
  },
  en: {
    eyebrow: 'ESSENTIAL GUIDES',
    title: 'Sunset Town Travel Guides',
    sub: 'Six practical local guides covering everything you need before visiting.',
    items: [
      {
        badge: 'COMPLETE GUIDE',
        title: 'Sunset Town Phu Quoc Complete Guide',
        desc: 'Fireworks times, Kiss Bridge, cable car, dining, hotels & itineraries',
        barePath: '/zones/sunset-town',
        isPillar: true,
      },
      {
        badge: 'CABLE CAR',
        title: 'Hon Thom Cable Car Tickets & Hours 2026',
        desc: 'Aquatopia inclusion, 11:30–13:30 break & 17:00 last ride',
        barePath: '/news/hon-thom-cable-car-tickets-hours-2026',
      },
      {
        badge: 'AIRPORT TRANSFER',
        title: 'Phu Quoc Airport to Sunset Town',
        desc: 'Distance, drive time, Grab/pickup fares & bus routes',
        barePath: '/news/phu-quoc-airport-to-sunset-town',
      },
      {
        badge: 'EXCHANGE & ATM',
        title: 'Phu Quoc Money Exchange & ATM Guide',
        desc: 'USD vs KRW spreads, card fees & Sunset Town booths',
        barePath: '/news/sunset-town-money-exchange-atm',
      },
      {
        badge: 'KISS BRIDGE',
        title: 'Kiss Bridge Tickets & Opening Hours',
        desc: '3-source price comparison & evening show closure zones',
        barePath: '/news/kiss-bridge-tickets-opening-hours',
      },
      {
        badge: '12 RESTAURANTS',
        title: '12 Sunset Town Restaurants Guide',
        desc: 'Seafood, Vietnamese, Korean & family picks with VND prices',
        barePath: '/news/sunset-town-best-restaurants',
      },
    ],
  },
}

export function HomeTravelGuidesBlock({ locale }: { locale: Locale }) {
  const copy = GUIDES_COPY[locale]
  if (!copy) return null

  return (
    <section className={`shell ${styles.section}`} id="sunset-town-travel-guides">
      <div className={styles.box}>
        <div className={styles.head}>
          <div>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h2 className={styles.title}>{copy.title}</h2>
          </div>
          <p className={styles.sub}>{copy.sub}</p>
        </div>
        <div className={styles.grid}>
          {copy.items.map((item) => (
            <Link
              key={item.barePath}
              href={localePath(locale, item.barePath)}
              className={`${styles.card} ${item.isPillar ? styles.cardPillar : ''}`}
            >
              <span className={styles.badge}>{item.badge}</span>
              <span className={styles.cardTitle}>{item.title}</span>
              <span className={styles.cardDesc}>{item.desc}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
