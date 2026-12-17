// Conversión de color para el selector. HSV es el modelo interno (área = saturación × brillo, barra = tono);
// hacia fuera siempre se entrega HEX en mayúsculas (#RRGGBB).

export type Rgb = { r: number; g: number; b: number }
export type Hsv = { h: number; s: number; v: number } // h 0-360, s y v 0-1

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))

/** Acepta #RGB, #RRGGBB, con o sin #, en mayúsculas o minúsculas. Devuelve null si no es válido. */
export function parseHex(input: string): Rgb | null {
  const s = input.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(s)) {
    const [r, g, b] = [...s].map(c => parseInt(c + c, 16))
    return { r, g, b }
  }
  if (/^[0-9a-f]{6}$/i.test(s)) {
    return { r: parseInt(s.slice(0, 2), 16), g: parseInt(s.slice(2, 4), 16), b: parseInt(s.slice(4, 6), 16) }
  }
  return null
}

export function rgbToHex({ r, g, b }: Rgb): string {
  return '#' + [r, g, b].map(n => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase()
}

export function rgbToHsv({ r, g, b }: Rgb): Hsv {
  const R = r / 255, G = g / 255, B = b / 255
  const max = Math.max(R, G, B), min = Math.min(R, G, B), d = max - min
  let h = 0
  if (d) {
    if (max === R) h = ((G - B) / d) % 6
    else if (max === G) h = (B - R) / d + 2
    else h = (R - G) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max ? d / max : 0, v: max }
}

export function hsvToRgb({ h, s, v }: Hsv): Rgb {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) }
}

export const clampHsv = (c: Hsv): Hsv => ({ h: clamp(c.h, 0, 360), s: clamp(c.s, 0, 1), v: clamp(c.v, 0, 1) })
