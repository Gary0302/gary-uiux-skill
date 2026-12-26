/** Same maths as scripts/color.py (OKLCH scale, WCAG contrast, token audit). scripts/parity.mjs compares the two. */
export type Rgb = [number, number, number]
export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]
const LIGHTNESS = [0.975, 0.945, 0.89, 0.81, 0.715, 0.63, 0.55, 0.47, 0.39, 0.29]
const CHROMA = [0.12, 0.25, 0.48, 0.74, 0.94, 1, 1, 0.92, 0.78, 0.58]
const GREY_CHROMA = 0.012
const WHITE: Rgb = [1, 1, 1]

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

function oklchToLinear(l: number, c: number, h: number): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
    -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
  ]
}
function oklchToRgb(l: number, c: number, h: number): Rgb {
  const fits = (chroma: number) => oklchToLinear(l, chroma, h).every((v) => v >= -0.0005 && v <= 1.0005)
  let chroma = c
  if (!fits(c)) {
    let low = 0
    let high = c
    for (let i = 0; i < 24; i++) {
      const mid = (low + high) / 2
      if (fits(mid)) low = mid
      else high = mid
    }
    chroma = low
  }
  return oklchToLinear(l, chroma, h).map((v) => toGamma(Math.min(1, Math.max(0, v)))) as Rgb
}
function rgbToOklch(rgb: Rgb): Rgb {
  const [r, g, b] = rgb.map(toLinear)
  const x = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const y = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const z = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const l = 0.2104542553 * x + 0.793617785 * y - 0.0040720468 * z
  const a = 1.9779984951 * x - 2.428592205 * y + 0.4505937099 * z
  const bb = 0.0259040371 * x + 0.7827717662 * y - 0.808675766 * z
  return [l, Math.hypot(a, bb), ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360]
}

export function parseHex(text: string): Rgb | null {
  const match = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim())
  if (!match) return null
  const raw = match[1].length === 6 ? match[1] : [...match[1]].map((c) => c + c).join('')
  return [0, 2, 4].map((i) => parseInt(raw.slice(i, i + 2), 16) / 255) as Rgb
}
export const toHex = (rgb: Rgb) => '#' + rgb.map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')
export function contrast(a: Rgb, b: Rgb) {
  const [x, y] = [a, b].map((c) => 0.2126 * toLinear(c[0]) + 0.7152 * toLinear(c[1]) + 0.0722 * toLinear(c[2]))
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
export const onWhite = (hex: string) => contrast(parseHex(hex)!, WHITE)

export function buildScale(hex: string) {
  const rgb = parseHex(hex)!
  const [baseL, baseC, hue] = rgbToOklch(rgb)
  const anchor = LIGHTNESS.reduce((best, l, i) => (Math.abs(l - baseL) < Math.abs(LIGHTNESS[best] - baseL) ? i : best), 0)
  const top = LIGHTNESS[0]
  const bottom = LIGHTNESS[LIGHTNESS.length - 1]
  const target = LIGHTNESS[anchor]
  const brand = LIGHTNESS.map((l, i) => {
    if (i === anchor) return toHex(rgb)
    let light = l
    if (anchor > 0 && anchor < STEPS.length - 1)
      light += (baseL - target) * (i < anchor ? (top - l) / (top - target) : (l - bottom) / (target - bottom))
    return toHex(oklchToRgb(light, baseC * Math.min(1, CHROMA[i] / CHROMA[anchor]), hue))
  })
  const greyChroma = Math.min(GREY_CHROMA, baseC)
  const grey = LIGHTNESS.map((l, i) => toHex(oklchToRgb(l, greyChroma * (i < 2 ? 0.4 : 1), hue)))
  return { anchor, brand, grey }
}

/** Token pairs that must hold, from color.py */
const PAIRS: [string, string[], number][] = [
  ['foreground', ['background'], 4.5],
  ['card-foreground', ['card'], 4.5],
  ['popover-foreground', ['popover'], 4.5],
  ['primary-foreground', ['primary', 'primary-hover', 'primary-pressed'], 4.5],
  ['secondary-foreground', ['secondary'], 4.5],
  ['accent-foreground', ['accent'], 4.5],
  ['destructive-foreground', ['destructive'], 4.5],
  ['muted-foreground', ['background', 'card', 'muted', 'accent'], 4.5],
  ['primary', ['background', 'card'], 4.5],
  ['destructive', ['background', 'card'], 4.5],
  ['success', ['background', 'card'], 4.5],
  ['warning', ['background', 'card'], 4.5],
  ['input', ['background', 'card'], 3],
  ['ring', ['background', 'card'], 3],
]
export type Tokens = Record<string, string>
export function audit(tokens: Tokens) {
  let checked = 0
  const failed: { pair: string; ratio: number; minimum: number }[] = []
  for (const [front, backs, minimum] of PAIRS)
    for (const back of backs) {
      const a = parseHex(tokens[front] ?? '')
      const b = parseHex(tokens[back] ?? '')
      if (!a || !b) continue
      checked++
      const ratio = contrast(a, b)
      if (ratio < minimum) failed.push({ pair: `${front} / ${back}`, ratio, minimum })
    }
  return { checked, failed }
}

/** First step at or after `from` that reaches `minimum` against every background. */
function pick(row: string[], from: number, direction: 1 | -1, backs: string[], minimum: number) {
  for (let i = from; i >= 0 && i < row.length; i += direction)
    if (backs.every((b) => contrast(parseHex(row[i])!, parseHex(b)!) >= minimum)) return i
  return direction === 1 ? row.length - 1 : 0
}

const STATUS = {
  light: { destructive: '#b91c1c', 'destructive-foreground': '#ffffff', success: '#15803d', warning: '#a16207' },
  dark: { destructive: '#fca5a5', 'destructive-foreground': '#450a0a', success: '#86efac', warning: '#fcd34d' },
}
/** references/color.md section 2: which step does which job, in light and dark. */
export function themeFrom(hex: string): { light: Tokens; dark: Tokens } {
  const { anchor, brand, grey } = buildScale(hex)
  const at = (row: string[], i: number) => row[Math.min(row.length - 1, Math.max(0, i))]
  // The chosen colour itself when white text on it is readable, otherwise the first darker step that is
  const solid = pick(brand, anchor, 1, ['#ffffff', grey[0]], 4.5)
  const away = solid + 2 < brand.length ? 1 : -1
  const lightText = pick(grey, 5, 1, [grey[0], '#ffffff', grey[1]], 4.5)
  const lightInput = pick(grey, 4, 1, [grey[0], '#ffffff'], 3)
  const [bg, card, raised] = [mix(grey[9], '#000000', 0.38), mix(grey[9], '#000000', 0.12), grey[9]]
  const bright = pick(brand, 3, -1, [bg, card], 4.5)
  const darkInput = pick(grey, 6, -1, [bg, card], 3)
  const darkText = pick(grey, 4, -1, [bg, card, raised, grey[8]], 4.5)
  return {
    light: {
      background: grey[0], foreground: grey[9], card: '#ffffff', 'card-foreground': grey[9], popover: '#ffffff',
      'popover-foreground': grey[9], primary: brand[solid], 'primary-hover': at(brand, solid + away),
      'primary-pressed': at(brand, solid + 2 * away), 'primary-foreground': '#ffffff', secondary: grey[1],
      'secondary-foreground': grey[9], muted: grey[1], 'muted-foreground': grey[lightText], accent: grey[1],
      'accent-foreground': grey[9], border: grey[2], input: grey[lightInput], ring: brand[solid], ...STATUS.light,
    },
    dark: {
      background: bg, foreground: grey[0], card, 'card-foreground': grey[0], popover: card,
      'popover-foreground': grey[0], primary: brand[bright], 'primary-hover': at(brand, bright - 1),
      'primary-pressed': at(brand, bright - 2), 'primary-foreground': mix(brand[9], '#000000', 0.45), secondary: raised,
      'secondary-foreground': grey[0], muted: raised, 'muted-foreground': grey[darkText], accent: grey[8],
      'accent-foreground': grey[0], border: grey[8], input: grey[darkInput], ring: brand[bright], ...STATUS.dark,
    },
  }
}
function mix(a: string, b: string, amount: number) {
  const [x, y] = [parseHex(a)!, parseHex(b)!]
  return toHex(x.map((v, i) => v * (1 - amount) + y[i] * amount) as Rgb)
}
export const toCss = (tokens: Tokens) => Object.entries(tokens).map(([k, v]) => `  --${k}: ${v};`).join('\n')
