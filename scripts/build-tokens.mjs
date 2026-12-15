// Genera src/styles/tokens.css a partir de tokens/tokens.json (exportado del sistema de diseño en Figma).
// Uso: npm run tokens
import { readFileSync, writeFileSync } from 'node:fs'

const t = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url)))
const slug = k => k.replace(/\//g, '-')
const lines = []
const block = (sel, body) => lines.push(`${sel} {\n${body.map(l => `  ${l}`).join('\n')}\n}\n`)

const base = []
for (const [k, v] of Object.entries(t.primitives)) base.push(`--${slug(k)}: ${v};`)
for (const [k, v] of Object.entries(t.space)) base.push(`--space-${k}: ${v}px;`)
for (const [k, v] of Object.entries(t.radius)) base.push(`--radius-${k}: ${v}px;`)
for (const [k, v] of Object.entries(t.font.size)) base.push(`--font-size-${k}: ${v}px;`)
for (const [k, v] of Object.entries(t.font.weight)) base.push(`--font-weight-${k}: ${v};`)
base.push(`--font-sans: '${t.font.family.sans}', system-ui, sans-serif;`)
block(':root', base)

// Oscuro es el tema por defecto; claro se activa con data-theme="light" en cualquier contenedor
for (const mode of ['dark', 'light']) {
  const body = Object.values(t.theme).map(v => `${v.css}: var(--${slug(v[mode].alias)});`)
  body.push(`color-scheme: ${mode};`)
  block(mode === 'dark' ? ":root,\n[data-theme='dark']" : "[data-theme='light']", body)
}

const header = `/* Generado por scripts/build-tokens.mjs desde tokens/tokens.json (v${t._meta?.version ?? '?'}). No editar a mano. */\n\n`
writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), header + lines.join('\n'))
console.log('src/styles/tokens.css generado')
