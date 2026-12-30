import { useEffect } from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { LEGAL } from '@/content/legal'
import { HomePage } from '@/pages/HomePage'
import { LegalPage } from '@/pages/LegalPage'
import { useI18n } from '@/lib/i18n'

export type PageKind = 'home' | 'privacy' | 'terms'

function setMeta(selector: string, value: string): void {
  const el = document.querySelector(selector)
  if (el) el.setAttribute('content', value)
}

export function App({ page }: { page: PageKind }) {
  const { c, lang } = useI18n()

  // Legal pages live one directory deep (/privacy/, /terms/), so their links to
  // the home page and to each other are prefixed relative to the site root.
  const root = page === 'home' ? '' : '../'

  useEffect(() => {
    let title = c.meta.title
    let description = c.meta.description

    if (page !== 'home') {
      const doc = LEGAL[lang][page]
      title = `${doc.title} — Larv Code`
      description = page === 'privacy' ? c.legal.privacyDescription : c.legal.termsDescription
    }

    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:locale"]', lang === 'ar' ? 'ar_AR' : 'en_US')
  }, [page, c, lang])

  return (
    <>
      <a className="skip-link" href="#main">
        {c.ui.skip}
      </a>
      <SiteHeader root={root} />
      <main id="main">
        {page === 'home' ? <HomePage root={root} /> : <LegalPage doc={page} />}
      </main>
      <SiteFooter root={root} />
    </>
  )
}
