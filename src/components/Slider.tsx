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
}

/** Slider (Figma: componente `slider`, node 12:114). Caja con el valor + pista con relleno. */
export function Slider({ label, value, min, max, step = 1, unit = '', onChange, bare, showValue = true, mixed }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100
  const control = (
    <div className={`lk-slider${showValue ? '' : ' lk-slider--track'}${mixed ? ' is-mixed' : ''}`}>
      {showValue && (
        <span className="lk-slider-value">
          {mixed ? 'Varios' : `${value}${unit}`}
        </span>
      )}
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
    </div>
  )
  return bare ? control : <Row label={label}>{control}</Row>
}
