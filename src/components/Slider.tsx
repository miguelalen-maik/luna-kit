import { useRef, type PointerEvent } from 'react'
import { Row } from './Row'

export type SliderProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  /** se añade al número de la caja, p. ej. "%" o "°" */
  unit?: string
  onChange: (value: number) => void
  /** sin la fila con etiqueta: solo caja de valor + pista */
  bare?: boolean
  /** `false`: solo la pista, sin la caja del valor (p. ej. el zoom) */
  showValue?: boolean
  /** el control vale para varias cosas con valores distintos: la caja dice "Varios" hasta que se mueve */
  mixed?: boolean
  /** lg: se ve igual y responde en 44 px de alto, para el dedo. Deslizar en vertical mueve la página, no el valor */
  size?: 'md' | 'lg'
}

const THUMB = 14

/** lo que ocupa cada signo en Plus Jakarta Sans, en `em`; las cifras son todas igual de anchas */
const EM: Record<string, number> = { '-': 0.5, '.': 0.29, '%': 0.98, '°': 0.49, ' ': 0.18, m: 0.91 }

/** Ancho de la caja: 48 px (58 en lg), y más solo si no cabe el valor más largo. Sale de los topes, para que la pista no baile al mover */
function boxWidth(min: number, max: number, step: number, unit: string, lg: boolean) {
  const decimals = String(step).split('.')[1]?.length ?? 0
  const em = Math.max(...[min, max].map(n => [...`${n.toFixed(decimals)}${unit}`].reduce((w, c) => w + (EM[c] ?? 0.6), 0)))
  return `max(${lg ? 58 : 48}px, calc(${em.toFixed(2)}em + ${lg ? 17 : 13}px))`
}

/**
 * Puntero de la talla lg. La pista nativa salta en cuanto se toca, así que un scroll que empieza encima
 * cambiaría el valor. Aquí el dedo solo mueve el tirador si va en horizontal, o si es un toque; si va en
 * vertical, el navegador se queda el gesto (`touch-action: pan-y`) y lo cancela.
 */
function useTrack({ value, min, max, step, onChange, mixed }: { value: number; min: number; max: number; step: number; onChange: (value: number) => void; mixed?: boolean }) {
  const start = useRef<{ x: number; y: number; id: number; moving: boolean } | null>(null)
  const set = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const at = Math.min(1, Math.max(0, (e.clientX - r.left - THUMB / 2) / (r.width - THUMB)))
    const steps = Math.min(Math.round((at * (max - min)) / step), Math.floor((max - min) / step + 1e-9))
    // sin restos de coma flotante: 0,1 × 3 es 0,3
    const next = Number((min + steps * step).toFixed(10))
    if (next !== value || mixed) onChange(next)
  }
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (!e.isPrimary || e.button !== 0) return
      const mouse = e.pointerType === 'mouse'
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moving: mouse }
      if (!mouse) return
      e.preventDefault()
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.querySelector('input')?.focus({ preventScroll: true })
      set(e)
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const s = start.current
      if (!s || s.id !== e.pointerId) return
      if (!s.moving) {
        const dx = Math.abs(e.clientX - s.x)
        if (dx < 6 || dx <= Math.abs(e.clientY - s.y)) return
        s.moving = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      set(e)
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      const s = start.current
      start.current = null
      if (s?.id === e.pointerId && !s.moving && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6) set(e)
    },
    onPointerCancel: () => { start.current = null },
  }
}

/** Slider (Figma: componente `slider`, node 12:114). Caja con el valor + pista con relleno. */
export function Slider({ label, value, min, max, step = 1, unit = '', onChange, bare, showValue = true, mixed, size = 'md' }: SliderProps) {
  const track = useTrack({ value, min, max, step, onChange, mixed })
  const lg = size === 'lg'
  const pct = ((value - min) / (max - min)) * 100
  const input = (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-label={label}
      aria-valuetext={mixed ? 'Varios' : undefined}
      style={{ ['--pct' as string]: `${pct}%` }}
      onChange={e => onChange(Number(e.target.value))}
    />
  )
  const control = (
    <div className={`lk-slider${showValue ? '' : ' lk-slider--track'}${mixed ? ' is-mixed' : ''}${lg ? ' lk-slider--lg' : ''}`} style={showValue ? { ['--lk-value' as string]: boxWidth(min, max, step, unit, lg), fontSize: `var(--font-size-${lg ? 'sm' : 'xs'})` } : undefined}>
      {showValue && (
        <span className="lk-slider-value">
          {mixed ? 'Varios' : `${value}${unit}`}
        </span>
      )}
      {lg ? <div className="lk-slider-touch" {...track}>{input}</div> : input}
    </div>
  )
  return bare ? control : <Row label={label} size={size}>{control}</Row>
}
