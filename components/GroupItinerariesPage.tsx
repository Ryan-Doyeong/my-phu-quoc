import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { localePath, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/dictionaries'
import { SITE_CONTACT } from '@/lib/siteAgent'
import { CONTACT_CONFIG } from '@/lib/contactConfig'
import { getGroupItinerariesCopy } from '@/lib/groupItinerariesCopy'
import { getGroupChecklist, getGroupFaqs, getGroupPrograms, getGroupSources } from '@/lib/groupItinerariesData'
import { TRAVEL_TRADE_PATH, travelTradeNavLabel } from '@/lib/travelTradeNav'
import base from './TravelTradePartnersPage.module.css'
import styles from './GroupItinerariesPage.module.css'

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** 해외 여행사용 단체 일정 예시 — /travel-agency-partners/group-itineraries */
export function GroupItinerariesPage({ locale = 'en' }: { locale?: Locale }) {
  const c = getGroupItinerariesCopy(locale)
  const dict = getDictionary(locale)
  const programs = getGroupPrograms(locale)
  const checklist = getGroupChecklist(locale)
  const faqs = getGroupFaqs(locale)
  const sources = getGroupSources()
  const mailHref = `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(c.emailSubject)}&body=${encodeURIComponent(c.emailBody)}`
  const partnersHref = localePath(locale, TRAVEL_TRADE_PATH)

  return (
    <>
      <SiteHeader locale={locale} />
      <main className={base.page}>
        <section className={base.hero}>
          <img
            className={base.heroImg}
            src="/hero/02_kiss_bridge_aerial_1280.webp"
            srcSet="/hero/02_kiss_bridge_aerial_768.webp 768w, /hero/02_kiss_bridge_aerial_1280.webp 1280w, /hero/02_kiss_bridge_aerial_1920.webp 1920w"
            sizes="100vw"
            alt=""
            decoding="async"
            fetchPriority="high"
          />
          <div className={base.heroShade} />
          <div className={base.heroInner}>
            <nav className={base.crumbs} aria-label="Breadcrumb">
              <Link href={localePath(locale, '/')}>{dict.nav.home}</Link>
              <span aria-hidden="true"> / </span>
              <Link href={partnersHref}>{travelTradeNavLabel(locale)}</Link>
              <span aria-hidden="true"> / </span>
              <span>{c.breadcrumb}</span>
            </nav>
            <span className={base.eyebrow}>{c.eyebrow}</span>
            <h1 className={base.h1}>{c.h1}</h1>
            <p className={base.lead}>{c.lead}</p>
            <div className={base.ctaRow}>
              <a className={base.ctaPrimary} href={mailHref}>
                {c.ctaEmail}
              </a>
              <Link className={base.ctaSecondary} href={partnersHref}>
                {c.ctaPartners}
              </Link>
            </div>
          </div>
        </section>

        <div className={base.shell}>
          <section className={base.section} aria-label={c.tocTitle}>
            <h2 className={base.h2}>{c.tocTitle}</h2>
            <ul className={styles.toc}>
              {programs.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`}>{p.title}</a>
                </li>
              ))}
            </ul>
          </section>

          {programs.map((p) => (
            <section key={p.id} id={p.id} className={`${base.section} ${styles.program}`}>
              <h2 className={base.h2}>{p.title}</h2>
              <p className={styles.summary}>{p.summary}</p>
              {p.bestFor && (
                <p className={styles.bestFor}>
                  <strong>{c.bestForLabel}:</strong> {p.bestFor}
                </p>
              )}
              {p.days.map((d) => (
                <article key={d.day} className={styles.day}>
                  <h3 className={styles.dayTitle}>
                    {d.title}
                  </h3>
                  <ol className={styles.blocks}>
                    {d.blocks.map((b, i) => (
                      <li key={`${b.time}-${i}`} className={styles.block}>
                        <span className={styles.time}>{b.time}</span>
                        <div>
                          <p className={styles.blockText}>{b.text}</p>
                          {b.tip && (
                            <p className={styles.tip}>
                              <strong>{c.tipLabel}</strong>
                              {b.tip}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </section>
          ))}

          <section className={`${base.section} ${base.card}`}>
            <h2 className={base.h2}>{c.checklistTitle}</h2>
            <p className={base.p}>{c.checklistIntro}</p>
            <ul className={styles.checklist}>
              {checklist.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>

          <section className={base.section}>
            <h2 className={base.h2}>{c.faqTitle}</h2>
            <div className={base.faq}>
              {faqs.map((f) => (
                <details key={f.q} className={base.faqItem}>
                  <summary>{f.q}</summary>
                  <p className={base.p}>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={`${base.section} ${base.contactCard}`} id="contact">
            <h2 className={base.h2}>{c.contactTitle}</h2>
            <p className={base.p}>{c.contactBody}</p>
            <div className={base.ctaRow}>
              <a className={base.ctaPrimary} href={mailHref}>
                {c.ctaEmail}
              </a>
              <a
                className={base.ctaSecondaryDark}
                href={`${CONTACT_CONFIG.whatsappUrl}?text=${encodeURIComponent(c.emailSubject)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              <Link className={base.ctaSecondaryDark} href={partnersHref}>
                {c.ctaPartners}
              </Link>
            </div>
          </section>

          <section className={base.section}>
            <h2 className={base.h3}>{c.sourcesTitle}</h2>
            <p className={base.note}>{c.sourcesNote}</p>
            <ol className={styles.sources}>
              {sources.map((s) => (
                <li key={s.url}>
                  {locale === 'en' && <>{s.claim} </>}
                  <a href={s.url} target="_blank" rel="noopener noreferrer nofollow">
                    {locale === 'en' ? `(${hostOf(s.url)})` : hostOf(s.url)}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>
    </>
  )
}
