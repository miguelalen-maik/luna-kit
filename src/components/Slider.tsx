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
}

/** Slider (Figma: componente `slider`, node 12:114). Caja con el valor + pista con relleno. */
export function Slider({ label, value, min, max, step = 1, unit = '', onChange, bare }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100
  const control = (
    <div className="lk-slider">
      <span className="lk-slider-value">
        {value}
        {unit}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        style={{ ['--pct' as string]: `${pct}%` }}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  )
  return bare ? control : <Row label={label}>{control}</Row>
}
