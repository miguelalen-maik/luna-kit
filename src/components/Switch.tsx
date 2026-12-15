export type SwitchProps = {
  on: boolean
  onChange: (on: boolean) => void
  /** nombre accesible (no se ve) */
  label: string
  disabled?: boolean
}

/** Interruptor (Figma: componente `switch`, node 12:100). Azul encendido. */
export function Switch({ on, onChange, label, disabled }: SwitchProps) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} className={`lk-switch${on ? ' is-on' : ''}`} onClick={() => onChange(!on)}>
      <span />
    </button>
  )
}
