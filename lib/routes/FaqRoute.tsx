import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { JsonLd } from '@/components/JsonLd'
import { buildAlternates, localePath, localeUrl, ogLocaleFor } from '@/lib/i18n/config'
import { breadcrumbJsonLd, graph, inLanguage, organizationRef } from '@/lib/seo/jsonld'
import {
  FAQ_BARE_PATH,
  FAQ_LOCALES,
  getTravelFaqGroups,
  travelFaqUpdated,
  type FaqLocale,
} from '@/lib/seo/travelFaqData'
import { SITE_URL } from '@/lib/supabase/config'
import styles from '@/components/TravelFaqPage.module.css'

const COPY = {
  en: {
    title: 'Phu Quoc Travel FAQ 2026: Sunset Town, Fireworks, Cable Car, Airport & Money | My Phu Quoc',
    meta: 'Short, dated answers to the most-asked Phu Quoc questions: Sunset Town show times, Hon Thom cable car hours, airport transfer, money exchange, hotels, food and tours.',
    h1: 'Phu Quoc travel FAQ',
    lead: 'Short answers to the questions travellers ask most about Sunset Town and southern Phu Quoc. Each answer comes from one of our guides and links to it for the details.',
    updated: 'Last checked',
    note: 'Prices are in VND and show the date they were checked. Show times, fares and opening hours can change, so confirm with the operator before you go.',
    toc: 'Topics',
    home: 'My Phu Quoc',
  },
  ko: {
    title: '푸꾸옥 여행 자주 묻는 질문 2026: 선셋타운·불꽃쇼·케이블카·공항·환전 | 마이 푸꾸옥',
    meta: '푸꾸옥 여행자가 가장 많이 묻는 질문의 짧은 답: 선셋타운 공연·불꽃쇼 시간, 혼똔 케이블카 운행시간, 공항 이동, 환전, 숙소, 맛집, 투어까지 확인 날짜와 함께 정리했습니다.',
    h1: '푸꾸옥 여행 자주 묻는 질문',
    lead: '선셋타운과 푸꾸옥 남부 여행자가 가장 많이 묻는 질문에 짧게 답했습니다. 모든 답은 마이푸꾸옥 가이드에서 가져왔고, 자세한 내용은 각 가이드 링크에서 볼 수 있습니다.',
    updated: '최종 확인',
    note: '가격은 베트남 동(VND) 기준이며 답변에 확인 날짜를 적었습니다. 공연 시간·요금·운영시간은 바뀔 수 있으니 방문 전 운영사에서 다시 확인하세요.',
    toc: '주제',
    home: '마이 푸꾸옥',
  },
} as const

export function generateFaqMetadata(locale: FaqLocale): Metadata {
  const c = COPY[locale]
  const canonical = localeUrl(locale, FAQ_BARE_PATH)
  const alternates = buildAlternates(FAQ_BARE_PATH, FAQ_LOCALES)
  return {
    title: { absolute: c.title },
    description: c.meta,
    alternates: { canonical, languages: alternates.languages },
    openGraph: {
      title: c.title,
      description: c.meta,
      url: canonical,
      siteName: 'My Phu Quoc',
      locale: ogLocaleFor(locale),
      type: 'website',
    },
  }
}

export function renderFaqRoute(locale: FaqLocale) {
  const c = COPY[locale]
  const groups = getTravelFaqGroups(locale)
  const updated = travelFaqUpdated(locale)
  const url = localeUrl(locale, FAQ_BARE_PATH)

  const ld = graph(
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      name: c.h1,
      description: c.meta,
      inLanguage: inLanguage(locale),
      dateModified: updated,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: organizationRef(),
      about: { '@type': 'TouristDestination', name: 'Phu Quoc, Vietnam' },
      mainEntity: groups.flatMap((g) =>
        g.items.map((it) => ({
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a, url: localeUrl(locale, g.barePath) },
        }))
      ),
    },
    breadcrumbJsonLd([
      { name: c.home, url: localeUrl(locale, '/') },
      { name: c.h1, url },
    ])
  )

  return (
    <div className={`tourLandingWrap ${styles.wrap}`}>
      <JsonLd data={ld} />
      <SiteHeader locale={locale} />
      <header className={styles.hero}>
        <div className={styles.inner}>
          <h1>{c.h1}</h1>
          <p className={styles.lead}>{c.lead}</p>
          <span className={styles.checked}>
            {c.updated}: <time dateTime={updated}>{updated}</time>
          </span>
          <p className={styles.note}>{c.note}</p>
          <nav className={styles.toc} aria-label={c.toc}>
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className={styles.tocLink}>
                {g.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.inner}>
          {groups.map((g) => (
            <section key={g.id} id={g.id} className={styles.card}>
              <h2>{g.label}</h2>
              {g.items.map((it) => (
                <div key={it.q} className={styles.qa}>
                  <h3>{it.q}</h3>
                  <p>{it.a}</p>
                </div>
              ))}
              <Link className={styles.link} href={localePath(locale, g.barePath)}>
                {g.linkLabel}: {g.title} →
              </Link>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
