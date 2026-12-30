import { Check } from 'lucide-react'

import { Reveal } from '@/components/Reveal'
import { useI18n } from '@/lib/i18n'

export function LanguagesSection() {
  const { c, x } = useI18n()
  const base = import.meta.env.BASE_URL

  return (
    <section id="languages" className="scroll-mt-4 bg-[#19191c] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="section-eyebrow">{x.languages.eyebrow}</p>
            <h2 className="section-title mt-3 text-balance">{c.languages.title}</h2>
            <p className="section-sub mt-4 max-w-[520px]">{c.languages.sub}</p>

            <div className="mt-10 border-t border-white/10 pt-7">
              <h3 className="text-[21px] font-semibold tracking-[-0.02em]">{c.built.packages.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.75] text-[#a9acb6]">{c.built.packages.lead}</p>
              <ul className="mt-5 space-y-3">
                {c.built.packages.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 text-[13.5px] leading-[1.75] text-[#c3c6ce] rtl:leading-[1.9]">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                      <Check size={12} strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <p className="text-[11px] font-semibold text-white/45">{c.built.packages.toolsLabel}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {c.built.packages.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-[5px] border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] font-medium text-white/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <div className="bg-[#1e1f22] p-4 ring-1 ring-white/[0.07] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-4">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-white">
                  <span className="size-1.5 rounded-full bg-[#10a99a]" aria-hidden="true" />
                  {x.languages.included}
                </span>
                <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-white/40">
                  21 LANGUAGES · 4 DATABASES
                </span>
              </div>

              <ul className="grid grid-cols-3 gap-px border border-white/10 bg-white/10 sm:grid-cols-5">
                {c.languages.tiles.map((item) => (
                  <li
                    key={item.icon}
                    className="flex flex-col items-center justify-center gap-2.5 bg-[#1e1f22] px-2 py-5 transition-colors hover:bg-[#26272c] sm:py-6"
                  >
                    <img
                      src={`${base}icons/app/${item.icon}.svg`}
                      alt=""
                      width={28}
                      height={28}
                      loading="lazy"
                      decoding="async"
                      className="size-7"
                    />
                    <span className="text-[12px] font-medium text-white/80 sm:text-[12.5px]">{item.name}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-1.5 px-1 pb-1 pt-5 text-[12px] leading-relaxed text-white/55">
                <p>{c.languages.also}</p>
                <p>{c.languages.databases}</p>
                <p>{c.languages.buildTools}</p>
              </div>
            </div>
            <p className="mt-3 px-1 text-[11.5px] leading-relaxed text-white/40">{c.languages.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
