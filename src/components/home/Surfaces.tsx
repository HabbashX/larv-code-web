import { ArrowLeft, ArrowRight, Download, Play, Send } from 'lucide-react'
import type { ReactNode } from 'react'

import { LarvBot } from '@/components/LarvBot'
import { PixelCluster } from '@/components/home/Mosaic'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { hasApkUrl, RELEASE } from '@/config/site'
import { useI18n } from '@/lib/i18n'

function MiniWindow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[8px] border border-black/40 bg-[#1e1f22] text-white shadow-[0_22px_38px_-20px_rgba(15,20,28,0.7)] ${className}`}
    >
      {children}
    </div>
  )
}

function EditorVisual() {
  return (
    <div dir="ltr" className="relative h-full overflow-hidden bg-[#aebfd0] p-5 pb-0 ps-4 pt-7 sm:p-7 sm:pb-0">
      <PixelCluster seed={5} rows={4} cols={5} cell={9} className="absolute end-2 top-3" />
      <div className="absolute -bottom-6 -start-6 size-28 rounded-full border border-white/35" aria-hidden="true" />
      <MiniWindow className="relative z-10 me-3 h-full rounded-b-none">
        <div className="flex h-6 items-end gap-2 border-b border-white/[0.07] bg-[#232427] px-2.5 font-mono text-[8px] text-white/50">
          <span className="flex h-full items-center border-b-2 border-[#1673ff] font-medium text-white">Main.java</span>
          <span className="flex h-full items-center">config.larvey</span>
          <span className="ms-auto flex h-full items-center text-[#8fd694]">
            <Play size={8} fill="currentColor" aria-hidden="true" />
          </span>
        </div>
        <div className="flex items-center gap-2 border-b border-white/[0.05] px-2.5 py-1 font-mono text-[7px] text-white/40">
          <span>→</span>
          <span>{'{'}</span>
          <span>{'}'}</span>
          <span>(</span>
          <span>)</span>
          <span>[</span>
          <span>]</span>
          <span>;</span>
          <span>=</span>
        </div>
        <div className="p-3 pt-2 font-mono text-[8.5px] leading-[1.75]">
          <p className="text-white/40">// member completion after '.'</p>
          <p>
            <span className="text-[#b5b6e3]">StringBuilder</span> sb = <span className="text-[#cf8e6d]">new</span>{' '}
            <span className="text-[#b5b6e3]">StringBuilder</span>();
          </p>
          <p>
            sb.<span className="rounded-[2px] bg-[#1673ff]/35 px-0.5 text-[#ffffff]">▏</span>
          </p>
        </div>
        <div className="mx-3 mt-1 w-[72%] rounded-[5px] border border-white/15 bg-[#2b2d30] py-1 shadow-xl">
          <p className="flex items-center justify-between bg-[#1673ff]/30 px-2 py-1 font-mono text-[8px] text-white">
            <span>append</span>
            <span className="text-white/45">method</span>
          </p>
          <p className="flex items-center justify-between px-2 py-1 font-mono text-[8px] text-white/65">
            <span>reverse</span>
            <span className="text-white/35">method</span>
          </p>
        </div>
      </MiniWindow>
    </div>
  )
}

function RunVisual() {
  return (
    <div dir="ltr" className="relative h-full overflow-hidden bg-[#aec0d2] p-5 pb-0 ps-4 pt-7 sm:p-7 sm:pb-0">
      <PixelCluster seed={13} rows={4} cols={6} cell={9} className="absolute bottom-2 end-2" />
      <MiniWindow className="relative z-10 h-full rounded-b-none">
        <div className="flex h-6 items-center gap-2.5 border-b border-white/[0.07] bg-[#232427] px-2.5 font-mono text-[8px]">
          <span className="text-white/40">Run</span>
          <span className="flex h-full items-center border-b-2 border-[#1673ff] font-medium text-white">
            Problems
            <span className="ms-1 rounded-full bg-[#f26b2b]/25 px-1 text-[7px] font-semibold text-[#ffb38a]">2</span>
          </span>
          <span className="text-white/40">Preview</span>
          <span className="text-white/40">Terminal</span>
          <span className="ms-auto text-[7px] text-white/30">javac</span>
        </div>
        <div className="p-2 font-mono text-[8px] leading-[1.65]">
          <p className="rounded-[4px] bg-[#f26b2b]/15 px-1.5 py-1 text-[#ffb38a]">
            ✕ Main.java:12: error: ';' expected
          </p>
          <p className="px-1.5 pt-1.5 text-white/55">System.out.println("Hello, " + name)</p>
          <p className="px-1.5 text-[#ffb38a]">                            ^</p>
          <p className="mt-1 px-1.5 text-white/40">⚠ Main.java:4: unused import</p>
          <p className="mt-2 flex items-center gap-1.5 rounded-[4px] border border-white/10 px-1.5 py-1 font-sans text-[7.5px] text-white/55">
            <span className="text-[#56a8f5]">↳</span> Tap an error, jump to its line
          </p>
        </div>
      </MiniWindow>
    </div>
  )
}

function AgentVisual() {
  return (
    <div dir="ltr" className="relative h-full overflow-hidden bg-[#b6c3d2] p-5 pb-0 ps-4 pt-7 sm:p-7 sm:pb-0">
      <PixelCluster seed={23} rows={5} cols={5} cell={9} className="absolute start-2 top-2" />
      <MiniWindow className="relative z-10 ms-2 h-full rounded-b-none">
        <div className="flex h-6 items-center gap-1.5 border-b border-white/[0.07] bg-[#232427] px-2.5">
          <LarvBot size={15} className="rounded-[4px]" />
          <span className="font-mono text-[8px] font-medium text-white/90">Larv Agent</span>
          <span className="ms-auto inline-flex rounded-[3px] bg-[#57965c]/25 px-1.5 py-0.5 font-mono text-[7px] text-[#9fe0a4]">
            Build
          </span>
        </div>
        <div className="flex h-[calc(100%-1.5rem)] flex-col gap-1.5 p-2.5 font-mono text-[8px] leading-[1.6]">
          <p className="text-white/50">✓ Read project · Plan approved</p>
          <p className="rounded-[4px] bg-white/[0.05] px-1.5 py-1 text-white/75">
            <span className="text-[#8fd694]">$</span> php -S 127.0.0.1:8000
          </p>
          <div className="rounded-[5px] border border-[#9d7bff]/35 bg-[#9d7bff]/[0.08] p-1.5">
            <p className="text-[7.5px] font-semibold text-[#cbbcff]">ask_user</p>
            <p className="font-sans text-[8px] text-white/75">Which port should preview use?</p>
            <div className="mt-1 flex gap-1">
              <span className="rounded-[3px] bg-[#9d7bff] px-1.5 py-0.5 text-[7px] font-semibold text-[#15121f]">8000</span>
              <span className="rounded-[3px] border border-white/15 px-1.5 py-0.5 text-[7px] text-white/55">Skip</span>
            </div>
          </div>
          <div className="mt-auto flex items-center gap-1.5 rounded-[5px] border border-white/10 bg-[#2b2d30] px-1.5 py-1">
            <span className="truncate font-sans text-[7.5px] text-white/40">Ask Larv… (/ commands · @ files)</span>
            <span className="ms-auto flex size-4 shrink-0 items-center justify-center rounded-full bg-[#9d7bff] text-white">
              <Send size={7} aria-hidden="true" />
            </span>
          </div>
        </div>
      </MiniWindow>
    </div>
  )
}

function ToolsVisual() {
  return (
    <div dir="ltr" className="relative h-full overflow-hidden bg-[#aebfd0] p-5 pb-0 ps-4 pt-7 sm:p-7 sm:pb-0">
      <PixelCluster seed={37} rows={4} cols={5} cell={9} className="absolute end-3 top-2" />
      <MiniWindow className="relative z-10 h-full rounded-b-none">
        <div className="flex h-6 items-center gap-1.5 border-b border-white/[0.07] bg-[#232427] px-2.5">
          <ArrowLeft size={9} className="text-white/60" aria-hidden="true" />
          <span className="font-mono text-[8px] font-medium text-white/90">API Client</span>
          <span className="ms-auto flex items-center gap-1.5 text-white/40">
            <span className="size-2 rounded-[2px] border border-white/30" />
            <span className="size-2 rounded-[2px] bg-[#9d7bff]/80" />
          </span>
        </div>
        <div className="space-y-1.5 p-2.5">
          <div className="flex items-center gap-1">
            <span className="inline-flex h-6 items-center gap-1 rounded-[3px] border border-white/10 bg-white/[0.05] px-1.5 font-mono text-[7px] font-semibold text-white/75">
              GET
            </span>
            <span className="flex h-6 min-w-0 flex-1 items-center truncate rounded-[3px] border border-white/10 bg-white/[0.04] px-1.5 font-mono text-[7px] text-white/50">
              localhost:3000/api/students
            </span>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-[4px] bg-[#1673ff] text-white">
              <Send size={8} aria-hidden="true" />
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[7px] text-white/60">
            <span className="rounded-[3px] border border-white/10 px-1.5 py-0.5">Headers</span>
            <span className="rounded-[3px] border border-white/10 px-1.5 py-0.5">Body</span>
            <span className="ms-auto text-[#8fd694]">200 OK · 12 ms</span>
          </div>
          <div className="rounded-[4px] border-t border-white/[0.06] bg-white/[0.025] p-1.5 font-mono text-[7.5px] leading-[1.7]">
            <p className="text-white/35">[</p>
            <p className="text-white/75">
              {'  '}
              {'{'} <span className="text-[#cbbcff]">"name"</span>: <span className="text-[#8fd694]">"Layla H."</span>,
            </p>
            <p className="text-white/75">
              {'    '}
              <span className="text-[#cbbcff]">"track"</span>: <span className="text-[#8fd694]">"CS"</span> {'}'},
            </p>
            <p className="text-white/75">
              {'  '}
              {'{'} <span className="text-[#cbbcff]">"name"</span>: <span className="text-[#8fd694]">"Omar K."</span> {'}'}
            </p>
            <p className="text-white/35">]</p>
          </div>
        </div>
      </MiniWindow>
    </div>
  )
}

const VISUALS = [EditorVisual, RunVisual, AgentVisual, ToolsVisual]

export function Surfaces() {
  const { c, x } = useI18n()
  const apkReady = hasApkUrl()
  const apkHref = apkReady ? RELEASE.apkUrl : '#install'

  return (
    <section id="features" className="scroll-mt-4 bg-[#1e1f22] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-[820px]">
            <p className="section-eyebrow">{x.surfaces.eyebrow}</p>
            <h2 className="section-title mt-3 text-balance">{x.surfaces.title}</h2>
            <p className="section-sub mt-4 max-w-[700px]">{c.features.sub}</p>
          </Reveal>
          <Reveal delay={0.08} className="shrink-0">
            <Button asChild size="md">
              <a href={apkHref} {...(apkReady ? { download: '' } : {})}>
                <Download size={16} aria-hidden="true" />
                {x.surfaces.cta}
              </a>
            </Button>
          </Reveal>
        </div>

        <div className="mt-11 grid gap-x-6 gap-y-11 md:grid-cols-2 xl:grid-cols-4">
          {x.surfaces.cards.map((card, index) => {
            const Visual = VISUALS[index] ?? EditorVisual
            return (
              <Reveal key={card.title} delay={index * 0.06} className="flex flex-col">
                <article className="group flex h-full flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <Visual />
                  </div>
                  <h3 className="mt-5 text-[18px] font-semibold leading-[1.35] tracking-[-0.015em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.75] text-[#a9acb6] rtl:leading-[1.9]">
                    <RichText text={card.body} />
                  </p>
                  <a
                    href={card.href}
                    className="group/link mt-4 inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-white underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[#1673ff]"
                  >
                    {card.linkLabel}
                    <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-0.5 rtl:rotate-180 rtl:group-hover/link:-translate-x-0.5" aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
