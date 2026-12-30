import { useId } from 'react'

/**
 * The Larv Code launcher icon, reused from the app's own app-icon artwork
 * (indigo frame, magenta/coral + teal circles, dark inner square, white "L"
 * and amber cursor bar). `useId` keeps clip-path ids unique per instance.
 */
export function BrandLogo({
  size = 28,
  className,
  title = 'Larv Code',
}: {
  size?: number
  className?: string
  title?: string
}) {
  const frameId = `larv-frame-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const frame =
    'M124,60 H256 A64,64 0 0 1 320,124 V256 A64,64 0 0 1 256,320 H124 A64,64 0 0 1 60,256 V124 A64,64 0 0 1 124,60 Z'

  return (
    <svg
      width={size}
      height={size}
      viewBox="60 60 260 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
    >
      <path fill="#2B1F9E" d={frame} />
      <clipPath id={frameId}>
        <path d={frame} />
      </clipPath>
      <g clipPath={`url(#${frameId})`}>
        <circle fill="#D92F86" cx="335" cy="45" r="170" />
        <circle fill="#F26B2B" cx="335" cy="45" r="105" />
        <circle fill="#10A99A" cx="45" cy="335" r="150" />
        <circle fill="#0B7F8C" cx="45" cy="335" r="85" />
        <path fill="#FFFFFF" fillOpacity="0.078" d="M60,60 H190 L60,190 Z" />
      </g>
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.251"
        strokeWidth="1"
        d="M124,60.5 H256 A63.5,63.5 0 0 1 319.5,124 V256 A63.5,63.5 0 0 1 256,319.5 H124 A63.5,63.5 0 0 1 60.5,256 V124 A63.5,63.5 0 0 1 124,60.5 Z"
      />
      <path
        fill="#100E1A"
        d="M126,96 H254 A30,30 0 0 1 284,126 V254 A30,30 0 0 1 254,284 H126 A30,30 0 0 1 96,254 V126 A30,30 0 0 1 126,96 Z"
      />
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.141"
        strokeWidth="1"
        d="M126,96.5 H254 A29.5,29.5 0 0 1 283.5,126 V254 A29.5,29.5 0 0 1 254,283.5 H126 A29.5,29.5 0 0 1 96.5,254 V126 A29.5,29.5 0 0 1 126,96.5 Z"
      />
      <path fill="#FFFFFF" d="M130 128 H166 V210 H226 V244 H130 Z" />
      <path
        fill="#FFB020"
        d="M241 234 H265 A3,3 0 0 1 268 237 V241 A3,3 0 0 1 265 244 H241 A3,3 0 0 1 238 241 V237 A3,3 0 0 1 241 234 Z"
      />
    </svg>
  )
}
