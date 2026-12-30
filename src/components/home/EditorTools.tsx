import { Database, Globe, SquareTerminal } from 'lucide-react'

import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { useI18n } from '@/lib/i18n'

const TOOL_ICONS = [SquareTerminal, Database, Globe]

export function EditorTools() {
  const { c, x } = useI18n()

  return (
    <section id="editor" className="scroll-mt-4 bg-[#1e1f22] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="min-w-0 lg:col-span-4">
            <p className="section-eyebrow">{x.editorTools.eyebrow}</p>
            <h2 className="section-title mt-3">{c.built.editor.title}</h2>
            <p className="section-sub mt-4 text-[15.5px] leading-[1.8]">{c.built.editor.lead}</p>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1.5 font-mono text-[11px] text-white/55">
              <span className="size-1.5 rounded-full bg-[#10a99a]" aria-hidden="true" />
              Monaco 0.45 · VS Code engine
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-8">
            <dl className="grid gap-x-10 md:grid-cols-2">
              {c.built.editor.specs.map((spec, i) => (
                <div
                  key={spec.k}
                  className={`grid grid-cols-[104px_minmax(0,1fr)] gap-3 border-t border-white/10 py-4 first:border-t sm:grid-cols-[118px_minmax(0,1fr)] sm:gap-5 ${
                    i === 0 || i === 1 ? 'md:border-t' : ''
                  }`}
                >
                  <dt className="text-[12.5px] font-semibold leading-[1.7] text-white">{spec.k}</dt>
                  <dd className="text-[13px] leading-[1.75] text-[#a9acb6] rtl:leading-[1.9]">
                    <RichText text={spec.v} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div id="built-tools" className="mt-20 scroll-mt-6 lg:mt-24">
          <Reveal className="max-w-[760px]">
            <p className="section-eyebrow">{x.editorTools.toolsTag}</p>
            <h2 className="mt-3 text-[30px] font-semibold leading-[1.15] tracking-[-0.028em] text-balance sm:text-[38px] rtl:leading-[1.35]">
              {c.built.tools.title}
            </h2>
            <p className="section-sub mt-4 text-[15.5px]">{c.built.tools.lead}</p>
          </Reveal>

          <div className="mt-9 grid gap-px border-y border-white/10 bg-white/10 lg:grid-cols-3">
            {c.built.tools.items.map((tool, i) => {
              const Icon = TOOL_ICONS[i] ?? SquareTerminal
              return (
                <Reveal key={tool.name} delay={i * 0.06} className="bg-[#1e1f22]">
                  <section className="flex h-full flex-col px-1 py-7 sm:px-7 lg:px-8 lg:py-8">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex size-10 items-center justify-center rounded-[10px] ${
                          i === 0
                            ? 'bg-white text-[#19191c]'
                            : i === 1
                              ? 'bg-[#10a99a]/15 text-[#6fd3c8]'
                              : 'bg-[#1673ff]/15 text-[#7bb3ff]'
                        }`}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em]">{tool.name}</h3>
                    </div>
                    <ul className="mt-6 space-y-3.5">
                      {tool.points.map((point, j) => (
                        <li key={j} className="flex items-start gap-3 text-[13.5px] leading-[1.75] text-[#b3b6c0] rtl:leading-[1.9]">
                          <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-white/35" aria-hidden="true" />
                          <span>
                            <RichText text={point} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
