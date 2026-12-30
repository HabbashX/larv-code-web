import { Hero } from '@/components/home/Hero'
import { ProductTour } from '@/components/home/ProductTour'
import { Surfaces } from '@/components/home/Surfaces'
import { BuiltBento } from '@/components/home/BuiltBento'
import { EditorTools } from '@/components/home/EditorTools'
import { AgentSection } from '@/components/home/AgentSection'
import { LanguagesSection } from '@/components/home/LanguagesSection'
import { PerformanceSection } from '@/components/home/PerformanceSection'
import { DownloadSection } from '@/components/home/DownloadSection'
import { FaqSection } from '@/components/home/FaqSection'

export function HomePage({ root = '' }: { root?: string }) {
  return (
    <>
      <Hero />
      <ProductTour />
      <Surfaces />
      <BuiltBento />
      <EditorTools />
      <AgentSection />
      <LanguagesSection />
      <PerformanceSection root={root} />
      <DownloadSection />
      <FaqSection />
    </>
  )
}
