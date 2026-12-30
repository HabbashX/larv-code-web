import {
  BatteryCharging,
  Brain,
  Check,
  Download,
  Infinity as InfinityIcon,
  ListChecks,
  ListPlus,
  MessageCircleQuestion,
  PlugZap,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react'

import { BrandLogo } from '@/components/BrandLogo'
import { LarvBot } from '@/components/LarvBot'
import { PixelCluster } from '@/components/home/Mosaic'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { hasApkUrl, RELEASE } from '@/config/site'
import { useI18n } from '@/lib/i18n'

const AGENT_ICONS = [
  InfinityIcon,
  MessageCircleQuestion,
  ListPlus,
  SlidersHorizontal,
  Brain,
  ShieldCheck,
  PlugZap,
  BatteryCharging,
  ListChecks,
]

function AgentWindow() {
  const { x } = useI18n()
  const plan = ['Read project + config.larvey', 'Set run.mode = auto', 'Start php -S 127.0.0.1:8000']

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <PixelCluster seed={71} rows={4} cols={6} cell={9} className="absolute -end-1 -top-5 z-10 hidden sm:grid" />
      <div dir="ltr" className="relative overflow-hidden rounded-[16px] border border-white/[0.09] bg-[#202125] text-white shadow-[0_44px_90px_-40px_rgba(0,0,0,0.95)]">
        {/* Window bar */}
        <div className="flex h-11 items-center gap-2.5 border-b border-white/[0.07] bg-[#26272c] px-4">
          <BrandLogo size={18} />
          <span className="text-[12px] font-semibold text-white/85">StudentPortal</span>
          <span className="text-white/20">/</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#cbbcff]">
            Larv Agent <i className="size-1.5 rounded-full bg-[#b9a2ff]" aria-hidden="true" />
          </span>
          <span className="ms-auto inline-flex items-center gap-1 rounded-[5px] bg-[#57965c]/20 px-2 py-0.5 text-[10px] font-semibold text-[#9fe0a4]">
            Build
          </span>
        </div>

        <div className="space-y-3.5 p-4 text-[12px] leading-[1.65] sm:p-5">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-white/40">
            <span>Plan approved</span>
            <span className="size-1 rounded-full bg-white/25" aria-hidden="true" />
            <span>arm64 device</span>
            <span className="ms-auto inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-white/60">
              <SlidersHorizontal size={10} aria-hidden="true" /> /models
            </span>
          </div>

          <div className="ms-auto max-w-[88%] rounded-[12px] rounded-ee-[4px] bg-[#2c2e33] px-3.5 py-2.5 text-white/80">
            Add a PHP preview script and keep the plan visible.
          </div>

          <div className="flex items-start gap-3">
            <LarvBot size={32} className="mt-0.5 rounded-[9px]" />
            <div className="min-w-0 flex-1">
              <p className="text-white/75">
                Plan approved. I’ll add the auto-run rule to <span className="font-mono text-[#6aab73]">config.larvey</span>,
                start the built-in PHP server, then open Preview.
              </p>

              <ul className="mt-3 space-y-1.5 rounded-[10px] border border-white/[0.07] bg-[#191a1d] p-3 text-[11.5px]">
                {plan.map((step, i) => (
                  <li key={step} className="flex items-center gap-2 text-white/70">
                    {i < plan.length - 1 ? (
                      <Check size={12} className="shrink-0 text-[#8fd694]" aria-hidden="true" />
                    ) : (
                      <i className="mx-[3px] size-1.5 shrink-0 animate-pulse rounded-full bg-[#b9a2ff]" aria-hidden="true" />
                    )}
                    <span className="font-mono text-[11px]">{step}</span>
                    {i === plan.length - 1 && (
                      <span className="ms-auto shrink-0 font-sans text-[10px] text-[#b9a2ff]">running</span>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-3 rounded-[10px] border border-white/[0.08] bg-[#161719] p-3 font-mono text-[10.5px]">
                <div className="flex items-center justify-between gap-3 text-white/50">
                  <span className="truncate">
                    <span className="text-[#8fd694]">$</span> php -S 127.0.0.1:8000
                  </span>
                  <span className="shrink-0 text-[#8fd694]">exit 0</span>
                </div>
                <p className="mt-1.5 text-white/40">PHP Development Server started</p>
                <p className="mt-0.5 text-[#6aab73]">Preview ready → http://127.0.0.1:8000</p>
              </div>

              <div className="mt-3 rounded-[10px] border border-[#9d7bff]/35 bg-[#9d7bff]/[0.07] p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[11px] font-semibold text-[#cbbcff]">ask_user</p>
                  <span className="text-[10px] text-white/35">waiting for you</span>
                </div>
                <p className="mt-1 text-white/75">Which port should preview use?</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="rounded-[6px] bg-[#9d7bff] px-3 py-1 text-[11px] font-semibold text-[#15121f]">8000</span>
                  <span className="rounded-[6px] border border-white/15 px-3 py-1 text-[11px] text-white/65">8080</span>
                  <span className="rounded-[6px] border border-white/15 px-3 py-1 text-[11px] text-white/65">Skip</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-[10px] border border-[#9d7bff]/25 bg-[#9d7bff]/[0.06] px-3 py-2 text-[11px] text-[#cbbcff]">
            <ListPlus size={13} className="shrink-0" aria-hidden="true" />
            <span className="truncate">1 queued · Add a dark theme to the preview page</span>
            <X size={12} className="ms-auto shrink-0" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-[8px] bg-white/[0.05] p-0.5 font-mono text-[10px]">
              <span className="rounded-[6px] border border-[#1673ff] bg-[#1673ff]/10 px-3 py-1 font-semibold text-white">
                Build
              </span>
              <span className="px-3 py-1 text-white/45">Plan</span>
            </div>
            <span className="ms-auto font-mono text-[9.5px] text-white/35">0 / 128.0k ctx</span>
          </div>

          <div className="flex items-center gap-2 rounded-[11px] border border-white/10 bg-[#2c2e33] px-3 py-2">
            <span className="min-w-0 flex-1 truncate text-[12px] text-white/35">
              Ask Larv… (/ commands · @ files)
            </span>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#9d7bff] text-white">
              <Send size={12} aria-hidden="true" />
            </span>
          </div>
          <p className="sr-only">{x.agent.visualHint}</p>
        </div>
      </div>
    </div>
  )
}

export function AgentSection() {
  const { c, x } = useI18n()
  const apkReady = hasApkUrl()
  const apkHref = apkReady ? RELEASE.apkUrl : '#install'

  return (
    <section id="agent" className="dark-surface relative scroll-mt-4 overflow-hidden bg-[#141416] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-3">
              <LarvBot size={42} />
              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#b9a2ff]">
                  {x.agent.eyebrow}
                </p>
                <p className="mt-0.5 text-[11px] text-white/40">Plan · Build · ask_user · /models</p>
              </div>
            </div>

            <h2 className="mt-7 max-w-[600px] text-balance text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[48px] rtl:leading-[1.3]">
              {c.built.agent.title}
            </h2>
            <p className="mt-5 max-w-[560px] text-[15.5px] leading-[1.8] text-white/65 rtl:leading-[1.95]">
              {c.built.agent.lead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-[#19191c] hover:bg-white/85 focus-visible:ring-offset-[#141416]"
              >
                <a href={apkHref} {...(apkReady ? { download: '' } : {})}>
                  <Download size={17} aria-hidden="true" />
                  {c.hero.ctaPrimary}
                </a>
              </Button>
              <span className="text-[12px] text-white/45">{c.install.price}</span>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold text-white/40">{c.built.agent.providersLabel}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {c.built.agent.providers.map((provider) => (
                  <span
                    key={provider}
                    className="rounded-full border border-white/12 px-3 py-1 text-[11.5px] text-white/70"
                  >
                    {provider}
                  </span>
                ))}
              </div>
              <p className="mt-3 max-w-[500px] text-[12px] leading-relaxed text-white/40">{c.built.agent.providerNote}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <AgentWindow />
          </Reveal>
        </div>

        <div className="mt-16 border-t border-white/10 pt-4 lg:mt-20 lg:pt-6">
          <ul className="grid gap-x-8 gap-y-0 md:grid-cols-2 xl:grid-cols-3">
            {c.built.agent.points.map((point, i) => {
              const Icon = AGENT_ICONS[i] ?? ListChecks
              return (
                <li key={i} className="group border-b border-white/10 py-6 xl:[&:nth-last-child(-n+3)]:border-b-0">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-[9px] bg-white/[0.06] text-[#b9a2ff] transition-colors group-hover:bg-[#9d7bff]/20">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] font-medium text-white/25">0{i + 1}</span>
                  </div>
                  <p className="mt-4 max-w-[380px] text-[13.5px] leading-[1.8] text-white/70 rtl:leading-[1.95]">
                    <RichText text={point} />
                  </p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
