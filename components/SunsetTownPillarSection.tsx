import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { localePath, type Locale } from '@/lib/i18n/config'
import { faqJsonLd } from '@/lib/seo/jsonld'
import { getSunsetTownPillar } from '@/lib/seo/sunsetTownPillarData'
import styles from './SunsetTownPillarSection.module.css'

export function SunsetTownPillarSection({ locale }: { locale: Locale }) {
  const pillar = getSunsetTownPillar(locale)
  if (!pillar) return null

  const faqLdNode = faqJsonLd(pillar.faqs, locale)
  const faqSchema = faqLdNode
    ? { '@context': 'https://schema.org', ...faqLdNode }
    : null

  return (
    <div className={styles.pillarWrap}>
      {faqSchema && <JsonLd data={faqSchema} />}

      <div className={styles.introBox}>
        <span className={styles.eyebrow}>{pillar.eyebrow}</span>
        <div className={styles.introTitle}>{pillar.introTitle}</div>
        <p className={styles.introNote}>{pillar.introNote}</p>
        <nav className={styles.tocNav} aria-label={pillar.tocTitle}>
          {pillar.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className={styles.tocLink}>
              {section.heading}
            </a>
          ))}
          <a href="#sunset-town-faq" className={styles.tocLink}>
            {pillar.faqHeading}
          </a>
        </nav>
      </div>

      {pillar.sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.sectionCard}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
          {section.paragraphs.map((p, idx) => (
            <p key={idx} className={styles.paragraph}>
              {p}
            </p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className={styles.bulletList}>
              {section.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          )}
          <div className={styles.linksRow}>
            <span className={styles.linksLabel}>{pillar.relatedLinksLabel}:</span>
            {section.links.map((link) => (
              <Link
                key={link.barePath}
                href={localePath(locale, link.barePath)}
                className={styles.guideLink}
              >
                <span>{link.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section id="sunset-town-faq" className={styles.sectionCard}>
        <h2 className={styles.sectionHeading}>{pillar.faqHeading}</h2>
        <div className={styles.faqList}>
          {pillar.faqs.map((faq) => (
            <details key={faq.q} className={styles.faqItem}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
