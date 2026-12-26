import { themeFrom, toCss } from './color'

export const DEFAULT_BRAND = '#0f766e'
/** null goes back to the skill's own tokens.css. The app-shell demo runs in a frame and listens for the event. */
export function applyBrand(hex: string | null) {
  let style = document.getElementById('brand')
  if (!style) {
    style = document.createElement('style')
    style.id = 'brand'
  }
  document.head.append(style)
  style.textContent = hex ? brandCss(hex) : ''
  try {
    if (hex) {
      sessionStorage.setItem('brand', hex)
      sessionStorage.setItem('brand-css', style.textContent)
    } else {
      sessionStorage.removeItem('brand')
      sessionStorage.removeItem('brand-css')
    }
  } catch {}
  window.dispatchEvent(new Event('lookchange'))
}
export function brandCss(hex: string) {
  const { light, dark } = themeFrom(hex)
  return `:root {\n${toCss(light)}\n}\n.dark {\n${toCss(dark)}\n}\n`
}
