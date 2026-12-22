/**
 * Inline vector icon set (stroke style, 24x24 viewBox).
 * Only the icons the interface actually uses: primary action, copy feedback,
 * menu toggle and the FAQ disclosure indicator.
 */

export type IconName = 'download' | 'copy' | 'check' | 'menu' | 'x' | 'chevron-down'

export interface IconEl {
  tag: string
  attrs: Record<string, string | number>
}

export const ICONS: Record<IconName, IconEl[]> = {
  download: [
    { tag: 'path', attrs: { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' } },
    { tag: 'polyline', attrs: { points: '7 10 12 15 17 10' } },
    { tag: 'line', attrs: { x1: 12, y1: 15, x2: 12, y2: 3 } },
  ],
  copy: [
    { tag: 'rect', attrs: { x: 9, y: 9, width: 13, height: 13, rx: 2 } },
    {
      tag: 'path',
      attrs: { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' },
    },
  ],
  check: [{ tag: 'polyline', attrs: { points: '20 6 9 17 4 12' } }],
  menu: [
    { tag: 'line', attrs: { x1: 3, y1: 6, x2: 21, y2: 6 } },
    { tag: 'line', attrs: { x1: 3, y1: 12, x2: 21, y2: 12 } },
    { tag: 'line', attrs: { x1: 3, y1: 18, x2: 21, y2: 18 } },
  ],
  x: [
    { tag: 'line', attrs: { x1: 18, y1: 6, x2: 6, y2: 18 } },
    { tag: 'line', attrs: { x1: 6, y1: 6, x2: 18, y2: 18 } },
  ],
  'chevron-down': [{ tag: 'polyline', attrs: { points: '6 9 12 15 18 9' } }],
}
