import { site } from '../config/site'

const toRgb = (hex: string) => {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

/** Aplica la paleta definida en site.ts como variables CSS (--c-abyss, etc.). */
export function applyBrandColors() {
  const root = document.documentElement
  for (const [k, v] of Object.entries(site.colors)) root.style.setProperty(`--c-${k}`, toRgb(v))
}
