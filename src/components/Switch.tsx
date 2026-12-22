export type SwitchProps = {
  on: boolean
  onChange: (on: boolean) => void
  /** nombre accesible (no se ve) */
  label: string
  disabled?: boolean
  /** encendido en unas cosas y apagado en otras; al pulsarlo se enciende en todas */
  mixed?: boolean
}

/** Interruptor (Figma: componente `switch`, node 12:100). Azul encendido. */
export function Switch({ on, onChange, label, disabled, mixed }: SwitchProps) {
  return (
    <button type="button" role="switch" aria-checked={mixed ? 'mixed' : on} aria-label={label} disabled={disabled} className={`lk-switch${mixed ? ' is-mixed' : on ? ' is-on' : ''}`} onClick={() => onChange(mixed || !on)}>
      <span />
    </button>
  )
}
