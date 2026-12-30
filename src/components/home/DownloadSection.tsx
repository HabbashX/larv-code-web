import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Fingerprint, Heart, Info, Users } from 'lucide-react'

import { CopyButton } from '@/components/CopyButton'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { CONTACT, hasApkUrl, hasSha, RELEASE } from '@/config/site'
import { useI18n } from '@/lib/i18n'

export function DownloadSection() {
  const { c, x } = useI18n()
  const [toast, setToast] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const apkReady = hasApkUrl()
  const shaReady = hasSha()

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  function announce(): void {
    setToast(c.install.pendingToast)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(''), 4200)
  }

  return (
    <section id="install" className="scroll-mt-4 bg-[#19191c] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div id="download" className="mx-auto max-w-[1360px] scroll-mt-6 px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <p className="section-eyebrow">{x.download.eyebrow}</p>
            <h2 className="section-title mt-3 text-balance">{c.install.title}</h2>
            <p className="section-sub mt-4 max-w-[560px]">{c.install.sub}</p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
              {apkReady ? (
                <Button asChild size="lg" className="h-[50px] px-7 text-[15px]">
                  <a href={RELEASE.apkUrl} download>
                    <Download size={18} aria-hidden="true" />
                    {c.install.cta}
                  </a>
                </Button>
              ) : (
                <Button type="button" size="lg" className="h-[50px] px-7 text-[15px]" onClick={announce}>
                  <Download size={18} aria-hidden="true" />
                  {c.install.cta}
                </Button>
              )}
              <span className="inline-flex items-center gap-2 text-[12.5px] text-white/55">
                <span className="size-1.5 rounded-full bg-[#10a99a]" aria-hidden="true" />
                {c.install.price}
              </span>
            </div>

            <p className="mt-5 max-w-[520px] text-[12.5px] leading-relaxed text-white/45">{c.install.note}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-white/40">
              <span>V{RELEASE.version} · CODENAME {RELEASE.versionCode}</span>
              <span>ANDROID {RELEASE.minAndroid.toUpperCase()}</span>
              <span>SHA-256 VERIFIED</span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <div className="bg-[#1e1f22] p-6 ring-1 ring-white/[0.07] sm:p-8">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <h3 className="flex items-center gap-2 text-[15px] font-semibold">
                  <span className="flex size-7 items-center justify-center rounded-[7px] bg-[#19191c] text-white">
                    <Fingerprint size={14} aria-hidden="true" />
                  </span>
                  LarvCode-v{RELEASE.version}.apk
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2f7d3d]/20 px-2.5 py-1 text-[10.5px] font-semibold text-[#7fd68c]">
                  <span className="size-1.5 rounded-full bg-[#7fd68c]" aria-hidden="true" /> Direct APK
                </span>
              </div>
              <dl className="mt-1">
                {c.install.meta.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[110px_minmax(0,1fr)] gap-3 border-b border-white/[0.08] py-3.5 last:border-b-0 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5"
                  >
                    <dt className="text-[12px] font-medium text-white/45">{row.label}</dt>
                    <dd className="text-[13px] font-medium leading-[1.65] text-white/90">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="h-full bg-[#1e1f22] p-6 ring-1 ring-white/[0.07] sm:p-8">
              <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{c.install.stepsTitle}</h3>
              <ol className="mt-6 space-y-6">
                {c.install.steps.map((step, i) => (
                  <li key={step.title} className="flex items-start gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[12px] font-semibold tabular-nums text-[#19191c]">
                      {i + 1}
                    </span>
                    <div className="pt-0.5">
                      <p className="text-[14.5px] font-semibold text-white">{step.title}</p>
                      <p className="mt-1.5 text-[13px] leading-[1.8] text-[#a9acb6] rtl:leading-[1.95]">{step.p}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="bg-[#141416] p-6 text-white ring-1 ring-white/[0.08] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-[16px] font-semibold">
                    <Fingerprint size={17} className="text-[#8fd694]" aria-hidden="true" />
                    {c.install.shaTitle}
                  </h3>
                  {shaReady && (
                    <CopyButton value={RELEASE.apkSha256} label={c.ui.copy} copiedLabel={c.ui.copied} tone="dark" />
                  )}
                </div>
                {shaReady ? (
                  <code
                    dir="ltr"
                    className="mt-5 block break-all rounded-[6px] border border-white/10 bg-black/30 px-4 py-3.5 font-mono text-[11px] leading-[1.8] text-[#c9cdd6] sm:text-[12px]"
                  >
                    {RELEASE.apkSha256}
                  </code>
                ) : (
                  <p className="mt-4 text-[13px] text-white/55">{c.install.shaPending}</p>
                )}
                <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-white/45">
                  <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {c.install.note}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="flex-1">
              <div className="h-full bg-[#1e1f22] p-6 ring-1 ring-white/[0.07] sm:p-8">
                <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{c.install.requirementsTitle}</h3>
                <dl className="mt-4">
                  {c.install.rows.map((row) => (
                    <div
                      key={row.k}
                      className="grid gap-1.5 border-t border-white/10 py-4 first:border-t-0 first:pt-2 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-5"
                    >
                      <dt className="text-[12.5px] font-semibold text-white">{row.k}</dt>
                      <dd className="text-[13px] leading-[1.8] text-[#a9acb6] rtl:leading-[1.95]">
                        <RichText text={row.v} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col bg-[#232327] p-6 ring-1 ring-white/[0.07] sm:p-8">
              <span className="flex size-10 items-center justify-center rounded-[10px] bg-white/[0.07] text-[#ff9ccb]">
                <Heart size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em]">{c.install.donateTitle}</h3>
              <p className="mt-2.5 max-w-[560px] text-[13.5px] leading-[1.8] text-[#b3b6c0] rtl:leading-[1.95]">
                {c.install.donateText}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#141416] py-1 pe-1 ps-3.5 text-[11px] font-medium text-white/50 ring-1 ring-white/10">
                  {c.install.walletLabel}
                  <code dir="ltr" className="rounded-full bg-white px-3 py-1.5 font-mono text-[11.5px] font-semibold text-[#19191c]">
                    {CONTACT.paypalWallet}
                  </code>
                  <CopyButton value={CONTACT.paypalWallet} label={c.ui.copy} copiedLabel={c.ui.copied} className="border-transparent" />
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex h-full flex-col bg-[#1e1f22] p-6 ring-1 ring-white/[0.07] sm:p-8">
              <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#10a99a]/15 text-[#6fd3c8]">
                <Users size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-[20px] font-semibold tracking-[-0.02em]">{c.ui.communityTitle}</h3>
              <p className="mt-2.5 max-w-[520px] text-[13.5px] leading-[1.8] text-[#b3b6c0] rtl:leading-[1.95]">
                {c.ui.communityText}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <a
                  href={CONTACT.whatsappGroup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-white underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[#1673ff]"
                >
                  {c.ui.whatsappGroup}
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-white underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[#1673ff]"
                >
                  {c.ui.instagram} — <span dir="ltr">{CONTACT.instagramHandle}</span>
                  <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {toast && (
        <div role="status" className="toast-in fixed inset-x-4 bottom-6 z-[60] mx-auto w-fit max-w-[92vw] rounded-full bg-white px-5 py-3 text-center text-[13px] font-medium text-[#19191c] shadow-2xl">
          {toast}
        </div>
      )}
    </section>
  )
}
