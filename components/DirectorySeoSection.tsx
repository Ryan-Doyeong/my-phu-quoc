import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import type { DirectoryCategory } from '@/lib/directory'
import { localePath, type Locale } from '@/lib/i18n/config'
import { faqJsonLd } from '@/lib/seo/jsonld'
import { getDirectorySeoContent } from '@/lib/seo/directoryIntroData'
import styles from './DirectorySeoSection.module.css'

export function DirectorySeoIntro({
  category,
  locale,
}: {
  category: DirectoryCategory
  locale: Locale
}) {
  const content = getDirectorySeoContent(category, locale)
  if (!content) return null

  return (
    <section className={styles.introCard} aria-labelledby="directory-seo-intro-heading">
      <span className={styles.eyebrow}>{content.eyebrow}</span>
      <h2 id="directory-seo-intro-heading" className={styles.heading}>
        {content.heading}
      </h2>
      {content.paragraphs.map((p, idx) => (
        <p key={idx} className={styles.paragraph}>
          {p}
        </p>
      ))}
      <div className={styles.linksRow}>
        {content.links.map((link) => (
          <Link
            key={link.barePath}
            href={localePath(locale, link.barePath)}
            className={styles.linkPill}
          >
            <span>{link.label}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function DirectorySeoFaq({
  category,
  locale,
}: {
  category: DirectoryCategory
  locale: Locale
}) {
  const content = getDirectorySeoContent(category, locale)
  if (!content) return null

  const faqLdNode = faqJsonLd(content.faqs, locale)
  const faqSchema = faqLdNode
    ? { '@context': 'https://schema.org', ...faqLdNode }
    : null

  return (
    <section className={styles.faqSection} aria-labelledby="directory-seo-faq-heading">
      {faqSchema && <JsonLd data={faqSchema} />}
      <h2 id="directory-seo-faq-heading" className={styles.faqHeading}>
        {content.faqHeading}
      </h2>
      <div className={styles.faqList}>
        {content.faqs.map((faq) => (
          <details key={faq.q} className={styles.faqItem}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
