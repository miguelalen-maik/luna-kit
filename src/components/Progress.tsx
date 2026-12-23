export type ProgressProps = {
  label: string
  /** de 0 a 1 */
  value: number
}

/** Barra de progreso con etiqueta y porcentaje (Figma: `progress`). */
export function Progress({ label, value }: ProgressProps) {
  return (
    <div className="lk-progress">
      <div className="lk-progress-text">
        <span>{label}</span>
        <span>{Math.floor(value * 100)} %</span>
      </div>
      <progress value={value} max={1} aria-label={label} />
    </div>
  )
}
