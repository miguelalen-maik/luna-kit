import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { clampHsv, hsvToRgb, parseHex, rgbToHex, rgbToHsv, type Hsv, type Rgb } from './color'

export type ColorPickerProps = {
  /** color en HEX (#RRGGBB). Si llega algo no válido se ignora y se queda el último válido. */
  value: string
  /** se llama con el HEX en mayúsculas cada vez que cambia el color (al arrastrar, con teclado o al escribir) */
  onChange: (hex: string) => void
  /** nombre accesible del selector, p. ej. "Color de las letras" */
  label?: string
  /** card: 320 px, para el panel flotante · sheet: a todo el ancho y más bajo, para `BottomSheet` */
  layout?: 'card' | 'sheet'
  className?: string
}

const fromHex = (hex: string): Hsv | null => {
  const rgb = parseHex(hex)
  return rgb ? rgbToHsv(rgb) : null
}

/**
 * Selector de color (Figma: `color-picker`). Área de saturación y brillo, barra de tono y campos HEX / R / G / B.
 * Todo va sincronizado: mover cualquier parte actualiza las demás. El tema cambia el aspecto, nunca el color.
 * Teclado: en el área, ← → saturación y ↑ ↓ brillo; en la barra, ← → tono. Mayús = pasos de 10.
 */
export function ColorPicker({ value, onChange, label = 'Selector de color', layout = 'card', className }: ColorPickerProps) {
  // HSV interno: así el tono no se pierde al pasar por grises o negro
  const [hsv, setHsv] = useState<Hsv>(() => fromHex(value) ?? { h: 0, s: 0, v: 0 })
  const hex = rgbToHex(hsvToRgb(hsv))

  // si el valor cambia desde fuera (otro color), lo seguimos
  useEffect(() => {
    const next = parseHex(value)
    if (next && rgbToHex(next) !== hex) setHsv(rgbToHsv(next))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const commit = (next: Hsv) => {
    const c = clampHsv(next)
    setHsv(c)
    const out = rgbToHex(hsvToRgb(c))
    if (out !== hex) onChange(out)
  }
  const commitRgb = (rgb: Rgb) => {
    const c = rgbToHsv(rgb)
    // con gris o negro el tono no existe: conservamos el que había
    commit({ h: c.s === 0 || c.v === 0 ? hsv.h : c.h, s: c.v === 0 ? hsv.s : c.s, v: c.v })
  }

  const rgb = hsvToRgb(hsv)
  const hue = `hsl(${hsv.h} 100% 50%)`

  return (
    <div className={['lk-color', layout === 'sheet' && 'lk-color--sheet', className].filter(Boolean).join(' ')} role="group" aria-label={label}>
      <SatArea hsv={hsv} hue={hue} hex={hex} onChange={commit} />
      <HueBar hsv={hsv} hue={hue} onChange={commit} />
      <div className="lk-color-fields">
        <HexField hex={hex} onCommit={h => { const c = parseHex(h); if (c) commitRgb(c) }} />
        {(['r', 'g', 'b'] as const).map(k => (
          <ChannelField key={k} name={k.toUpperCase()} value={rgb[k]} onCommit={n => commitRgb({ ...rgb, [k]: n })} />
        ))}
      </div>
    </div>
  )
}

// arrastre con puntero: la posición dentro del elemento en 0..1
function useDrag(onMove: (x: number, y: number) => void) {
  const ref = useRef<HTMLDivElement>(null)
  const at = (e: PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    onMove(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)))
  }
  return {
    ref,
    onPointerDown: (e: PointerEvent) => {
      e.preventDefault()
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
      ;(e.currentTarget as HTMLElement).focus()
      at(e)
    },
    onPointerMove: (e: PointerEvent) => {
      if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) at(e)
    },
  }
}

function SatArea({ hsv, hue, hex, onChange }: { hsv: Hsv; hue: string; hex: string; onChange: (c: Hsv) => void }) {
  const drag = useDrag((x, y) => onChange({ ...hsv, s: x, v: 1 - y }))
  const key = (e: KeyboardEvent) => {
    const k = e.shiftKey ? 0.1 : 0.01
    const moves: Record<string, Partial<Hsv>> = {
      ArrowLeft: { s: hsv.s - k }, ArrowRight: { s: hsv.s + k }, ArrowUp: { v: hsv.v + k }, ArrowDown: { v: hsv.v - k },
      Home: { s: 0 }, End: { s: 1 }, PageUp: { v: 1 }, PageDown: { v: 0 },
    }
    if (!(e.key in moves)) return
    e.preventDefault()
    onChange({ ...hsv, ...moves[e.key] })
  }
  return (
    <div
      className="lk-color-area"
      style={{ background: hue }}
      tabIndex={0}
      role="slider"
      aria-label="Saturación y brillo"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(hsv.s * 100)}
      aria-valuetext={`Saturación ${Math.round(hsv.s * 100)} %, brillo ${Math.round(hsv.v * 100)} %`}
      onKeyDown={key}
      {...drag}
    >
      <span className="lk-color-thumb" style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: hex }} />
    </div>
  )
}

function HueBar({ hsv, hue, onChange }: { hsv: Hsv; hue: string; onChange: (c: Hsv) => void }) {
  const drag = useDrag(x => onChange({ ...hsv, h: x * 360 }))
  const key = (e: KeyboardEvent) => {
    const k = e.shiftKey ? 10 : 1
    const moves: Record<string, number> = { ArrowLeft: hsv.h - k, ArrowDown: hsv.h - k, ArrowRight: hsv.h + k, ArrowUp: hsv.h + k, Home: 0, End: 360 }
    if (!(e.key in moves)) return
    e.preventDefault()
    onChange({ ...hsv, h: moves[e.key] })
  }
  return (
    <div
      className="lk-color-hue"
      tabIndex={0}
      role="slider"
      aria-label="Tono"
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Math.round(hsv.h)}
      aria-valuetext={`Tono ${Math.round(hsv.h)}º`}
      onKeyDown={key}
      {...drag}
    >
      <span className="lk-color-thumb" style={{ left: `${(hsv.h / 360) * 100}%`, background: hue }} />
    </div>
  )
}

// HEX: se puede escribir libremente; si no es válido se marca y, al salir o con Intro, vuelve al último válido
function HexField({ hex, onCommit }: { hex: string; onCommit: (hex: string) => void }) {
  const id = useId()
  const [text, setText] = useState(hex)
  const editing = useRef(false)
  useEffect(() => { if (!editing.current) setText(hex) }, [hex])
  const valid = parseHex(text) !== null
  const finish = () => {
    editing.current = false
    if (valid) onCommit(text)
    setText(valid ? rgbToHex(parseHex(text)!) : hex)
  }
  return (
    <div className="lk-color-field lk-color-field--hex">
      <label htmlFor={id}>Hex</label>
      <input
        id={id}
        value={text}
        spellCheck={false}
        autoComplete="off"
        maxLength={7}
        aria-invalid={!valid}
        onFocus={e => { editing.current = true; e.currentTarget.select() }}
        onChange={e => {
          const t = e.target.value
          setText(t)
          // solo los 6 dígitos completos se aplican al momento (con 3 se espera a salir del campo)
          if (/^#?[0-9a-f]{6}$/i.test(t.trim())) onCommit(t)
        }}
        onBlur={finish}
        onKeyDown={e => {
          if (e.key === 'Enter') { finish(); e.currentTarget.select() }
          if (e.key === 'Escape') { setText(hex); e.currentTarget.blur() }
        }}
      />
    </div>
  )
}

// R / G / B: enteros de 0 a 255. ↑ ↓ suben o bajan de uno en uno (Mayús, de diez en diez)
function ChannelField({ name, value, onCommit }: { name: string; value: number; onCommit: (n: number) => void }) {
  const id = useId()
  const [text, setText] = useState(String(value))
  const editing = useRef(false)
  useEffect(() => { if (!editing.current) setText(String(value)) }, [value])
  const parse = (t: string) => (/^\d{1,3}$/.test(t.trim()) && Number(t) <= 255 ? Number(t) : null)
  const valid = parse(text) !== null
  return (
    <div className="lk-color-field">
      <label htmlFor={id}>{name}</label>
      <input
        id={id}
        value={text}
        inputMode="numeric"
        autoComplete="off"
        maxLength={3}
        aria-invalid={!valid}
        onFocus={e => { editing.current = true; e.currentTarget.select() }}
        onChange={e => {
          setText(e.target.value)
          const n = parse(e.target.value)
          if (n !== null) onCommit(n)
        }}
        onBlur={() => { editing.current = false; setText(String(value)) }}
        onKeyDown={e => {
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault()
            const n = Math.min(255, Math.max(0, value + (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1)))
            setText(String(n))
            onCommit(n)
          }
          if (e.key === 'Enter') setText(String(value))
          if (e.key === 'Escape') { setText(String(value)); e.currentTarget.blur() }
        }}
      />
    </div>
  )
}
