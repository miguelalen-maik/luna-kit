export type SwitchProps = {
  on: boolean
  onChange: (on: boolean) => void
  /** nombre accesible (no se ve) */
  label: string
  disabled?: boolean
  /** encendido en unas cosas y apagado en otras; al pulsarlo se enciende en todas */
  mixed?: boolean
  /** lg: se ve igual, pegado a la derecha, y responde en 44 × 44 px, para el dedo */
  size?: 'md' | 'lg'
}

/** Interruptor (Figma: componente `switch`, node 12:100). Azul encendido. */
export function Switch({ on, onChange, label, disabled, mixed, size = 'md' }: SwitchProps) {
  return (
    <button type="button" role="switch" aria-checked={mixed ? 'mixed' : on} aria-label={label} disabled={disabled} className={`lk-switch${size === 'lg' ? ' lk-switch--lg' : ''}${mixed ? ' is-mixed' : on ? ' is-on' : ''}`} onClick={() => onChange(mixed || !on)}>
      <span />
    </button>
  )
}
