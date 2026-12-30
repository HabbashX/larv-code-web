import {
  BookOpen,
  CircleAlert,
  FileText,
  Keyboard,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/lib/i18n'

const EXPERIENCE_ICONS = [Smartphone, RotateCcw, FileText, Keyboard, BookOpen, CircleAlert]

export function PerformanceSection({ root = '' }: { root?: string }) {
  const { c, x } = useI18n()

  return (
    <section id="performance" className="scroll-mt-4 bg-[#1e1f22] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <Reveal className="max-w-[820px]">
          <p className="section-eyebrow">{x.performance.eyebrow}</p>
          <h2 className="section-title mt-3 text-balance">{c.performance.title}</h2>
          <p className="section-sub mt-4 max-w-[700px]">{c.performance.sub}</p>
        </Reveal>

        <ul className="mt-10 grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
          {c.performance.principles.map((item, i) => (
            <Reveal key={item.t} delay={(i % 3) * 0.06}>
              <li className="h-full border-t border-white/10 py-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{item.t}</h3>
                  <span className="font-mono text-[10px] font-semibold text-white/30">0{i + 1}</span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[#a9acb6] rtl:leading-[1.95]">{item.b}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <div className="mt-16 lg:mt-20">
          <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="section-eyebrow">{x.performance.experienceEyebrow}</p>
              <h3 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.028em] sm:text-[34px] rtl:leading-[1.35]">
                {c.experience.title}
              </h3>
            </div>
            <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-white/40">
              ANDROID 7.0+ · ARM 32/64-BIT TO RUN CODE
            </span>
          </Reveal>

          <div className="mt-7 grid gap-px border-y border-white/10 bg-white/10 md:grid-cols-2 xl:grid-cols-3">
            {c.experience.items.map((item, i) => {
              const Icon = EXPERIENCE_ICONS[i] ?? Smartphone
              return (
                <Reveal key={item.t} delay={(i % 3) * 0.05} className="bg-[#1e1f22]">
                  <article className="flex h-full flex-col p-6 sm:p-7">
                    <span className="flex size-10 items-center justify-center rounded-[10px] bg-white/[0.06] text-white">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h4 className="mt-5 text-[17px] font-semibold tracking-[-0.015em]">{item.t}</h4>
                    <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[#a9acb6] rtl:leading-[1.95]">
                      <RichText text={item.b} />
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal className="mt-12 lg:mt-14">
          <dl className="grid grid-cols-2 gap-px overflow-hidden bg-white/10 md:grid-cols-3 xl:grid-cols-6">
            {c.performance.specs.map((spec) => (
              <div key={spec.k} className="bg-[#232327] px-5 py-5 text-white sm:px-6 sm:py-6">
                <dt className="text-[11px] font-medium text-white/45">{spec.k}</dt>
                <dd className="mt-1.5 text-[21px] font-semibold tracking-[-0.02em] text-white sm:text-[23px]">{spec.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-16 grid gap-7 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-4">
            <p className="section-eyebrow">{x.performance.privacyEyebrow}</p>
            <h3 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-[-0.028em] text-balance sm:text-[34px] rtl:leading-[1.35]">
              {x.performance.privacyTitle}
            </h3>
            <p className="mt-4 max-w-[360px] text-[14px] leading-[1.8] text-[#a9acb6]">{c.footer.tagline}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Button asChild variant="outline" size="sm">
                <a href={`${root}privacy/`}>
                  <ShieldCheck size={14} aria-hidden="true" />
                  {x.performance.readPrivacy}
                </a>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <a href={`${root}terms/`}>{x.performance.readTerms}</a>
              </Button>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {x.performance.privacy.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.07}>
                <article className="flex h-full flex-col border border-white/[0.07] bg-[#232327] p-6 sm:p-7">
                  <span className="flex size-10 items-center justify-center rounded-[10px] bg-white text-[#19191c]">
                    {i === 0 ? <ShieldCheck size={18} aria-hidden="true" /> : <LockKeyhole size={18} aria-hidden="true" />}
                  </span>
                  <h4 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.02em]">{card.title}</h4>
                  <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[#b3b6c0] rtl:leading-[1.95]">{card.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
