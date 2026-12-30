import type { ReactNode } from 'react'

const TOKEN_RE =
  /(\/\/.*$|#.*$|--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(\d+(?:\.\d+)?)\b|(@[A-Za-z_]\w*)|\b(public|private|protected|class|static|void|new|import|package|return|if|else|for|while|def|from|print|echo|function|SELECT|FROM|WHERE|ORDER|BY|LIMIT|CREATE|TABLE|INSERT|INTO|VALUES|int|boolean|true|false|null|let|const|var)\b|\b([A-Z][A-Za-z0-9_]*)\b/g

function highlightLine(line: string, lineKey: number): ReactNode {
  const out: ReactNode[] = []
  let cursor = 0
  let match: RegExpExecArray | null
  TOKEN_RE.lastIndex = 0

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > cursor) out.push(line.slice(cursor, match.index))
    const [full, comment, str, num, annotation, keyword, type] = match
    const cls = comment
      ? 'tok-comment'
      : str
        ? 'tok-string'
        : num
          ? 'tok-number'
          : annotation
            ? 'tok-annotation'
            : keyword
              ? 'tok-keyword'
              : type
                ? 'tok-type'
                : ''
    out.push(
      <span key={`${lineKey}-${match.index}`} className={cls}>
        {full}
      </span>,
    )
    cursor = match.index + full.length
  }
  if (cursor < line.length) out.push(line.slice(cursor))
  return out.length > 0 ? out : '\u00A0'
}

/** Tiny static syntax highlighter for the product mockups (New UI palette). */
export function Code({
  code,
  className = '',
  lineNumbers = true,
  startLine = 1,
}: {
  code: string
  className?: string
  lineNumbers?: boolean
  startLine?: number
}) {
  const lines = code.replace(/^\n/, '').split('\n')
  return (
    <pre dir="ltr" className={`code-view font-mono ${className}`}>
      <code>
        {lines.map((line, i) => (
          <span key={i} className="code-line">
            {lineNumbers && <span className="code-ln">{startLine + i}</span>}
            <span className="code-text">{highlightLine(line, i)}</span>
          </span>
        ))}
      </code>
    </pre>
  )
}
