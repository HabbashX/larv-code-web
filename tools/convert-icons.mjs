/**
 * One-off converter: turns selected Android vector drawables from the LarvIDE
 * repo (app/src/main/res/drawable) into clean web SVGs under public/icons/app/.
 * These are the app's own official brand assets (language marks, feature icons),
 * reused verbatim so the website never fabricates icons.
 *
 * Run: node tools/convert-icons.mjs
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const SRC = 'C:/Users/abo.dalal.laptop/Documents/Default Project/LarvIDE/app/src/main/res/drawable'
const OUT = join(here, '..', 'public', 'icons', 'app')

const LANGS = [
  'java', 'kotlin', 'c', 'cpp', 'python', 'typescript', 'javascript', 'go',
  'rust', 'php', 'ruby', 'perl', 'lua', 'dart', 'sql',
]
const UI = [
  'larv_agent', 'tool_terminal', 'database', 'api', 'run', 'shell',
  'keyboard', 'rules', 'gradle', 'maven', 'postgresql',
]

const DIRECT = {
  pathData: 'd',
  strokeWidth: 'stroke-width',
  strokeLineCap: 'stroke-linecap',
  strokeLineJoin: 'stroke-linejoin',
  fillType: 'fill-rule',
  fillAlpha: 'fill-opacity',
  strokeAlpha: 'stroke-opacity',
  strokeMiterLimit: 'stroke-miterlimit',
}

/** Android #AARRGGBB / #RRGGBB / #00000000 -> web fill (+opacity). */
function colorTo(value) {
  const s = value.trim()
  if (s === '#00000000') return { color: null }
  if (/^#[0-9a-fA-F]{9}$/.test(s)) {
    const a = parseInt(s.slice(1, 3), 16)
    if (a === 0) return { color: null }
    const rgb = `#${s.slice(3)}`
    return a === 255 ? { color: rgb } : { color: rgb, opacity: (a / 255).toFixed(3) }
  }
  return { color: s }
}

function convertElement(attrsText, tag, warns, where) {
  const attrs = []
  let tx = null
  let ty = null
  const re = /android:([A-Za-z]+)="([^"]*)"/g
  let m
  while ((m = re.exec(attrsText)) !== null) {
    const name = m[1]
    const value = m[2]
    if (name === 'fillColor' || name === 'strokeColor') {
      const prop = name === 'fillColor' ? 'fill' : 'stroke'
      const c = colorTo(value)
      if (c.color) attrs.push(`${prop}="${c.color}"`)
      if (c.opacity) attrs.push(`${prop === 'fill' ? 'fill-opacity' : 'stroke-opacity'}="${c.opacity}"`)
    } else if (name === 'translateX' || name === 'translateY') {
      if (name === 'translateX') tx = value
      else ty = value
    } else if (DIRECT[name]) {
      attrs.push(`${DIRECT[name]}="${value}"`)
    } else if (name === 'name' || name === 'fillAlpha') {
      /* name: harmless; fillAlpha already handled via DIRECT */
    } else {
      warns.push(`${where}: unsupported android:${name}`)
    }
  }
  if (tx !== null || ty !== null) {
    attrs.push(`transform="translate(${tx ?? 0},${ty ?? 0})"`)
  }
  return `<${tag} ${attrs.join(' ')}/>`
}

function convert(name) {
  const file = join(SRC, `ic_${name}.xml`)
  if (!existsSync(file)) {
    console.warn(`MISSING: ic_${name}.xml`)
    return false
  }
  const xml = readFileSync(file, 'utf8')
  const warns = []
  const vw = /android:viewportWidth="([^"]+)"/.exec(xml)?.[1] ?? '24'
  const vh = /android:viewportHeight="([^"]+)"/.exec(xml)?.[1] ?? '24'

  const elements = []
  const elemRe = /<(path|group)\b([^>]*?)(\/?)>/gs
  let em
  while ((em = elemRe.exec(xml)) !== null) {
    const [, tag, attrsText, selfClose] = em
    if (tag === 'group') {
      warns.push(`group element in ic_${name} — check output`)
      continue
    }
    if (selfClose !== '/') continue
    elements.push(convertElement(attrsText, tag, warns, `ic_${name}`))
  }

  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg"',
    `     viewBox="0 0 ${vw} ${vh}" width="24" height="24">`,
    ...elements.map((e) => `  ${e}`),
    '</svg>',
    '',
  ].join('\n')

  mkdirSync(OUT, { recursive: true })
  writeFileSync(join(OUT, `${name}.svg`), svg, 'utf8')
  for (const w of warns) console.warn(w)
  return true
}

let ok = 0
for (const name of [...LANGS, ...UI]) {
  if (convert(name)) ok++
}
console.log(`Converted ${ok}/${LANGS.length + UI.length} icons -> public/icons/app/`)
