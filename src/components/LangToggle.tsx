import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const OPTIONS = [
  { id: 'ar' as const, label: 'عربي', aria: 'العربية' },
  { id: 'en' as const, label: 'EN', aria: 'English' },
]

export function LangToggle({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const { lang, setLang } = useI18n()
  return (
    <div
      role="group"
      aria-label="Language / اللغة"
      className={cn(
        'inline-flex items-center gap-0.5 rounded-full p-0.5',
        tone === 'dark' ? 'bg-white/[0.08]' : 'bg-black/[0.06]',
        className,
      )}
    >
      {OPTIONS.map((option) => {
        const active = lang === option.id
        return (
          <button
            key={option.id}
            type="button"
            lang={option.id}
            aria-label={option.aria}
            aria-pressed={active}
            onClick={() => setLang(option.id)}
            className={cn(
              'inline-flex h-7 min-w-8 cursor-pointer items-center justify-center rounded-full px-2.5 text-[11px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff]',
              tone === 'dark'
                ? active
                  ? 'bg-white text-[#19191c]'
                  : 'text-white/65 hover:text-white'
                : active
                  ? 'bg-[#19191c] text-white'
                  : 'text-[#19191c]/60 hover:text-[#19191c]',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
