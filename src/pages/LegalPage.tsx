import { LEGAL } from '@/content/legal'
import { RichText } from '@/components/RichText'
import { useI18n } from '@/lib/i18n'

export function LegalPage({ doc }: { doc: 'privacy' | 'terms' }) {
  const { c, lang } = useI18n()
  const data = LEGAL[lang][doc]
  const otherDoc = doc === 'privacy' ? 'terms' : 'privacy'
  const other = LEGAL[lang][otherDoc]

  return (
    <div className="bg-[#19191c] text-white">
      <div className="mx-auto max-w-[1360px] px-5 pb-20 pt-9 lg:px-10 lg:pb-28 lg:pt-12">
        <nav aria-label={c.ui.breadcrumb} className="flex items-center gap-2 text-[12px] text-white/45">
          <a href="../" className="font-medium text-white underline-offset-4 hover:underline">
            Larv Code
          </a>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span aria-current="page">{data.title}</span>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-8">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/40">
                {c.ui.onThisPage}
              </p>
              <nav aria-label={c.ui.tocLabel} className="mt-4 border-s border-white/10">
                {data.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block border-s-2 border-transparent py-2 pe-2 ps-4 text-[13px] leading-snug text-white/50 transition-colors hover:border-white hover:text-white"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
              <div className="mt-8 hidden border border-white/10 bg-[#232327] p-4 lg:block">
                <p className="text-[11px] font-medium text-white/45">{c.ui.lastUpdated}</p>
                <p className="mt-1 font-mono text-[12px] font-semibold text-white">
                  <time dateTime={data.lastUpdated}>{data.lastUpdated}</time>
                </p>
                <p className="mt-3 text-[11.5px] leading-relaxed text-white/45">{c.ui.alsoInApp}</p>
              </div>
            </div>
          </aside>

          <article className="min-w-0 lg:col-span-8 xl:col-span-9">
            <header className="max-w-[820px]">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/45">
                {lang === 'ar' ? 'مستند قانوني' : 'Legal document'}
              </p>
              <h1 className="mt-3 text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[46px] lg:text-[54px] rtl:leading-[1.25] rtl:tracking-[-0.015em]">
                {data.title}
              </h1>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] leading-relaxed text-white/50">
                <span>
                  {c.ui.lastUpdated}:{' '}
                  <strong className="font-semibold text-white">
                    <time dateTime={data.lastUpdated}>{data.lastUpdated}</time>
                  </strong>
                </span>
                <span>{c.ui.alsoInApp}</span>
              </p>
            </header>

            <div className="mt-8 max-w-[960px] border border-white/[0.07] bg-[#1e1f22] p-6 shadow-[0_24px_60px_-48px_rgba(0,0,0,0.6)] sm:p-9 lg:p-11">
              {data.intro && (
                <p className="text-[16.5px] font-medium leading-[1.8] text-white/90 rtl:leading-[2]">
                  <RichText text={data.intro} />
                </p>
              )}

              {data.sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="mt-9 scroll-mt-8 border-t border-white/10 pt-8"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10.5px] font-semibold text-white/30">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="text-[21px] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[23px] rtl:leading-[1.5]">
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-4 space-y-4">
                    {section.blocks.map((block, i) => {
                      if (block.kind === 'p') {
                        return (
                          <p key={i} className="text-[14px] leading-[1.9] text-[#b9bcc5] rtl:leading-[2.05]">
                            <RichText text={block.text} />
                          </p>
                        )
                      }
                      if (block.kind === 'ul') {
                        return (
                          <ul
                            key={i}
                            className="list-disc space-y-2.5 ps-5 text-[14px] leading-[1.9] text-[#b9bcc5] marker:text-white/35 rtl:leading-[2.05]"
                          >
                            {block.items.map((item, j) => (
                              <li key={j} className="ps-1">
                                <RichText text={item} />
                              </li>
                            ))}
                          </ul>
                        )
                      }
                      return (
                        <ol
                          key={i}
                          className="list-decimal space-y-3 ps-6 text-[14px] leading-[1.9] text-[#b9bcc5] marker:font-mono marker:text-[12px] marker:font-semibold marker:text-white/45 rtl:leading-[2.05]"
                        >
                          {block.items.map((item, j) => (
                            <li key={j} className="ps-1">
                              <RichText text={item} />
                            </li>
                          ))}
                        </ol>
                      )
                    })}
                  </div>
                </section>
              ))}

              <p className="mt-9 border-t border-white/10 pt-6 text-[12.5px] leading-[1.8] text-white/45">
                {data.note}
              </p>

              <p className="mt-4 text-[13px] text-white/55">
                {c.ui.readAlso}{' '}
                <a
                  href={otherDoc === 'privacy' ? '../privacy/' : '../terms/'}
                  className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  {other.title}
                </a>
              </p>
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}
