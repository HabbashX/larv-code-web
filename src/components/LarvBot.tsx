import { cn } from '@/lib/utils'

/**
 * Larv's robot mark (from the app's own icon set), gently floating and blinking.
 * `tile` wraps it in the rounded app-icon plate; omit it to draw the bare mascot.
 */
export function LarvBot({
  size = 44,
  className = '',
  tile = true,
}: {
  size?: number
  className?: string
  tile?: boolean
}) {
  const mark = (
    <svg
      viewBox="0 0 24 24"
      width={tile ? size * 0.62 : size}
      height={tile ? size * 0.62 : size}
      className="bot-svg"
      aria-hidden="true"
    >
      <g className="bot-float">
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"
        />
        <rect className="bot-eye" x="6" y="8.102" width="1.488" height="2.847" fill="#17151d" />
        <rect className="bot-eye" x="16.51" y="8.102" width="1.49" height="2.847" fill="#17151d" />
      </g>
    </svg>
  )

  if (!tile) {
    return (
      <span
        className={cn('inline-flex shrink-0 items-center justify-center text-[#9d7bff]', className)}
        style={{ width: size, height: size }}
      >
        {mark}
      </span>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[12px] bg-[#9d7bff]/15 text-[#b9a2ff] ring-1 ring-inset ring-[#9d7bff]/25',
        className,
      )}
      style={{ width: size, height: size }}
    >
      {mark}
    </span>
  )
}
