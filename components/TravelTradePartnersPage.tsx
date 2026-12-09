import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { localePath, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { SITE_CONTACT, SITE_DESK, SITE_DESK_ADDRESS_LINE } from '@/lib/siteAgent'
import { CONTACT_CONFIG } from '@/lib/contactConfig'
import { getTravelTradeCopy } from '@/lib/travelTradeCopy'
import { getGroupItinerariesCopy, GROUP_ITINERARIES_PATH } from '@/lib/groupItinerariesCopy'
import styles from './TravelTradePartnersPage.module.css'

/** 해외 여행사·랜드사 파트너 모집 (B2B) 랜딩 — /travel-agency-partners */
export function TravelTradePartnersPage({ locale = 'en' }: { locale?: Locale }) {
  const c = getTravelTradeCopy(locale)
  const g = getGroupItinerariesCopy(locale)
  const dict = getDictionary(locale)
  const mailHref = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(c.emailBody)}`
  const waHref = `${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(c.whatsappPrefill)}`

  return (
    <>
      <SiteHeader locale={locale} />
      <main className={styles.page}>
        <section className={styles.hero}>
          <img
            className={styles.heroImg}
            src="/hero/02_kiss_bridge_aerial_1280.webp"
            srcSet="/hero/02_kiss_bridge_aerial_768.webp 768w, /hero/02_kiss_bridge_aerial_1280.webp 1280w, /hero/02_kiss_bridge_aerial_1920.webp 1920w"
            sizes="100vw"
            alt=""
            decoding="async"
            fetchPriority="high"
          />
          <div className={styles.heroShade} />
          <div className={styles.heroInner}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <Link href={localePath(locale, '/')}>{dict.nav.home}</Link>
              <span aria-hidden="true"> / </span>
              <span>{c.breadcrumb}</span>
            </nav>
            <span className={styles.eyebrow}>{c.eyebrow}</span>
            <h1 className={styles.h1}>{c.h1}</h1>
            <p className={styles.lead}>{c.lead}</p>
            <div className={styles.ctaRow}>
              <a className={styles.ctaPrimary} href={mailHref}>
                {c.ctaEmail}
              </a>
              <a className={styles.ctaSecondary} href={waHref} target="_blank" rel="noopener noreferrer">
                {c.ctaWhatsapp}
              </a>
            </div>
          </div>
        </section>

        <div className={styles.shell}>
          <section className={styles.section}>
            <h2 className={styles.h2}>{c.whyTitle}</h2>
            <div className={styles.whyGrid}>
              {c.whyItems.map((it, i) => (
                <article key={it.title} className={styles.card}>
                  <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.h3}>{it.title}</h3>
                  <p className={styles.p}>{it.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={`${styles.section} ${styles.twoCol}`}>
            <div className={styles.card}>
              <h2 className={styles.h2}>{c.whoTitle}</h2>
              <ul className={styles.list}>
                {c.whoItems.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className={styles.card}>
              <h2 className={styles.h2}>{c.servicesTitle}</h2>
              <p className={styles.p}>{c.servicesIntro}</p>
              <ul className={styles.list}>
                {c.services.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className={styles.note}>{c.servicesNote}</p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{c.processTitle}</h2>
            <ol className={styles.steps}>
              {c.steps.map((s, i) => (
                <li key={s.title} className={styles.step}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <div>
                    <h3 className={styles.h3}>{s.title}</h3>
                    <p className={styles.p}>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={`${styles.section} ${styles.card}`}>
            <h2 className={styles.h2}>{g.breadcrumb}</h2>
            <p className={styles.p}>{g.metaDesc}</p>
            <div className={styles.ctaRow}>
              <Link className={styles.ctaSecondaryDark} href={localePath(locale, GROUP_ITINERARIES_PATH)}>
                {g.tocTitle} →
              </Link>
            </div>
          </section>

          <section className={`${styles.section} ${styles.deskCard}`}>
            <h2 className={styles.h2}>{c.deskTitle}</h2>
            <p className={styles.p}>{c.deskBody}</p>
            <p className={styles.deskName}>{SITE_DESK.name}</p>
            <dl className={styles.deskList}>
              <div>
                <dt>{c.deskAddressLabel}</dt>
                <dd>
                  {SITE_DESK_ADDRESS_LINE}{' '}
                  <a href={SITE_DESK.mapsUrl} target="_blank" rel="noopener noreferrer">
                    ({c.deskMapLabel})
                  </a>
                </dd>
              </div>
              <div>
                <dt>{c.deskHoursLabel}</dt>
                <dd>{c.deskHoursValue}</dd>
              </div>
            </dl>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{c.faqTitle}</h2>
            <div className={styles.faq}>
              {c.faq.map((f) => (
                <details key={f.q} className={styles.faqItem}>
                  <summary>{f.q}</summary>
                  <p className={styles.p}>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={`${styles.section} ${styles.contactCard}`} id="contact">
            <h2 className={styles.h2}>{c.contactTitle}</h2>
            <p className={styles.p}>{c.contactBody}</p>
            <ul className={styles.contactList}>
              <li>
                <strong>{c.emailLabel}</strong>
                <a href={mailHref}>{SITE_CONTACT.email}</a>
              </li>
              <li>
                <strong>{c.phoneLabel}</strong>
                <span>
                  <a href={`tel:${SITE_CONTACT.telephone}`}>{SITE_CONTACT.telephoneDisplay}</a>
                  {' · '}
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                  {' · '}
                  <a href={CONTACT_CONFIG.zaloUrl} target="_blank" rel="noopener noreferrer">
                    Zalo
                  </a>
                </span>
              </li>
            </ul>
            <div className={styles.ctaRow}>
              <a className={styles.ctaPrimary} href={mailHref}>
                {c.ctaEmail}
              </a>
              <a className={styles.ctaSecondaryDark} href={waHref} target="_blank" rel="noopener noreferrer">
                {c.ctaWhatsapp}
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
