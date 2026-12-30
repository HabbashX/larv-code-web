import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'

import { GithubIcon } from '@/components/GithubIcon'

import { BrandLogo } from '@/components/BrandLogo'
import { LangToggle } from '@/components/LangToggle'
import { Button } from '@/components/ui/button'
import { hasApkUrl, CONTACT, RELEASE } from '@/config/site'
import { useI18n } from '@/lib/i18n'

/**
 * Two-tier dark header in the JetBrains rhythm: a slim site bar, a product bar
 * with the product navigation and pill actions, then a blue announcement strip.
 */
export function SiteHeader({ root = '' }: { root?: string }) {
  const { c, x, lang } = useI18n()
  const [menuOpen, setMenuOpen] = useState(false)
  const [bannerOpen, setBannerOpen] = useState(true)
  const headerRef = useRef<HTMLElement | null>(null)
  const burgerRef = useRef<HTMLButtonElement | null>(null)

  const apkReady = hasApkUrl()
  const apkHref = apkReady ? RELEASE.apkUrl : `${root}#install`
  const apkAttrs = apkReady ? { download: '' } : {}

  useEffect(() => {
    if (!menuOpen) return
    function onKeydown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current?.focus()
      }
    }
    function onPointerDown(event: PointerEvent): void {
      const target = event.target as Node | null
      if (target && headerRef.current && !headerRef.current.contains(target)) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeydown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeydown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  const privacyLabel = lang === 'ar' ? 'الخصوصية' : 'Privacy'
  const termsLabel = c.footer.terms

  return (
    <header ref={headerRef} className="relative z-50 bg-[#19191c] text-white">
      {/* Site bar */}
      <div className="border-b border-white/[0.08]">
        <div className="mx-auto flex h-12 max-w-[1360px] items-center gap-6 px-5 lg:px-10">
          <a
            href={`${root}#top`}
            className="flex shrink-0 items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-sm"
            aria-label="Larv Code"
          >
            <BrandLogo size={24} />
            <span className="text-[15px] font-extrabold tracking-[0.12em]">LARV CODE</span>
          </a>

          <nav aria-label={c.ui.mainNav} className="ms-auto hidden items-center gap-7 lg:flex">
            {x.topNav.map((item) => (
              <a
                key={item.href}
                href={`${root}${item.href}`}
                className="text-[13px] font-medium text-white/70 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${root}privacy/`}
              className="text-[13px] font-medium text-white/70 transition-colors hover:text-white"
            >
              {privacyLabel}
            </a>
          </nav>

          <div className="ms-auto flex items-center gap-3 lg:ms-0">
            <LangToggle tone="dark" />
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub — HabbashX"
              className="hidden size-8 items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              <GithubIcon size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Product bar */}
      <div>
        <div className="mx-auto flex h-[58px] max-w-[1360px] items-center gap-4 px-5 lg:px-10">
          <a
            href={`${root}#top`}
            className="flex shrink-0 items-center gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span className="text-[17px] font-semibold tracking-[-0.015em]">{x.header.product}</span>
            <span className="hidden rounded-[5px] bg-white/[0.11] px-2 py-0.5 text-[11px] font-medium text-white/70 sm:inline-block">
              {x.header.badge}
            </span>
          </a>

          <nav aria-label={x.header.product} className="ms-auto hidden items-center gap-7 xl:flex">
            {c.nav.map((item) => (
              <a
                key={item.href}
                href={`${root}${item.href}`}
                className="text-[13px] font-medium text-white/75 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ms-auto flex items-center gap-2 xl:ms-4">
            <Button asChild variant="invert" size="sm" className="hidden h-9 px-4 md:inline-flex">
              <a href={`${root}privacy/`}>{privacyLabel}</a>
            </Button>
            <Button
              asChild
              size="sm"
              className="hidden h-9 bg-white px-4 text-[#19191c] hover:bg-white/85 focus-visible:ring-offset-[#19191c] sm:inline-flex"
            >
              <a href={apkHref} {...apkAttrs}>
                <Download size={15} aria-hidden="true" />
                {x.header.download}
              </a>
            </Button>
            <button
              ref={burgerRef}
              type="button"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 xl:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? x.header.closeMenu : x.header.openMenu}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Blue announcement strip */}
      {bannerOpen && (
        <div className="relative bg-[#0f6bff] text-white">
          <div className="mx-auto flex min-h-[42px] max-w-[1360px] items-center justify-center gap-x-2 gap-y-0.5 px-12 py-2 text-center text-[13px] font-semibold leading-snug sm:px-16">
            <span>{x.banner.text}</span>
            <a
              href={`${root}#showcase`}
              className="underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
            >
              {x.banner.link}
            </a>
          </div>
          <button
            type="button"
            aria-label={x.banner.close}
            onClick={() => setBannerOpen(false)}
            className="absolute end-3 top-1/2 inline-flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:end-5"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Mobile navigation */}
      {menuOpen && (
        <div id="mobile-menu" className="mobile-menu border-t border-white/10 bg-[#19191c] xl:hidden">
          <nav
            aria-label={c.ui.mainNav}
            className="mx-auto grid max-w-[1360px] gap-1 px-5 py-5 sm:grid-cols-2 lg:px-10"
          >
            {c.nav.map((item) => (
              <a
                key={item.href}
                href={`${root}${item.href}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={`${root}privacy/`}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              {c.footer.privacy}
            </a>
            <a
              href={`${root}terms/`}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-white/80 transition-colors hover:bg-white/[0.07] hover:text-white"
            >
              {termsLabel}
            </a>
            <Button
              asChild
              size="md"
              className="mt-2 bg-white text-[#19191c] hover:bg-white/85 sm:col-span-2 focus-visible:ring-offset-[#19191c]"
            >
              <a href={apkHref} {...apkAttrs} onClick={() => setMenuOpen(false)}>
                <Download size={17} aria-hidden="true" />
                {c.ui.download}
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
