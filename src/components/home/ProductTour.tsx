import { useState } from 'react'
import {
  Bot,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Play,
  Search,
  Send,
  Settings,
  SquareTerminal,
  X,
} from 'lucide-react'

import { LarvBot } from '@/components/LarvBot'
import { Code } from '@/components/home/Code'
import { PixelCluster } from '@/components/home/Mosaic'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { DEMO_FILES, type DemoFileId } from '@/content/snippets'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

type TourMode = 'guided' | 'explore'
type BottomTab = 'problems' | 'terminal' | 'sql'
type Spotlight = 'editor' | 'bottom' | 'agent' | null

const STEP_CONFIG: { file: DemoFileId; bottom: BottomTab; showcase: number }[] = [
  { file: 'java', bottom: 'problems', showcase: 0 },
  { file: 'java', bottom: 'terminal', showcase: 1 },
  { file: 'java', bottom: 'problems', showcase: 4 },
  { file: 'sql', bottom: 'sql', showcase: 3 },
]

const CODE_FILES: DemoFileId[] = ['java', 'python', 'php', 'sql', 'config']

function Explorer({
  activeFileId,
  onPickFile,
  explore,
}: {
  activeFileId: DemoFileId
  onPickFile: (id: DemoFileId) => void
  explore: boolean
}) {
  return (
    <aside className="ide-explorer relative hidden min-h-0 flex-col border-e border-white/[0.07] bg-[#1b1c1f] md:flex">
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-white/[0.06] px-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/40">
        <FolderOpen size={11} aria-hidden="true" />
        Project
      </div>
      <div className="flex items-center gap-1.5 px-2.5 pb-1 pt-2.5 text-[10px] font-medium text-white/80">
        <Folder size={12} className="text-[#56a8f5]" aria-hidden="true" />
        StudentPortal
      </div>
      <div className="min-h-0 flex-1 overflow-hidden px-1.5 py-1">
        <p className="flex items-center gap-1.5 px-1.5 py-1 text-[9.5px] text-white/45">
          <Folder size={11} aria-hidden="true" /> app
        </p>
        <p className="flex items-center gap-1.5 ps-4 py-0.5 text-[9px] text-white/30">
          <Folder size={10} aria-hidden="true" /> src
        </p>
        {CODE_FILES.map((id) => {
          const file = DEMO_FILES[id]
          const active = activeFileId === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPickFile(id)}
              aria-pressed={active}
              className={cn(
                'group flex w-full cursor-pointer items-center gap-1.5 rounded-[4px] py-[5px] pe-1.5 ps-6 text-start text-[10px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff]',
                active
                  ? 'bg-white/[0.09] font-medium text-white'
                  : explore
                    ? 'text-white/60 hover:bg-white/[0.05] hover:text-white'
                    : 'text-white/45 hover:bg-white/[0.05] hover:text-white/85',
              )}
            >
              <FileText size={10} style={{ color: active ? file.color : undefined }} aria-hidden="true" />
              <span className="truncate" dir="ltr">
                {file.name}
              </span>
              {id === 'config' && (
                <span className="ms-auto hidden rounded-[3px] bg-[#10a99a]/20 px-1 py-px text-[7.5px] font-semibold text-[#6fd3c8] lg:inline">
                  auto
                </span>
              )}
            </button>
          )
        })}
        <p className="mt-1 flex items-center gap-1.5 px-1.5 py-1 ps-4 text-[9.5px] text-white/35">
          <FileCode2 size={10} aria-hidden="true" /> README.md
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 border-t border-white/[0.06] px-2.5 py-2 text-[9px] text-white/35">
        <Search size={10} aria-hidden="true" /> Explore: click any file
      </div>
    </aside>
  )
}

function TerminalPanel() {
  return (
    <div dir="ltr" className="h-full overflow-hidden px-2.5 py-2 font-mono text-[9.5px] leading-[1.65] sm:text-[10px]">
      <p>
        <span className="text-[#6fcf7c]">.../JavaProjects/StudentPortal</span>{' '}
        <span className="text-[#56a8f5]">$</span> <span className="text-white/85">javac Main.java</span>
      </p>
      <p>
        <span className="text-[#6fcf7c]">.../JavaProjects/StudentPortal</span>{' '}
        <span className="text-[#56a8f5]">$</span> <span className="text-white/85">java Main</span>
      </p>
      <p className="text-white/45">
        Your name: <span className="text-white/85">Gaza</span>
      </p>
      <p className="text-[#8fd694]">Hello, Gaza!</p>
      <p className="mt-1 text-white/30">Process finished with exit code 0 · 1.8 s</p>
    </div>
  )
}

function ProblemsPanel() {
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 px-3 py-2">
      <p className="flex items-center gap-2 text-[11px] font-medium text-white/85">
        <CircleCheck size={15} className="text-[#6fcf7c]" aria-hidden="true" />
        No problems detected
      </p>
      <p className="max-w-[380px] ps-[23px] text-[9.5px] leading-[1.6] text-white/40">
        Compiler output from javac, python3, node, clang++ and php is parsed here. Tap a problem to jump to
        the line that caused it.
      </p>
    </div>
  )
}

function SqlPanel() {
  const rows = [
    ['1', 'Layla H.', 'Computer Science'],
    ['2', 'Omar K.', 'Software Engineering'],
    ['3', 'Sara M.', 'Information Technology'],
  ]
  return (
    <div dir="ltr" className="flex h-full flex-col gap-1.5 overflow-hidden px-2.5 py-2 font-mono text-[9px] sm:text-[9.5px]">
      <p className="truncate text-white/45">
        <span className="text-[#cf8e6d]">SELECT</span> id, name, track <span className="text-[#cf8e6d]">FROM</span>{' '}
        students <span className="text-[#cf8e6d]">WHERE</span> city = <span className="text-[#6aab73]">'Gaza'</span>
      </p>
      <table className="w-full max-w-[400px] border-collapse text-start">
        <thead>
          <tr className="bg-white/[0.06] text-white/55">
            <th className="border border-white/10 px-1.5 py-0.5 text-start font-medium">id</th>
            <th className="border border-white/10 px-1.5 py-0.5 text-start font-medium">name</th>
            <th className="border border-white/10 px-1.5 py-0.5 text-start font-medium">track</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="text-white/75">
              {row.map((cell) => (
                <td key={cell} className="border border-white/10 px-1.5 py-[3px]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-white/30">3 rows · sample data · 12 ms</p>
    </div>
  )
}

function AgentPanel() {
  return (
    <aside className="ide-agent relative hidden min-h-0 flex-col border-s border-white/[0.07] bg-[#1b1c1f] md:flex">
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-white/[0.06] px-2.5">
        <LarvBot size={19} className="rounded-[5px]" />
        <span className="font-mono text-[10px] font-semibold text-white/90">Larv Agent</span>
        <span className="ms-auto inline-flex items-center gap-1 rounded-[5px] bg-[#57965c]/20 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#8fd694]">
          <i className="size-1 rounded-full bg-[#8fd694]" aria-hidden="true" /> Build
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-2.5 text-[9.5px] leading-[1.55]">
        <p className="flex items-center gap-1.5 font-mono text-[8px] text-white/35">
          <Settings size={9} aria-hidden="true" /> StudentPortal · Plan approved
        </p>

        <div className="ms-auto max-w-[92%] rounded-[10px] rounded-ee-[3px] bg-[#2b2d30] px-2.5 py-1.5 text-white/80">
          Add a PHP preview command to <span className="font-mono text-[#6aab73]">config.larvey</span>
        </div>

        <div className="flex items-start gap-2">
          <LarvBot size={20} className="mt-0.5 rounded-[6px]" />
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-white/75">I read the project and added an auto-run rule. Starting the PHP server…</p>

            <ul className="space-y-1 text-[9px] text-white/65">
              <li className="flex items-center gap-1.5">
                <Check size={10} className="text-[#8fd694]" aria-hidden="true" /> Read config.larvey
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={10} className="text-[#8fd694]" aria-hidden="true" /> Set run.mode = auto
              </li>
              <li className="flex items-center gap-1.5">
                <i className="ms-0.5 me-0.5 size-1.5 animate-pulse rounded-full bg-[#b9a2ff]" aria-hidden="true" />
                Open Preview
              </li>
            </ul>

            <div className="rounded-[8px] border border-white/[0.08] bg-[#161719] p-2 font-mono text-[8.5px]">
              <div className="flex items-center justify-between gap-2 text-white/45">
                <span className="truncate">$ php -S 127.0.0.1:8000</span>
                <span className="shrink-0 text-[#8fd694]">exit 0</span>
              </div>
              <div className="mt-1 text-[#6aab73]">Preview ready → 127.0.0.1:8000</div>
            </div>

            <div className="rounded-[9px] border border-[#9d7bff]/35 bg-[#9d7bff]/[0.07] p-2.5">
              <p className="font-mono text-[9px] font-semibold text-[#cbbcff]">ask_user</p>
              <p className="mt-0.5 text-white/75">Which port should preview use?</p>
              <div className="mt-2 flex flex-wrap gap-1">
                <span className="rounded-[5px] bg-[#9d7bff] px-2 py-0.5 text-[8px] font-semibold text-[#15121f]">
                  8000
                </span>
                <span className="rounded-[5px] border border-white/15 px-2 py-0.5 text-[8px] text-white/65">8080</span>
                <span className="rounded-[5px] border border-white/15 px-2 py-0.5 text-[8px] text-white/65">Skip</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-1.5 rounded-[8px] border border-[#9d7bff]/25 bg-[#9d7bff]/[0.06] px-2 py-1.5 text-[8.5px] text-[#cbbcff]">
            <span className="truncate">Queued: also add a dark theme</span>
            <X size={10} className="ms-auto shrink-0" aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-[7px] bg-white/[0.05] p-0.5 font-mono text-[8.5px]">
              <span className="rounded-[5px] border border-[#1673ff] bg-[#1673ff]/10 px-2 py-0.5 font-semibold text-white">
                Build
              </span>
              <span className="px-2 py-0.5 text-white/45">Plan</span>
            </div>
            <span className="ms-auto font-mono text-[8px] text-white/30">0 / 128.0k ctx</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-[9px] border border-white/10 bg-[#2b2d30] px-2.5 py-1.5">
            <span className="truncate text-white/40">Ask Larv… (/ commands · @ files)</span>
            <span className="ms-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-[#9d7bff] text-white">
              <Send size={9} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export function ProductTour() {
  const { c, x } = useI18n()
  const [mode, setMode] = useState<TourMode>('guided')
  const [step, setStep] = useState(0)
  const [fileId, setFileId] = useState<DemoFileId>('java')
  const [bottomTab, setBottomTab] = useState<BottomTab>('problems')
  const [mobilePane, setMobilePane] = useState<'code' | 'agent'>('code')

  const stepConfig = STEP_CONFIG[step] ?? STEP_CONFIG[0]!
  const guided = mode === 'guided'
  const activeFileId = guided ? stepConfig.file : fileId
  const activeFile = DEMO_FILES[activeFileId]
  const activeBottom = guided ? stepConfig.bottom : bottomTab
  const activeShowcase = c.showcase.items[stepConfig.showcase] ?? c.showcase.items[0]!
  const spotlight: Spotlight = guided
    ? step === 0
      ? 'editor'
      : step === 1 || step === 3
        ? 'bottom'
        : step === 2
          ? 'agent'
          : null
    : null

  function goToStep(next: number): void {
    const clamped = ((next % STEP_CONFIG.length) + STEP_CONFIG.length) % STEP_CONFIG.length
    setStep(clamped)
    setMobilePane(clamped === 2 ? 'agent' : 'code')
  }

  function changeMode(next: TourMode): void {
    if (next === mode) return
    if (next === 'explore') {
      setFileId(stepConfig.file)
      setBottomTab(stepConfig.bottom)
      setMobilePane('code')
    } else {
      setMobilePane(step === 2 ? 'agent' : 'code')
    }
    setMode(next)
  }

  function pickFile(id: DemoFileId): void {
    if (guided) setMode('explore')
    setFileId(id)
    setMobilePane('code')
    if (id === 'sql') setBottomTab('sql')
  }

  function pickBottom(tab: BottomTab): void {
    if (guided) setMode('explore')
    setBottomTab(tab)
    setMobilePane('code')
  }

  const bottomTabs: { id: BottomTab; label: string }[] = [
    { id: 'problems', label: 'Problems' },
    { id: 'terminal', label: 'Terminal' },
    { id: 'sql', label: 'SQL' },
  ]

  return (
    <section id="showcase" className="scroll-mt-4 bg-[#19191c] pb-20 pt-14 text-white lg:pb-28 lg:pt-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <Reveal className="max-w-[760px]">
          <p className="section-eyebrow">{x.tour.eyebrow}</p>
          <h2 className="section-title mt-3">{x.header.product}</h2>
          <p className="section-sub mt-4 max-w-[640px]">{c.showcase.sub}</p>
        </Reveal>

        <Reveal delay={0.08} className="relative z-20 mx-auto mt-9 max-w-[1120px] sm:mt-11">
          <div className="flex flex-col gap-3 bg-[#232327] px-4 py-3 ring-1 ring-white/[0.07] sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-[13px] leading-relaxed text-white/70">
              {guided ? x.tour.guidedHint : x.tour.exploreHint}
            </p>
            <div
              role="group"
              aria-label={x.tour.eyebrow}
              className="inline-flex w-fit shrink-0 items-center gap-0.5 rounded-[5px] border border-white/12 bg-white/[0.05] p-0.5"
            >
              <button
                type="button"
                aria-pressed={guided}
                onClick={() => changeMode('guided')}
                className={cn(
                  'h-8 cursor-pointer rounded-[4px] px-3 text-[12px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff]',
                  guided
                    ? 'border border-white bg-white font-semibold text-[#19191c] shadow-[0_1px_0_rgba(0,0,0,0.25)]'
                    : 'border border-transparent font-medium text-white/55 hover:text-white',
                )}
              >
                {x.tour.guided}
              </button>
              <button
                type="button"
                aria-pressed={!guided}
                onClick={() => changeMode('explore')}
                className={cn(
                  'h-8 cursor-pointer rounded-[4px] px-3 text-[12px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff]',
                  !guided
                    ? 'border border-white bg-white font-semibold text-[#19191c] shadow-[0_1px_0_rgba(0,0,0,0.25)]'
                    : 'border border-transparent font-medium text-white/55 hover:text-white',
                )}
              >
                {x.tour.explore}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="tour-stage relative -mt-px overflow-hidden bg-[#b2c2d2] px-3 pb-6 pt-12 sm:px-6 sm:pb-7 sm:pt-14 lg:px-10 lg:pb-9 lg:pt-16">
          <div className="tour-stage-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <PixelCluster seed={17} rows={5} cols={8} cell={11} className="absolute start-1 top-5 z-10 opacity-90 sm:start-3 sm:top-7" />
          <PixelCluster seed={41} rows={6} cols={6} cell={10} className="absolute bottom-5 end-1 z-10 hidden opacity-90 sm:grid sm:end-3" />
          <PixelCluster seed={63} rows={3} cols={10} cell={9} className="absolute bottom-3 start-[14%] z-10 hidden opacity-70 lg:grid" />

          <div className="relative z-10 mx-auto max-w-[1120px]">
            <div
              dir="ltr"
              className="overflow-hidden rounded-[11px] border border-black/40 bg-[#1e1f22] text-white shadow-[0_36px_70px_-28px_rgba(15,20,28,0.7),0_12px_24px_-12px_rgba(15,20,28,0.45)]"
            >
              {/* Window title bar */}
              <div className="flex h-9 items-center gap-2 border-b border-white/[0.07] bg-[#26272b] px-3 font-mono text-[9.5px]">
                <span className="flex items-center gap-2.5 overflow-hidden text-white/50 sm:gap-3">
                  <span>File</span>
                  <span>Edit</span>
                  <span className="hidden sm:inline">Search</span>
                  <span className="hidden sm:inline">View</span>
                  <span className="text-[#cbbcff]">Agent</span>
                  <span className="hidden md:inline">Build</span>
                  <span className="hidden md:inline">Settings</span>
                </span>
                <span className="mx-auto hidden max-w-[42%] items-center gap-1.5 truncate text-white/55 md:flex">
                  <span className="truncate">StudentPortal</span>
                  <span className="text-white/25">—</span>
                  <span className="truncate font-mono text-[9.5px]">{activeFile.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => pickBottom('terminal')}
                  className="ms-auto inline-flex h-6 cursor-pointer items-center gap-1 rounded-[4px] bg-[#57965c]/20 px-2 text-[9.5px] font-semibold text-[#9fe0a4] transition-colors hover:bg-[#57965c]/35 outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5] md:ms-0"
                >
                  <Play size={9} fill="currentColor" aria-hidden="true" /> Run
                </button>
                <span className="hidden rounded-[4px] bg-white/[0.06] px-2 py-1 text-[9px] text-white/45 sm:inline">
                  arm64 · on-device
                </span>
              </div>

              {/* Workbench */}
              <div className={cn('ide-shell', mobilePane === 'agent' && 'is-mobile-agent')}>
                <Explorer activeFileId={activeFileId} onPickFile={pickFile} explore={!guided} />

                <section className="ide-main relative flex min-h-0 min-w-0 flex-col">
                  {/* Mobile pane switch */}
                  <div className="flex h-9 shrink-0 items-center gap-1 border-b border-white/[0.07] bg-[#1b1c1f] px-2 md:hidden">
                    <button
                      type="button"
                      onClick={() => setMobilePane('code')}
                      aria-pressed={mobilePane === 'code'}
                      className={cn(
                        'inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[5px] px-2.5 text-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5]',
                        mobilePane === 'code' ? 'bg-white/10 font-semibold text-white' : 'text-white/50',
                      )}
                    >
                      <FileCode2 size={11} aria-hidden="true" /> {x.tour.mobileCode}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobilePane('agent')}
                      aria-pressed={mobilePane === 'agent'}
                      className={cn(
                        'inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[5px] px-2.5 text-[10px] outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5]',
                        mobilePane === 'agent' ? 'bg-white/10 font-semibold text-white' : 'text-white/50',
                      )}
                    >
                      <Bot size={11} aria-hidden="true" /> {x.tour.mobileAgent}
                    </button>
                    <span className="ms-auto truncate font-mono text-[9px] text-white/35" dir="ltr">
                      {activeFile.name}
                    </span>
                  </div>

                  {/* File tab + breadcrumb */}
                  <div className="flex h-8 shrink-0 items-center gap-2 border-b border-white/[0.07] bg-[#1e1f22] pe-2">
                    <span className="inline-flex h-full items-center gap-1.5 border-t-2 border-[#1673ff] bg-[#2b2d30] px-3 text-[10px] font-medium text-white/90">
                      <i className="size-1.5 rounded-full" style={{ backgroundColor: activeFile.color }} aria-hidden="true" />
                      <span dir="ltr">{activeFile.name}</span>
                    </span>
                    <span className="hidden truncate font-mono text-[9px] text-white/30 lg:inline" dir="ltr">
                      {activeFile.path}
                    </span>
                    <span className="ms-auto hidden rounded-[4px] bg-white/[0.06] px-1.5 py-0.5 text-[8.5px] text-white/45 sm:inline">
                      {activeFile.tag}
                    </span>
                  </div>

                  {/* Editor */}
                  <div
                    className={cn(
                      'ide-editor relative min-h-0 flex-1 overflow-hidden bg-[#1e1f22] pt-2.5',
                      spotlight === 'editor' && 'tour-spotlight',
                    )}
                  >
                    {spotlight === 'editor' && <span className="tour-pin">01</span>}
                    <Code
                      key={activeFile.id}
                      code={activeFile.code}
                      startLine={1}
                      className="ide-code max-h-full overflow-hidden !text-[10.5px] !leading-[1.62]"
                    />
                  </div>

                  {/* Bottom tool window */}
                  <div
                    className={cn(
                      'ide-bottom relative h-[150px] shrink-0 border-t border-white/[0.08] bg-[#1b1c1f] sm:h-[158px]',
                      spotlight === 'bottom' && 'tour-spotlight',
                    )}
                  >
                    {spotlight === 'bottom' && (
                      <span className="tour-pin">{step === 1 ? '02' : '04'}</span>
                    )}
                    <div className="flex h-8 items-center gap-0.5 border-b border-white/[0.06] px-2">
                      {bottomTabs.map((tab) => {
                        const active = activeBottom === tab.id
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => pickBottom(tab.id)}
                            className={cn(
                              'inline-flex h-7 cursor-pointer items-center gap-1 rounded-[4px] px-2 text-[9.5px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5]',
                              active
                                ? 'bg-white/[0.09] font-semibold text-white'
                                : 'text-white/45 hover:bg-white/[0.04] hover:text-white/80',
                            )}
                          >
                            {tab.id === 'terminal' && <SquareTerminal size={10} aria-hidden="true" />}
                            {tab.label}
                            {tab.id === 'problems' && (
                              <span className="rounded-full bg-white/10 px-1 text-[8px] leading-[1.45] text-white/55">0</span>
                            )}
                          </button>
                        )
                      })}
                      <span className="ms-auto hidden font-mono text-[8.5px] text-white/30 sm:inline">
                        {activeBottom === 'terminal'
                          ? 'StudentPortal · arm64'
                          : activeBottom === 'sql'
                            ? 'SQLite · sample data'
                            : '0 errors · 0 warnings'}
                      </span>
                    </div>
                    <div className="h-[calc(100%-2rem)] overflow-hidden" role="region" aria-live="polite">
                      {activeBottom === 'terminal' && <TerminalPanel />}
                      {activeBottom === 'problems' && <ProblemsPanel />}
                      {activeBottom === 'sql' && <SqlPanel />}
                    </div>
                  </div>
                </section>

                <AgentPanel />
              </div>
            </div>
          </div>

          {guided ? (
            <div className="relative z-20 -mt-5 flex justify-center px-2">
              <div className="inline-flex max-w-full items-center gap-1 rounded-full bg-[#0e0e10] p-1.5 text-white ring-1 ring-white/15 shadow-[0_16px_32px_-12px_rgba(0,0,0,0.65)]">
                <button
                  type="button"
                  aria-label={x.tour.prev}
                  onClick={() => goToStep(step - 1)}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5]"
                >
                  <ChevronLeft size={15} className="rtl:rotate-180" aria-hidden="true" />
                </button>
                {STEP_CONFIG.map((cfg, i) => {
                  const label = c.showcase.items[cfg.showcase]?.name ?? ''
                  return (
                    <button
                      key={i}
                      type="button"
                      aria-label={`${x.tour.step} ${i + 1}: ${label}`}
                      aria-current={step === i ? 'step' : undefined}
                      onClick={() => goToStep(i)}
                      className={cn(
                        'size-8 cursor-pointer rounded-full text-[11px] font-semibold tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5]',
                        step === i
                          ? 'bg-white text-[#19191c]'
                          : 'text-white/60 hover:bg-white/10 hover:text-white',
                      )}
                    >
                      {i + 1}
                    </button>
                  )
                })}
                <button
                  type="button"
                  aria-label={x.tour.next}
                  onClick={() => goToStep(step + 1)}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-[#56a8f5]"
                >
                  <ChevronRight size={15} className="rtl:rotate-180" aria-hidden="true" />
                </button>
                <span className="mx-2 hidden max-w-[220px] truncate text-[11px] text-white/70 sm:inline">
                  {step + 1}/{STEP_CONFIG.length} · {activeShowcase.name}
                </span>
              </div>
            </div>
          ) : (
            <div className="relative z-20 -mt-5 flex justify-center px-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0e0e10] px-4 py-2 text-[11px] text-white/80 ring-1 ring-white/15 shadow-[0_16px_32px_-12px_rgba(0,0,0,0.65)]">
                <span className="inline-block size-1.5 rounded-full bg-[#56a8f5]" aria-hidden="true" />
                {x.tour.hint}
                <span className="hidden font-mono text-[10px] text-white/45 sm:inline" dir="ltr">
                  {activeFile.path}
                </span>
              </div>
            </div>
          )}
        </Reveal>

        <div className="mx-auto mt-9 grid max-w-[1120px] gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">
              {guided ? `${x.tour.step} ${step + 1} — ${activeShowcase.name}` : x.tour.explore}
            </p>
            <p className="mt-2.5 text-[15px] leading-[1.8] text-[#b3b6c0] sm:text-[16px] rtl:leading-[1.95]">
              {guided ? (
                <RichText text={activeShowcase.desc} />
              ) : (
                <>{stepConfig.showcase >= 0 ? c.showcase.sub : ''}</>
              )}
            </p>
          </div>
          <div className="min-w-0 lg:col-span-5 lg:border-s lg:border-white/10 lg:ps-8">
            <p className="text-[12px] font-semibold text-white">
              {activeFile.name}
              <span className="ms-2 break-all font-mono text-[10px] font-normal text-white/40" dir="ltr">
                {activeFile.path}
              </span>
            </p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-white/50">{c.showcase.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
