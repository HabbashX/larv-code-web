/**
 * Inline vector icon set (stroke style, 24x24 viewBox).
 * No emoji, no icon fonts, no external requests — vector only, per the brand rules.
 * Each icon is a list of SVG elements rendered by <Icon />.
 */

export type IconName =
  | 'download'
  | 'code'
  | 'terminal'
  | 'database'
  | 'globe'
  | 'sparkles'
  | 'package'
  | 'wifi-off'
  | 'shield'
  | 'check'
  | 'x'
  | 'copy'
  | 'mail'
  | 'github'
  | 'message-circle'
  | 'menu'
  | 'arrow-right'
  | 'chevron-down'
  | 'cpu'
  | 'play'
  | 'folder'
  | 'file'
  | 'zap'
  | 'book'
  | 'lock'
  | 'smartphone'
  | 'heart'
  | 'ban'
  | 'eye-off'
  | 'user'
  | 'image'
  | 'clock'
  | 'x-circle'
  | 'check-circle'
  | 'wrench'
  | 'layers'
  | 'bell'
  | 'key'
  | 'sun'
  | 'moon'
  | 'info'
  | 'users'
  | 'instagram'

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
  code: [
    { tag: 'polyline', attrs: { points: '16 18 22 12 16 6' } },
    { tag: 'polyline', attrs: { points: '8 6 2 12 8 18' } },
  ],
  terminal: [
    { tag: 'polyline', attrs: { points: '4 17 10 11 4 5' } },
    { tag: 'line', attrs: { x1: 12, y1: 19, x2: 20, y2: 19 } },
  ],
  database: [
    { tag: 'ellipse', attrs: { cx: 12, cy: 5, rx: 9, ry: 3 } },
    { tag: 'path', attrs: { d: 'M21 12c0 1.66-4 3-9 3s-9-1.34-9-3' } },
    { tag: 'path', attrs: { d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' } },
  ],
  globe: [
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
    { tag: 'line', attrs: { x1: 2, y1: 12, x2: 22, y2: 12 } },
    {
      tag: 'path',
      attrs: {
        d: 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
      },
    },
  ],
  sparkles: [
    { tag: 'path', attrs: { d: 'M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z' } },
    { tag: 'path', attrs: { d: 'M19 14.5l.9 2.3 2.1.9-2.1.9-.9 2.3-.9-2.3-2.1-.9 2.1-.9z' } },
  ],
  package: [
    { tag: 'path', attrs: { d: 'M16.5 9.4 7.5 4.2' } },
    {
      tag: 'path',
      attrs: {
        d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
      },
    },
    { tag: 'polyline', attrs: { points: '3.3 7 12 12 20.7 7' } },
    { tag: 'line', attrs: { x1: 12, y1: 22, x2: 12, y2: 12 } },
  ],
  'wifi-off': [
    { tag: 'line', attrs: { x1: 2, y1: 2, x2: 22, y2: 22 } },
    { tag: 'path', attrs: { d: 'M8.5 16.4a5 5 0 0 1 7 0' } },
    { tag: 'path', attrs: { d: 'M5 12.9a10 10 0 0 1 3.4-2.2' } },
    { tag: 'path', attrs: { d: 'M15.6 10.7a10 10 0 0 1 3.4 2.2' } },
    { tag: 'path', attrs: { d: 'M1.7 9.1a15 15 0 0 1 4.8-3.2' } },
    { tag: 'path', attrs: { d: 'M10.4 5.1a15 15 0 0 1 11.9 4' } },
    { tag: 'line', attrs: { x1: 12, y1: 20, x2: 12.01, y2: 20 } },
  ],
  shield: [{ tag: 'path', attrs: { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' } }],
  check: [{ tag: 'polyline', attrs: { points: '20 6 9 17 4 12' } }],
  x: [
    { tag: 'line', attrs: { x1: 18, y1: 6, x2: 6, y2: 18 } },
    { tag: 'line', attrs: { x1: 6, y1: 6, x2: 18, y2: 18 } },
  ],
  copy: [
    { tag: 'rect', attrs: { x: 9, y: 9, width: 13, height: 13, rx: 2 } },
    {
      tag: 'path',
      attrs: { d: 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' },
    },
  ],
  mail: [
    { tag: 'rect', attrs: { x: 2, y: 4, width: 20, height: 16, rx: 2 } },
    { tag: 'path', attrs: { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' } },
  ],
  github: [
    {
      tag: 'path',
      attrs: {
        fill: 'currentColor',
        stroke: 'none',
        d: 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
      },
    },
  ],
  'message-circle': [
    {
      tag: 'path',
      attrs: {
        d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
      },
    },
  ],
  menu: [
    { tag: 'line', attrs: { x1: 3, y1: 6, x2: 21, y2: 6 } },
    { tag: 'line', attrs: { x1: 3, y1: 12, x2: 21, y2: 12 } },
    { tag: 'line', attrs: { x1: 3, y1: 18, x2: 21, y2: 18 } },
  ],
  'arrow-right': [
    { tag: 'line', attrs: { x1: 4, y1: 12, x2: 20, y2: 12 } },
    { tag: 'polyline', attrs: { points: '13 5 20 12 13 19' } },
  ],
  'chevron-down': [{ tag: 'polyline', attrs: { points: '6 9 12 15 18 9' } }],
  cpu: [
    { tag: 'rect', attrs: { x: 4, y: 4, width: 16, height: 16, rx: 2 } },
    { tag: 'rect', attrs: { x: 9, y: 9, width: 6, height: 6 } },
    { tag: 'line', attrs: { x1: 9, y1: 1, x2: 9, y2: 4 } },
    { tag: 'line', attrs: { x1: 15, y1: 1, x2: 15, y2: 4 } },
    { tag: 'line', attrs: { x1: 9, y1: 20, x2: 9, y2: 23 } },
    { tag: 'line', attrs: { x1: 15, y1: 20, x2: 15, y2: 23 } },
    { tag: 'line', attrs: { x1: 20, y1: 9, x2: 23, y2: 9 } },
    { tag: 'line', attrs: { x1: 20, y1: 14, x2: 23, y2: 14 } },
    { tag: 'line', attrs: { x1: 1, y1: 9, x2: 4, y2: 9 } },
    { tag: 'line', attrs: { x1: 1, y1: 14, x2: 4, y2: 14 } },
  ],
  play: [{ tag: 'polygon', attrs: { points: '6 3 20 12 6 21 6 3' } }],
  folder: [
    {
      tag: 'path',
      attrs: { d: 'M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' },
    },
  ],
  file: [
    { tag: 'path', attrs: { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' } },
    { tag: 'polyline', attrs: { points: '14 2 14 8 20 8' } },
  ],
  zap: [{ tag: 'polygon', attrs: { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' } }],
  book: [
    { tag: 'path', attrs: { d: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z' } },
    { tag: 'path', attrs: { d: 'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' } },
  ],
  lock: [
    { tag: 'rect', attrs: { x: 3, y: 11, width: 18, height: 11, rx: 2 } },
    { tag: 'path', attrs: { d: 'M7 11V7a5 5 0 0 1 10 0v4' } },
  ],
  smartphone: [
    { tag: 'rect', attrs: { x: 5, y: 2, width: 14, height: 20, rx: 2 } },
    { tag: 'line', attrs: { x1: 12, y1: 18, x2: 12.01, y2: 18 } },
  ],
  heart: [
    {
      tag: 'path',
      attrs: {
        d: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
      },
    },
  ],
  ban: [
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
    { tag: 'line', attrs: { x1: 4.9, y1: 4.9, x2: 19.1, y2: 19.1 } },
  ],
  'eye-off': [
    {
      tag: 'path',
      attrs: {
        d: 'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24',
      },
    },
    { tag: 'line', attrs: { x1: 1, y1: 1, x2: 23, y2: 23 } },
  ],
  user: [
    { tag: 'path', attrs: { d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' } },
    { tag: 'circle', attrs: { cx: 12, cy: 7, r: 4 } },
  ],
  image: [
    { tag: 'rect', attrs: { x: 3, y: 3, width: 18, height: 18, rx: 2 } },
    { tag: 'circle', attrs: { cx: 8.5, cy: 8.5, r: 1.5 } },
    { tag: 'polyline', attrs: { points: '21 15 16 10 5 21' } },
  ],
  clock: [
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
    { tag: 'polyline', attrs: { points: '12 6 12 12 16 14' } },
  ],
  'x-circle': [
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
    { tag: 'line', attrs: { x1: 15, y1: 9, x2: 9, y2: 15 } },
    { tag: 'line', attrs: { x1: 9, y1: 9, x2: 15, y2: 15 } },
  ],
  'check-circle': [
    { tag: 'path', attrs: { d: 'M22 11.08V12a10 10 0 1 1-5.93-9.14' } },
    { tag: 'polyline', attrs: { points: '22 4 12 14.01 9 11.01' } },
  ],
  wrench: [
    {
      tag: 'path',
      attrs: {
        d: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
      },
    },
  ],
  layers: [
    { tag: 'polygon', attrs: { points: '12 2 2 7 12 12 22 7 12 2' } },
    { tag: 'polyline', attrs: { points: '2 17 12 22 22 17' } },
    { tag: 'polyline', attrs: { points: '2 12 12 17 22 12' } },
  ],
  bell: [
    { tag: 'path', attrs: { d: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9' } },
    { tag: 'path', attrs: { d: 'M13.73 21a2 2 0 0 1-3.46 0' } },
  ],
  key: [
    {
      tag: 'path',
      attrs: {
        d: 'M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4',
      },
    },
  ],
  sun: [
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 4 } },
    { tag: 'line', attrs: { x1: 12, y1: 2, x2: 12, y2: 5 } },
    { tag: 'line', attrs: { x1: 12, y1: 19, x2: 12, y2: 22 } },
    { tag: 'line', attrs: { x1: 4.93, y1: 4.93, x2: 7.05, y2: 7.05 } },
    { tag: 'line', attrs: { x1: 16.95, y1: 16.95, x2: 19.07, y2: 19.07 } },
    { tag: 'line', attrs: { x1: 2, y1: 12, x2: 5, y2: 12 } },
    { tag: 'line', attrs: { x1: 19, y1: 12, x2: 22, y2: 12 } },
    { tag: 'line', attrs: { x1: 4.93, y1: 19.07, x2: 7.05, y2: 16.95 } },
    { tag: 'line', attrs: { x1: 16.95, y1: 7.05, x2: 19.07, y2: 4.93 } },
  ],
  moon: [
    {
      tag: 'path',
      attrs: { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' },
    },
  ],
  info: [
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 10 } },
    { tag: 'line', attrs: { x1: 12, y1: 11, x2: 12, y2: 16 } },
    { tag: 'line', attrs: { x1: 12, y1: 8, x2: 12.01, y2: 8 } },
  ],
  users: [
    {
      tag: 'path',
      attrs: { d: 'M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' },
    },
    { tag: 'circle', attrs: { cx: 9.5, cy: 7, r: 4 } },
    {
      tag: 'path',
      attrs: { d: 'M22 21v-2a4 4 0 0 0-3-3.87' },
    },
    { tag: 'path', attrs: { d: 'M16 3.13a4 4 0 0 1 0 7.75' } },
  ],
  instagram: [
    { tag: 'rect', attrs: { x: 2, y: 2, width: 20, height: 20, rx: 5 } },
    { tag: 'circle', attrs: { cx: 12, cy: 12, r: 4 } },
    { tag: 'line', attrs: { x1: 17.5, y1: 6.5, x2: 17.51, y2: 6.5 } },
  ],
}
