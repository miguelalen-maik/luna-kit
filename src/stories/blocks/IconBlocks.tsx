import type { CSSProperties } from 'react'
import {
  ArrowCounterClockwise, ArrowElbowDownRight, ArrowUpRight, ArrowsCounterClockwise, BezierCurve, CaretDown, CaretRight, Check, ClockCounterClockwise, CornersOut, DiceFive, DotsNine, DotsSixVertical, DotsThree, DownloadSimple, Info, LockSimple, Minus, Moon, Note, Palette, PenNib, Plus, Printer, Question, Sparkle, Stack, Sun, Trash, UploadSimple, X, Star, Heart,
} from '@phosphor-icons/react'
import type { Icon as PhosphorIcon, IconWeight } from '@phosphor-icons/react'

// Muestra de los iconos que usan hoy las apps. El set completo (1512) está en Figma, página Iconos.
const used: [string, PhosphorIcon][] = Object.entries({ ArrowCounterClockwise, ArrowElbowDownRight, ArrowUpRight, ArrowsCounterClockwise, BezierCurve, CaretDown, CaretRight, Check, ClockCounterClockwise, CornersOut, DiceFive, DotsNine, DotsSixVertical, DotsThree, DownloadSimple, Info, LockSimple, Minus, Moon, Note, Palette, PenNib, Plus, Printer, Question, Sparkle, Stack, Sun, Trash, UploadSimple, X })

const cell: CSSProperties = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 12, border: '1px solid #303636', borderRadius: 6, background: '#181b1b', color: '#fafafa' }
const label: CSSProperties = { fontSize: 11, color: '#899494', fontFamily: 'ui-monospace, Menlo, monospace', textAlign: 'center', wordBreak: 'break-word' }

export function IconGallery() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 12, margin: '16px 0 32px' }}>
      {used.map(([n, G]) => {
        return (
          <div key={n} style={cell}>
            <G size={24} weight="light" />
            <span style={label}>{n}</span>
          </div>
        )
      })}
    </div>
  )
}

export function IconWeights() {
  const weights: [IconWeight, string][] = [['light', 'Light · por defecto'], ['regular', 'Regular · 16 px flojos'], ['fill', 'Fill · activo']]
  return (
    <div style={{ display: 'flex', gap: 12, margin: '16px 0 32px', flexWrap: 'wrap' }}>
      {weights.map(([w, t]) => (
        <div key={w} style={{ ...cell, minWidth: 160 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <Star size={24} weight={w} />
            <Heart size={24} weight={w} />
            <Sun size={24} weight={w} />
          </div>
          <span style={label}>{t}</span>
        </div>
      ))}
    </div>
  )
}
