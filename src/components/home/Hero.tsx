import { useRef, useState } from 'react'
import { ArrowLeft, Check, Download, Play, Send } from 'lucide-react'


import { BrandLogo } from '@/components/BrandLogo'
import { LarvBot } from '@/components/LarvBot'
import { Code } from '@/components/home/Code'
import { PixelCluster } from '@/components/home/Mosaic'
import { Button } from '@/components/ui/button'
import { hasApkUrl, RELEASE } from '@/config/site'
import { useDownloads } from '@/hooks/useDownloads'
import { useI18n } from '@/lib/i18n'

type PreviewMode = 'editor' | 'agent' | 'terminal'

const JAVA_SNIPPET = `import java.net.ServerSocket;

public class Server {
  public static void main(String[] args) {
    ServerSocket server =
        new ServerSocket(8080);
    System.out.println("Hello, Gaza");
  }
}`

const TERMINAL_LINES = [
  { text: '$ javac Main.java', tone: 'cmd' },
  { text: '$ java Main', tone: 'cmd' },
  { text: 'Hello, Gaza', tone: 'ok' },
  { text: '$ python3 app.py', tone: 'cmd' },
  { text: 'Hello from Python', tone: 'ok' },
]

function PhoneStatusBar() {
  return (
    <div className="flex items-center justify-between px-4 pb-1 pt-2 text-[9px] font-semibold text-white/80">
      <span>9:41</span>
      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="flex items-end gap-[1.5px]">
          <i className="block h-[4px] w-[2px] rounded-sm bg-white/75" />
          <i className="block h-[6px] w-[2px] rounded-sm bg-white/75" />
          <i className="block h-[8px] w-[2px] rounded-sm bg-white/75" />
          <i className="block h-[10px] w-[2px] rounded-sm bg-white/75" />
        </span>
        <span className="relative ms-1 inline-block h-[9px] w-[17px] rounded-[2.5px] border border-white/60">
          <i className="absolute inset-[1.5px] end-[5px] rounded-[1px] bg-white/80" />
        </span>
      </div>
    </div>
  )
}

function PhoneEditor() {
  return (
    <>
      <div className="flex items-end gap-1.5 border-b border-white/[0.07] px-2.5 pt-0.5">
        <span className="inline-flex items-center gap-1 border-b-2 border-[#1673ff] pb-1.5 font-mono text-[9.5px] font-medium text-white">
          <BrandLogo size={12} />
          Main.java
        </span>
        <span className="pb-1.5 font-mono text-[8.5px] text-white/35">Server.java</span>
        <span className="ms-auto mb-1 flex size-5 items-center justify-center rounded-full bg-white/[0.07] text-[#8fd694]">
          <Play size={8} fill="currentColor" aria-hidden="true" />
        </span>
      </div>
      <div className="flex items-center gap-2 border-b border-white/[0.05] px-3 py-1 font-mono text-[8.5px] text-white/45">
        <span>→</span>
        <span>{'{'}</span>
        <span>{'}'}</span>
        <span>(</span>
        <span>)</span>
        <span>[</span>
        <span>]</span>
        <span>;</span>
        <span>=</span>
        <span className="ms-auto text-white/25">UTF-8</span>
      </div>
      <div className="flex-1 overflow-hidden bg-[#1e1f22] px-1 pt-1.5">
        <Code
          code={JAVA_SNIPPET}
          lineNumbers
          className="hero-phone-code !text-[9.2px] !leading-[1.62]"
        />
      </div>
      <div className="flex items-center gap-2.5 border-t border-white/[0.08] bg-[#1b1c1f] px-2.5 pt-1.5 font-mono text-[8px] text-white/45">
        <span className="border-b-2 border-[#1673ff] pb-1.5 text-white">Run</span>
        <span className="pb-1.5">Problems</span>
        <span className="pb-1.5">Preview</span>
        <span className="pb-1.5">Terminal</span>
        <span className="ms-auto pb-1.5 text-[7px] text-white/25">LF</span>
      </div>
    </>
  )
}

function PhoneAgent() {
  return (
    <>
      <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-2.5 pb-1.5 pt-1">
        <ArrowLeft size={11} className="text-white/60" aria-hidden="true" />
        <LarvBot size={20} className="rounded-[6px]" />
        <div className="leading-tight">
          <p className="font-mono text-[9.5px] font-semibold text-white/90">Larv Agent</p>
          <p className="text-[7.5px] text-white/40">StudentPortal · tap to change</p>
        </div>
        <span className="ms-auto inline-flex items-center gap-1 rounded-[5px] bg-[#57965c]/20 px-1.5 py-0.5 text-[8px] font-medium text-[#8fd694]">
          <i className="size-1 rounded-full bg-[#8fd694]" /> Build
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-hidden px-2.5 py-2.5 text-[9px] leading-[1.55]">
        <div className="ms-auto max-w-[88%] rounded-[9px] rounded-ee-[3px] bg-[#2b2d30] px-2.5 py-1.5 text-white/80">
          Add a PHP preview command to <span className="font-mono text-[#6aab73]">config.larvey</span>
        </div>

        <div className="flex items-start gap-1.5">
          <LarvBot size={18} className="mt-0.5 rounded-[5px]" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-white/75">I’ll read the project, add the auto-run rule, then start the server.</p>
            <div className="rounded-[7px] border border-white/[0.08] bg-[#18191b] p-2 font-mono text-[8.5px]">
              <div className="flex items-center justify-between text-white/45">
                <span>$ php -S 127.0.0.1:8000</span>
                <span className="text-[#8fd694]">exit 0</span>
              </div>
              <div className="mt-1 text-[#6aab73]">Preview ready → /preview</div>
            </div>
            <div className="rounded-[8px] border border-[#9d7bff]/35 bg-[#9d7bff]/[0.07] p-2">
              <p className="font-mono font-semibold text-[#cbbcff]">ask_user</p>
              <p className="mt-0.5 text-white/75">Which port should preview use?</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                <span className="rounded-[5px] bg-[#9d7bff] px-1.5 py-0.5 text-[8px] font-semibold text-[#15121f]">8000</span>
                <span className="rounded-[5px] border border-white/15 px-1.5 py-0.5 text-[8px] text-white/65">8080</span>
                <span className="rounded-[5px] border border-white/15 px-1.5 py-0.5 text-[8px] text-white/65">Skip</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto space-y-1.5">
          <div className="grid grid-cols-2 gap-1 rounded-[7px] bg-white/[0.04] p-0.5 font-mono text-[8px]">
            <span className="rounded-[5px] border border-[#1673ff] bg-[#1673ff]/10 py-1 text-center font-semibold text-white">
              Build
            </span>
            <span className="py-1 text-center text-white/45">Plan</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[9px] border border-white/10 bg-[#2b2d30] px-2 py-1.5">
            <span className="min-w-0 flex-1 truncate text-white/40">Ask Larv… (/ commands · @ files)</span>
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#9d7bff] text-white">
              <Send size={9} aria-hidden="true" />
            </span>
          </div>
          <p className="text-end font-mono text-[7px] text-white/25">0 / 128.0k ctx</p>
        </div>
      </div>
    </>
  )
}

function PhoneTerminal() {
  return (
    <>
      <div className="border-b border-white/[0.07] px-2.5 pb-1.5 pt-1">
        <div className="flex items-center gap-1.5">
          <ArrowLeft size={11} className="text-white/60" aria-hidden="true" />
          <span className="font-mono text-[10px] font-semibold text-white/90">Terminal</span>
          <span className="ms-auto flex items-center gap-1.5 font-mono text-[7.5px] text-white/45">
            <span>Top</span>
            <span>PgUp</span>
            <span>PgDn</span>
            <span>Bot</span>
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 border-b border-white/[0.06] pb-1 text-[8px]">
          <span className="rounded-[4px] bg-white/[0.07] px-1.5 py-0.5 font-mono text-white/80">h · 1</span>
          <span className="text-[#b9a2ff]">+</span>
          <span className="text-[#b9a2ff]">Full screen</span>
          <span className="text-white/45">Wake</span>
        </div>
        <div className="mt-1 flex items-center justify-between font-mono text-[7.5px] text-white/50">
          <span>A-</span>
          <span>A+</span>
          <span>Ctrl</span>
          <span>Esc</span>
          <span>Tab</span>
          <span>Paste</span>
          <span>↑ ↓ ← →</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-0.5 overflow-hidden bg-[#17181b] px-2.5 py-2.5 font-mono text-[8.8px] leading-[1.8]">
        {TERMINAL_LINES.map((line, i) => (
          <div
            key={i}
            className={
              line.tone === 'ok'
                ? 'text-[#8fd694]'
                : line.text.startsWith('$')
                  ? 'text-white/85'
                  : 'text-white/55'
            }
          >
            {line.text.startsWith('$') ? (
              <>
                <span className="text-[#6fcf7c]">.../JavaProjects/h</span>{' '}
                <span className="text-[#56a8f5]">$</span> {line.text.replace(/^\$ /, '')}
              </>
            ) : (
              line.text
            )}
          </div>
        ))}
        <div className="mt-0.5 flex items-center gap-1.5 text-white/80">
          <span className="text-[#6fcf7c]">.../JavaProjects/h</span>
          <span className="text-[#56a8f5]">$</span>
          <span className="inline-block h-3 w-[5px] animate-pulse bg-white/85" />
        </div>
        <div className="mt-auto rounded-[7px] border border-white/[0.07] bg-white/[0.03] p-2 font-sans text-[8px] leading-relaxed text-white/55">
          <span className="text-[#8fd694]">✓</span> Offline after the one-time setup · no bundled runtimes
        </div>
      </div>
    </>
  )
}

function HeroDevice({ mode }: { mode: PreviewMode }) {
  return (
    <div dir="ltr" className="relative mx-auto h-[470px] w-full max-w-[570px] select-none sm:h-[540px] lg:h-[590px]" aria-hidden="true">
      {/* Rendered-pixel accents breaking out of the frame */}
      <PixelCluster seed={11} rows={6} cols={7} cell={9} className="absolute -top-2 start-[2%] z-20" />
      <PixelCluster seed={29} rows={5} cols={6} cell={9} className="absolute bottom-[3%] end-[-1%] z-20" />

      {/* Blue-grey cut-paper backdrop, a nod to the reference's hero collage */}
      <div className="hero-backdrop absolute inset-x-[7%] bottom-[6%] top-[5%] -rotate-[1.5deg] bg-[#b7c5d4]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="hero-phone relative h-[424px] w-[232px] -rotate-[4deg] rounded-[34px] bg-[#16171a] p-[6px] shadow-[0_38px_60px_-22px_rgba(25,25,28,0.6),0_14px_28px_-12px_rgba(25,25,28,0.35)] ring-1 ring-white/10 sm:h-[468px] sm:w-[252px]">
          <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#1e1f22] text-white">
            <PhoneStatusBar />
            <div className="mx-1/2 -mt-1 mb-1 h-[18px] w-[76px] self-center rounded-full bg-black" />
            {mode === 'editor' && <PhoneEditor />}
            {mode === 'agent' && <PhoneAgent />}
            {mode === 'terminal' && <PhoneTerminal />}
          </div>
        </div>
      </div>

      {/* Floating result chip */}
      <div className="hero-float-a absolute start-[-1%] top-[11%] z-30 hidden w-[164px] rounded-[12px] border border-[#19191c]/10 bg-white p-2.5 shadow-[0_16px_36px_-14px_rgba(25,25,28,0.35)] sm:block">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#19191c]">
          <span className="flex size-4 items-center justify-center rounded-full bg-[#e3f4e5] text-[#2f7d3d]">
            <Check size={10} strokeWidth={3} aria-hidden="true" />
          </span>
          Run · exit 0
        </div>
        <p className="mt-1.5 font-mono text-[11px] text-[#19191c]">Hello, Gaza</p>
        <p className="mt-0.5 text-[10px] text-[#6c707e]">javac → java · on-device</p>
      </div>

      {/* Floating agent chip */}
      <div className="hero-float-b absolute bottom-[2%] end-[-2%] z-30 hidden w-[186px] rounded-[12px] border border-[#19191c]/10 bg-white p-3 shadow-[0_16px_36px_-14px_rgba(25,25,28,0.35)] sm:block">
        <div className="flex items-center gap-2">
          <LarvBot size={28} className="rounded-[8px]" />
          <div className="leading-tight">
            <p className="text-[11px] font-semibold text-[#19191c]">Larv Agent · Build</p>
            <p className="text-[10px] text-[#6c707e]">Plan approved → building</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1">
          <span className="h-1 flex-1 rounded-full bg-[#1673ff]" />
          <span className="h-1 flex-1 rounded-full bg-[#1673ff]" />
          <span className="h-1 flex-1 rounded-full bg-[#1673ff]/30" />
          <span className="ms-1 font-mono text-[9px] text-[#6c707e]">2/3</span>
        </div>
      </div>

      {/* Small editorial detail */}
      <div className="absolute bottom-[1%] start-[8%] z-20 hidden items-center gap-2 font-mono text-[10px] font-medium tracking-[0.14em] text-white/45 sm:flex">
        <span className="inline-block size-1.5 rounded-full bg-[#10a99a]" />
        ANDROID · ARM 32/64 · V{RELEASE.version}
      </div>
    </div>
  )
}

export function Hero() {
  const { c, x, lang } = useI18n()
  const downloads = useDownloads()
  const [mode, setMode] = useState<PreviewMode>('editor')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const apkReady = hasApkUrl()
  const apkHref = apkReady ? RELEASE.apkUrl : '#install'
  const apkAttrs = apkReady ? { download: '' } : {}

  const facts = [...c.hero.facts]
  if (downloads !== null) {
    facts.unshift({ k: c.ui.downloads, v: downloads.toLocaleString('en-US') })
  }

  function selectTab(index: number): void {
    const next = x.heroTabs[index]
    if (!next) return
    setMode(next.id)
    tabRefs.current[index]?.focus()
  }

  function onTabKeyDown(event: React.KeyboardEvent<HTMLDivElement>, index: number): void {
    const count = x.heroTabs.length
    let nextIndex: number | null = null
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = count - 1
    if (nextIndex === null) return
    event.preventDefault()
    selectTab(nextIndex)
  }

  const activeTab = x.heroTabs.find((tab) => tab.id === mode) ?? x.heroTabs[0]!

  return (
    <section id="top" className="hero-section relative overflow-hidden bg-[#19191c] text-white">
      <div className="relative mx-auto grid max-w-[1360px] gap-10 px-5 pb-14 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-6 lg:pe-4">
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'معاينة التطبيق' : 'App preview'}
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-0.5 rounded-[11px] border border-white/15 bg-white/[0.04] p-[3px]"
            onKeyDown={(event) => {
              const index = x.heroTabs.findIndex((tab) => tab.id === mode)
              onTabKeyDown(event, Math.max(index, 0))
            }}
          >
            {x.heroTabs.map((tab, index) => {
              const active = mode === tab.id
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  id={`hero-tab-${tab.id}`}
                  aria-selected={active}
                  aria-controls="hero-preview-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setMode(tab.id)}
                  className={`h-9 cursor-pointer rounded-[8px] px-3.5 text-[12.5px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff] sm:text-[13px] ${
                    active
                      ? 'border border-white bg-white font-semibold text-[#19191c] shadow-[0_1px_0_rgba(0,0,0,0.25)]'
                      : 'border border-transparent font-medium text-white/55 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <h1 className="mt-7 max-w-[640px] text-balance text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[58px] xl:text-[64px] rtl:leading-[1.16] rtl:tracking-[-0.01em]">
            {c.hero.title}
          </h1>

          <p className="mt-5 max-w-[590px] text-pretty text-[16px] leading-[1.7] text-[#b3b6c0] sm:text-[17px] rtl:leading-[1.95]">
            {c.hero.sub}
          </p>

          <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
            <Button asChild size="lg" className="h-[48px] px-6 text-[14px]">
              <a href={apkHref} {...apkAttrs}>
                <Download size={17} aria-hidden="true" />
                {c.hero.ctaPrimary}
              </a>
            </Button>
            <span className="inline-flex items-center gap-2 text-[12.5px] text-white/55">
              <span className="inline-block size-1.5 rounded-full bg-[#10a99a]" aria-hidden="true" />
              {x.heroNote}
            </span>
          </div>

          <dl className="mt-9 grid max-w-[620px] grid-cols-2 gap-x-7 gap-y-4 border-t border-white/12 pt-5 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.k}>
                <dt className="text-[11px] font-medium text-white/45">{fact.k}</dt>
                <dd className="mt-0.5 text-[14px] font-semibold tabular-nums text-white">{fact.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          id="hero-preview-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${activeTab.id}`}
          className="flex items-center lg:col-span-6"
        >
          <span className="sr-only">{activeTab.label}</span>
          <HeroDevice mode={mode} />
        </div>
      </div>
    </section>
  )
}
