// Bloques para las páginas de Fundamentos. Leen tokens/tokens.json directamente,
// así la documentación siempre coincide con lo que exporta Figma.
import type { CSSProperties, ReactNode } from 'react'
import tokens from '../../../tokens/tokens.json'

type ThemeToken = { css: string; dark: { alias: string; value: string }; light: { alias: string; value: string } }
const theme = tokens.theme as Record<string, ThemeToken>
const slug = (k: string) => k.replace(/\//g, '-')

const S = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(132px, 1fr))', gap: 16, margin: '16px 0 32px' } as CSSProperties,
  card: { border: '1px solid #303636', borderRadius: 6, overflow: 'hidden', background: '#181b1b' } as CSSProperties,
  meta: { padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 2, fontSize: 12, lineHeight: 1.4 } as CSSProperties,
  name: { color: '#fafafa', fontWeight: 500 } as CSSProperties,
  muted: { color: '#899494', fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 11 } as CSSProperties,
  table: { width: '100%', borderCollapse: 'collapse', margin: '16px 0 32px', fontSize: 13 } as CSSProperties,
  th: { textAlign: 'left', padding: '8px 10px', color: '#899494', fontWeight: 500, borderBottom: '1px solid #303636' } as CSSProperties,
  td: { padding: '8px 10px', borderBottom: '1px solid #303636', verticalAlign: 'middle', color: '#fafafa' } as CSSProperties,
  code: { fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12, color: '#ec97aa' } as CSSProperties,
}

function Swatch({ value }: { value: string }) {
  return <span style={{ display: 'inline-block', width: 28, height: 28, borderRadius: 4, background: value, boxShadow: 'inset 0 0 0 1px rgb(128 128 128 / 0.35)', verticalAlign: 'middle' }} />
}

/** Paleta base (primitivos). No se usan directamente en componentes. */
export function PrimitivePalette() {
  return (
    <div style={S.grid}>
      {Object.entries(tokens.primitives).map(([k, v]) => (
        <div key={k} style={S.card}>
          <div style={{ height: 64, background: v as string }} />
          <div style={S.meta}>
            <span style={S.name}>{k}</span>
            <span style={S.muted}>--{slug(k)}</span>
            <span style={S.muted}>{v as string}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Tokens semánticos: qué valor toman en oscuro y en claro. Filtra por prefijo (bg, text, border...). */
export function SemanticTable({ group }: { group?: string }) {
  const rows = Object.entries(theme).filter(([k]) => !group || k.startsWith(group + '/'))
  return (
    <table style={S.table}>
      <thead>
        <tr>
          <th style={S.th}>Token</th>
          <th style={S.th}>Variable CSS</th>
          <th style={S.th}>Oscuro</th>
          <th style={S.th}>Claro</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, t]) => (
          <tr key={k}>
            <td style={S.td}>{k}</td>
            <td style={S.td}><code style={S.code}>var({t.css})</code></td>
            <td style={S.td}><Swatch value={t.dark.value} /> <span style={S.muted}>{t.dark.alias}</span></td>
            <td style={S.td}><Swatch value={t.light.value} /> <span style={S.muted}>{t.light.alias}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Muestra de una superficie con sus textos, en los dos temas a la vez. */
export function ThemePair() {
  const panel = (mode: 'dark' | 'light', title: string) => {
    const c = (k: string) => theme[k][mode].value
    return (
      <div style={{ flex: 1, minWidth: 260, background: c('bg/canvas'), padding: 20, borderRadius: 8, border: `1px solid ${c('border/subtle')}` }}>
        <div style={{ background: c('bg/surface'), border: `1px solid ${c('border/default')}`, borderRadius: 6, padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ color: c('text/muted'), fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</span>
          <span style={{ color: c('text/primary'), fontSize: 16, fontWeight: 500 }}>Texto principal</span>
          <span style={{ color: c('text/secondary'), fontSize: 14 }}>Texto secundario sobre superficie</span>
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <span style={{ background: c('bg/element'), color: c('text/primary'), borderRadius: 4, padding: '4px 10px', fontSize: 12 }}>Elemento</span>
            <span style={{ background: c('bg/inset'), color: c('text/secondary'), border: `1px solid ${c('border/default')}`, borderRadius: 4, padding: '4px 10px', fontSize: 12 }}>Hundido</span>
            <span style={{ background: c('accent/pink'), color: '#0c0d0d', borderRadius: 4, padding: '4px 10px', fontSize: 12, fontWeight: 500 }}>Acento</span>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', margin: '16px 0 32px' }}>
      {panel('dark', 'Oscuro')}
      {panel('light', 'Claro')}
    </div>
  )
}

export function SpacingScale() {
  return (
    <table style={S.table}>
      <thead>
        <tr><th style={S.th}>Token</th><th style={S.th}>Valor</th><th style={{ ...S.th, width: '60%' }}>Muestra</th></tr>
      </thead>
      <tbody>
        {Object.entries(tokens.space).sort((a, b) => a[1] - b[1]).map(([k, v]) => (
          <tr key={k}>
            <td style={S.td}><code style={S.code}>--space-{k}</code></td>
            <td style={S.td}>{v}px</td>
            <td style={S.td}><span style={{ display: 'inline-block', height: 12, width: v, background: '#ec97aa', borderRadius: 2 }} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function RadiusScale() {
  return (
    <div style={S.grid}>
      {Object.entries(tokens.radius).map(([k, v]) => (
        <div key={k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 88, height: 88, background: '#303636', border: '1px solid #525b5b', borderRadius: Math.min(v, 44) }} />
          <code style={S.code}>--radius-{k}</code>
          <span style={S.muted}>{v === 9999 ? '9999px (píldora)' : `${v}px`}</span>
        </div>
      ))}
    </div>
  )
}

export function TypeScale({ sample = 'Tipografía con carácter' }: { sample?: string }) {
  const sizes = Object.entries(tokens.font.size).sort((a, b) => b[1] - a[1])
  return (
    <table style={S.table}>
      <thead>
        <tr><th style={S.th}>Token</th><th style={S.th}>Tamaño</th><th style={{ ...S.th, width: '65%' }}>Muestra</th></tr>
      </thead>
      <tbody>
        {sizes.map(([k, v]) => (
          <tr key={k}>
            <td style={S.td}><code style={S.code}>--font-size-{k}</code></td>
            <td style={S.td}>{v}px</td>
            <td style={{ ...S.td, fontFamily: 'var(--font-sans)', fontSize: v, lineHeight: 1.3 }}>{sample}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function WeightScale() {
  return (
    <div style={{ display: 'flex', gap: 32, margin: '16px 0 32px', flexWrap: 'wrap' }}>
      {Object.entries(tokens.font.weight).map(([k, v]) => (
        <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontWeight: v, fontSize: 32, color: '#fafafa' }}>Aa</span>
          <code style={S.code}>--font-weight-{k}</code>
          <span style={S.muted}>{v}</span>
        </div>
      ))}
    </div>
  )
}

export function Callout({ children }: { children: ReactNode }) {
  return <div style={{ borderLeft: '3px solid #ec97aa', background: '#181b1b', padding: '12px 16px', borderRadius: 4, margin: '16px 0', fontSize: 14, color: '#b7bebe' }}>{children}</div>
}
