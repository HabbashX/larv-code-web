import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  tone = 'light',
  className = '',
}: {
  value: string
  label?: string
  copiedLabel?: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  async function copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = value
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        /* clipboard unavailable */
      }
      document.body.removeChild(ta)
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  const toneClass =
    tone === 'dark'
      ? 'border-white/20 bg-white/5 text-white hover:border-white/45 hover:bg-white/10'
      : 'border-white/15 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10'

  return (
    <button
      type="button"
      aria-live="polite"
      onClick={() => void copy()}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#1673ff] ${toneClass} ${className}`}
    >
      {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      {copied ? copiedLabel : label}
    </button>
  )
}
