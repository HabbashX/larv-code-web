import { ShieldCheck } from 'lucide-react'

import { BrandLogo } from '@/components/BrandLogo'
import { CONTACT, RELEASE } from '@/config/site'
import { useI18n } from '@/lib/i18n'

const linkClass =
  'text-[13px] leading-relaxed text-white/65 transition-colors hover:text-white outline-none focus-visible:text-white focus-visible:underline underline-offset-4'

/** Multi-column dark footer modelled on JetBrains' site footer. */
export function SiteFooter({ root = '' }: { root?: string }) {
  const { c, x } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#101012] text-white">
      <div className="mx-auto max-w-[1360px] px-5 pb-8 pt-14 lg:px-10 lg:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.55fr_0.9fr_0.95fr_1.15fr_1.1fr] lg:gap-8">
          <div>
            <a
              href={`${root}#top`}
              className="inline-flex items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <BrandLogo size={36} />
              <span className="flex flex-col">
                <span className="text-[18px] font-semibold leading-tight tracking-[-0.01em]">Larv Code</span>
                <span className="text-[11px] font-medium text-white/50">v{RELEASE.version}</span>
              </span>
            </a>
            <p className="mt-5 max-w-[300px] text-[13px] leading-relaxed text-white/60">{c.footer.tagline}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/65">
              <ShieldCheck size={13} aria-hidden="true" />
              {c.footer.noTrack}
            </p>
          </div>

          <nav aria-label={c.footer.colProduct} className="flex flex-col items-start gap-2.5">
            <h3 className="mb-1.5 text-[13px] font-semibold text-white">{c.footer.colProduct}</h3>
            {c.nav.map((item) => (
              <a key={item.href} href={`${root}${item.href}`} className={linkClass}>
                {item.label}
              </a>
            ))}
            <a href={`${root}#download`} className={linkClass}>
              {c.ui.download}
            </a>
          </nav>

          <nav aria-label={c.footer.colLegal} className="flex flex-col items-start gap-2.5">
            <h3 className="mb-1.5 text-[13px] font-semibold text-white">{c.footer.colLegal}</h3>
            <a href={`${root}privacy/`} className={linkClass}>
              {c.footer.privacy}
            </a>
            <a href={`${root}terms/`} className={linkClass}>
              {c.footer.terms}
            </a>
            <a href={`${root}update.json`} target="_blank" rel="noopener" className={linkClass}>
              update.json
            </a>
          </nav>

          <div className="flex flex-col items-start gap-2.5">
            <h3 className="mb-1.5 text-[13px] font-semibold text-white">{c.footer.colContact}</h3>
            <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <span dir="ltr">{CONTACT.whatsappDisplay}</span>
            </a>
            <a href={`mailto:${CONTACT.email}`} className={linkClass} dir="ltr">
              {CONTACT.email}
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className={linkClass} dir="ltr">
              github.com/HabbashX
            </a>
          </div>

          <div className="flex flex-col items-start gap-2.5">
            <h3 className="mb-1.5 text-[13px] font-semibold text-white">{x.footer.community}</h3>
            <a href={CONTACT.whatsappGroup} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {c.ui.whatsappGroup}
            </a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {c.ui.instagram} — <span dir="ltr">{CONTACT.instagramHandle}</span>
            </a>
            <p className="mt-2 text-[12px] leading-relaxed text-white/45">
              <span dir="ltr">{CONTACT.author}</span>
              <br />
              {c.footer.university}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[12px] leading-relaxed text-white/45 lg:flex-row lg:items-center lg:justify-between">
          <span>
            <span dir="ltr">© {year} {CONTACT.author}.</span> {c.footer.copyright}
          </span>
          <span>{c.footer.builtLine}</span>
        </div>
        <p className="mt-3 max-w-4xl text-[11px] leading-relaxed text-white/35">{x.footer.disclaimer}</p>
      </div>
    </footer>
  )
}
