import { useState } from 'react'

export type NumberFieldProps = {
  /** nombre accesible; no se ve */
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  /** el valor se redondea a múltiplos de `step` */
  step?: number
  /** md 24 px con ratón y 28 en táctil · lg 44 px, para el dedo */
  size?: 'md' | 'lg'
  /** letra delante, para campos en grupo: X, Y, Z */
  prefix?: string
  /** detrás del número: °, mm… */
  unit?: string
}

/** Campo de número entero (Figma: `NumberField`); admite negativos si `min` lo es. Se aplica con Intro o al salir; las flechas suben y bajan. */
export function NumberField({ label, value, onChange, min = 0, max = Infinity, step = 1, size = 'md', prefix, unit }: NumberFieldProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const typed = parseInt(draft ?? '', 10)
  const apply = (n: number) => {
    const next = Math.max(min, Math.min(max, Math.round(n / step) * step))
    if (next !== value) onChange(next)
    setDraft(null)
  }
  // vacío no vale: se queda el último valor
  const commit = () => (Number.isNaN(typed) ? setDraft(null) : apply(typed))
  const input = (
    <input
      className={size === 'lg' ? 'lk-number lk-number--lg' : 'lk-number'}
      aria-label={label}
      title={label}
      inputMode={min < 0 ? 'text' : 'numeric'} // el teclado de números del iPhone no trae el menos
      value={draft ?? value}
      onChange={e => setDraft(e.target.value.replace(min < 0 ? /(?!^-)\D/g : /\D/g, ''))}
      onFocus={e => e.target.select()}
      onBlur={commit}
      onKeyDown={e => {
        if (e.key === 'Enter') commit()
        else if (e.key === 'Escape' && draft !== null) {
          e.preventDefault() // descarta lo escrito sin cerrar la ventana que lo contenga
          setDraft(null)
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault()
          apply((Number.isNaN(typed) ? value : typed) + (e.key === 'ArrowUp' ? 1 : -1) * step * (e.shiftKey ? 10 : 1))
        }
      }}
    />
  )
  if (!prefix && !unit) return input
  return (
    <span className={size === 'lg' ? 'lk-number-box lk-number-box--lg' : 'lk-number-box'}>
      {input}
      {prefix && <span className="lk-number-prefix" aria-hidden="true">{prefix}</span>}
      {unit && <span className="lk-number-unit" aria-hidden="true">{unit}</span>}
    </span>
  )
}
