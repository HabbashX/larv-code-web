import * as Accordion from '@radix-ui/react-accordion'
import { Plus } from 'lucide-react'

import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import { useI18n } from '@/lib/i18n'

export function FaqSection() {
  const { c } = useI18n()
  const mid = Math.ceil(c.faq.items.length / 2)
  const columns = [c.faq.items.slice(0, mid), c.faq.items.slice(mid)]

  return (
    <section id="faq" className="scroll-mt-4 bg-[#1e1f22] pb-20 pt-20 text-white lg:pb-28 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        <Reveal>
          <h2 className="section-title">{c.faq.title}</h2>
        </Reveal>

        <div className="mt-9 grid gap-x-14 lg:grid-cols-2">
          {columns.map((items, colIndex) => (
            <Reveal key={colIndex} delay={colIndex * 0.06}>
              <Accordion.Root
                type="single"
                collapsible
                defaultValue={colIndex === 0 ? 'faq-0-0' : undefined}
                className="border-b border-white/10"
              >
                {items.map((item, rowIndex) => {
                  const absoluteIndex = colIndex === 0 ? rowIndex : mid + rowIndex
                  const value = `faq-${colIndex}-${rowIndex}`
                  return (
                    <Accordion.Item key={absoluteIndex} value={value} className="border-t border-white/10">
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex w-full cursor-pointer items-start gap-4 rounded-sm py-5 text-start outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff]">
                          <span className="flex-1 text-[15.5px] font-semibold leading-[1.5] tracking-[-0.01em] text-white sm:text-[16.5px]">
                            {item.q}
                          </span>
                          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors group-data-[state=open]:border-white group-data-[state=open]:bg-white group-data-[state=open]:text-[#19191c]">
                            <Plus
                              size={14}
                              className="transition-transform duration-200 group-data-[state=open]:rotate-45"
                              aria-hidden="true"
                            />
                          </span>
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="faq-content overflow-hidden">
                        <div className="pb-5 pe-10 text-[13.5px] leading-[1.85] text-[#a9acb6] rtl:leading-[1.95]">
                          <RichText text={item.a} />
                        </div>
                      </Accordion.Content>
                    </Accordion.Item>
                  )
                })}
              </Accordion.Root>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
