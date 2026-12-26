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
  /** md 28 px · lg 44 px, para el dedo */
  size?: 'md' | 'lg'
}

/** Campo de número entero positivo (Figma: `number-field`). Se aplica con Intro o al salir; las flechas suben y bajan. */
export function NumberField({ label, value, onChange, min = 0, max = Infinity, step = 1, size = 'md' }: NumberFieldProps) {
  const [draft, setDraft] = useState<string | null>(null)
  const typed = parseInt(draft ?? '', 10)
  const apply = (n: number) => {
    const next = Math.max(min, Math.min(max, Math.round(n / step) * step))
    if (next !== value) onChange(next)
    setDraft(null)
  }
  // vacío no vale: se queda el último valor
  const commit = () => (Number.isNaN(typed) ? setDraft(null) : apply(typed))
  return (
    <input
      className={size === 'lg' ? 'lk-number lk-number--lg' : 'lk-number'}
      aria-label={label}
      title={label}
      inputMode="numeric"
      value={draft ?? value}
      onChange={e => setDraft(e.target.value.replace(/\D/g, ''))}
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
}
