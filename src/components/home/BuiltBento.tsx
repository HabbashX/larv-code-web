import { useState } from 'react'
import {
  ArrowRight,
  Boxes,
  Check,
  HardDrive,
  LockKeyhole,
  Package,
  Sparkles,
  WifiOff,
  Wrench,
} from 'lucide-react'

import { BrandLogo } from '@/components/BrandLogo'
import { PixelCluster } from '@/components/home/Mosaic'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { RELEASE } from '@/config/site'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const FLOW_ICONS = [Package, HardDrive, Wrench]
const PROVIDER_DOTS: Record<number, string> = {
  0: '#10a37f',
  1: '#f55036',
  2: '#d97757',
  3: '#4285f4',
  4: '#e6e7ea',
  5: '#6467f2',
  6: '#6c707e',
}

export function BuiltBento() {
  const { c, x } = useI18n()
  const [flowStep, setFlowStep] = useState(0)
  const flow = c.built.toolchain.flow
  const activeFlow = flow[flowStep] ?? flow[0]!

  return (
    <section id="built" className="scroll-mt-4 bg-[#19191c] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <Reveal className="max-w-[820px]">
          <p className="section-eyebrow">{x.bento.eyebrow}</p>
          <h2 className="section-title mt-3 text-balance">{c.built.title}</h2>
          <p className="section-sub mt-4 max-w-[680px]">{c.built.sub}</p>
        </Reveal>

        {/* Toolchain: interactive flow + explanation */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden bg-[#1e1f22] p-6 ring-1 ring-white/[0.06] sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold text-white/80 ring-1 ring-white/10">
                  <Boxes size={13} aria-hidden="true" />
                  {x.bento.runtimeBadge}
                </span>
                <span className="font-mono text-[10.5px] font-medium tracking-[0.08em] text-white/40">
                  APK · ≈16.0 MB · V{RELEASE.version}
                </span>
              </div>

              <h3 className="mt-7 text-[22px] font-semibold leading-snug tracking-[-0.02em] sm:text-[25px]">
                {x.bento.flowLabel}
              </h3>

              <div className="mt-5 grid grid-cols-3 gap-2" role="group" aria-label={x.bento.flowLabel}>
                {flow.map((step, i) => {
                  const Icon = FLOW_ICONS[i] ?? Package
                  const active = flowStep === i
                  return (
                    <button
                      key={step.k}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFlowStep(i)}
                      className={cn(
                        'group flex cursor-pointer flex-col items-start gap-2 rounded-[6px] border px-3 py-3 text-start transition-[background-color,border-color,box-shadow,transform] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff] sm:px-4 sm:py-4',
                        active
                          ? 'border-white/15 bg-[#2b2d30] shadow-[0_10px_24px_-18px_rgba(0,0,0,0.6)]'
                          : 'border-transparent bg-white/[0.04] hover:border-white/10 hover:bg-white/[0.07]',
                      )}
                    >
                      <span className="flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold text-white/40">0{i + 1}</span>
                        <Icon
                          size={16}
                          className={active ? 'text-[#56a8f5]' : 'text-white/40'}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[12.5px] font-semibold leading-tight sm:text-[13.5px]">{step.k}</span>
                    </button>
                  )
                })}
              </div>

              <p
                key={flowStep}
                aria-live="polite"
                className="flow-swap mt-4 min-h-[52px] text-[13.5px] leading-[1.75] text-[#b3b6c0] rtl:leading-[1.9]"
              >
                <RichText text={activeFlow.v} />
              </p>

              <div dir="ltr" className="mt-4 flex min-h-[188px] flex-1 flex-col justify-center rounded-[6px] border border-white/[0.07] bg-[#161618] p-4 sm:p-5">
                {flowStep === 0 && (
                  <div className="flow-swap flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <div className="flex shrink-0 items-center gap-3 rounded-[12px] bg-[#2b2d30] px-4 py-3.5 text-white ring-1 ring-white/10">
                      <BrandLogo size={32} />
                      <div className="leading-tight">
                        <p className="text-[13px] font-semibold">Larv Code</p>
                        <p className="mt-0.5 font-mono text-[10px] text-white/55">APK · v{RELEASE.version}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Monaco editor', 'VT100 terminal', 'SQL workbench', 'API client', 'Larv agent', 'UI'].map(
                        (label) => (
                          <span
                            key={label}
                            className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-white/75"
                          >
                            {label}
                          </span>
                        ),
                      )}
                      <span className="rounded-full border border-dashed border-[#ff7ebc]/40 px-2.5 py-1 text-[11px] font-medium text-[#ff9ccb] line-through decoration-[#ff7ebc]/70">
                        Bundled runtimes
                      </span>
                    </div>
                  </div>
                )}

                {flowStep === 1 && (
                  <div className="flow-swap flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                    <div className="flex flex-1 items-center gap-3 rounded-[10px] border border-dashed border-white/25 bg-white/[0.04] px-4 py-4">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1673ff]/15 text-[#7bb3ff]">
                        <HardDrive size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold">Termux bootstrap + proot</p>
                        <p className="mt-0.5 font-mono text-[10px] text-white/45">one-time download → app storage</p>
                      </div>
                    </div>
                    <ArrowRight size={18} className="mx-auto shrink-0 text-white/40 rtl:rotate-180" aria-hidden="true" />
                    <div className="flex flex-1 items-center gap-3 rounded-[10px] bg-[#2b2d30] px-4 py-4 text-white ring-1 ring-white/10">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#10a99a]/20 text-[#6fd3c8]">
                        <Sparkles size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[13px] font-semibold">Embedded Linux prefix</p>
                        <p className="mt-0.5 font-mono text-[10px] text-white/50">/data/…/files/usr</p>
                      </div>
                    </div>
                  </div>
                )}

                {flowStep === 2 && (
                  <div className="flow-swap">
                    <div className="flex flex-wrap gap-1.5">
                      {['javac', 'python3', 'node', 'clang++', 'php', 'sqlite3', 'psql', 'gradle', 'cargo', 'go'].map(
                        (tool) => (
                          <span
                            key={tool}
                            className="rounded-[5px] border border-white/10 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[11px] font-medium text-white/80"
                          >
                            {tool}
                          </span>
                        ),
                      )}
                    </div>
                    <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10.5px] text-white/45">
                      <Check size={12} className="text-[#7fd68c]" aria-hidden="true" />
                      incremental builds → .larv-stamp · stdin stays open
                    </p>
                  </div>
                )}
              </div>

              <div dir="ltr" className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[6px] bg-[#161618] px-3.5 py-2.5 font-mono text-[10px] text-white/70 ring-1 ring-white/[0.07] sm:text-[10.5px]">
                <span className="text-[#b9a2ff]">config.larvey</span>
                <span className="text-white/30">→</span>
                <span dir="ltr">auto · script · server</span>
                <span className="text-white/30">→</span>
                <span dir="ltr" className="text-[#8fd694]">
                  php -S 127.0.0.1:8000
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col bg-[#1e1f22] p-6 ring-1 ring-white/[0.06] sm:p-8 lg:p-10">
              <p className="section-eyebrow">{x.bento.eyebrow}</p>
              <h3 className="mt-3 text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-balance sm:text-[30px] rtl:leading-[1.3]">
                {c.built.toolchain.title}
              </h3>
              <p className="mt-4 text-[14px] leading-[1.8] text-[#a9acb6] rtl:leading-[1.95]">{c.built.toolchain.lead}</p>
              <ul className="mt-6 space-y-4">
                {c.built.toolchain.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13.5px] leading-[1.75] text-[#c3c6ce] rtl:leading-[1.9]">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#2f7d3d]/20 text-[#7fd68c]">
                      <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span>
                      <RichText text={point} />
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 flex items-start gap-2.5 border-t border-white/10 pt-5 text-[12.5px] leading-relaxed text-white/45">
                <WifiOff size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                {c.built.toolchain.note}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bring your own key */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col bg-[#1e1f22] p-6 ring-1 ring-white/[0.06] sm:p-8 lg:p-10">
              <p className="section-eyebrow">{x.bento.providersEyebrow}</p>
              <h3 className="mt-3 max-w-[430px] text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance sm:text-[34px] rtl:leading-[1.32]">
                {x.bento.providersTitle}
              </h3>
              <p className="mt-5 max-w-[460px] text-[14.5px] leading-[1.8] text-[#a9acb6] rtl:leading-[1.95]">
                <RichText text={x.bento.providersLead} />
              </p>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[12px] font-medium text-white/70">
                <span className="inline-flex items-center gap-2">
                  <LockKeyhole size={14} aria-hidden="true" /> Android Keystore
                </span>
                <span className="inline-flex items-center gap-2">
                  <Check size={14} aria-hidden="true" /> {c.built.agent.providersLabel}
                </span>
              </div>
              <p className="mt-5 text-[12.5px] leading-relaxed text-white/45">{c.built.agent.providerNote}</p>
              <a
                href="#agent"
                className="group mt-auto inline-flex w-fit items-center gap-1.5 pt-7 text-[13px] font-semibold text-white underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[#1673ff]"
              >
                {c.nav.find((item) => item.href === '#agent')?.label ?? 'Larv agent'}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div dir="ltr" className="relative flex h-full min-h-[420px] flex-col items-center justify-center overflow-hidden bg-[#232327] p-6 ring-1 ring-white/[0.06] sm:p-8 lg:p-10">
              <PixelCluster seed={52} rows={5} cols={6} cell={10} className="absolute end-4 top-4 opacity-80" />
              <div className="pointer-events-none absolute -bottom-24 -start-24 size-72 rounded-full border border-white/15" aria-hidden="true" />

              <div className="relative z-10 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <div className="flex items-center gap-2.5 rounded-[10px] bg-white px-4 py-3 text-[#19191c] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.6)]">
                  <BrandLogo size={26} />
                  <span className="text-[13px] font-semibold">{x.bento.app}</span>
                </div>

                <div className="flex h-8 items-center sm:w-16" aria-hidden="true">
                  <span className="hidden h-px flex-1 border-t border-dashed border-white/35 sm:block" />
                  <span className="mx-1 hidden size-1.5 rounded-full bg-white/40 sm:block" />
                </div>

                <div className="relative w-full max-w-[255px] rounded-[12px] border border-white/10 bg-[#19191c] p-4 shadow-[0_18px_38px_-24px_rgba(0,0,0,0.6)]">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#9d7bff]/15 text-[#b9a2ff]">
                    <LockKeyhole size={17} aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-[13.5px] font-semibold text-white">{x.bento.yourKey}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-white/45">{x.bento.yourKeySub}</p>
                  <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-white/70" dir="ltr">
                    <span className="tracking-[0.12em]">••••••••••••••••</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex max-w-[540px] flex-wrap justify-center gap-2">
                {c.built.agent.providers.map((provider, i) => (
                  <span
                    key={provider}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border bg-white/[0.05] px-3.5 py-1.5 text-[12.5px] font-medium text-white/80',
                      i === 4 ? 'border-[#10a99a]/50' : 'border-white/10',
                    )}
                  >
                    <i
                      className="size-2 rounded-full"
                      style={{ backgroundColor: PROVIDER_DOTS[i] ?? '#6c707e' }}
                      aria-hidden="true"
                    />
                    {provider}
                    {i === 4 && <span className="text-[10.5px] font-normal text-[#6fd3c8]">· {x.bento.localSub}</span>}
                  </span>
                ))}
              </div>

              <p className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[11.5px] font-medium text-white/65">
                <span className="size-1.5 rounded-full bg-[#9d7bff]" aria-hidden="true" />
                /models — switch model, update context window
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
