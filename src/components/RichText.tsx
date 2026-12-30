import { Fragment, type ReactNode } from 'react'

/**
 * Renders a content string with minimal inline markup:
 *   `code`   -> <code dir="ltr"> (Latin code tokens stay LTR inside Arabic)
 *   **bold** -> <strong>
 * Content is authored in-repo; nothing user-supplied is rendered here.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]*`|\*\*[^*]+\*\*)/g)
  const nodes: ReactNode[] = []

  parts.forEach((part, index) => {
    if (!part) return
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
      nodes.push(
        <code key={index} dir="ltr" className="rt-code">
          {part.slice(1, -1)}
        </code>,
      )
    } else if (part.startsWith('**') && part.endsWith('**') && part.length > 3) {
      nodes.push(
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>,
      )
    } else {
      nodes.push(<Fragment key={index}>{part}</Fragment>)
    }
  })

  return <>{nodes}</>
}
