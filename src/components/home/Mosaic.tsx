const PALETTE = ['#2b1f9e', '#10a99a', '#f26b2b', '#d92f86', '#1673ff', '#9d7bff']

/**
 * Deterministic pixel-mosaic accents. They borrow the JetBrains habit of
 * letting rendered pixels break out of product visuals, using Larv's own
 * brand palette instead of stock decoration. Purely decorative.
 */
export function PixelCluster({
  rows = 6,
  cols = 6,
  seed = 7,
  cell = 10,
  className = '',
}: {
  rows?: number
  cols?: number
  seed?: number
  cell?: number
  className?: string
}) {
  let state = seed * 2654435761
  const rand = (): number => {
    state = (state * 1664525 + 1013904223) >>> 0
    return state / 4294967296
  }

  const cells: { color: string | null; opacity: number }[] = []
  for (let i = 0; i < rows * cols; i += 1) {
    const r = rand()
    const color = r > 0.52 ? PALETTE[Math.floor(rand() * PALETTE.length)] ?? PALETTE[0]! : null
    cells.push({ color, opacity: color ? 0.55 + rand() * 0.45 : 0 })
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none grid ${className}`}
      style={{
        gridTemplateColumns: `repeat(${cols}, ${cell}px)`,
        gridAutoRows: `${cell}px`,
        gap: Math.max(2, Math.round(cell * 0.25)),
      }}
    >
      {cells.map((c, i) => (
        <span
          key={i}
          style={{
            backgroundColor: c.color ?? 'transparent',
            opacity: c.opacity,
          }}
        />
      ))}
    </div>
  )
}
